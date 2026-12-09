/**
 * Practice questions for a topic: multiple choice (instant feedback, score) and exam-style (marks, mark scheme reveal).
 * Data: src/questions/<subject>.js → { topicId: { mcq: [[question, [correct, ...distractors], explanation]], exam: [[marks, stem, [mark points], levels?]] } }
 * The correct option is written first in the data and shuffled (deterministically) for display.
 */
import { esc } from './shell.js';
import { inline, renderNotes } from './notes.js';
import { renderTex } from './page.js';
import { record, result } from './progress.js';

const QS = import.meta.glob('../questions/*.js');
export const loadQuestions = (subject) => (QS[`../questions/${subject}.js`] ? QS[`../questions/${subject}.js`]().then((m) => m.default) : Promise.resolve({}));

const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const order = (q, n) => { const idx = [...Array(n).keys()]; let h = hash(q); for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx; };
const L = 'ABCDEF';

function mcqCard(q, i, tag = '') {
  const [text, opts, why] = q, ord = order(text, opts.length);
  return `<li class="mcq" data-q="${i}"><p class="q-stem"><span class="q-n">${i + 1}</span><span>${tag}${inline(text)}</span></p>
    <div class="q-opts">${ord.map((k, j) => `<button type="button" class="q-opt" data-k="${k}"><b>${L[j]}</b><span>${inline(opts[k])}</span></button>`).join('')}</div>
    <p class="q-why" hidden><strong></strong> ${inline(why)}</p></li>`;
}
function examCard(q, i, tag = '') {
  const [marks, stem, ms, levels] = q;
  const prev = result('x', stem);
  const lv = levels ? `<div class="tbl"><table><thead><tr><th>Level</th><th>Descriptor</th></tr></thead><tbody>${levels.map(([a, b]) => `<tr><td>${inline(a)}</td><td>${inline(b)}</td></tr>`).join('')}</tbody></table></div>` : '';
  return `<li class="xq"><div class="xq-top"><span class="q-n">${i + 1}</span>${tag}<span class="xq-m">${marks} mark${marks > 1 ? 's' : ''}</span></div>
    <div class="xq-stem">${renderNotes(stem).replace(/<\/blockquote>\s*<blockquote class="quote">/g, '<br>')}</div>
    <textarea class="xq-ans" rows="${Math.min(8, 2 + marks)}" placeholder="Write your answer, then check it against the mark scheme"></textarea>
    <div class="xq-bar"><button type="button" class="xq-show" aria-expanded="false">Show mark scheme</button>${prev ? `<span class="xq-prev">Last time: ${prev.s}/${prev.m}</span>` : ''}</div>
    <div class="xq-ms" hidden><p class="xq-h">${levels ? 'Indicative content' : 'Mark scheme'}<span>${levels ? '' : 'Tick each point you made'}</span></p>${levels ? `<ul>${ms.map((p) => `<li>${inline(p.replace(/\s*\(1\)$/, ''))}</li>`).join('')}</ul><p class="xq-h">Levels</p>${lv}` : `<ul class="xq-pts">${ms.map((p, k) => `<li><label><input type="checkbox" data-pt="${k}"><span>${inline(p)}</span></label></li>`).join('')}</ul>`}
      <div class="xq-self"><span>Your mark</span><span class="xq-marks">${[...Array(marks + 1).keys()].map((m) => `<button type="button" data-mark="${m}"${prev && prev.s === m ? ' aria-pressed="true"' : ''}>${m}</button>`).join('')}</span><span class="xq-of">/ ${marks}</span></div></div></li>`;
}

