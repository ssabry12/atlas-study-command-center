'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Hero3D from './Hero3D';
import Calendar from './Calendar';
import Today from './Today';
import Tracks from './Tracks';
import VoiceAgent from './VoiceAgent';
import { SEED, TASKS, TR, Task, TrackKey, setCalendarTasks } from '@/lib/data';
import { eventKey, markActive, toggleDone } from '@/lib/done';
import { Ev, Progress, buildContext, itemsFor, nextClass, overall, parseDay, pct, plan, whenLabel, ymd } from '@/lib/logic';

type Mode = 'today' | 'cal' | 'tracks';
const j = async (url: string, init?: RequestInit) => { const r = await fetch(url, init); const b = await r.json().catch(() => ({})); if (!r.ok) throw new Error(b.error || r.statusText); return b; };
const STATIC_MODE = process.env.NEXT_PUBLIC_STATIC_MODE === 'true';
const PROGRESS_KEY = 'atlas_progress_v1';
const EVENTS_KEY = 'atlas_events_v1';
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
  const saveT = useRef<ReturnType<typeof setTimeout>>();
  const sRef = useRef(S), eRef = useRef(events), nRef = useRef(now);
  sRef.current = S; eRef.current = events; nRef.current = now;
  setCalendarTasks(events);
  const taskSig = events.filter(e => e.track in TR).map(e => e.id).join(',');

  // ── load + keep fresh (so changes from other devices / voice show up) ──
  const refresh = useCallback(async () => {
    if (STATIC_MODE) {
      try {
        const savedProgress = localStorage.getItem(PROGRESS_KEY);
        const savedEvents = localStorage.getItem(EVENTS_KEY);
        const progress: unknown = savedProgress ? JSON.parse(savedProgress) : SEED;
        const storedEvents: unknown = savedEvents ? JSON.parse(savedEvents) : [];
        setS(progress && typeof progress === 'object' && !Array.isArray(progress) ? { ...SEED, ...progress as Progress } : SEED);
        setEvents(Array.isArray(storedEvents) ? ownEvents(storedEvents as Ev[]) : []);
        setStorage('this browser');
      } catch (error) {
        console.error('Could not load saved browser data', error);
        setStorage('browser storage error');
      }
      setLoaded(true);
      return;
    }
    try {
      const [p, e] = await Promise.all([j('/api/progress'), j('/api/events')]);
      setStorage(p.storage); setEvents(ownEvents(e));
      if (p.progress) setS(prev => (JSON.stringify(prev) === JSON.stringify(p.progress) ? prev : { ...SEED, ...p.progress }));
      else j('/api/progress', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ progress: SEED }) }).catch(() => {});
      setLoaded(true);
    } catch { setLoaded(true); }
  }, []);
  useEffect(() => {
    refresh();
    const f = () => refresh();
    addEventListener('focus', f);
    if (STATIC_MODE) return () => removeEventListener('focus', f);
    const id = setInterval(refresh, 20000);
    return () => { clearInterval(id); removeEventListener('focus', f); };
  }, [refresh]);
  // clock: the calendar and "today" roll over to the new day/month by themselves
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(id); }, []);

  const persist = (next: Progress) => {
    if (STATIC_MODE) {
      try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(next)); setStorage('this browser'); }
      catch (error) { console.error('Could not save browser progress', error); setStorage('browser save error'); }
      return;
    }
    clearTimeout(saveT.current);
    saveT.current = setTimeout(() => j('/api/progress', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ progress: next }) }).catch(() => {}), 500);
  };
  const setStatus = (t: Task, v: number) => { let next: Progress = { ...sRef.current, [t.id]: v }; if (v === 2) next = markActive(next, ymd(new Date())); setS(next); persist(next); if (v === 2) setPulse({ id: t.id, n: Date.now() }); };
  const boom = (x: number, y: number, c: string) => { for (let i = 0; i < 20; i++) { const d = document.createElement('i'); d.className = 'cf'; d.style.cssText = `left:${x}px;top:${y}px;background:${i % 3 ? c : '#fff'}`; document.body.appendChild(d); const a = Math.random() * 6.28, r = 40 + Math.random() * 80; d.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 50}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }], { duration: 800 + Math.random() * 400, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => d.remove(); } };
  const toggleCal = (key: string, at?: { x: number; y: number; c: string }) => {
    const r = toggleDone(sRef.current, key), { done, completed } = r, next = done ? markActive(r.next, ymd(new Date())) : r.next;
    setS(next); persist(next);
    if (completed.length) setPulse({ id: completed[0], n: Date.now() });
    if (done && at) boom(at.x, at.y, at.c);
  };
  // ── calendar mutations (used by the UI and by the voice agent) ──
  const updateEvents = (next: Ev[]) => {
    if (STATIC_MODE) {
      try { localStorage.setItem(EVENTS_KEY, JSON.stringify(next)); setStorage('this browser'); }
      catch (error) { console.error('Could not save browser events', error); setStorage('browser save error'); }
    }
    setEvents(next);
  };
  const addEvent = async (e: Omit<Ev, 'id'>) => {
    if (STATIC_MODE) {
      const ev = { ...e, id: localEventId() };
      updateEvents([...eRef.current, ev]);
      return ev;
    }
    const ev: Ev = await j('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(e) });
    setEvents(a => [...a, ev]);
    return ev;
  };
  const removeEvent = async (id: string) => {
    if (sRef.current[eventKey(id)] !== undefined) { const next = { ...sRef.current }; delete next[eventKey(id)]; setS(next); persist(next); }
    if (STATIC_MODE) { updateEvents(eRef.current.filter(x => x.id !== id)); return; }
    await j('/api/events?id=' + encodeURIComponent(id), { method: 'DELETE' });
    setEvents(a => a.filter(x => x.id !== id));
  };
  const patchEvent = async (id: string, p: Partial<Ev>) => {
    if (STATIC_MODE) {
      const ev = eRef.current.find(x => x.id === id);
      if (!ev) throw new Error(`Event ${id} was not found`);
      const updated = { ...ev, ...p };
      updateEvents(eRef.current.map(x => x.id === id ? updated : x));
      return updated;
    }
    const ev: Ev = await j('/api/events?id=' + encodeURIComponent(id), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) });
    setEvents(a => a.map(x => (x.id === id ? ev : x)));
    return ev;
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
  const stag = (i: number) => ({ className: 'rv a', style: { animationDelay: Math.min(i, 8) * 60 + 'ms' } });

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
        {mode === 'today' && (
          <section className="sec" key="today">
            {STATIC_MODE && <div className="brief rv a"><span className="mini" /><div><b>Static GitHub Pages version</b><span>Progress and events are saved in this browser only. Voice assistant requires a server.</span></div></div>}
            <Today S={S} events={events} onToggle={toggleCal} onTaskDone={(t, e) => { setStatus(t, 2); boom(e.clientX, e.clientY, TR[t.tr].c); }} onPick={pick}
              onBrief={STATIC_MODE ? undefined : () => { setVoiceOpen(true); setBrief(b => b + 1); }} />
          </section>
        )}
        {mode === 'cal' && <Calendar key="cal" events={events} now={now} S={S} onToggle={toggleCal} onAdd={addEvent} onRemove={removeEvent} onUpdate={patchEvent} />}
        {mode === 'tracks' && (
          <Tracks key={taskSig} S={S} now={now} selected={sel} onSelect={pick} onStatus={setStatus} />
        )}
        <p className="hint">{mode === 'tracks' ? 'Click a task status square to cycle through Not started, In progress, and Done, or drag tasks between Kanban columns.' : 'Tap a task to cycle: not started → in progress → done.'} Storage: {storage || '…'}{loaded ? '' : ' (loading)'}.</p>
      </main>
      {!STATIC_MODE && !voiceOpen && <button className="agentbtn" onClick={() => setVoiceOpen(true)} aria-label="Talk to Atlas"><span className="mini" /><span className="lb">Ask Atlas</span></button>}
      {!STATIC_MODE && <VoiceAgent open={voiceOpen} onClose={() => setVoiceOpen(false)} startBrief={brief} getContext={getContext} runTool={runTool} />}
    </>
  );
}
