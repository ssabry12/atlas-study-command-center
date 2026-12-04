'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import { TASKS, TERM, TR, SCH, TrackKey } from '@/lib/data';
import { Ev, c24, mfmt, tmin, ymd } from '@/lib/logic';
import { PlanBlock, planOn } from '@/lib/plan';

/** Week / day / month calendar from Command Center.html, fed by classes, Stanford dates, the study plan, and your own events. */
const HH = 64, H0 = 7, H1 = 23;
type View = 'month' | 'week' | 'day';
type Fil = { cls: boolean; stan: boolean; plan: boolean; mine: boolean };
type CalItem = {
  k: 'cls' | 'stan' | 'plan' | 'mine';
  t: string; sub: string; detail: string; group: string;
  s: number | null; dur: number; c: string; day: string;
  eid?: string; ev?: Ev;
};
type Pop =
  | { mode: 'view'; title: string; sub: string; detail: string; date: string; s: number | null; e: number | null; c: string; x: number; y: number }
  | { mode: 'new' | 'edit'; id?: string; title: string; date: string; s: number; e: number; track: string; x: number; y: number };

const lum = (h: string) => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
const fgc = (c: string) => (lum(c) > 0.55 ? '#0b0d13' : '#fff');
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const addD = (s: string, n: number) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const wkStart = (s: string) => addD(s, -new Date(s + 'T00:00:00').getDay());
const shortName = (k: string) => (k && TR[k as TrackKey] ? TR[k as TrackKey].n.split(/[·→]/)[0].trim() : 'Personal');

function lanes(list: CalItem[]) {
  const timed = list.filter(x => x.s != null).sort((a, b) => a.s! - b.s! || b.dur - a.dur);
  const out: (CalItem & { l: number; n: number })[] = [];
  let cl: (CalItem & { l: number; n: number })[] = [], end = 0;
  const flush = () => { const n = Math.max(...cl.map(x => x.l)) + 1; cl.forEach(x => { x.n = n; out.push(x); }); cl = []; end = 0; };
  timed.forEach(x => {
    const item = { ...x, l: 0, n: 1 };
    if (cl.length && item.s! >= end) flush();
    const used = cl.filter(y => y.s! + y.dur > item.s!).map(y => y.l);
    let l = 0; while (used.includes(l)) l++;
    item.l = l; cl.push(item); end = Math.max(end, item.s! + item.dur);
  });
  if (cl.length) flush();
  return out;
}

function itemsForDay(ds: string, events: Ev[], fil: Fil): CalItem[] {
  const wd = new Date(ds + 'T00:00:00').getDay(), a: CalItem[] = [];
  if (fil.cls && wd <= 3 && ds >= TERM.start && ds <= TERM.end) SCH[wd].forEach(c => a.push({ k: 'cls', t: c[1], sub: c[2], detail: `${c[1]} — ${c[2]}. Repeats every week until ${TERM.end}.`, group: 'Classes', s: tmin(c24(c[0])), dur: 120, c: '#3b7dd8', day: ds }));
  if (fil.stan) TASKS.filter(t => t.tr === 'stan' && t.d === ds).forEach(t => a.push({ k: 'stan', t: t.title.replace(/^(Deadline|Lecture): /, ''), sub: t.due ? 'Stanford deadline' : 'Stanford lecture', detail: t.due ? 'Official Stanford deadline. The study plan treats the lectures as self-paced through 24 Jan.' : 'Original Stanford lecture date. The evening study plan reschedules the lecture content.', group: 'Stanford', s: null, dur: 0, c: t.due ? '#d9534f' : '#5b4fc7', day: ds }));
  if (fil.plan) planOn(ds).forEach((b: PlanBlock) => a.push({ k: 'plan', t: b.title, sub: shortName(b.track), detail: b.extra ? `${b.detail}\n\n${b.extra}` : b.detail, group: b.slot === 'assignment' ? 'Assignments' : b.slot === 'english' ? 'English' : shortName(b.track), s: b.start, dur: b.dur, c: TR[b.track].c, day: ds }));
  if (fil.mine) events.filter(e => e.date === ds).forEach(e => a.push({ k: 'mine', t: e.title, sub: shortName(e.track), detail: '', group: shortName(e.track), s: e.time ? tmin(e.time) : null, dur: e.minutes || 60, c: TR[e.track as TrackKey]?.c || '#8b93a8', eid: e.id, ev: e, day: ds }));
  return a;
}

