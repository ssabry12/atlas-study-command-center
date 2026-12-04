'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Hero3D from './Hero3D';
import Calendar from './Calendar';
import VoiceAgent from './VoiceAgent';
import { G_OPEN, SEED, TASKS, TR, Task, TrackKey } from '@/lib/data';
import { Ev, Progress, buildContext, daysUntil, itemsFor, leftLabel, nextClass, nextTask, overall, parseDay, pct, plan, val, whenLabel, ymd } from '@/lib/logic';

type Mode = 'today' | 'cal' | 'tracks';
const j = async (url: string, init?: RequestInit) => { const r = await fetch(url, init); const b = await r.json().catch(() => ({})); if (!r.ok) throw new Error(b.error || r.statusText); return b; };
const STATIC_MODE = process.env.NEXT_PUBLIC_STATIC_MODE === 'true';
const PROGRESS_KEY = 'atlas_progress_v1';
const EVENTS_KEY = 'atlas_events_v1';
const localEventId = () => typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0); const from = useRef(0);
  useEffect(() => { const s = performance.now(), f = from.current; let id = 0; const st = (t: number) => { const p = Math.min(1, (t - s) / 1000); setN(Math.round(f + (to - f) * (1 - Math.pow(1 - p, 3)))); if (p < 1) id = requestAnimationFrame(st); else from.current = to; }; id = requestAnimationFrame(st); return () => cancelAnimationFrame(id); }, [to]);
  return <>{n}</>;
}

