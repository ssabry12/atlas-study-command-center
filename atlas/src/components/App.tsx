'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import Hero3D from './Hero3D';
import Calendar from './Calendar';
import Today from './Today';
import Tracks from './Tracks';
import VoiceAgent from './VoiceAgent';
import CloudModal, { type SyncState } from './CloudModal';
import { SEED, TASKS, TR, Task, TrackKey, setCalendarTasks } from '@/lib/data';
import { cycleCalendarStatus, eventKey, markActive, setTaskStatus } from '@/lib/done';
import { Ev, Progress, buildContext, itemsFor, nextClass, overall, parseDay, pct, plan, whenLabel, ymd } from '@/lib/logic';
import { HAS_SUPABASE_CLIENT, getSupabaseClient } from '@/lib/supabase';
import {
  applyPendingOps,
  createCloudEvent,
  deleteCloudEvent,
  diffProgress,
  fetchCloudState,
  flushCloudOps,
  hasPendingOps,
  keepaliveFlush,
  loadLocalCache,
  loadPendingOps,
  mergePendingOps,
  saveLocalEvents,
  saveLocalProgress,
  savePendingOps,
  subtractFlushedOps,
  updateCloudEvent,
} from '@/lib/cloudSync';

type Mode = 'today' | 'cal' | 'tracks';
const j = async (url: string, init?: RequestInit) => { const r = await fetch(url, init); const b = await r.json().catch(() => ({})); if (!r.ok) throw new Error(b.error || r.statusText); return b; };
const STATIC_MODE = process.env.NEXT_PUBLIC_STATIC_MODE === 'true';
// Older builds copied the study plan into the events store; the plan is drawn from plan.ts, so those copies only duplicate it.
const ownEvents = (list: Ev[]) => list.filter(e => !e.id.startsWith('plan-'));
const localEventId = () => typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0); const from = useRef(0);
  useEffect(() => { const s = performance.now(), f = from.current; let id = 0; const st = (t: number) => { const p = Math.min(1, (t - s) / 1000); setN(Math.round(f + (to - f) * (1 - Math.pow(1 - p, 3)))); if (p < 1) id = requestAnimationFrame(st); else from.current = to; }; id = requestAnimationFrame(st); return () => cancelAnimationFrame(id); }, [to]);
  return <>{n}</>;
}

