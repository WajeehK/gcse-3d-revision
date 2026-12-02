import { TOPICS, BOARDS } from '../data/index.js';

const get = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export function settings() { return { board: 'all', higher: true, separate: true, ...get('folio:settings', {}) }; }
export function saveSettings(patch) { const s = { ...settings(), ...patch }; set('folio:settings', s); window.dispatchEvent(new CustomEvent('folio:settings', { detail: s })); return s; }
export const boardInfo = (id) => BOARDS.find((b) => b.id === id);
export function tierLabels(s = settings()) {
  const cie = s.board === 'cie';
  return cie ? ['Core', 'Extended'] : ['Foundation', 'Higher'];
}
export function onBoard(t, s = settings()) { return s.board === 'all' || t.boards.includes(s.board); }
export function visible(t, s = settings()) {
  return onBoard(t, s) && (s.higher || !t.higher) && (t.subject === 'maths' || s.separate || !t.separate);
}
export function points(t, s = settings()) {
  return t.keyPoints.map((p, i) => ({ ...p, i })).filter((p) => (s.higher || !p.higher) && (t.subject === 'maths' || s.separate || !p.separate));
}
export const ticks = (id) => get('chk:' + id, []);
export const setTicks = (id, arr) => set('chk:' + id, arr);
export function progress(t, s = settings()) {
  const ps = points(t, s), tk = new Set(ticks(t.id));
  const done = ps.filter((p) => tk.has(p.i)).length;
  return { done, total: ps.length, pct: ps.length ? done / ps.length : 0 };
}
export function subjectProgress(subject, s = settings()) {
  const list = TOPICS.filter((t) => t.subject === subject && visible(t, s));
  let done = 0, total = 0, started = 0, complete = 0;
  for (const t of list) { const p = progress(t, s); done += p.done; total += p.total; if (p.done) started++; if (p.total && p.done === p.total) complete++; }
  return { topics: list.length, done, total, pct: total ? done / total : 0, started, complete };
}
export const last = () => get('folio:last', null);
export const setLast = (v) => set('folio:last', { ...v, at: Date.now() });
