// Everything on one day (classes, track dates, study plan, your events), each with the key used to mark it done.
import { TASKS, TERM, TR, SCH, TrackKey } from './data';
import { Ev, c24, tmin } from './logic';
import { classKey, eventKey, planKey } from './done';
import { PlanBlock, planOn } from './plan';
import { EXAMS, PRACTICAL_EXAM_COLOR, PRACTICAL_REVISION_COLOR, examKey } from './exams';
import { COURSE_NAMES, revisionKey, revisionSessions } from './revision';

export type Fil = { cls: boolean; stan: boolean; plan: boolean; mine: boolean; tracks: boolean; exam: boolean };
export type CalItem = {
  k: 'cls' | 'stan' | 'plan' | 'mine' | 'track' | 'exam' | 'revision';
  t: string; sub: string; detail: string; group: string;
  s: number | null; dur: number; c: string; day: string; key: string;
  eid?: string; ev?: Ev;
};
export const ALL: Fil = { cls: true, stan: true, plan: true, mine: true, tracks: true, exam: true };
export const shortName = (k: string) => (k && TR[k as TrackKey] ? TR[k as TrackKey].n.split(/[·→]/)[0].trim() : 'Personal');

export function itemsForDay(ds: string, events: Ev[], fil: Fil): CalItem[] {
  const wd = new Date(ds + 'T00:00:00').getDay(), a: CalItem[] = [];
  if (fil.cls && wd <= 3 && ds >= TERM.start && ds <= TERM.end) SCH[wd].forEach(c => a.push({ k: 'cls', t: c[1], sub: c[2], detail: `${c[1]} — ${c[2]}. Repeats every week until ${TERM.end}.`, group: 'Classes', s: tmin(c24(c[0])), dur: 120, c: TR.uni.c, day: ds, key: classKey(ds, c[0]) }));
  if (fil.stan) TASKS.filter(t => t.tr === 'stan' && t.d === ds).forEach(t => a.push({ k: 'stan', t: t.title.replace(/^(Deadline|Lecture): /, ''), sub: t.due ? 'Stanford deadline' : 'Stanford lecture', detail: t.due ? 'Official Stanford deadline. The study plan treats the lectures as self-paced through 24 Jan.' : 'Original Stanford lecture date. The evening study plan reschedules the lecture content.', group: 'Stanford', s: null, dur: 0, c: t.due ? TR.stan.c : '#be123c', day: ds, key: t.id }));
  if (fil.tracks) TASKS.filter(t => t.tr !== 'stan' && !t.id.startsWith('ev|') && t.d === ds).forEach(t => a.push({ k: 'track', t: t.title, sub: TR[t.tr].n, detail: t.note || TR[t.tr].d, group: TR[t.tr].n, s: t.time ? tmin(t.time) : null, dur: t.time ? (t.minutes || 60) : 0, c: TR[t.tr].c, day: ds, key: t.id }));
  if (fil.plan) planOn(ds).forEach((b: PlanBlock) => a.push({ k: 'plan', t: b.title, sub: shortName(b.track), detail: b.extra ? `${b.detail}\n\n${b.extra}` : b.detail, group: b.slot === 'assignment' ? 'Assignments' : b.slot === 'english' ? 'English' : shortName(b.track), s: b.start, dur: b.dur, c: TR[b.track].c, day: ds, key: planKey(b) }));
  if (fil.exam) EXAMS.filter(e => e.date === ds).forEach(e => a.push({
    k: 'exam', t: `${e.title} · ${e.code}`, sub: e.type === 'Practical' ? `Practical${e.location ? ` · ${e.location}` : ''}` : 'Final exam',
    detail: `${e.code} · ${e.type}${e.location ? ` · ${e.location}` : ''}`, group: e.type === 'Practical' ? 'Practical exams' : 'Final exams',
    s: e.start, dur: e.end - e.start, c: e.type === 'Practical' ? PRACTICAL_EXAM_COLOR : '#f43f5e', day: ds, key: examKey(e.id),
  }));
  if (fil.exam) EXAMS.forEach(exam => revisionSessions(exam).filter(s => s.date === ds).forEach(s => {
    a.push({
      k: 'revision', t: `${COURSE_NAMES[s.code]} · ${s.title}`, sub: `${exam.type} revision · ${s.code}`,
      detail: `${exam.type === 'Final' ? 'Final' : 'Practical'} revision for ${COURSE_NAMES[s.code]} · ${s.title}`, group: `${COURSE_NAMES[s.code]} revision`,
      s: 1080 + s.slot * 75, dur: 75, c: exam.type === 'Practical' ? PRACTICAL_REVISION_COLOR : '#60a5fa', day: ds, key: revisionKey(s),
    });
  }));
  if (fil.mine) events.filter(e => e.date === ds).forEach(e => a.push({ k: 'mine', t: e.title, sub: shortName(e.track), detail: '', group: shortName(e.track), s: e.time ? tmin(e.time) : null, dur: e.minutes || 60, c: TR[e.track as TrackKey]?.c || '#8b93a8', eid: e.id, ev: e, day: ds, key: eventKey(e.id) }));
  return a;
}

