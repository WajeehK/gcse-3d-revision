import { auth } from './auth.js';
import { BOARDS, NOTIER, TOPICS } from '../data/index.js';

/** Options shown in onboarding. Combined Science covers Biology, Chemistry and Physics content (no separate-only points). */
export const COURSE_OPTIONS = [
  // subjects only appear once they have topics
  { id: 'maths', name: 'Maths', desc: 'Number, algebra, ratio, geometry, probability & statistics' },
  { id: 'biology', name: 'Biology', desc: 'Separate science (triple)' },
  { id: 'chemistry', name: 'Chemistry', desc: 'Separate science (triple)' },
  { id: 'physics', name: 'Physics', desc: 'Separate science (triple)' },
  { id: 'combined', name: 'Combined Science', desc: 'Double award: biology, chemistry & physics' },
  { id: 'computing', name: 'Computer Science', desc: 'Algorithms, programming, data, hardware & networks' },
  { id: 'business', name: 'Business', desc: 'Enterprise, marketing, finance, people & operations' },
  { id: 'geography', name: 'Geography', desc: 'Hazards, landscapes, cities, development & resources' },
  { id: 'history', name: 'History', desc: 'Medicine, Germany, Cold War, Elizabethans & more' },
  { id: 'englang', name: 'English Language', desc: 'Reading analysis, writing & spoken language' },
  { id: 'englit', name: 'English Literature', desc: 'Shakespeare, 19th-century novels, drama & poetry' },
].filter((o) => o.id === 'combined' || TOPICS.some((t) => t.subject === o.id));
export const SCIENCES = ['biology', 'chemistry', 'physics'];
export const boardInfo = (id) => BOARDS.find((b) => b.id === id) || { id: 'all', short: 'All boards', name: 'All boards' };
export const tierLabels = (board) => (board === 'cie' ? ['Core', 'Extended'] : ['Foundation', 'Higher']);
export const hasTier = (subject) => !NOTIER.includes(subject);
export const tierName = (c) => (hasTier(c.subject) ? tierLabels(c.board)[c.tier === 'higher' ? 1 : 0] : '');
export const courseName = (c) => COURSE_OPTIONS.find((o) => o.id === c.subject)?.name;

export const courses = () => auth.current()?.profile?.courses || [];
/** Course settings that apply to a subject: { board, higher, separate, mine, combined } */
export function courseFor(subject) {
  const cs = courses();
  const c = cs.find((x) => x.subject === subject) || (SCIENCES.includes(subject) && cs.find((x) => x.subject === 'combined'));
  if (!c) return { board: 'all', higher: true, separate: true, mine: false, combined: false };
  if (c.board === 'all') return { board: 'all', higher: true, tiered: hasTier(subject), separate: true, mine: true, combined: false, course: c };
  return { board: c.board, higher: c.tier === 'higher' || !hasTier(subject), tiered: hasTier(subject), separate: c.subject !== 'combined', mine: true, combined: c.subject === 'combined', course: c };
}
/** The subjects the user studies, each with its course (Combined Science expands to three). */
export function mySubjects() {
  const out = [];
  for (const c of courses()) {
    if (c.subject === 'combined') SCIENCES.forEach((s) => out.push({ subject: s, course: c }));
    else out.push({ subject: c.subject, course: c });
  }
  const order = ['maths', 'biology', 'chemistry', 'physics', 'englang', 'englit', 'computing', 'business', 'geography', 'history'];
  return out.sort((a, b) => order.indexOf(a.subject) - order.indexOf(b.subject));
}
export const onBoard = (t, s = courseFor(t.subject)) => s.board === 'all' || t.boards.includes(s.board);
/** Dev mode can switch off the board/tier filter (localStorage flag, set from the dev panel). */
const devAll = () => { try { return auth.current()?.profile?.dev === true && (JSON.parse(localStorage.getItem('folio:dev')) || {}).showAll !== false; } catch { return false; } };
export const visible = (t, s = courseFor(t.subject)) => devAll() || onBoard(t, s) && (s.higher || !t.higher) && (!SCIENCES.includes(t.subject) || s.separate || !t.separate);