function Row({ t, S, onCycle, label, now }: { t: Task; S: Progress; onCycle: (t: Task, e: React.MouseEvent) => void; label?: string; now: Date }) {
  const v = val(S, t), late = t.due && v < 2 && t.d && daysUntil(t.d, now) <= 3;
  return (
    <button className={`row s${v}`} style={{ ['--c' as any]: TR[t.tr].c }} onClick={e => onCycle(t, e)}>
      <span className="ck">{v === 2 ? '✓' : ''}</span><span className="tt">{label ?? t.title}{t.note ? <small className="tn">{t.note}</small> : null}</span>
      {t.d && <span className={'tag' + (late ? ' w' : '')}>{t.d.slice(5)}</span>}
    </button>
  );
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
  const [openG, setOpenG] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);
  const [storage, setStorage] = useState('');
  const saveT = useRef<ReturnType<typeof setTimeout>>();
  const sRef = useRef(S), eRef = useRef(events), nRef = useRef(now);
  sRef.current = S; eRef.current = events; nRef.current = now;

  // ── load + keep fresh (so changes from other devices / voice show up) ──
  const refresh = useCallback(async () => {
    if (STATIC_MODE) {
      try {
        const savedProgress = localStorage.getItem(PROGRESS_KEY);
        const savedEvents = localStorage.getItem(EVENTS_KEY);
        const progress: unknown = savedProgress ? JSON.parse(savedProgress) : SEED;
        const storedEvents: unknown = savedEvents ? JSON.parse(savedEvents) : [];
        setS(progress && typeof progress === 'object' && !Array.isArray(progress) ? { ...SEED, ...progress as Progress } : SEED);
        setEvents(Array.isArray(storedEvents) ? storedEvents as Ev[] : []);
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
      setStorage(p.storage); setEvents(e);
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
  const setStatus = (t: Task, v: number) => { const next = { ...sRef.current, [t.id]: v }; setS(next); persist(next); if (v === 2) setPulse({ id: t.id, n: Date.now() }); };
  const boom = (x: number, y: number, c: string) => { for (let i = 0; i < 20; i++) { const d = document.createElement('i'); d.className = 'cf'; d.style.cssText = `left:${x}px;top:${y}px;background:${i % 3 ? c : '#fff'}`; document.body.appendChild(d); const a = Math.random() * 6.28, r = 40 + Math.random() * 80; d.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 50}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }], { duration: 800 + Math.random() * 400, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => d.remove(); } };
  const cycle = (t: Task, e: React.MouseEvent) => { const v = (val(sRef.current, t) + 1) % 3; setStatus(t, v); if (v === 2) boom(e.clientX, e.clientY, TR[t.tr].c); };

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
  const P = useMemo(() => plan(S, now), [S, now]);
  const switchMode = (m: Mode) => { setMode(m); if (m !== 'tracks') setSel(null); };
  const pick = (k: TrackKey) => { setMode('tracks'); setSel(s => (s === k ? null : k)); setTimeout(() => document.getElementById('trk')?.scrollIntoView({ behavior: 'smooth' }), 80); };
  const stag = (i: number) => ({ className: 'rv a', style: { animationDelay: Math.min(i, 8) * 60 + 'ms' } });
  const groupsOf = (a: Task[]) => [...new Set(a.map(t => t.g))] as string[];

  const Acc = ({ tr }: { tr: TrackKey }) => {
    const a = TASKS.filter(t => t.tr === tr), gs = groupsOf(a), first = Math.max(0, gs.findIndex(g => a.some(t => t.g === g && val(S, t) < 2)));
    return <>{gs.map((g, i) => { const b = a.filter(t => t.g === g), d = b.filter(t => val(S, t) === 2).length;
      return (
        <details key={g} className="rv a" open={openG[g] ?? i === first} onToggle={e => { const o = (e.target as HTMLDetailsElement).open; setOpenG(p => (p[g] === o ? p : { ...p, [g]: o })); }}>
          <summary><span>{g}</span><span className="c">{d}/{b.length}</span><span className="pb" style={{ ['--c' as any]: TR[tr].c }}><b style={{ width: Math.round((d / b.length) * 100) + '%' }} /></span><span className="ch">›</span></summary>
          <div className="rows">{b.map(t => <Row key={t.id} t={t} S={S} onCycle={cycle} now={now} />)}</div>
        </details>); })}</>;
  };

  const Detail = () => {
    if (!sel) return null; const a = TASKS.filter(t => t.tr === sel);
    return (
      <section className="sec" id="trk" style={{ ['--c' as any]: TR[sel].c }}>
        <div className="th rv a"><h2><i />{TR[sel].n} <span style={{ color: 'var(--mut)', fontWeight: 300 }}>{pct(S, sel)}%</span></h2><button className="close" onClick={() => setSel(null)}>Close</button></div>
        {a.length === 0 ? (
          <p className="lead">No courses added yet. Add the courses to this specialization here when you're ready.</p>
        ) : sel === 'stan' ? (
          <div className="rows tl">{[...a].sort((x, y) => (x.d! < y.d! ? -1 : 1)).map(t => { const v = val(S, t); return (
            <button key={t.id} className={`row s${v}`} style={{ ['--c' as any]: TR.stan.c }} onClick={e => cycle(t, e)}>
              <span className="dd">{t.d!.slice(5)}</span><span className="ck">{v === 2 ? '✓' : ''}</span><span className="tt">{t.title}</span>
              {t.due && v < 2 ? <span className={'tag' + (daysUntil(t.d!, now) <= 3 ? ' w' : '')}>{leftLabel(daysUntil(t.d!, now))}</span> : <span />}
            </button>); })}</div>
        ) : <Acc tr={sel} />}
      </section>
    );
  };

  const focusItems = P.pick.map(tr => {
    const t = nextTask(S, tr);
    if (tr === 'uni' && P.nc) return { tr, title: 'Prepare for ' + P.nc.c[1], sub: `${P.nc.c[2]} · ${whenLabel(P.nc.k)} at ${P.nc.c[0]}` };
    if (tr === 'stan' && P.due) return { tr, title: P.due.t.title.replace('Deadline: ', ''), sub: 'Stanford · ' + leftLabel(P.due.n) };
    return { tr, title: t ? t.title : 'Track complete', sub: TR[tr].n };
  });
  const deadlines = TASKS.filter(t => t.due && val(S, t) < 2).map(t => ({ t, n: daysUntil(t.d!, now) })).filter(x => x.n >= -7).sort((a, b) => a.n - b.n).slice(0, 4);
  const loops = TASKS.filter(t => t.g === G_OPEN && val(S, t) < 2);
  const todayItems = itemsFor(ymd(now), events);

  return (
    <>
      <header className="hero">
        <Hero3D S={S} focus={mode === 'tracks' ? sel : null} pulse={pulse} />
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
            <div {...stag(0)}><h2>Today</h2><p className="lead">Two tracks are enough. Everything else can wait.</p></div>
            {STATIC_MODE ? (
              <div {...stag(1)} className="brief rv a"><span className="mini" /><div><b>Static GitHub Pages version</b><span>Progress and events are saved in this browser only. Voice assistant requires a server.</span></div></div>
            ) : (
              <button {...stag(1)} className="brief rv a" onClick={() => { setVoiceOpen(true); setBrief(b => b + 1); }}><span className="mini" /><div><b>Morning briefing</b><span>Talk to Atlas. It plans your day from your progress, classes, deadlines and calendar.</span></div><span className="go">→</span></button>
            )}
            <div className="two">
              <div {...stag(2)}><div className="panel"><h3>Focus</h3>
                {focusItems.map((x, i) => <button key={i} className="fi" style={{ ['--c' as any]: TR[x.tr].c }} onClick={() => pick(x.tr)}><span className="num">{i + 1}</span><div><b>{x.title}</b><span>{x.sub}</span></div><span className="go">→</span></button>)}
                <p className="note"><b>Postpone:</b> {P.rest.map(r => TR[r].n).join(', ')}.</p></div></div>
              <div {...stag(3)} style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
                {todayItems.length > 0 && <div className="panel"><h3>On your calendar today</h3>{todayItems.map((x, i) => <div key={i} className="dl"><span>{x.t}</span><span className="tag">{x.time || 'All day'}</span></div>)}</div>}
                {deadlines.length > 0 && <div className="panel"><h3>Deadlines</h3>{deadlines.map(x => <div key={x.t.id} className="dl"><span>{x.t.title.replace('Deadline: ', '')}</span><span className={'tag' + (x.n <= 3 ? ' w' : '')}>{leftLabel(x.n)}</span></div>)}</div>}
                {loops.length > 0 && <div className="panel"><h3>Open loops · {loops.length}</h3><div style={{ margin: '-8px -18px -12px' }}>{loops.map(t => <Row key={t.id} t={t} S={S} onCycle={cycle} now={now} />)}</div></div>}
              </div>
            </div>
          </section>
        )}
        {mode === 'cal' && <Calendar key="cal" events={events} now={now} onAdd={addEvent} onRemove={removeEvent} onUpdate={patchEvent} />}
        {mode === 'tracks' && (
          <div key="tracks"><section className="sec"><h2 {...stag(0)}>All tracks</h2><p {...stag(0)} className="lead rv a">Seven tracks, one picture.</p>
            <div className="grid">{(Object.keys(TR) as TrackKey[]).map((k, i) => { const a = TASKS.filter(t => t.tr === k), d = a.filter(t => val(S, t) === 2).length, n = nextTask(S, k);
              return <button key={k} {...stag(i + 1)} className={`tc rv a ${sel === k ? 'sel' : ''}`} style={{ ['--c' as any]: TR[k].c, animationDelay: i * 60 + 'ms' }} onClick={() => pick(k)}>
                <div className="t"><span className="n"><i />{TR[k].n}</span><span className="p">{pct(S, k)}%</span></div>
                <div className="m">{a.length ? `${d} of ${a.length} done` : '0 courses added'} · {TR[k].d}</div><div className="pb"><b style={{ width: pct(S, k) + '%' }} /></div><div className="x">Next: <b>{n ? n.title : a.length ? 'All done' : 'Add courses when ready'}</b></div></button>; })}</div></section>
            <Detail /></div>
        )}
        <p className="hint">Tap a task to cycle: not started → in progress → done. Storage: {storage || '…'}{loaded ? '' : ' (loading)'}.</p>
      </main>
      {!STATIC_MODE && !voiceOpen && <button className="agentbtn" onClick={() => setVoiceOpen(true)} aria-label="Talk to Atlas"><span className="mini" /><span className="lb">Ask Atlas</span></button>}
      {!STATIC_MODE && <VoiceAgent open={voiceOpen} onClose={() => setVoiceOpen(false)} startBrief={brief} getContext={getContext} runTool={runTool} />}
    </>
  );
}
