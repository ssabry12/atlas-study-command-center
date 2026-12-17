export type ExamType = 'Practical' | 'Final';
export const PRACTICAL_EXAM_COLOR = '#a78bfa';
export const PRACTICAL_REVISION_COLOR = '#22d3ee';

export type Exam = {
  id: string;
  title: string;
  code: string;
  date: string;
  start: number;
  end: number;
  type: ExamType;
  location?: string;
};

const exam = (id: string, title: string, code: string, date: string, time: string, type: ExamType, location?: string): Exam => {
  const [start, end] = time.split('-');
  const mins = (value: string) => {
    const [h, m] = value.split(':').map(Number);
    return h * 60 + m;
  };
  return { id, title, code, date, start: mins(start), end: mins(end), type, location };
};

export const EXAMS: Exam[] = [
  exam('pr-machine-learning', 'Machine Learning Practical', 'CS309', '2026-12-20', '10:00-11:45', 'Practical', 'Lab 6'),
  exam('pr-operating-systems', 'Operating Systems II Practical', 'CS306', '2026-12-21', '10:00-12:00', 'Practical', 'AI Lab'),
  exam('pr-knowledge-based', 'Knowledge Based Systems Practical', 'CS307', '2026-12-22', '13:00-13:45', 'Practical', 'C0-16'),
  exam('pr-distributed-systems', 'Distributed Systems Practical', 'CS308', '2026-12-23', '10:00-10:45', 'Practical', 'C0-16'),
  exam('pr-computational-intelligence', 'Computational Intelligence Practical', 'CS310', '2026-12-23', '10:00-10:45', 'Practical', 'C0-12'),

  exam('final-machine-learning', 'Machine Learning Final', 'CS309', '2027-01-03', '10:00-12:00', 'Final'),
  exam('final-computational-intelligence', 'Computational Intelligence Final', 'CS310', '2027-01-10', '10:00-12:00', 'Final'),
  exam('final-knowledge-based', 'Knowledge Based Systems Final', 'CS307', '2027-01-13', '10:00-12:00', 'Final'),
  exam('final-distributed-systems', 'Distributed Systems Final', 'CS308', '2027-01-17', '10:00-12:00', 'Final'),
  exam('final-operating-systems', 'Operating Systems II Final', 'CS306', '2027-01-20', '10:00-12:00', 'Final'),
  exam('final-economics', 'Fundamentals of Economics Final', 'HM104', '2027-01-20', '13:00-14:00', 'Final'),
];

export const examKey = (id: string) => `exam|${id}`;
