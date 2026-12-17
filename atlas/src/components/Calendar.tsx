'use client';
import { createPortal } from 'react-dom';
import { useLayoutEffect, useRef, useState } from 'react';
import { TASKS, TERM, TR, SCH, TrackKey } from '@/lib/data';
import { Ev, Progress, c24, mfmt, tmin, ymd } from '@/lib/logic';
import { calendarItemStatus, linkedTasks } from '@/lib/done';
import { ALL, CalItem, Fil, itemsForDay, shortName } from '@/lib/day';
import { EXAMS } from '@/lib/exams';

/** Week / day / month calendar fed by classes, track dates, study plan, and personal events. */
const HH = 64, H0 = 0, H1 = 24;
type View = 'month' | 'week' | 'day';
type Pop =
  | { mode: 'view'; title: string; sub: string; detail: string; date: string; s: number | null; e: number | null; c: string; key: string; links: string[] }
  | { mode: 'new' | 'edit'; id?: string; title: string; date: string; s: number; e: number; track: string; allDay: boolean; note: string; key?: string };

const lum = (h: string) => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
const fgc = (c: string) => (lum(c) > 0.55 ? '#0b0d13' : '#fff');
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const addD = (s: string, n: number) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const wkStart = (s: string) => addD(s, -new Date(s + 'T00:00:00').getDay());
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const durLabel = (m: number) => (m >= 60 ? `${+(m / 60).toFixed(1)} hour${m === 60 ? '' : 's'}` : `${m} min`);
const Clock = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;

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

