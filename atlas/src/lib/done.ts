// Calendar "done" marks and how they move task progress.
// Marks live in the same progress map as tasks (value 2 = done), so they sync and persist the same way.
import { TASKS, TERM, SCH, Task } from './data';
import { PLAN, PlanBlock } from './plan';
import type { Progress } from './logic';

export const planKey = (b: PlanBlock) => `plan|${b.date}|${b.slot}`;
export const classKey = (date: string, time: string) => `cls|${date}|${time}`;
export const eventKey = (id: string) => 'ev|' + id;
const prevKey = (taskId: string) => 'prev|' + taskId;

const norm = (s: string) => ' ' + s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const core = (t: Task) => t.title.replace(/^(Lecture|Deadline):\s*/, '').replace(/\s*\([^)]*\)/g, '');

/** Extra phrases for tasks whose title is worded differently in the study plan. */
const ALIAS: Record<string, string[]> = {
  'sys|Back-of-the-envelope: Latency numbers & Power of 2': ['latency numbers'],
  'sys|Resharding: 20 tenants from %4 to %5 — how many move?': ['20 tenants'],
  'sys|Redis or Supabase for conversation history?': ['redis'],
  'lc|M1-T1 evidence (type(e) / __mro__ / git log)': ['evidence'],
  'lc|Task 1: Predict, then run (results table)': ['predict then run'],
  'lc|Task 2: Does max_tokens count reasoning?': ['max tokens'],
  'lc|Task 3: Reliability (timeout / retries)': ['timeout retries'],
  'lc|Task 4: get_model(task)': ['get model task'],
  'lc|Revision: Q10 context growth': ['q10 context growth'],
  'lc|Revision: Q12': ['q12'],
  'lc|Revision: global state': ['global state'],
  'lc|Advanced Projects': ['advanced project'],
  'c2|Optimize Agentic AI: Algorithms for Peak Performance': ['optimize agentic ai algorithms'],
  'en|Present Progressive Yes/No Questions': ['present progressive yes no'],
  'en|Present Progressive Information Questions': ['information questions'],
  'en|Present Progressive & Simple Present': ['present progressive vs simple present'],
};

function phrases(t: Task): string[] {
  const out = [norm(core(t))];
  if (t.tr === 'c1') {
    const c = /Course (\d+)/.exec(t.g || '')?.[1], m = /^M(\d+) ·/.exec(t.title)?.[1], whole = /^Course (\d+) ·/.exec(t.title)?.[1];
    if (c && m) out.push(norm(`c${c} m${m}`));
    if (whole) out.push(norm(`c${whole}`));
  }
  const q = /^Quiz (\d+):/.exec(t.title);
  if (q) out.push(norm('quiz ' + q[1]));
  (ALIAS[t.id] || []).forEach(a => out.push(norm(a)));
  return out;
}

/** Tasks a plan block works on. Longest phrase wins where two overlap ("Streaming, Async, Batch" beats "Streaming & Async"). */
function matchTasks(text: string, pool: Task[]): Task[] {
  const hay = norm(text), hits: { t: Task; a: number; b: number }[] = [];
  pool.forEach(t => phrases(t).forEach(p => {
    if (p.trim().length < 2) return;
    for (let i = hay.indexOf(p); i >= 0; i = hay.indexOf(p, i + 1)) hits.push({ t, a: i, b: i + p.length - 1 });
  }));
  hits.sort((x, y) => (y.b - y.a) - (x.b - x.a));
  const kept: typeof hits = [];
  hits.forEach(h => { if (!kept.some(k => h.a < k.b && k.a < h.b)) kept.push(h); });
  return [...new Set(kept.map(k => k.t))];
}

const BASE = TASKS.filter(t => !t.id.startsWith('ev|'));
const LINKS = new Map<string, string[]>();
const BLOCKS = new Map<string, string[]>();
const link = (key: string, ids: string[]) => {
  if (!ids.length) return;
  LINKS.set(key, ids);
  ids.forEach(id => { const l = BLOCKS.get(id); if (l) l.push(key); else BLOCKS.set(id, [key]); });
};

