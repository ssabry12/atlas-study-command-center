'use client';
import { useEffect, useRef, useState } from 'react';
import DayRing3D from './DayRing3D';
import { TR, Task, TrackKey } from '@/lib/data';
import { Ev, Progress, mfmt, nextTask, pad, pct, plan, val, whenLabel, leftLabel, ymd } from '@/lib/logic';
import { ALL, CalItem, itemsForDay } from '@/lib/day';
import { calendarItemStatus, isCalendarItemDone, streak } from '@/lib/done';

const NAME = 'Sabry';
type At = { x: number; y: number; c: string };

function useTick(ms: number) {
  const [t, setT] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setT(new Date()), ms); return () => clearInterval(id); }, [ms]);
  return t;
}
function Num({ to, dec = 0 }: { to: number; dec?: number }) {
  const [n, setN] = useState(0); const from = useRef(0);
  useEffect(() => { const s = performance.now(), f = from.current; let id = 0; const st = (t: number) => { const p = Math.min(1, (t - s) / 900); setN(f + (to - f) * (1 - Math.pow(1 - p, 3))); if (p < 1) id = requestAnimationFrame(st); else from.current = to; }; id = requestAnimationFrame(st); return () => cancelAnimationFrame(id); }, [to]);
  return <>{n.toFixed(dec)}</>;
}
function Ring({ v, c, size = 64, sw = 6, children }: { v: number; c: string; size?: number; sw?: number; children?: React.ReactNode }) {
  const [on, setOn] = useState(false); useEffect(() => { const id = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(id); }, []);
  const r = (size - sw) / 2, L = 2 * Math.PI * r;
  return (
    <div className="t3rg" style={{ width: size, height: size }}>
      <svg width={size} height={size}><circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,.1)" strokeWidth={sw} fill="none" /><circle cx={size / 2} cy={size / 2} r={r} stroke={c} strokeWidth={sw} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={on ? L * (1 - Math.min(100, v) / 100) : L} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)', filter: `drop-shadow(0 0 6px ${c})` }} /></svg>
      <span>{children}</span>
    </div>
  );
}
/** Digits that slide in when they change. */
const Flip = ({ text }: { text: string }) => <span className="t3fl">{text.split('').map((ch, i) => <span key={i + ch}>{ch}</span>)}</span>;
function Tilt({ c, className = '', delay = 0, children }: { c: string; className?: string; delay?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => { const el = ref.current!, r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`); el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`); el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`); };
  const leave = () => { const el = ref.current!; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
  return <div ref={ref} className={`t3tilt rv a ${className}`} style={{ ['--c' as string]: c, animationDelay: delay + 'ms' }} onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}
const cd = (ms: number) => { const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60); return (d ? d + 'd ' : '') + `${pad(h)}:${pad(m)}:${pad(s % 60)}`; };
const addDay = (ds: string, n: number) => { const d = new Date(ds + 'T00:00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const at = (e: React.MouseEvent, c: string): At => ({ x: e.clientX, y: e.clientY, c });
const Flame = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.5-1.5 5-1.5 7.5 0 1.4 1 2.5 2.3 2.5 1.6 0 2.4-1.4 2.2-3.2C17.6 10.6 19 13 19 15.5 19 19.1 15.9 22 12 22s-7-2.9-7-6.5c0-4.6 4.5-7 7-13.5z" /></svg>;

export default function Today({ S, events, onToggle, onTaskDone, onPick, onBrief }: {
  S: Progress; events: Ev[];
  onToggle: (key: string, at?: At) => void;
  onTaskDone: (t: Task, e: React.MouseEvent) => void;
  onPick: (tr: TrackKey) => void;
  onBrief?: () => void;
}) {
  const now = useTick(1000);
  const [hi, setHi] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const ds = ymd(now), nowMin = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const items = itemsForDay(ds, events, ALL).sort((a, b) => (a.s ?? -1) - (b.s ?? -1));
  const isDone = (k: string) => isCalendarItemDone(S, k);
  const itemStatus = (k: string) => calendarItemStatus(S, k);
  const nextStatusLabel = (status: number) => status === 0 ? 'Set in progress' : status === 1 ? 'Set done' : 'Set not started';
  const timed = items.filter(x => x.s != null) as (CalItem & { s: number })[];
  const cur = timed.find(x => x.s <= nowMin && nowMin < x.s + x.dur);
  const nxt = timed.find(x => x.s > nowMin);
  const tmr = nxt ? null : (itemsForDay(addDay(ds, 1), events, ALL).filter(x => x.s != null) as (CalItem & { s: number })[]).sort((a, b) => a.s - b.s)[0];
  const doneN = items.filter(x => isDone(x.key)).length, total = items.length, dayPct = total ? Math.round((doneN / total) * 100) : 0;
  const hours = timed.reduce((s, x) => s + x.dur, 0) / 60;
  const left = items.filter(x => !isDone(x.key) && (x.s == null || x.s + x.dur > nowMin)).length;
  const days = streak(S, ds);
  const h = now.getHours(), greet = h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : h < 22 ? 'Good evening' : 'Good night';
  const P = plan(S, now);
  const focus = P.pick.map(tr => {
    const t = nextTask(S, tr);
    if (tr === 'uni' && P.nc) return { tr, t, title: 'Prepare for ' + P.nc.c[1], sub: `${P.nc.c[2]} · ${whenLabel(P.nc.k)} at ${P.nc.c[0]}` };
    if (tr === 'stan' && P.due) return { tr, t: P.due.t, title: P.due.t.title.replace('Deadline: ', ''), sub: 'Stanford · ' + leftLabel(P.due.n) };
    return { tr, t, title: t ? t.title : 'Track complete', sub: TR[tr].n };
  });
  const nowIdx = (() => { const i = items.findIndex(x => x.s != null && x.s > nowMin); return i < 0 ? items.length : i; })();
  const pickArc = (key: string) => { setHi(key); document.getElementById('tl-' + key)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => setHi(k => (k === key ? '' : k)), 2200); };
  const time = `${pad(h)}:${pad(now.getMinutes())}`;

  if (!ready) return <div className="t3" style={{ minHeight: 900 }} />;
  return (
    <div className="t3">
      <div className="t3hello rv a">
        <i className="b1" /><i className="b2" /><i className="b3" />
        <div className="l">
          <small>{now.toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</small>
          <h2>{greet}, {NAME}</h2>
          <p>{left ? <><b>{left}</b> {left === 1 ? 'thing' : 'things'} left today{doneN ? <> · <b>{doneN}</b> done</> : null}.</> : total ? 'Everything for today is done. Nice work.' : 'Nothing scheduled today. Pick something from Focus.'}</p>
          {onBrief && <button className="t3brief" onClick={onBrief}><span className="mini" />Morning briefing<span>→</span></button>}
        </div>
        <div className="clk" suppressHydrationWarning><Flip text={time} /><em><Flip text={pad(now.getSeconds())} /></em></div>
      </div>

      <div className="t3top">
        <div className="t3card t3ring rv a" style={{ animationDelay: '80ms' }}>
          <h3>Your day</h3>
          <DayRing3D arcs={timed.map(x => ({ key: x.key, s: x.s, dur: x.dur, c: x.c, done: isDone(x.key) }))} onPick={pickArc} />
          <div className="ctr"><b><Num to={doneN} /><span>/{total}</span></b><small>done today</small></div>
          <div className="lgd">{[...new Map(timed.map(x => [x.c, x.sub] as const)).entries()].slice(0, 6).map(([c, s]) => <span key={c} style={{ ['--c' as string]: c }}><i />{s}</span>)}</div>
        </div>
        <div className="t3side">
          <div className="t3card t3nn rv a" style={{ animationDelay: '140ms' }}>
            {cur ? (() => { const p = (nowMin - cur.s) / cur.dur * 100; return (
              <div className="now" style={{ ['--c' as string]: cur.c }}>
                <div className="hd"><small><i className="live" />Now</small><button className={`t3ck s${itemStatus(cur.key)}`} aria-label={`${nextStatusLabel(itemStatus(cur.key))}: ${cur.t}`} onClick={e => onToggle(cur.key, at(e, cur.c))}>{itemStatus(cur.key) === 2 ? '✓' : itemStatus(cur.key) === 1 ? '◐' : ''}</button></div>
                <b dir="auto">{cur.t}</b><span>{cur.sub}</span>
                <div className="pb"><i style={{ width: p + '%' }} /></div>
                <div className="mt"><span>{mfmt(cur.s)} – {mfmt(cur.s + cur.dur)}</span><span>ends in <Flip text={cd((cur.s + cur.dur - nowMin) * 60000)} /></span></div>
              </div>); })() : (
              <div className="now idle"><div className="hd"><small>Now</small></div><b>Free time</b><span>Nothing is running right now.</span></div>
            )}
            <div className="next" style={{ ['--c' as string]: (nxt || tmr)?.c || '#8b93a8' }}>
              <small>{nxt ? 'Next' : tmr ? 'Tomorrow' : 'Next'}</small>
              {nxt || tmr ? <><b dir="auto">{(nxt || tmr)!.t}</b><span>{mfmt((nxt || tmr)!.s)} · {(nxt || tmr)!.sub}</span></> : <b>Nothing else scheduled</b>}
              {nxt && <div className="t3cd"><Flip text={cd((nxt.s - nowMin) * 60000)} /></div>}
            </div>
          </div>
          <div className="t3stats">
            <div className="t3card st rv a" style={{ animationDelay: '200ms' }}><Ring v={dayPct} c="#3b82f6" size={58}><Num to={dayPct} />%</Ring><small>Today done</small></div>
            <div className="t3card st rv a" style={{ animationDelay: '260ms' }}><b className="big"><Num to={hours} dec={1} /><em>h</em></b><small>Planned today</small></div>
            <div className={`t3card st streak rv a ${days ? 'on' : ''}`} style={{ animationDelay: '320ms' }}><b className="big"><Flame /><Num to={days} /></b><small>{days === 1 ? 'Day streak' : 'Days streak'}</small></div>
          </div>
        </div>
      </div>

      <div className="t3bot">
        <div className="t3card t3tl rv a" style={{ animationDelay: '120ms' }}>
          <h3>Timeline</h3>
          {items.length ? items.map((x, i) => {
            const dn = isDone(x.key), past = x.s != null && x.s + x.dur <= nowMin, live = x === cur;
            return (
              <div key={x.key}>
                {i === nowIdx && <div className="nowl"><span>{time}</span></div>}
                <div id={'tl-' + x.key} className={`r s${itemStatus(x.key)} ${past ? 'past' : ''} ${dn ? 'isdone' : ''} ${live ? 'live' : ''} ${hi === x.key ? 'hi' : ''}`} style={{ ['--c' as string]: x.c }}>
                  <span className="tm">{x.s != null ? mfmt(x.s) : 'All day'}</span>
                  <span className="dt" />
                  <div className="bd"><b dir="auto">{x.t}</b><small>{x.sub}{x.s != null ? ` · ${x.dur >= 60 ? +(x.dur / 60).toFixed(1) + 'h' : x.dur + 'm'}` : ''}</small>{live && <div className="pb"><i style={{ width: (nowMin - x.s!) / x.dur * 100 + '%' }} /></div>}</div>
                  <button className={`t3ck s${itemStatus(x.key)}`} aria-label={`${nextStatusLabel(itemStatus(x.key))}: ${x.t}`} onClick={e => onToggle(x.key, at(e, x.c))}>{itemStatus(x.key) === 2 ? '✓' : itemStatus(x.key) === 1 ? '◐' : ''}</button>
                </div>
              </div>
            );
          }) : <p className="emp">Nothing on the calendar today.</p>}
          {items.length > 0 && nowIdx === items.length && <div className="nowl"><span>{time}</span></div>}
        </div>
        <div className="t3side">
          {focus.map((f, i) => (
            <Tilt key={f.tr} c={TR[f.tr].c} delay={180 + i * 60}>
              <div className="fc">
                <div className="tx">
                  <small><span className="n">{i + 1}</span>Focus · {TR[f.tr].n.split(/[·→]/)[0].trim()}</small>
                  <b dir="auto">{f.title}</b><span>{f.sub}</span>
                  <div className="ac">
                    {f.t && val(S, f.t) < 2 && <button onClick={e => onTaskDone(f.t!, e)}>✓ Mark done</button>}
                    <button className="gh" onClick={() => onPick(f.tr)}>Open track →</button>
                  </div>
                </div>
                <Ring v={pct(S, f.tr)} c={TR[f.tr].c} size={76} sw={7}><Num to={pct(S, f.tr)} />%</Ring>
              </div>
            </Tilt>
          ))}
          {P.rest.length > 0 && <p className="t3post"><b>Postpone:</b> {P.rest.map(r => TR[r].n).join(', ')}.</p>}
        </div>
      </div>
    </div>
  );
}