export default function Calendar({ events, now, S, onToggle, onAdd, onRemove, onUpdate }: {
  events: Ev[]; now: Date; S: Progress;
  onToggle: (key: string, at?: { x: number; y: number; c: string }) => void;
  onAdd: (e: Omit<Ev, 'id'>) => Promise<unknown>;
  onRemove: (id: string) => Promise<unknown>;
  onUpdate: (id: string, p: Partial<Ev>) => Promise<unknown>;
}) {
  const today = ymd(now);
  const [view, setView] = useState<View>('month');
  const [anchor, setAnchor] = useState(today);
  const [pop, setPop] = useState<Pop | null>(null);
  const [ghost, setGhost] = useState<{ d: string; top: number } | null>(null);
  const examPeriod = today >= '2026-12-17' && today <= '2027-01-20';
  const examFilters: Fil = { cls: false, stan: false, plan: false, mine: true, tracks: false, exam: true };
  const [examMode, setExamMode] = useState(examPeriod);
  const [fil, setFil] = useState<Fil>(examPeriod ? examFilters : ALL);
  const mainRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const scRef = useRef<number | null>(null);
  const loadedChk = useRef(false);

  useLayoutEffect(() => {
    if (!loadedChk.current) { loadedChk.current = true; if (innerWidth < 980) setView('day'); }
    const g = gridRef.current;
    if (!g) return;
    if (scRef.current == null) scRef.current = Math.max(0, ((now.getHours() * 60 + now.getMinutes()) - H0 * 60 - 90) / 60 * HH);
    g.scrollTop = scRef.current;
  });

  const remember = () => { if (gridRef.current) scRef.current = gridRef.current.scrollTop; };
  const go = (d: string, v?: View) => { remember(); setAnchor(d); if (v) setView(v); setPop(null); setGhost(null); };
  const statusOf = (key?: string) => key ? calendarItemStatus(S, key) : 0;
  const isDone = (key?: string) => statusOf(key) === 2;
  const nextStatusLabel = (status: number) => status === 0 ? 'Set in progress' : status === 1 ? 'Set done' : 'Set not started';
  const tick = (ev: React.MouseEvent, key: string, c: string) => { ev.stopPropagation(); remember(); onToggle(key, { x: ev.clientX, y: ev.clientY, c }); };
  const newOn = (ev: React.MouseEvent, date: string) => {
    ev.stopPropagation(); remember();
    const s = date === today ? Math.min(23 * 60, (now.getHours() + 1) * 60) : 9 * 60;
    setGhost(null); setAnchor(date);
    setPop({ mode: 'new', title: '', date, s, e: s + 60, track: '', allDay: false, note: '' });
  };
  const newEvent = (ev: React.MouseEvent) => newOn(ev, anchor);
  const close = () => { setPop(null); setGhost(null); };
  const pick = (ds: string) => { remember(); setAnchor(ds); setPop(null); setGhost(null); };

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
  const totals = new Map<string, { m: number; c: string }>();
  span.forEach(ds => dayItems(ds).forEach(x => { if (x.s != null && x.dur) { const g = totals.get(x.group) || { m: 0, c: x.c }; g.m += x.dur; totals.set(x.group, g); } }));
  const bars = [...totals.entries()].sort((a, b) => b[1].m - a[1].m).slice(0, 4);
  const maxBar = bars.length ? bars[0][1].m : 1;
  const shift = (n: number) => go(view === 'week' ? addD(anchor, 7 * n) : view === 'day' ? addD(anchor, n) : ymd(new Date(y, mo + n, 1)));
  const upcomingExam = EXAMS.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0];
  const examDays = upcomingExam ? Math.max(0, Math.ceil((new Date(upcomingExam.date + 'T00:00:00').getTime() - new Date(today + 'T00:00:00').getTime()) / 86400000)) : 0;
  const setCalendarMode = (exams: boolean) => { setExamMode(exams); setFil(exams ? examFilters : ALL); setPop(null); };

  const openItem = (ev: React.MouseEvent, x: CalItem) => {
    ev.stopPropagation(); remember();
    if (x.k === 'mine' && x.ev) {
      const s = x.ev.time ? tmin(x.ev.time) : 9 * 60;
      setPop({ mode: 'edit', id: x.eid, title: x.ev.title, date: x.ev.date, s, e: s + (x.ev.minutes || 60), track: x.ev.track || '', allDay: !x.ev.time, note: x.ev.note || '', key: x.key });
    } else setPop({ mode: 'view', title: x.t, sub: x.sub, detail: x.detail, date: x.day, s: x.s, e: x.s != null ? x.s + x.dur : null, c: x.c, key: x.key, links: linkedTasks(x.key).map(t => t.title) });
    setGhost(null);
  };

  const save = async () => {
    if (!pop || pop.mode === 'view') return;
    const titleText = pop.title.trim();
    if (!titleText) return;
    const minutes = Math.max(15, pop.e - pop.s);
    const body = { title: titleText, date: pop.date, time: pop.allDay ? '' : mfmt(pop.s), minutes: pop.allDay ? 0 : minutes, track: pop.track, note: pop.note.trim() };
    remember();
    if (pop.mode === 'new') await onAdd(body); else if (pop.id) await onUpdate(pop.id, body);
    setPop(null); setGhost(null);
  };

  const cols = `repeat(${days.length}, 1fr)`;
  const nowM = now.getHours() * 60 + now.getMinutes();
  const tags = ['', ...(Object.keys(TR) as TrackKey[])];

  const selItems = dayItems(anchor).slice().sort((a, b) => (a.s ?? -1) - (b.s ?? -1));
  const groups: [string, CalItem[]][] = [];
  selItems.forEach(x => { const h = x.s == null ? 'All day' : String(Math.floor(x.s / 60)).padStart(2, '0') + ':00'; const g = groups.find(q => q[0] === h); if (g) g[1].push(x); else groups.push([h, [x]]); });
  const setStart = (v: number) => { if (!pop || pop.mode === 'view') return; const s0 = clamp(v, 0, 1425); setPop({ ...pop, s: s0, e: Math.min(1439, s0 + Math.max(15, pop.e - pop.s)) }); };
  const setEnd = (v: number) => { if (!pop || pop.mode === 'view') return; setPop({ ...pop, e: clamp(v, pop.s + 15, 1439) }); };
  const Step = ({ v, on }: { v: number; on: (v: number) => void }) => (
    <div className="stp"><button type="button" aria-label="Earlier" onClick={() => on(v - 15)}>‹</button><input type="time" value={mfmt(v)} onChange={e => e.target.value && on(tmin(e.target.value))} /><button type="button" aria-label="Later" onClick={() => on(v + 15)}>›</button></div>
  );
  const longDate = (ds: string) => new Date(ds + 'T00:00:00').toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const popColor = pop ? (pop.mode === 'view' ? pop.c : pop.track ? TR[pop.track as TrackKey].c : '#8b93a8') : '';

  return (
    <section className="sec rv a">
      <div className="c3">
        <div className={`c3m ${view === 'week' ? 'week' : ''}`} ref={mainRef}>
          <div className="c3t">
            <div className="l">
              <label className="c3sel"><select aria-label="Month" value={mo} onChange={e => go(ymd(new Date(y, +e.target.value, 1)))}>{MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}</select></label>
              <label className="c3sel"><select aria-label="Year" value={y} onChange={e => go(ymd(new Date(+e.target.value, mo, 1)))}>{[y - 1, y, y + 1].map(v => <option key={v} value={v}>{v}</option>)}</select></label>
              {view !== 'month' && <span className="c3dl">{view === 'day' ? d0.toLocaleDateString('en', { weekday: 'long', day: 'numeric' }) : `Week of ${new Date(wk + 'T00:00:00').toLocaleDateString('en', { month: 'short', day: 'numeric' })}`}</span>}
            </div>
            <div className="r">
              <div className="seg">{(['month', 'week', 'day'] as View[]).map(v => <button key={v} className={view === v ? 'on' : ''} onClick={() => { remember(); setView(v); setPop(null); setGhost(null); }}>{v[0].toUpperCase() + v.slice(1)}</button>)}</div>
              <button className="c3b" onClick={() => go(today)}>Today</button>
              <button className="c3add" onClick={newEvent}>+ New event</button>
              <div className="c3nav"><button className="cb" aria-label="Previous" onClick={() => shift(-1)}>‹</button><button className="cb" aria-label="Next" onClick={() => shift(1)}>›</button></div>
            </div>
          </div>
          <div className="c3mode">
            <button className={examMode ? 'on' : ''} onClick={() => setCalendarMode(true)}>Exam focus</button>
            <button className={!examMode ? 'on' : ''} onClick={() => setCalendarMode(false)}>Full calendar</button>
          </div>
          <div className="c3f">
            {([['exam', 'Exams', '#f43f5e'], ['cls', 'Classes', TR.uni.c], ['stan', 'Stanford', TR.stan.c], ['plan', 'Study plan', TR.sys.c], ['mine', 'My events', '#8b93a8'], ['tracks', 'Track dates', TR.events.c]] as const).map(([k, l, c]) => <button key={k} className={fil[k] ? 'on' : ''} style={{ ['--c' as string]: c }} onClick={() => setFil(p => ({ ...p, [k]: !p[k] }))}><i />{l}</button>)}
          </div>
          {upcomingExam && <div className={`c3exam ${upcomingExam.type === 'Practical' ? 'practical' : 'final'}`}><b>Next exam · {examDays === 0 ? 'Today' : `${examDays} day${examDays === 1 ? '' : 's'}`}</b><span>{upcomingExam.title} · {upcomingExam.code}</span><small>{upcomingExam.date} · {mfmt(upcomingExam.start)}–{mfmt(upcomingExam.end)}{upcomingExam.location ? ` · ${upcomingExam.location}` : ''}</small></div>}
          {view === 'month' ? (
            <div className="c3mm">
              {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(d => <div key={d} className="w">{d}</div>)}
              {mini.map(c => {
                const ds = ymd(c), L = dayItems(ds);
                return (
                  <div key={ds} role="button" tabIndex={0} className={`c3d ${c.getMonth() !== mo ? 'o' : ''} ${ds === anchor ? 'sel' : ''} ${ds === today ? 'td' : ''}`} onClick={() => pick(ds)} onDoubleClick={ev => newOn(ev, ds)} onKeyDown={ev => { if (ev.key === 'Enter') pick(ds); }}>
                    <span className="n">{c.getDate()}</span>
                    <div className="its">
                      {L.slice(0, 3).map(x => <button key={x.key} className={`it s${statusOf(x.key)} ${isDone(x.key) ? 'isdone' : ''}`} style={{ ['--c' as string]: x.c }} onClick={ev => openItem(ev, x)} onDoubleClick={ev => ev.stopPropagation()}>{x.t}</button>)}
                      {L.length > 3 && <em>+{L.length - 3} more</em>}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <>
              <div className="chrow"><span className="gmt">GMT {tz >= 0 ? '+' : ''}{tz}</span><div className="dcs" style={{ gridTemplateColumns: cols }}>{days.map(ds => { const d = new Date(ds + 'T00:00:00'); return <button key={ds} className={`dc ${ds === anchor ? 'on' : ''} ${ds === today ? 'td' : ''}`} onClick={() => go(ds)}>{d.toLocaleDateString('en', { weekday: 'short' })} {d.getDate()}</button>; })}</div></div>
              {days.some(ds => dayItems(ds).some(x => x.s == null)) && (
                <div className="ad"><span /><div style={{ gridTemplateColumns: cols }}>{days.map(ds => <div key={ds}>{dayItems(ds).filter(x => x.s == null).map(x => { const status = statusOf(x.key); return <i key={x.key} className={`s${status} ${status === 2 ? 'isdone' : ''}`} style={{ background: x.c, color: fgc(x.c), cursor: 'pointer' }} onClick={ev => openItem(ev, x)}>{status === 2 ? '✓ ' : status === 1 ? '◐ ' : ''}{x.t}</i>; })}</div>)}</div></div>
              )}
              <div className="c2g" ref={gridRef} onScroll={remember}>
                <div className="c2h" style={{ height: (H1 - H0) * HH }}>{Array.from({ length: H1 - H0 }, (_, i) => <span key={i} style={{ top: i * HH }}>{String(H0 + i).padStart(2, '0')}:00</span>)}</div>
                <div className="c2cols" style={{ gridTemplateColumns: cols, height: (H1 - H0) * HH }}>
                  {days.map(ds => (
                    <div key={ds} className="c2col" onClick={ev => {
                      if ((ev.target as HTMLElement).closest('button')) return;
                      const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
                      const m = H0 * 60 + Math.floor((ev.clientY - r.top) / HH * 2) * 30;
                      remember();
                      setGhost({ d: ds, top: (m - H0 * 60) / 60 * HH - HH / 2 });
                      setPop({ mode: 'new', title: '', date: ds, s: m, e: m + 60, track: '', allDay: false, note: '' });
                    }}>
                      {lanes(dayItems(ds)).map((x, k) => (
                        <button key={x.key} className={`ev2 s${statusOf(x.key)} ${isDone(x.key) ? 'isdone' : ''}`} style={{ top: Math.max(0, (x.s! - H0 * 60) / 60 * HH), height: Math.max(28, x.dur / 60 * HH - 2), left: `calc(${x.l / x.n * 100}% + 1px)`, width: `calc(${100 / x.n}% - 3px)`, background: x.c, color: fgc(x.c), animationDelay: k * 40 + 'ms' }} onClick={ev => openItem(ev, x)}>
                          {x.k !== 'exam' && <i className="ck" role="checkbox" aria-checked={statusOf(x.key) === 1 ? 'mixed' : isDone(x.key)} aria-label={nextStatusLabel(statusOf(x.key))} onClick={ev => tick(ev, x.key, x.c)}>{statusOf(x.key) === 2 ? '✓' : statusOf(x.key) === 1 ? '◐' : ''}</i>}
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
        </div>
        <aside className="c3s">
          <div className="hd">
            <div><h3>Scheduled</h3><small>{longDate(anchor)}</small></div>
            <div className="nv"><button className="cb" aria-label="Previous day" onClick={() => go(addD(anchor, -1))}>‹</button><button className="cb" aria-label="Next day" onClick={() => go(addD(anchor, 1))}>›</button></div>
          </div>
          <div className="lst">
            {groups.length ? groups.map(([h, L]) => (
              <div key={h} className="grp">
                <div className="hr">{h}</div>
                {L.map(x => {
                  const status = statusOf(x.key), dn = status === 2;
                  return (
                    <div key={x.key} role="button" tabIndex={0} className={`c3c s${status} ${dn ? 'isdone' : ''}`} style={{ ['--c' as string]: x.c }} onClick={ev => openItem(ev, x)} onKeyDown={ev => { if (ev.key === 'Enter') openItem(ev as unknown as React.MouseEvent, x); }}>
                      <i className="cbar" />
                      <div className="tp"><b dir="auto">{x.t}</b>{x.k !== 'exam' && <button className="ck" aria-label={`${nextStatusLabel(status)}: ${x.t}`} onClick={ev => tick(ev, x.key, x.c)}>{status === 2 ? '✓' : status === 1 ? '◐' : ''}</button>}</div>
                      <p>{x.sub}</p>
                      <div className="ft"><span><Clock />{x.s != null ? `${mfmt(x.s)} – ${mfmt(x.s + x.dur)}` : 'All day'}</span>{x.s != null && x.dur > 0 && <span>{durLabel(x.dur)}</span>}</div>
                    </div>
                  );
                })}
              </div>
            )) : <div className="emp">Nothing scheduled<button onClick={newEvent}>+ Add something</button></div>}
          </div>
          {bars.length > 0 && <div className="bks"><h4>Time breakdown<span>{view === 'month' ? 'this month' : view === 'week' ? 'this week' : 'this day'}</span></h4>{bars.map(([k, v]) => <div key={k} className="bk"><span>{k.length > 9 ? k.slice(0, 8) + '…' : k}</span><i style={{ ['--c' as string]: v.c, width: Math.max(8, v.m / maxBar * 100) + '%' }} /><b>{(v.m / 60).toFixed(1)}h</b></div>)}</div>}
        </aside>
      </div>
      {pop && createPortal(<>
      <div className="c3bg" onClick={close} />
        <div className="c3p" role="dialog" aria-modal="true" style={{ ['--c' as string]: popColor }}>
          {pop.mode === 'view' ? (
            <>
              <div className="hd"><b className="tt" dir="auto">{pop.title}</b><button className="x" aria-label="Close" onClick={close}>×</button></div>
              {statusOf(pop.key) > 0 && <div className={`st s${statusOf(pop.key)}`}>{statusOf(pop.key) === 2 ? '✓ Done' : '◐ In progress'}</div>}
              <div className="fr"><label>Date</label><span>{longDate(pop.date)}</span></div>
              <div className="fr"><label>Type</label><span className="chip"><i />{pop.sub}</span></div>
              <div className="fr"><label>Hour</label><span>{pop.s != null && pop.e != null ? `${mfmt(pop.s)} – ${mfmt(pop.e)}` : 'All day'}</span></div>
              {pop.detail && <p className="detail" dir="auto">{pop.detail}</p>}
              {pop.links.length > 0 && <div className="lk"><small>Counts toward</small>{pop.links.map(l => <span key={l}>{l}</span>)}</div>}
              {!pop.key.startsWith('exam|') && <div className="act">
                <button className={`dn2 s${statusOf(pop.key)}`} onClick={ev => tick(ev, pop.key, pop.c)}>{statusOf(pop.key) === 2 ? '✓ Done · Set not started' : statusOf(pop.key) === 1 ? '◐ In progress · Set done' : 'Set in progress'}</button>
              </div>}
            </>
          ) : (
            <>
              <div className="hd"><input className="tt" value={pop.title} placeholder="Event title" maxLength={80} autoFocus={pop.mode === 'new'} onChange={e => setPop({ ...pop, title: e.target.value })} onKeyDown={e => { if (e.key === 'Enter') save(); }} /><button className="x" aria-label="Close" onClick={close}>×</button></div>
              {pop.key && statusOf(pop.key) > 0 && <div className={`st s${statusOf(pop.key)}`}>{statusOf(pop.key) === 2 ? '✓ Done' : '◐ In progress'}</div>}
              <div className="fr"><label>Date</label><input type="date" value={pop.date} onChange={e => e.target.value && setPop({ ...pop, date: e.target.value })} /></div>
              <div className="fr"><label>Type</label><div className="sel"><i /><select value={pop.track} onChange={e => setPop({ ...pop, track: e.target.value })}>{tags.map(k => <option key={k || 'personal'} value={k}>{k ? TR[k as TrackKey].n : 'Personal'}</option>)}</select></div></div>
              <div className="fr"><label>Hour</label>{pop.allDay ? <span className="mut">All day</span> : <div className="hrs"><Step v={pop.s} on={setStart} /><span className="dash" /><Step v={pop.e} on={setEnd} /></div>}</div>
              <div className="fr"><label /><label className="tog"><input type="checkbox" checked={pop.allDay} onChange={e => setPop({ ...pop, allDay: e.target.checked })} /><span />All day</label></div>
              <div className="fr"><label>Note</label><input value={pop.note} placeholder="Add Note" maxLength={500} onChange={e => setPop({ ...pop, note: e.target.value })} /></div>
              {pop.track && <div className="hint">Also added as a task in {TR[pop.track as TrackKey].n}. Marking it done counts toward that track.</div>}
              <div className="act">
                {pop.mode === 'edit' && pop.key && <button className={`dn2 s${statusOf(pop.key)}`} onClick={ev => tick(ev, pop.key!, popColor)}>{statusOf(pop.key) === 2 ? '✓ Done · Set not started' : statusOf(pop.key) === 1 ? '◐ In progress · Set done' : 'Set in progress'}</button>}
                <button className="sv" disabled={!pop.title.trim()} onClick={save}>Save</button>
              </div>
              {pop.mode === 'edit' && pop.id && <button className="dl2" onClick={async () => { const id = pop.id!; setPop(null); await onRemove(id); }}>Delete event</button>}
            </>
          )}
        </div>
      </>, document.body)}
    </section>
  );
}