/** Render lists into el. items: {mcq:[[q,topic?]], exam:[[q,topic?]]}. Pass only: 'mcq'|'exam' for a dedicated page (no type tabs). */
export function mount(el, { mcq, exam }, { title = 'Questions', note = '', onNew, only, topic, onAnswer } = {}) {
  let tab = only || 'mcq';
  const tagFor = (t) => (t ? `<a class="q-topic" href="topic.html?id=${t.id}">${esc(t.title)}</a>` : '');
  const draw = () => {
    const totalMarks = exam.reduce((a, [q]) => a + q[0], 0);
    const tabs = only ? '' : `<div class="qs-head">${title ? `<h2><span class="n">Q</span>${title}</h2>` : ''}<div class="seg" role="tablist">${[['mcq', `Multiple choice <i>${mcq.length}</i>`], ['exam', `Exam-style <i>${exam.length}</i>`]].map(([k, l]) => `<button type="button" role="tab" data-tab="${k}" aria-pressed="${tab === k}">${l}</button>`).join('')}</div></div>`;
    el.innerHTML = `${tabs}
      ${note ? `<p class="qs-note">${note}</p>` : ''}
      ${tab === 'mcq' ? `<div class="qs-score"><span data-score>0 of ${mcq.length} answered</span><span class="qs-acts">${onNew ? '<button type="button" class="qs-reset" data-new>New set</button>' : ''}<button type="button" class="qs-reset" data-reset>Reset</button></span></div>
        <ol class="qs-list">${mcq.map(([q, t], i) => mcqCard(q, i, tagFor(t))).join('')}</ol>`
      : `<div class="qs-score"><span>${exam.length} questions · ${totalMarks} marks</span><span class="qs-acts">${onNew ? '<button type="button" class="qs-reset" data-new>New set</button>' : ''}<button type="button" class="qs-reset" data-all>Show all mark schemes</button></span></div>
        <ol class="qs-list">${exam.map(([q, t], i) => examCard(q, i, tagFor(t))).join('')}</ol>`}`;
    renderTex(el);
  };
  const score = () => { const done = el.querySelectorAll('.mcq.done').length, ok = el.querySelectorAll('.mcq.ok').length, s = el.querySelector('[data-score]'); if (s) s.innerHTML = done ? `<b>${ok} / ${done}</b> correct · ${done} of ${mcq.length} answered${done === mcq.length ? ` · ${Math.round((ok / mcq.length) * 100)}%` : ''}` : `0 of ${mcq.length} answered`; };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tab) { tab = b.dataset.tab; draw(); return; }
    if (b.hasAttribute('data-reset')) { draw(); return; }
    if (b.hasAttribute('data-new')) { ({ mcq, exam } = onNew()); draw(); return; }
    if (b.hasAttribute('data-all')) { const open = b.textContent.startsWith('Show'); el.querySelectorAll('.xq-ms').forEach((m) => (m.hidden = !open)); el.querySelectorAll('.xq-show').forEach((x) => { x.textContent = open ? 'Hide mark scheme' : 'Show mark scheme'; x.setAttribute('aria-expanded', open); }); b.textContent = open ? 'Hide all mark schemes' : 'Show all mark schemes'; return; }
    if (b.dataset.mark != null) {
      const li = b.closest('.xq'), i = [...li.parentElement.children].indexOf(li), [xq, xt] = exam[i] || [];
      li.querySelectorAll('[data-mark]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (xq) { record((xt || topic)?.id, 'x', xq[1], +b.dataset.mark, xq[0]); onAnswer?.(); }
      return;
    }
    if (b.classList.contains('xq-show')) { const m = b.closest('.xq').querySelector('.xq-ms'), open = m.hidden; m.hidden = !open; b.textContent = open ? 'Hide mark scheme' : 'Show mark scheme'; b.setAttribute('aria-expanded', open); return; }
    if (b.classList.contains('q-opt')) {
      const li = b.closest('.mcq'); if (li.classList.contains('done')) return;
      const right = b.dataset.k === '0';
      const [mq, mt] = mcq[+li.dataset.q] || []; if (mq) { record((mt || topic)?.id, 'm', mq[0], right ? 1 : 0); onAnswer?.(); }
      li.classList.add('done', right ? 'ok' : 'no'); b.classList.add(right ? 'is-ok' : 'is-no');
      li.querySelector('.q-opt[data-k="0"]').classList.add('is-ok');
      li.querySelectorAll('.q-opt').forEach((o) => (o.disabled = true));
      const w = li.querySelector('.q-why'); w.hidden = false; w.querySelector('strong').textContent = right ? 'Correct.' : 'Not quite.';
      score();
    }
  });
  el.addEventListener('change', (e) => {
    if (e.target.dataset.pt == null) return;
    const li = e.target.closest('.xq'), n = li.querySelectorAll('[data-pt]:checked').length, btns = li.querySelectorAll('[data-mark]');
    btns[Math.min(n, btns.length - 1)]?.click();
  });
  draw();
}

/** Per-topic questions. */
export function mountTopicQuestions(el, topic) {
  if (!el) return;
  loadQuestions(topic.subject).then((all) => {
    const q = all[topic.id];
    if (!q) { el.remove(); return; }
    el.classList.add('qs');
    mount(el, { mcq: q.mcq.map((x) => [x]), exam: q.exam.map((x) => [x]) }, { topic });
  });
}

/** Mixed practice across a subject's topics. */
export function mountMixed(el, topics, subject) {
  loadQuestions(subject).then((all) => {
    const have = topics.filter((t) => all[t.id]);
    const pick = () => {
      const m = [], x = [];
      have.forEach((t) => { all[t.id].mcq.forEach((q) => m.push([q, t])); all[t.id].exam.forEach((q) => x.push([q, t])); });
      const sh = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      return { mcq: sh(m).slice(0, 10), exam: sh(x).slice(0, 5) };
    };
    el.classList.add('qs', 'qs-mixed');
    const n = have.reduce((a, t) => a + all[t.id].mcq.length, 0), k = have.reduce((a, t) => a + all[t.id].exam.length, 0);
    mount(el, pick(), { title: 'Mixed practice', note: `A random set drawn from ${n} multiple-choice and ${k} exam-style questions across ${have.length} topics on your course.`, onNew: pick });
  });
}
