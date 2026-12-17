import { TASKS, TR, SCH, DAYS, TERM, G_OPEN, Task, TrackKey } from './data';
import { planOn } from './plan';
import { EXAMS } from './exams';
import { PRACTICAL_EXAM_COLOR } from './exams';

export type Progress = Record<string, number>;
export interface Ev { id: string; title: string; date: string; time: string; minutes: number; track: string; note?: string }
export interface Item { t: string; s: string; time: string; c: string; eid?: string }

export const val = (S: Progress, t: Task) => S[t.id] || 0;
const w = (v: number) => (v === 2 ? 1 : v === 1 ? 0.5 : 0);
export const pct = (S: Progress, tr: TrackKey, g?: string) => {
  const a = TASKS.filter(t => t.tr === tr && (!g || t.g === g));
  return a.length ? Math.round((a.reduce((s, t) => s + w(val(S, t)), 0) / a.length) * 100) : 0;
};
export const overall = (S: Progress) => Math.round((TASKS.reduce((s, t) => s + w(val(S, t)), 0) / TASKS.length) * 100);

export const pad = (n: number) => String(n).padStart(2, '0');
export const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseDay = (s: string) => new Date(s + 'T00:00:00');
export const daysUntil = (s: string, now: Date) => Math.round((parseDay(s).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 864e5);
/** "1:40" → "13:40" (university times below 8 are afternoon). */
export const c24 = (t: string) => { const [h, m] = t.split(':').map(Number); return `${pad(h < 8 ? h + 12 : h)}:${pad(m)}`; };
export const mfmt = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
export const tmin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
export const whenLabel = (k: number) => (k === 0 ? 'today' : k === 1 ? 'tomorrow' : `in ${k} days`);
export const leftLabel = (n: number) => (n < 0 ? `${-n} ${n === -1 ? 'day' : 'days'} overdue` : n === 0 ? 'Due today' : `${n} ${n === 1 ? 'day' : 'days'} left`);

/** Everything that happens on one calendar day: classes + Stanford dates + your own events. */
export function itemsFor(ds: string, events: Ev[]): Item[] {
  const d = parseDay(ds), wd = d.getDay(), a: Item[] = [];
  if (wd <= 3 && ds >= TERM.start && ds <= TERM.end) SCH[wd].forEach(c => a.push({ t: c[1], s: c[2], time: c24(c[0]), c: TR.uni.c }));
  TASKS.filter(t => t.tr === 'stan' && t.d === ds).forEach(t => a.push({ t: t.title.replace(/^(Deadline|Lecture): /, ''), s: t.due ? 'Stanford deadline' : 'Stanford lecture', time: '', c: TR.stan.c }));
  TASKS.filter(t => t.tr !== 'stan' && !t.id.startsWith('ev|') && t.d === ds).forEach(t => a.push({ t: t.title, s: t.note || TR[t.tr].n, time: t.time || '', c: TR[t.tr].c }));
  planOn(ds).forEach(b => a.push({ t: b.title, s: b.detail, time: mfmt(b.start), c: TR[b.track].c }));
  EXAMS.filter(e => e.date === ds).forEach(e => a.push({
    t: `${e.title} · ${e.code}`, s: `${e.type}${e.location ? ` · ${e.location}` : ''}`, time: mfmt(e.start), c: e.type === 'Practical' ? PRACTICAL_EXAM_COLOR : '#f43f5e',
  }));
  events.filter(e => e.date === ds).forEach(e => {
    const k = e.track as TrackKey;
    a.push({ t: e.title, s: (e.minutes ? e.minutes + ' min · ' : '') + (TR[k] ? TR[k].n : 'Personal'), time: e.time || '', c: TR[k] ? TR[k].c : '#cbd5e1', eid: e.id });
  });
  return a.sort((x, y) => (x.time || '23:59').localeCompare(y.time || '23:59'));
}

export function nextClass(now: Date) {
  const wd = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
  for (let k = 0; k < 8; k++) {
    const d = (wd + k) % 7;
    if (d > 3) continue;
    for (const c of SCH[d]) {
      const [h, m] = c[0].split(':').map(Number);
      if (k > 0 || (h < 8 ? h + 12 : h) * 60 + m > mins) return { k, d, c };
    }
  }
  return null;
}

export function nextTask(S: Progress, tr: TrackKey) {
  const a = TASKS.filter(t => t.tr === tr);
  return a.find(t => t.now && val(S, t) < 2) || a.find(t => val(S, t) === 1) || a.find(t => val(S, t) === 0);
}

export function plan(S: Progress, now: Date) {
  const nc = nextClass(now);
  const due = TASKS.filter(t => t.due && val(S, t) < 2).map(t => ({ t, n: daysUntil(t.d!, now) })).sort((a, b) => a.n - b.n)[0];
  const sc: [TrackKey, number][] = [];
  if (nc && nc.k <= 1) sc.push(['uni', 100 - nc.k * 10]);
  if (due && due.n <= 7) sc.push(['stan', 95 - due.n]);
  (['lc', 'sys', 'c1', 'c2'] as TrackKey[]).forEach(tr => sc.push([tr, 50 - pct(S, tr) / 4]));
  sc.sort((a, b) => b[1] - a[1]);
  return { pick: sc.slice(0, 2).map(x => x[0]), rest: sc.slice(2).map(x => x[0]), due, nc };
}

/** Live snapshot given to the voice agent so it never has to guess. */
const STAT = ['not_started', 'in_progress', 'done'];

/** Complete, live picture of the whole app. The voice agent reads this at session start and again via get_overview. */
export function buildContext(S: Progress, now: Date, events: Ev[]) {
  const p = plan(S, now), nc = p.nc;
  const tracks = Object.fromEntries((Object.keys(TR) as TrackKey[]).map(k => {
    const a = TASKS.filter(t => t.tr === k), groups: Record<string, string[]> = {};
    a.forEach(t => { const g = t.g || 'All items'; (groups[g] = groups[g] || []).push(`${t.title}${t.d ? ` (${t.d})` : ''} [${STAT[val(S, t)]}]`); });
    return [TR[k].n, { about: TR[k].d, percent: pct(S, k), done: a.filter(t => val(S, t) === 2).length, total: a.length, nextTask: nextTask(S, k)?.title, groups }];
  }));
  return {
    today: ymd(now), weekday: now.toLocaleDateString('en', { weekday: 'long' }), time: `${pad(now.getHours())}:${pad(now.getMinutes())}`,
    overallPercent: overall(S),
    tracks,
    universityTerm: { from: TERM.start, to: TERM.end, note: 'Classes repeat weekly Sunday to Wednesday. Times are as written; 1:40 means 1:40 pm.', weeklySchedule: SCH.map((d, i) => ({ day: DAYS[i], classes: d.map(c => `${c[0]} ${c[1]} (${c[2]})`) })) },
    todaysPlanSuggestion: { focus: p.pick.map(k => TR[k].n), postpone: p.rest.map(k => TR[k].n) },
    nextClass: nc ? { day: DAYS[nc.d], when: whenLabel(nc.k), course: nc.c[1], type: nc.c[2], time: nc.c[0] } : null,
    openDeadlines: TASKS.filter(t => t.due && val(S, t) < 2).map(t => ({ title: t.title.replace('Deadline: ', ''), date: t.d, daysLeft: daysUntil(t.d!, now) })),
    calendarToday: itemsFor(ymd(now), events).map(i => `${i.time || 'all day'} ${i.t}`),
    myCalendarEvents: [...events].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map(e => ({ id: e.id, title: e.title, date: e.date, time: e.time, minutes: e.minutes, track: e.track })),
  };
}
