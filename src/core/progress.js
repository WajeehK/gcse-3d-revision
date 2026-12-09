/** Per-user practice progress in localStorage. Records the latest result for each question, keyed by a hash of its text. */
import { auth } from './auth.js';
const key = () => `folio:progress:${auth.current()?.id || 'guest'}`;
let cache = null, cacheKey = '';
function load() { const k = key(); if (cache && cacheKey === k) return cache; cacheKey = k; try { cache = JSON.parse(localStorage.getItem(k)) || {}; } catch { cache = {}; } cache.q ||= {}; return cache; }
const save = () => localStorage.setItem(cacheKey, JSON.stringify(cache));
export const qid = (text) => { let h = 2166136261; const s = String(text); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
/** kind 'm' (mcq: score 0|1) or 'x' (exam: score = marks got, of max). */
export function record(topicId, kind, text, score, max = 1) {
  if (!topicId) return; const d = load(); d.q[kind + qid(text)] = { t: topicId, s: score, m: max, at: Date.now() }; save();
}
export const result = (kind, text) => load().q[kind + qid(text)];
/** { done, ok, total, pct } for a topic's MCQs + exam marks. */
export function topicStats(topicId, q) {
  const d = load().q; let done = 0, ok = 0, total = 0, got = 0, max = 0;
  if (!q) return { done, ok, total, pct: 0 };
  q.mcq.forEach(([text]) => { total++; const r = d['m' + qid(text)]; if (r) { done++; ok += r.s; got += r.s; max += 1; } });
  q.exam.forEach(([marks, stem]) => { total++; const r = d['x' + qid(stem)]; if (r) { done++; got += r.s; max += r.m; if (r.s >= r.m) ok++; } });
  return { done, ok, total, pct: max ? Math.round((got / max) * 100) : 0, cover: total ? done / total : 0 };
}
export function subjectStats(topics, all) {
  let done = 0, total = 0, got = 0, max = 0; const d = load().q;
  topics.forEach((t) => { const q = all[t.id]; if (!q) return; q.mcq.forEach(([text]) => { total++; const r = d['m' + qid(text)]; if (r) { done++; got += r.s; max += 1; } }); q.exam.forEach(([, stem]) => { total++; const r = d['x' + qid(stem)]; if (r) { done++; got += r.s; max += r.m; } }); });
  return { done, total, pct: max ? Math.round((got / max) * 100) : 0, cover: total ? done / total : 0 };
}
/** MCQs and exam questions whose latest attempt was wrong / not full marks, as [q, topic] pairs. */
export function mistakes(topics, all) {
  const d = load().q, mcq = [], exam = [];
  topics.forEach((t) => { const q = all[t.id]; if (!q) return; q.mcq.forEach((x) => { const r = d['m' + qid(x[0])]; if (r && !r.s) mcq.push([x, t]); }); q.exam.forEach((x) => { const r = d['x' + qid(x[1])]; if (r && r.s < r.m) exam.push([x, t]); }); });
  return { mcq, exam };
}
/** Small bar + label. */
export const bar = (st, label = true) => st.done ? `<span class="prog" title="${st.done} of ${st.total} attempted · ${st.pct}% correct"><span class="prog-bar"><i style="width:${Math.max(4, Math.round(st.cover * 100))}%" class="${st.pct >= 70 ? 'good' : st.pct >= 40 ? 'mid' : 'low'}"></i></span>${label ? `<b>${st.pct}%</b>` : ''}</span>` : (label ? '<span class="prog prog-none">Not started</span>' : '');
