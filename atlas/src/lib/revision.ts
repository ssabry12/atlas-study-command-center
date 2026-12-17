import type { Exam } from './exams';

export type RevisionLecture = { id: string; title: string };

export const REVISION_COURSES: Record<string, RevisionLecture[]> = {
  CS307: [
    { id: 'lec-00', title: 'lecture00.pdf' },
    { id: 'lec-01', title: 'lecture01.pdf' },
    { id: 'lec-02', title: 'lecture02.pdf' },
    { id: 'lec-03', title: 'lecture03.pdf' },
    { id: 'lec-04', title: 'lecture04.pdf' },
    { id: 'lec-05', title: 'lecture05.pdf' },
    { id: 'lec-06', title: 'lecture06.pdf' },
    { id: 'lec-07', title: 'lecture07.pdf' },
    { id: 'lec-08', title: 'lecture08.pdf' },
    { id: 'lec-09', title: 'lecture09.pdf' },
    { id: 'lec-10', title: 'lecture10.pdf' },
  ],
  CS306: [
    { id: 'lec-01-02', title: 'Lecture 1 - Lecture 2' },
    { id: 'lec-03-04', title: 'Lecture 3 - Lecture 4' },
    { id: 'lec-05', title: 'Lecture 5' },
    { id: 'lec-06', title: 'Lecture 6' },
    { id: 'lec-07', title: 'Lecture 7' },
    { id: 'lec-08-09', title: 'Lecture 8-9' },
    { id: 'question-bank', title: 'Question Bank' },
  ],
  CS308: [
    { id: 'lec-01', title: 'dist-lec-01.pdf' },
    { id: 'lec-02', title: 'dist-lec-02.pdf' },
    { id: 'lec-03', title: 'dist-lec-03.pdf' },
    { id: 'lec-04', title: 'dist-lec-04.pdf' },
    { id: 'lec-05', title: 'dist-lec-05.pdf' },
    { id: 'lec-06', title: 'dist-lec-06.pdf' },
    { id: 'question-bank', title: 'Question Bank' },
  ],
  CS309: [
    { id: 'lec-01', title: 'ML-Lecture 1.pdf' },
    { id: 'lec-02', title: 'ML-Lecture 2.pdf' },
    { id: 'lec-03', title: 'ML-Lecture 3.pdf' },
    { id: 'lec-04', title: 'ML-Lecture 4.pdf' },
    { id: 'lec-05', title: 'ML-Lecture 5.pdf' },
    { id: 'lec-06', title: 'ML-Lecture 6.pdf' },
    { id: 'lec-07', title: 'ML-Lecture 7.pdf' },
    { id: 'lec-08', title: 'ML-Lecture 8.pdf' },
    { id: 'question-bank', title: 'Question Bank' },
  ],
  CS310: [
    { id: 'foundations', title: '01_Computational_Intelligence_Foundations.pdf' },
    { id: 'book', title: 'CS310-Book.pdf' },
    { id: 'nn', title: '02_nural network.pdf' },
    { id: 'swarm', title: 'Swarm_Intelligence_Lec03.pdf' },
    { id: 'fuzzy', title: 'Fuzzy_Systems_and_Rough_Sets.pdf' },
    { id: 'sheet-01', title: 'Sheet1' },
    { id: 'sheet-02', title: 'Sheet2' },
  ],
  HM104: [
    { id: 'lec-01', title: 'LEC 1' },
    { id: 'lec-02', title: 'LEC 2' },
    { id: 'lec-03', title: 'LEC 3' },
    { id: 'lec-04', title: 'LEC 4' },
    { id: 'lec-05', title: 'LEC 5' },
    { id: 'lec-06', title: 'LEC 6' },
    { id: 'lec-07', title: 'LEC 7' },
    { id: 'lec-08', title: 'LEC 8' },
  ],
};

export const COURSE_NAMES: Record<string, string> = {
  CS307: 'Knowledge Based Systems',
  CS306: 'Operating Systems II',
  CS308: 'Distributed Systems',
  CS309: 'Machine Learning',
  CS310: 'Computational Intelligence',
  HM104: 'Fundamentals of Economics',
};

const addDays = (date: string, days: number) => {
  const d = new Date(date + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export type RevisionSession = {
  examId: string;
  code: string;
  lectureId: string;
  title: string;
  date: string;
  slot: number;
};

const PRACTICAL_REVISION: Record<string, { id: string; title: string }[]> = {
  CS309: [{ id: 'practical-question-bank', title: 'Practical Question Bank — expected questions' }],
  CS306: [{ id: 'practical-question-bank', title: 'Practical Question Bank — expected questions' }],
  CS307: [{ id: 'project-discussion', title: 'Project Discussion Preparation' }],
  CS308: [{ id: 'project-discussion', title: 'Project Discussion Preparation' }],
  CS310: [{ id: 'project-discussion', title: 'Project Discussion Preparation' }],
};

export function revisionSessions(exam: Exam): RevisionSession[] {
  if (exam.type === 'Practical') {
    return (PRACTICAL_REVISION[exam.code] || []).map((item, i) => ({
      examId: exam.id,
      code: exam.code,
      lectureId: item.id,
      title: item.title,
      date: addDays(exam.date, exam.code === 'CS309' ? -2 : exam.code === 'CS306' ? -2 : -1),
      slot: i,
    }));
  }
  // The supplied lecture lists belong to final revision, never practical exams.
  if (exam.type !== 'Final') return [];
  const lectures = REVISION_COURSES[exam.code] || [];
  const window = exam.code === 'CS307' || exam.code === 'HM104' ? 8 : 7;
  const startOffset = -window;
  const dayFor = lectures.map((_, i) => Math.floor(i * window / lectures.length));
  const used = Array(window).fill(0);
  return lectures.map((lecture, i) => {
    const day = dayFor[i];
    const slot = used[day]++;
    return {
      examId: exam.id,
      code: exam.code,
      lectureId: lecture.id,
      title: lecture.title,
      date: addDays(exam.date, startOffset + day),
      slot,
    };
  });
}

export const revisionKey = (session: RevisionSession) =>
  `rev|${session.examId}|${session.code}|${session.lectureId}`;
