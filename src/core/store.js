import { auth } from './auth.js';
import { BOARDS } from '../data/index.js';

/** Options shown in onboarding. Combined Science covers Biology, Chemistry and Physics content (no separate-only points). */
export const COURSE_OPTIONS = [
  { id: 'maths', name: 'Maths', desc: 'Number, algebra, ratio, geometry, probability & statistics' },
  { id: 'biology', name: 'Biology', desc: 'Separate science (triple)' },
  { id: 'chemistry', name: 'Chemistry', desc: 'Separate science (triple)' },
  { id: 'physics', name: 'Physics', desc: 'Separate science (triple)' },
  { id: 'combined', name: 'Combined Science', desc: 'Double award: biology, chemistry & physics' },
];
export const SCIENCES = ['biology', 'chemistry', 'physics'];
export const boardInfo = (id) => BOARDS.find((b) => b.id === id);
export const tierLabels = (board) => (board === 'cie' ? ['Core', 'Extended'] : ['Foundation', 'Higher']);
export const tierName = (c) => tierLabels(c.board)[c.tier === 'higher' ? 1 : 0];
export const courseName = (c) => COURSE_OPTIONS.find((o) => o.id === c.subject)?.name;

export const courses = () => auth.current()?.profile?.courses || [];
/** Course settings that apply to a subject: { board, higher, separate, mine, combined } */
export function courseFor(subject) {
  const cs = courses();
  const c = cs.find((x) => x.subject === subject) || (subject !== 'maths' && cs.find((x) => x.subject === 'combined'));
  if (!c) return { board: 'all', higher: true, separate: true, mine: false, combined: false };
  return { board: c.board, higher: c.tier === 'higher', separate: c.subject !== 'combined', mine: true, combined: c.subject === 'combined', course: c };
}
/** The subjects the user studies, each with its course (Combined Science expands to three). */
export function mySubjects() {
  const out = [];
  for (const c of courses()) {
    if (c.subject === 'combined') SCIENCES.forEach((s) => out.push({ subject: s, course: c }));
    else out.push({ subject: c.subject, course: c });
  }
  const order = ['maths', 'biology', 'chemistry', 'physics'];
  return out.sort((a, b) => order.indexOf(a.subject) - order.indexOf(b.subject));
}
export const onBoard = (t, s = courseFor(t.subject)) => s.board === 'all' || t.boards.includes(s.board);
export const visible = (t, s = courseFor(t.subject)) => onBoard(t, s) && (s.higher || !t.higher) && (t.subject === 'maths' || s.separate || !t.separate);