// English courses are worked through in order, so a block also covers the practice items and quizzes since the previous block.
const enCursor: Record<string, number> = {};
for (const b of PLAN) {
  const key = planKey(b);
  if (b.slot === 'assignment') { link(key, BASE.filter(t => t.id === `uni|${b.detail.split(' — ')[0]} — Labs & assignments`).map(t => t.id)); continue; }
  if (b.slot === 'english') {
    const n = /Beginning Grammar\. Course (\d)/.exec(b.detail)?.[1];
    if (!n) continue;
    const group = BASE.filter(t => t.tr === 'en' && t.g?.startsWith(`Course ${n} ·`));
    const text = b.detail.replace(/^.*?Course \d( M\d)?:/, ''), hits = matchTasks(text, group);
    const idx = hits.map(t => group.indexOf(t)), from = enCursor[n] ?? (idx.length ? Math.min(...idx) : 0);
    let to = idx.length ? Math.max(...idx) : from - 1;
    const next = (re: RegExp) => { for (let i = to + 1; i < group.length; i++) if (re.test(group[i].title)) return i; return -1; };
    if (/practice/i.test(text) && /Practice/.test(group[to + 1]?.title || '')) to++;
    if (/graded assignment/i.test(text) && !hits.some(t => /Graded Assignment/.test(t.title))) { const g = next(/Graded Assignment/); if (g >= 0) to = g; }
    if (to < from) continue;
    link(key, group.slice(from, to + 1).map(t => t.id));
    enCursor[n] = to + 1;
    continue;
  }
  link(key, matchTasks(b.title.replace(/^Tech · /, ''), BASE.filter(t => t.tr === b.track)).map(t => t.id));
}
// Weekly classes count toward "<course> — Review lectures".
for (let d = new Date(TERM.start + 'T00:00:00'); d <= new Date(TERM.end + 'T00:00:00'); d.setDate(d.getDate() + 1)) {
  const wd = d.getDay(); if (wd > 3) continue;
  const ds = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  SCH[wd].forEach(c => { if (c[3]) link(classKey(ds, c[0]), [`uni|${c[3]} — Review lectures`]); });
}

export const linkedTasks = (key: string) => (LINKS.get(key) || []).map(id => TASKS.find(t => t.id === id)!).filter(Boolean);

export const calendarItemStatus = (S: Progress, key: string) => {
  if (Object.prototype.hasOwnProperty.call(S, key)) return S[key] || 0;
  const ids = LINKS.get(key);
  if (!ids?.length) return 0;
  return ids.every(id => S[id] === 2) ? 2 : ids.some(id => (S[id] || 0) > 0) ? 1 : 0;
};

export const isCalendarItemDone = (S: Progress, key: string) => calendarItemStatus(S, key) === 2;

/** Keep calendar blocks aligned when a task changes in its track. */
export function setTaskStatus(S: Progress, task: Task, status: number): Progress {
  const next = { ...S, [task.id]: status };
  const keys = BLOCKS.get(task.id) || [];
  keys.forEach(key => {
    const ids = LINKS.get(key) || [];
    next[key] = ids.every(id => next[id] === 2) ? 2 : ids.some(id => (next[id] || 0) > 0) ? 1 : 0;
  });
  delete next[prevKey(task.id)];
  return next;
}

/** Cycle a calendar item through not started, in progress, and done. */
export function cycleCalendarStatus(S: Progress, key: string): { next: Progress; status: number; completed: string[] } {
  const currentStatus = calendarItemStatus(S, key);
  const status = (currentStatus + 1) % 3;
  const next = { ...S };
  const linked = LINKS.get(key) || [];
  const completed: string[] = [];

  if (!linked.length) {
    if (status) next[key] = status;
    else delete next[key];
    return { next, status, completed };
  }

  linked.forEach(id => {
    (BLOCKS.get(id) || []).forEach(block => {
      if (!Object.prototype.hasOwnProperty.call(next, block)) next[block] = calendarItemStatus(S, block);
    });
  });
  next[key] = status;

  linked.forEach(id => {
    const blocks = BLOCKS.get(id) || [];
    const activeCount = blocks.filter(block => next[block] > 0).length;
    const doneCount = blocks.filter(block => next[block] === 2).length;
    const current = S[id] || 0;
    if (activeCount && !Object.prototype.hasOwnProperty.call(next, prevKey(id))) next[prevKey(id)] = current;
    const previous = next[prevKey(id)];
    const value = doneCount === blocks.length ? 2 : activeCount ? 1 : (previous ?? current);
    next[id] = value;
    if (!activeCount) delete next[prevKey(id)];
    if (value === 2 && current !== 2) completed.push(id);
  });

  return { next, status, completed };
}

// Days with at least one completion, for the streak. Stored as 'day|YYYY-MM-DD' = 2 so it syncs with progress.
export const dayKey = (d: string) => 'day|' + d;
export const markActive = (S: Progress, d: string): Progress => (S[dayKey(d)] === 2 ? S : { ...S, [dayKey(d)]: 2 });
export function streak(S: Progress, today: string) {
  const d = new Date(today + 'T00:00:00'), key = () => dayKey(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  if (S[key()] !== 2) d.setDate(d.getDate() - 1);
  let n = 0;
  while (S[key()] === 2) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