export default function App() {
  const [S, setS] = useState<Progress>(SEED);
  const [events, setEvents] = useState<Ev[]>([]);
  const [now, setNow] = useState(() => new Date());
  const [mode, setMode] = useState<Mode>('today');
  const [sel, setSel] = useState<TrackKey | null>(null);
  const [pulse, setPulse] = useState<{ id: string; n: number } | null>(null);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [brief, setBrief] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [storage, setStorage] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [cloudOpen, setCloudOpen] = useState(false);
  const [syncState, setSyncState] = useState<SyncState>(HAS_SUPABASE_CLIENT ? 'signed_out' : 'local');
  const [syncError, setSyncError] = useState('');
  const [pendingCount, setPendingCount] = useState(0);

  const sRef = useRef(S), eRef = useRef(events), nRef = useRef(now);
  const userRef = useRef<User | null>(null);
  const tokenRef = useRef<string | null>(null);
  const flushingRef = useRef(false);
  const flushAgainRef = useRef(false);
  const apiDirtyRef = useRef(false);
  sRef.current = S; eRef.current = events; nRef.current = now;
  setCalendarTasks(events);
  const taskSig = events.filter(e => e.track in TR).map(e => e.id).join(',');

  const updatePendingBadge = (uid: string) => {
    const ops = loadPendingOps(uid);
    setPendingCount(Object.keys(ops.upserts).length + ops.deletes.length);
  };

  const flushPending = useCallback(async (uid: string) => {
    const current = loadPendingOps(uid);
    if (!hasPendingOps(current)) {
      setPendingCount(0);
      return;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncState('offline');
      return;
    }
    if (flushingRef.current) {
      flushAgainRef.current = true;
      return;
    }
    flushingRef.current = true;
    setSyncState('syncing');
    setSyncError('');
    try {
      const snapshot = { upserts: { ...current.upserts }, deletes: [...current.deletes] };
      await flushCloudOps(uid, snapshot);
      const latest = loadPendingOps(uid);
      const remaining = subtractFlushedOps(latest, snapshot);
      savePendingOps(uid, remaining);
      setPendingCount(Object.keys(remaining.upserts).length + remaining.deletes.length);
      if (hasPendingOps(remaining) || flushAgainRef.current) {
        flushAgainRef.current = false;
        flushingRef.current = false;
        await flushPending(uid);
        return;
      }
      setSyncState('saved');
    } catch (err: any) {
      setSyncState(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      setSyncError(err?.message || 'Sync failed');
    } finally {
      flushingRef.current = false;
    }
  }, []);

  const syncFromCloud = useCallback(async (uid: string) => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncState('offline');
      setLoaded(true);
      return;
    }
    setSyncState('syncing');
    setSyncError('');
    try {
      const remote = await fetchCloudState(uid, SEED);
      const pending = loadPendingOps(uid);
      if (remote.wasEmpty && !hasPendingOps(pending)) {
        await flushCloudOps(uid, { upserts: SEED, deletes: [] });
      }
      const merged = applyPendingOps(remote.progress, pending);
      const cleanEvents = ownEvents(remote.events);
      sRef.current = merged;
      eRef.current = cleanEvents;
      setS(prev => (JSON.stringify(prev) === JSON.stringify(merged) ? prev : merged));
      setEvents(cleanEvents);
      saveLocalProgress(merged, uid);
      saveLocalEvents(cleanEvents, uid);
      setStorage('supabase');
      setLoaded(true);
      if (hasPendingOps(pending)) {
        await flushPending(uid);
      } else {
        setSyncState('saved');
      }
    } catch (err: any) {
      setSyncState(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      setSyncError(err?.message || 'Could not reach Supabase');
      setLoaded(true);
    }
  }, [flushPending]);

  // ── load + keep fresh (Supabase Auth + Realtime, or local server API, or static localStorage) ──
  const refresh = useCallback(async () => {
    if (HAS_SUPABASE_CLIENT) {
      if (userRef.current) await syncFromCloud(userRef.current.id);
      return;
    }
    if (STATIC_MODE) {
      const cached = loadLocalCache();
      const progress = cached.progress ? { ...SEED, ...cached.progress } : SEED;
      const evs = ownEvents(cached.events);
      sRef.current = progress; eRef.current = evs;
      setS(progress); setEvents(evs);
      setStorage('this browser');
      setSyncState('local');
      setLoaded(true);
      return;
    }
    try {
      const [p, e] = await Promise.all([j('/api/progress'), j('/api/events')]);
      setStorage(p.storage);
      const evs = ownEvents(e);
      eRef.current = evs;
      setEvents(evs);
      if (!apiDirtyRef.current) {
        if (p.progress) {
          const merged = { ...SEED, ...p.progress };
          sRef.current = merged;
          setS(prev => (JSON.stringify(prev) === JSON.stringify(merged) ? prev : merged));
        } else {
          j('/api/progress', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ progress: SEED }) }).catch(() => {});
        }
      }
      setSyncState('saved');
      setLoaded(true);
    } catch (err: any) {
      setSyncState('error');
      setSyncError(err?.message || 'Local server unreachable');
      setLoaded(true);
    }
  }, [syncFromCloud]);

  useEffect(() => {
    if (!HAS_SUPABASE_CLIENT) {
      refresh();
      const onFocus = () => refresh();
      const onHide = () => {
        if (!STATIC_MODE && apiDirtyRef.current) {
          fetch('/api/progress', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ progress: sRef.current }),
            keepalive: true,
          }).catch(() => {});
        }
      };
      addEventListener('focus', onFocus);
      addEventListener('pagehide', onHide);
      if (STATIC_MODE) return () => { removeEventListener('focus', onFocus); removeEventListener('pagehide', onHide); };
      const id = setInterval(refresh, 20000);
      return () => { clearInterval(id); removeEventListener('focus', onFocus); removeEventListener('pagehide', onHide); };
    }

    const sb = getSupabaseClient()!;
    let active = true;
    let channel: ReturnType<typeof sb.channel> | null = null;
    let rtTimer: ReturnType<typeof setTimeout> | undefined;

    const applySession = (session: { user: User; access_token: string } | null) => {
      if (!active) return;
      if (channel) { sb.removeChannel(channel); channel = null; }
      const nextUser = session?.user ?? null;
      userRef.current = nextUser;
      tokenRef.current = session?.access_token ?? null;
      setUser(nextUser);

      if (!nextUser) {
        const cached = loadLocalCache();
        const progress = cached.progress ? { ...SEED, ...cached.progress } : SEED;
        sRef.current = progress;
        eRef.current = ownEvents(cached.events);
        setS(progress);
        setEvents(eRef.current);
        setStorage('sign in to sync');
        setSyncState('signed_out');
        setPendingCount(0);
        setLoaded(true);
        return;
      }

      const uid = nextUser.id;
      const cached = loadLocalCache(uid);
      const pending = loadPendingOps(uid);
      updatePendingBadge(uid);
      if (cached.progress) {
        const hydrated = applyPendingOps({ ...SEED, ...cached.progress }, pending);
        sRef.current = hydrated;
        setS(hydrated);
      }
      if (cached.events.length) {
        const evs = ownEvents(cached.events);
        eRef.current = evs;
        setEvents(evs);
      }
      setStorage('supabase');
      setLoaded(true);
      syncFromCloud(uid);

      channel = sb
        .channel(`atlas-sync-${uid}`)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'task_progress', filter: `user_id=eq.${uid}` }, () => {
          clearTimeout(rtTimer);
          rtTimer = setTimeout(() => { if (!flushingRef.current) syncFromCloud(uid); }, 250);
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'events', filter: `user_id=eq.${uid}` }, () => {
          clearTimeout(rtTimer);
          rtTimer = setTimeout(() => syncFromCloud(uid), 250);
        })
        .subscribe();
    };

    sb.auth.getSession().then(({ data }) => applySession(data.session));
    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => applySession(session));

    const onOnlineOrFocus = () => {
      const uid = userRef.current?.id;
      if (uid) flushPending(uid).then(() => syncFromCloud(uid));
    };
    const onHidden = () => {
      if (document.visibilityState === 'hidden') keepaliveFlush(tokenRef.current, userRef.current?.id ?? null);
    };
    const onPageHide = () => keepaliveFlush(tokenRef.current, userRef.current?.id ?? null);

    addEventListener('online', onOnlineOrFocus);
    addEventListener('focus', onOnlineOrFocus);
    document.addEventListener('visibilitychange', onHidden);
    addEventListener('pagehide', onPageHide);

    return () => {
      active = false;
      clearTimeout(rtTimer);
      sub.subscription.unsubscribe();
      if (channel) sb.removeChannel(channel);
      removeEventListener('online', onOnlineOrFocus);
      removeEventListener('focus', onOnlineOrFocus);
      document.removeEventListener('visibilitychange', onHidden);
      removeEventListener('pagehide', onPageHide);
    };
  }, [flushPending, refresh, syncFromCloud]);

  // clock: the calendar and "today" roll over to the new day/month by themselves
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(id); }, []);

  const persistProgress = (prev: Progress, next: Progress) => {
    if (HAS_SUPABASE_CLIENT) {
      const uid = userRef.current?.id;
      if (!uid) {
        saveLocalProgress(next);
        setSyncState('signed_out');
        return;
      }
      saveLocalProgress(next, uid);
      const delta = diffProgress(prev, next, SEED);
      const mergedOps = mergePendingOps(loadPendingOps(uid), delta);
      savePendingOps(uid, mergedOps);
      updatePendingBadge(uid);
      if (hasPendingOps(mergedOps)) flushPending(uid);
      return;
    }
    if (STATIC_MODE) {
      saveLocalProgress(next);
      setStorage('this browser');
      return;
    }
    apiDirtyRef.current = true;
    setSyncState('syncing');
    setSyncError('');
    j('/api/progress', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progress: next }),
      keepalive: true,
    })
      .then(() => { apiDirtyRef.current = false; setSyncState('saved'); })
      .catch((err: any) => { apiDirtyRef.current = false; setSyncState('error'); setSyncError(err?.message || 'Save failed'); });
  };

  const commitProgress = (next: Progress) => {
    const prev = sRef.current;
    sRef.current = next;
    setS(next);
    persistProgress(prev, next);
  };

  const setStatus = (t: Task, v: number) => {
    let next = setTaskStatus(sRef.current, t, v);
    if (v === 2) next = markActive(next, ymd(new Date()));
    commitProgress(next);
    if (v === 2) setPulse({ id: t.id, n: Date.now() });
  };
  const boom = (x: number, y: number, c: string) => { for (let i = 0; i < 20; i++) { const d = document.createElement('i'); d.className = 'cf'; d.style.cssText = `left:${x}px;top:${y}px;background:${i % 3 ? c : '#fff'}`; document.body.appendChild(d); const a = Math.random() * 6.28, r = 40 + Math.random() * 80; d.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 50}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }], { duration: 800 + Math.random() * 400, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => d.remove(); } };
  const toggleCal = (key: string, at?: { x: number; y: number; c: string }) => {
    const r = cycleCalendarStatus(sRef.current, key), { status, completed } = r, next = status === 2 ? markActive(r.next, ymd(new Date())) : r.next;
    commitProgress(next);
    if (completed.length) setPulse({ id: completed[0], n: Date.now() });
    if (status === 2 && at) boom(at.x, at.y, at.c);
  };

  // ── calendar mutations (used by the UI and by the voice agent) ──
  const updateLocalEvents = (next: Ev[], uid?: string) => {
    eRef.current = next;
    setEvents(next);
    saveLocalEvents(next, uid);
  };

  const addEvent = async (e: Omit<Ev, 'id'>) => {
    if (HAS_SUPABASE_CLIENT) {
      const uid = userRef.current?.id;
      if (!uid) {
        const ev = { ...e, id: localEventId() };
        updateLocalEvents([...eRef.current, ev]);
        return ev;
      }
      setSyncState('syncing');
      try {
        const ev = await createCloudEvent(uid, e);
        updateLocalEvents([...eRef.current, ev], uid);
        setSyncState('saved');
        return ev;
      } catch (err: any) {
        setSyncState('error');
        setSyncError(err?.message || 'Could not add event');
        throw err;
      }
    }
    if (STATIC_MODE) {
      const ev = { ...e, id: localEventId() };
      updateLocalEvents([...eRef.current, ev]);
      setStorage('this browser');
      return ev;
    }
    const ev: Ev = await j('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(e) });
    updateLocalEvents([...eRef.current, ev]);
    return ev;
  };
  const removeEvent = async (id: string) => {
    if (sRef.current[eventKey(id)] !== undefined) {
      const next = { ...sRef.current };
      delete next[eventKey(id)];
      commitProgress(next);
    }
    if (HAS_SUPABASE_CLIENT) {
      const uid = userRef.current?.id;
      if (!uid) { updateLocalEvents(eRef.current.filter(x => x.id !== id)); return; }
      setSyncState('syncing');
      try {
        await deleteCloudEvent(uid, id);
        updateLocalEvents(eRef.current.filter(x => x.id !== id), uid);
        setSyncState('saved');
      } catch (err: any) {
        setSyncState('error');
        setSyncError(err?.message || 'Could not remove event');
        throw err;
      }
      return;
    }
    if (STATIC_MODE) { updateLocalEvents(eRef.current.filter(x => x.id !== id)); return; }
    await j('/api/events?id=' + encodeURIComponent(id), { method: 'DELETE' });
    updateLocalEvents(eRef.current.filter(x => x.id !== id));
  };
  const patchEvent = async (id: string, p: Partial<Ev>) => {
    if (HAS_SUPABASE_CLIENT) {
      const uid = userRef.current?.id;
      if (!uid) {
        const ev = eRef.current.find(x => x.id === id);
        if (!ev) throw new Error(`Event ${id} was not found`);
        const updated = { ...ev, ...p };
        updateLocalEvents(eRef.current.map(x => x.id === id ? updated : x));
        return updated;
      }
      setSyncState('syncing');
      try {
        const ev = await updateCloudEvent(uid, id, p);
        updateLocalEvents(eRef.current.map(x => (x.id === id ? ev : x)), uid);
        setSyncState('saved');
        return ev;
      } catch (err: any) {
        setSyncState('error');
        setSyncError(err?.message || 'Could not update event');
        throw err;
      }
    }
    if (STATIC_MODE) {
      const ev = eRef.current.find(x => x.id === id);
      if (!ev) throw new Error(`Event ${id} was not found`);
      const updated = { ...ev, ...p };
      updateLocalEvents(eRef.current.map(x => x.id === id ? updated : x));
      return updated;
    }
    const ev: Ev = await j('/api/events?id=' + encodeURIComponent(id), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) });
    updateLocalEvents(eRef.current.map(x => (x.id === id ? ev : x)));
    return ev;
  };

  const importJsonBackup = async (raw: string) => {
    const uid = userRef.current?.id;
    if (!uid) throw new Error('Sign in first');
    const parsed = JSON.parse(raw) as { events?: unknown[]; progress?: Record<string, unknown> };
    const upserts: Record<string, number> = {};
    if (parsed.progress && typeof parsed.progress === 'object') {
      for (const [k, v] of Object.entries(parsed.progress)) {
        if (v === 0 || v === 1 || v === 2) upserts[k] = v;
      }
    }
    let importedEvents = 0;
    if (Array.isArray(parsed.events)) {
      for (const item of ownEvents(parsed.events as Ev[])) {
        if (!item?.title || !/^\d{4}-\d{2}-\d{2}$/.test(String(item.date || ''))) continue;
        const created = await createCloudEvent(uid, {
          title: String(item.title).slice(0, 120),
          date: String(item.date),
          time: String(item.time || ''),
          minutes: Number(item.minutes) || 0,
          track: String(item.track || ''),
          note: String(item.note || ''),
        });
        if (item.id && upserts[eventKey(item.id)] !== undefined) {
          upserts[eventKey(created.id)] = upserts[eventKey(item.id)];
          delete upserts[eventKey(item.id)];
        }
        importedEvents += 1;
      }
    }
    const progressCount = Object.keys(upserts).length;
    if (progressCount > 0) {
      await flushCloudOps(uid, { upserts, deletes: [] });
    }
    await syncFromCloud(uid);
    return { progressCount, eventCount: importedEvents };
  };

  const exportJsonBackup = () => {
    const blob = new Blob([JSON.stringify({ events: eRef.current, progress: sRef.current }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `atlas-backup-${ymd(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const findEvents = (a: any) => {
    const list = eRef.current;
    if (a.id) return list.filter(e => e.id === a.id);
    const q = String(a.title || '').toLowerCase();
    return list.filter(e => (!q || e.title.toLowerCase().includes(q)) && (!a.date || e.date === a.date));
  };
  const runTool = useCallback(async (name: string, a: any) => {
    switch (name) {
      case 'add_event': { const ev = await addEvent({ title: a.title, date: a.date, time: a.time || '', minutes: a.minutes || 0, track: a.track || '' }); return { ok: true, event: ev, note: `Added: ${ev.title}` }; }
      case 'remove_event': { const m = findEvents(a); if (!m.length) return { ok: false, error: 'No matching event' }; if (m.length > 1) return { ok: false, error: 'Several matches, ask which one', matches: m.map(e => ({ id: e.id, title: e.title, date: e.date, time: e.time })) }; await removeEvent(m[0].id); return { ok: true, removed: m[0].title, note: `Removed: ${m[0].title}` }; }
      case 'update_event': {
        const m = findEvents(a); if (!m.length) return { ok: false, error: 'No matching event' };
        if (m.length > 1) return { ok: false, error: 'Several matches, ask which one', matches: m.map(e => ({ id: e.id, title: e.title, date: e.date, time: e.time })) };
        const p: Partial<Ev> = {}; if (a.new_title) p.title = a.new_title; if (a.new_date) p.date = a.new_date; if (a.new_time !== undefined) p.time = a.new_time; if (a.new_minutes !== undefined) p.minutes = a.new_minutes;
        const ev = await patchEvent(m[0].id, p); return { ok: true, event: ev, note: `Updated: ${ev.title}` };
      }
      case 'list_events': { const out: unknown[] = []; for (let d = parseDay(a.from), end = parseDay(a.to), n = 0; d <= end && n < 62; d.setDate(d.getDate() + 1), n++) { const ds = ymd(d); itemsFor(ds, eRef.current).forEach(i => out.push({ date: ds, time: i.time, title: i.t, kind: i.s })); } return { ok: true, items: out }; }
      case 'set_task_status': { const q = String(a.title).toLowerCase(), t = TASKS.find(x => x.title.toLowerCase().includes(q)); if (!t) return { ok: false, error: 'task not found' }; const v = ({ not_started: 0, in_progress: 1, done: 2 } as Record<string, number>)[a.status] ?? 0; setStatus(t, v); return { ok: true, task: t.title, note: `${t.title} → ${String(a.status).replace('_', ' ')}` }; }
      case 'get_overview': return { ok: true, ...buildContext(sRef.current, nRef.current, eRef.current) };
    }
    return { ok: false, error: 'unknown tool' };
  }, []); // eslint-disable-line
  const getContext = useCallback(() => buildContext(sRef.current, nRef.current, eRef.current), []);

  // ── derived ──
  const nc = nextClass(now), month = Math.max(1, (now.getFullYear() - 2026) * 12 + now.getMonth() - 7);
  const P = useMemo(() => plan(S, now), [S, now, taskSig]); // eslint-disable-line
  const switchMode = (m: Mode) => { setMode(m); if (m !== 'tracks') setSel(null); };
  const pick = (k: TrackKey) => {
    setMode('tracks');
    setSel(current => {
      const next = current === k ? null : k;
      if (next) setTimeout(() => document.getElementById('trk')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      return next;
    });
  };
  const syncLabel = !HAS_SUPABASE_CLIENT
    ? (storage || '…')
    : !user
      ? 'Sign in for Supabase sync'
      : syncState === 'syncing'
        ? 'Syncing…'
        : syncState === 'offline'
          ? `Offline (${pendingCount} queued)`
          : syncState === 'error'
            ? 'Sync error · Retry'
            : `Synced (${user.email})`;

  return (
    <>
      <header className="hero">
        <Hero3D key={taskSig} S={S} focus={mode === 'tracks' ? sel : null} pulse={pulse} />
        <div className="ovl">
          <div>
            <div className="eyebrow">Atlas · Month {month}</div>
            <div className="big"><CountUp to={overall(S)} /><small>%</small></div>
            <p className="sub">Overall progress. <b>{pct(S, 'lc')}%</b> through LangChain, <b>{pct(S, 'stan')}%</b> through Stanford.{nc && <> Next class: <b>{nc.c[1]}</b>, {whenLabel(nc.k)} at {nc.c[0]}.</>}</p>
          </div>
          <div className="lg">{(Object.keys(TR) as TrackKey[]).map(k => <button key={k} className={sel === k ? 'on' : ''} style={{ ['--c' as any]: TR[k].c }} onClick={() => pick(k)}><i />{TR[k].n.split(/[·→]/)[0].trim()} <b>{pct(S, k)}%</b></button>)}</div>
        </div>
      </header>
      <div className="bar"><div>{([['today', 'Today'], ['cal', 'Calendar'], ['tracks', 'All tracks']] as [Mode, string][]).map(([k, l]) => <button key={k} className={mode === k ? 'on' : ''} onClick={() => switchMode(k)}>{l}</button>)}</div></div>
      <main className={mode === 'cal' ? 'calendar-main' : ''}>
        {HAS_SUPABASE_CLIENT && loaded && !user && (
          <button type="button" className="brief rv a cloud-banner" onClick={() => setCloudOpen(true)}>
            <span className="mini" />
            <div><b>Sign in to sync across devices</b><span>Your progress is only saved locally in this browser until you sign in to Supabase.</span></div>
            <span className="go">Sign in →</span>
          </button>
        )}
        {!HAS_SUPABASE_CLIENT && STATIC_MODE && (
          <div className="brief rv a"><span className="mini" /><div><b>Static browser mode (Supabase not configured)</b><span>Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in GitHub Secrets/Variables to sync across devices.</span></div></div>
        )}
        {mode === 'today' && (
          <section className="sec" key="today">
            <Today S={S} events={events} onToggle={toggleCal} onTaskDone={(t, e) => { setStatus(t, 2); boom(e.clientX, e.clientY, TR[t.tr].c); }} onPick={pick}
              onBrief={STATIC_MODE ? undefined : () => { setVoiceOpen(true); setBrief(b => b + 1); }} />
          </section>
        )}
        {mode === 'cal' && <Calendar key="cal" events={events} now={now} S={S} onToggle={toggleCal} onAdd={addEvent} onRemove={removeEvent} onUpdate={patchEvent} />}
        {mode === 'tracks' && (
          <Tracks key={taskSig} S={S} now={now} selected={sel} onSelect={pick} onStatus={setStatus} />
        )}
        <div className="sync-bar">
          <span>{mode === 'tracks' ? 'Click a task status square to cycle through Not started, In progress, and Done, or drag tasks between Kanban columns.' : 'Tap a task to cycle: not started → in progress → done.'}</span>
          {HAS_SUPABASE_CLIENT ? (
            <button type="button" className={`sync-pill is-${syncState}`} onClick={() => setCloudOpen(true)}>
              <i />{syncLabel}{loaded ? '' : ' (loading)'}
            </button>
          ) : (
            <span>Storage: {syncLabel}{loaded ? '' : ' (loading)'}.</span>
          )}
        </div>
      </main>
      {HAS_SUPABASE_CLIENT && (
        <CloudModal
          open={cloudOpen}
          onClose={() => setCloudOpen(false)}
          user={user}
          syncState={syncState}
          syncError={syncError}
          pendingCount={pendingCount}
          onRetrySync={() => { if (userRef.current) flushPending(userRef.current.id).then(() => syncFromCloud(userRef.current!.id)); }}
          onImportJson={importJsonBackup}
          onExportJson={exportJsonBackup}
          onSignOut={async () => { await getSupabaseClient()?.auth.signOut(); }}
        />
      )}
      {!STATIC_MODE && !voiceOpen && <button className="agentbtn" onClick={() => setVoiceOpen(true)} aria-label="Talk to Atlas"><span className="mini" /><span className="lb">Ask Atlas</span></button>}
      {!STATIC_MODE && <VoiceAgent open={voiceOpen} onClose={() => setVoiceOpen(false)} startBrief={brief} getContext={getContext} runTool={runTool} />}
    </>
  );
}