export default function Calendar({ events, now, onAdd, onRemove, onUpdate }: {
  events: Ev[]; now: Date;
  onAdd: (e: Omit<Ev, 'id'>) => Promise<unknown>;
  onRemove: (id: string) => Promise<unknown>;
  onUpdate: (id: string, p: Partial<Ev>) => Promise<unknown>;
}) {
  const today = ymd(now);
  const [view, setView] = useState<View>('week');
  const [anchor, setAnchor] = useState(today);
  const [pop, setPop] = useState<Pop | null>(null);
  const [ghost, setGhost] = useState<{ d: string; top: number } | null>(null);
  const [cals, setCals] = useState(false);
  const [fil, setFil] = useState<Fil>({ cls: true, stan: true, plan: true, mine: true });
  const [chk, setChk] = useState<Record<string, boolean>>({});
  const mainRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const scRef = useRef<number | null>(null);
  const loadedChk = useRef(false);

  useLayoutEffect(() => {
    if (!loadedChk.current) { loadedChk.current = true; try { setChk(JSON.parse(localStorage.getItem('atlas_chk') || '{}')); } catch { /* keep empty */ } if (innerWidth < 980) setView('day'); }
    const g = gridRef.current;
    if (!g) return;
    if (scRef.current == null) scRef.current = Math.max(0, ((now.getHours() * 60 + now.getMinutes()) - H0 * 60 - 90) / 60 * HH);
    g.scrollTop = scRef.current;
  });

  const remember = () => { if (gridRef.current) scRef.current = gridRef.current.scrollTop; };
  const go = (d: string, v?: View) => { remember(); setAnchor(d); if (v) setView(v); setPop(null); setGhost(null); };
  const place = (ev: React.MouseEvent) => {
    const r = mainRef.current!.getBoundingClientRect();
    return { x: clamp(ev.clientX - r.left + 10, 10, Math.max(10, r.width - 340)), y: clamp(ev.clientY - r.top - 30, 56, Math.max(56, r.height - 420)) };
  };
  const toggleChk = (k: string) => setChk(p => { const n = { ...p, [k]: !p[k] }; try { localStorage.setItem('atlas_chk', JSON.stringify(n)); } catch { /* ignore */ } return n; });

  const d0 = new Date(anchor + 'T00:00:00'), y = d0.getFullYear(), mo = d0.getMonth();
  const wk = wkStart(anchor);
  const days = view === 'week' ? Array.from({ length: 7 }, (_, i) => addD(wk, i)) : [anchor];
  const dim = new Date(y, mo + 1, 0).getDate();
  const span = view === 'month' ? Array.from({ length: dim }, (_, i) => ymd(new Date(y, mo, i + 1))) : days;
  const cache = new Map<string, CalItem[]>();
  const dayItems = (ds: string) => cache.get(ds) || (cache.set(ds, itemsForDay(ds, events, fil)), cache.get(ds)!);
  const tz = -new Date().getTimezoneOffset() / 60;
  const title = view === 'day' ? d0.toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' }) : d0.toLocaleDateString('en', { month: 'long', year: 'numeric' });

  const st0 = new Date(y, mo, 1 - new Date(y, mo, 1).getDay());
  const mini = Array.from({ length: 42 }, (_, i) => { const c = new Date(st0); c.setDate(st0.getDate() + i); return c; });
  const todayItems = itemsForDay(today, events, fil).sort((a, b) => (a.s ?? 1e4) - (b.s ?? 1e4)).slice(0, 6);
  const totals = new Map<string, { m: number; c: string }>();
  span.forEach(ds => dayItems(ds).forEach(x => { if (x.s != null && x.dur) { const g = totals.get(x.group) || { m: 0, c: x.c }; g.m += x.dur; totals.set(x.group, g); } }));
  const bars = [...totals.entries()].sort((a, b) => b[1].m - a[1].m).slice(0, 4);
  const maxBar = bars.length ? bars[0][1].m : 1;
  const shift = (n: number) => go(view === 'week' ? addD(anchor, 7 * n) : view === 'day' ? addD(anchor, n) : ymd(new Date(y, mo + n, 1)));

  const openItem = (ev: React.MouseEvent, x: CalItem) => {
    ev.stopPropagation(); remember();
    const p = place(ev);
    if (x.k === 'mine' && x.ev) {
      const s = x.ev.time ? tmin(x.ev.time) : 9 * 60;
      setPop({ mode: 'edit', id: x.eid, title: x.ev.title, date: x.ev.date, s, e: s + (x.ev.minutes || 60), track: x.ev.track || '', ...p });
    } else setPop({ mode: 'view', title: x.t, sub: x.sub, detail: x.detail, date: x.day, s: x.s, e: x.s != null ? x.s + x.dur : null, c: x.c, ...p });
    setGhost(null);
  };

  const save = async () => {
    if (!pop || pop.mode === 'view') return;
    const titleText = pop.title.trim();
    if (!titleText) return;
    const minutes = Math.max(15, pop.e - pop.s);
    const body = { title: titleText, date: pop.date, time: mfmt(pop.s), minutes, track: pop.track };
    remember();
    if (pop.mode === 'new') await onAdd(body); else if (pop.id) await onUpdate(pop.id, body);
    setPop(null); setGhost(null);
  };

  const cols = `repeat(${days.length}, 1fr)`;
  const nowM = now.getHours() * 60 + now.getMinutes();
  const tags = ['', ...(Object.keys(TR) as TrackKey[])];

  return (
    <section className="sec rv a">
      <div className="c2">
        <aside className="c2s">
          <div className="c2c">
            <div className="mh"><b style={{ fontWeight: 500 }}>{d0.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</b>
              <div><button className="cb" aria-label="Previous month" onClick={() => go(ymd(new Date(y, mo - 1, Math.min(d0.getDate(), 28))))}>‹</button><button className="cb" aria-label="Next month" onClick={() => go(ymd(new Date(y, mo + 1, Math.min(d0.getDate(), 28))))}>›</button></div>
            </div>
            <div className="mg">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x, i) => <div key={x + i} className="w">{x}</div>)}
              {mini.map(c => {
                const ds = ymd(c), inW = view === 'week' ? wkStart(ds) === wk : view === 'day' ? ds === anchor : false;
                const s = inW && (view === 'day' || c.getDay() === 0), e = inW && (view === 'day' || c.getDay() === 6);
                return <button key={ds + c.getMonth()} className={`${c.getMonth() !== mo ? 'o' : ''} ${inW ? 'b' : ''} ${s ? 's' : ''} ${e ? 'e' : ''} ${ds === today ? 't' : ''} ${s || e ? 'x' : ''}`} onClick={() => go(ds, view === 'month' ? 'day' : undefined)}><i>{c.getDate()}</i></button>;
              })}
            </div>
          </div>
          <div className="c2c">
            <h4>Upcoming events today<button onClick={() => go(today, 'day')}>View all</button></h4>
            {todayItems.length ? todayItems.map(x => {
              const k = `${x.day}|${x.t}|${x.s}`;
              return <div key={k} className={`up ${chk[k] ? 'dn' : ''}`}><button className={`bx ${chk[k] ? 'on' : ''}`} aria-label="Done" onClick={() => toggleChk(k)}>{chk[k] ? '✓' : ''}</button><span className="nm">{x.t}</span><span className="tm">{x.s != null ? `${mfmt(x.s)} – ${mfmt(x.s + x.dur)}` : 'All day'}</span></div>;
            }) : <div className="up" style={{ color: 'var(--mut)' }}>Nothing today</div>}
          </div>
          <div className="c2c">
            <h4>Time breakdown<span style={{ color: 'var(--mut)', fontSize: 11, fontWeight: 400 }}>{view === 'month' ? 'this month' : view === 'week' ? 'this week' : 'this day'}</span></h4>
            {bars.length ? bars.map(([k, v]) => <div key={k} className="bk"><span>{k.length > 9 ? k.slice(0, 8) + '…' : k}</span><i style={{ ['--c' as string]: v.c, width: Math.max(8, v.m / maxBar * 100) + '%' }} /><b>{(v.m / 60).toFixed(1)}h</b></div>) : <div className="bk">No timed events</div>}
          </div>
          <div className="c2c">
            <h4>My calendars<button className="cb" aria-label="Toggle calendars" style={{ fontSize: 12 }} onClick={() => setCals(v => !v)}>{cals ? '⌃' : '⌄'}</button></h4>
            {cals && <div className="mcal">{([['cls', 'Classes', '#3b7dd8'], ['stan', 'Stanford', '#d9534f'], ['plan', 'Study plan', '#22d3ee'], ['mine', 'My events', '#34d399']] as const).map(([k, l, c]) => <label key={k}><input type="checkbox" checked={fil[k]} onChange={e => setFil(p => ({ ...p, [k]: e.target.checked }))} /><i style={{ background: c }} />{l}</label>)}</div>}
          </div>
        </aside>
        <div className={`c2m ${view === 'week' ? 'week' : ''}`} ref={mainRef}>
          <div className="c2t">
            <div className="l"><h2>{title}</h2><div><button className="cb" aria-label="Previous" onClick={() => shift(-1)}>‹</button><button className="cb" aria-label="Next" onClick={() => shift(1)}>›</button></div><button className="ib" onClick={() => go(today)}>Today</button></div>
            <div className="seg">{(['month', 'week', 'day'] as View[]).map(v => <button key={v} className={view === v ? 'on' : ''} onClick={() => { remember(); setView(v); setPop(null); setGhost(null); }}>{v[0].toUpperCase() + v.slice(1)}</button>)}</div>
          </div>
          {view === 'month' ? (
            <div className="mm">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="mw">{d}</div>)}
              {Array.from({ length: new Date(y, mo, 1).getDay() }, (_, i) => <div key={'e' + i} className="mc e" />)}
              {span.map((ds, i) => {
                const L = dayItems(ds);
                return <button key={ds} className={`mc ${ds === today ? 'td' : ''}`} onClick={() => go(ds, 'day')}><span>{i + 1}</span>{L.slice(0, 3).map((x, k) => <i key={k} style={{ background: x.c, color: fgc(x.c) }}>{x.t}</i>)}{L.length > 3 && <em>+{L.length - 3} more</em>}</button>;
              })}
            </div>
          ) : (
            <>
              <div className="chrow"><span className="gmt">GMT {tz >= 0 ? '+' : ''}{tz}</span><div className="dcs" style={{ gridTemplateColumns: cols }}>{days.map(ds => { const d = new Date(ds + 'T00:00:00'); return <button key={ds} className={`dc ${ds === anchor ? 'on' : ''} ${ds === today ? 'td' : ''}`} onClick={() => go(ds)}>{d.toLocaleDateString('en', { weekday: 'short' })} {d.getDate()}</button>; })}</div></div>
              {days.some(ds => dayItems(ds).some(x => x.s == null)) && (
                <div className="ad"><span /><div style={{ gridTemplateColumns: cols }}>{days.map(ds => <div key={ds}>{dayItems(ds).filter(x => x.s == null).map(x => <i key={x.t} style={{ background: x.c, color: fgc(x.c), cursor: 'pointer' }} onClick={ev => openItem(ev, x)}>{x.t}</i>)}</div>)}</div></div>
              )}
              <div className="c2g" ref={gridRef} onScroll={remember}>
                <div className="c2h">{Array.from({ length: H1 - H0 }, (_, i) => <span key={i} style={{ top: i * HH }}>{String(H0 + i).padStart(2, '0')}:00</span>)}</div>
                <div className="c2cols" style={{ gridTemplateColumns: cols }}>
                  {days.map(ds => (
                    <div key={ds} className="c2col" onClick={ev => {
                      if ((ev.target as HTMLElement).closest('button')) return;
                      const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
                      const m = H0 * 60 + Math.floor((ev.clientY - r.top) / HH * 2) * 30;
                      remember();
                      setGhost({ d: ds, top: (m - H0 * 60) / 60 * HH - HH / 2 });
                      setPop({ mode: 'new', title: '', date: ds, s: m, e: m + 60, track: '', ...place(ev) });
                    }}>
                      {lanes(dayItems(ds)).map((x, k) => (
                        <button key={x.eid || x.t + x.s} className="ev2" style={{ top: Math.max(0, (x.s! - H0 * 60) / 60 * HH), height: Math.max(28, x.dur / 60 * HH - 2), left: `calc(${x.l / x.n * 100}% + 1px)`, width: `calc(${100 / x.n}% - 3px)`, background: x.c, color: fgc(x.c), animationDelay: k * 40 + 'ms' }} onClick={ev => openItem(ev, x)}>
                          <b>{x.t}</b><span>{mfmt(x.s!)} – {mfmt(x.s! + x.dur)}</span>
                        </button>
                      ))}
                      {ds === today && nowM >= H0 * 60 && nowM < H1 * 60 && <div className="nl" style={{ top: (nowM - H0 * 60) / 60 * HH }} />}
                      {ghost && ghost.d === ds && <div className="pl" style={{ top: ghost.top + HH / 2 }}>+</div>}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
          {pop && <div className="c2bg" onClick={() => { setPop(null); setGhost(null); }} />}
          {pop && (
            <div className="c2p" style={{ left: pop.x, top: pop.y }}>
              {pop.mode === 'view' ? (
                <>
                  <div className="hd"><b className="tt2" style={{ padding: '4px 0' }}>{pop.title}</b></div>
                  <div className="sub">{pop.sub}</div>
                  <div className="ro">📅 {new Date(pop.date + 'T00:00:00').toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
                  {pop.s != null && pop.e != null && <div className="ro">🕐 {mfmt(pop.s)} – {mfmt(pop.e)}</div>}
                  {pop.detail && <p className="detail" dir="auto">{pop.detail}</p>}
                  <button className="sv" onClick={() => { setPop(null); setGhost(null); }}>Close</button>
                </>
              ) : (
                <>
                  <div className="hd"><input className="tt2" value={pop.title} placeholder="Event title" maxLength={80} autoFocus={pop.mode === 'new'} onChange={e => setPop({ ...pop, title: e.target.value })} /></div>
                  <div className="rw"><input type="date" value={pop.date} onChange={e => setPop({ ...pop, date: e.target.value })} /></div>
                  <div className="rw"><input type="time" value={mfmt(pop.s)} onChange={e => setPop({ ...pop, s: tmin(e.target.value || '09:00') })} /><input type="time" value={mfmt(pop.e)} onChange={e => setPop({ ...pop, e: tmin(e.target.value || '10:00') })} /></div>
                  <div className="tg">{tags.map(k => <button key={k || 'personal'} className={pop.track === k ? 'on' : ''} style={{ ['--c' as string]: k ? TR[k as TrackKey].c : '#6b7280' }} onClick={() => setPop({ ...pop, track: k })}>{shortName(k)}</button>)}</div>
                  <button className="sv" onClick={save}>{pop.mode === 'new' ? 'Add to calendar' : 'Save changes'}</button>
                  {pop.mode === 'edit' && pop.id && <button className="dl2" onClick={async () => { const id = pop.id!; setPop(null); await onRemove(id); }}>Delete event</button>}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
