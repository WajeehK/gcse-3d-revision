import { initPage, renderTex } from './core/page.js';
import { TOPICS, SUBJECTS } from './data/index.js';
import { courseFor, visible, boardInfo, mySubjects } from './core/store.js';
import { esc } from './core/shell.js';
import { ART } from './core/art.js';
import { inline, renderNotes } from './core/notes.js';
import { loadQuestions } from './core/questions.js';
import { record } from './core/progress.js';
import { auth } from './core/auth.js';

initPage();
const app = document.getElementById('app'), crumbs = document.getElementById('crumbs');
const sid = new URLSearchParams(location.search).get('s');
const sub = SUBJECTS.find((s) => s.id === sid);
const HKEY = () => `folio:mocks:${auth.current()?.id || 'guest'}`;
const history = () => { try { return JSON.parse(localStorage.getItem(HKEY())) || []; } catch { return []; } };
const LENGTHS = [
  { id: 'short', name: 'Quick paper', mins: 20, mcq: 10, exam: 3 },
  { id: 'full', name: 'Full paper', mins: 45, mcq: 20, exam: 6 },
];
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const L = 'ABCDEF';
const crumb = (parts) => { crumbs.innerHTML = ['<span class="sep">/</span><span class="dot"></span>', ...parts.map((p, i) => (i ? '<span class="sep">/</span>' : '') + (p.href ? `<a class="subj" href="${p.href}">${esc(p.label)}</a>` : `<b>${esc(p.label)}</b>`))].join(''); };

function pickSubject() {
  crumb([{ label: 'Mock papers' }]);
  const h = history();
  app.innerHTML = `<section class="home-dash"><header class="dash-head"><div><p class="eyebrow">Exam practice</p><h1>Mock papers</h1>
    <p class="lede" style="margin:12px 0 0">Timed papers that mix multiple-choice and exam-style questions from across your course. Mark the written answers against the mark scheme at the end.</p></div></header>
    <div class="dash-label"><h2>Choose a subject</h2></div>
    <div class="scard-grid">${mySubjects().map(({ subject, course }) => { const s = SUBJECTS.find((x) => x.id === subject), last = h.find((r) => r.s === subject);
      return `<a class="scard s-${subject}" href="mock.html?s=${subject}"><div class="scard-art">${ART[subject]}</div><div class="scard-body"><span class="scard-board">${esc(boardInfo(course.board).name)}</span><h2>${s.name}</h2>
        <p class="scard-meta">${last ? `Last mock: <b>${last.pct}%</b> · ${new Date(last.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : 'No mocks yet'}</p><div class="scard-foot"><span>20 or 45 minutes</span><span class="go">→</span></div></div></a>`; }).join('')}</div></section>`;
}

async function setup() {
  document.body.classList.add('s-' + sub.id);
  document.title = `${sub.name} mock paper · Folio`;
  crumb([{ href: 'mock.html', label: 'Mock papers' }, { label: sub.name }]);
  const all = await loadQuestions(sub.id), cf = courseFor(sub.id);
  const topics = TOPICS.filter((t) => t.subject === sub.id && visible(t, cf) && all[t.id]);
  const units = [...new Set(topics.map((t) => t.unit))];
  const h = history().filter((r) => r.s === sub.id).slice(0, 5);
  app.innerHTML = `<section class="qhub-sub mock-setup"><a class="back" href="mock.html">← All mock papers</a>
    <header class="sub-head"><div><p class="eyebrow">${esc(boardInfo(cf.board)?.name || 'All boards')} · Mock paper</p><h1>${sub.name}</h1>
      <p class="lede">Questions are drawn at random from ${topics.length} topics on your course.</p></div></header>
    <div class="mock-opts">${LENGTHS.map((l, i) => `<label class="mock-opt"><input type="radio" name="len" value="${l.id}" ${i ? '' : 'checked'}><span><b>${l.name}</b><small>${l.mins} minutes · ${l.mcq} multiple-choice · ${l.exam} exam-style</small></span></label>`).join('')}</div>
    <details class="mock-units"><summary>Units included <small>${units.length} of ${units.length}</small></summary><div>${units.map((u) => `<label class="chk"><input type="checkbox" value="${esc(u)}" checked> ${esc(u)}</label>`).join('')}</div></details>
    <div class="mock-go"><button type="button" class="pill solid big" data-start>Start paper</button><span>The timer starts straight away. You can submit early.</span></div>
    ${h.length ? `<div class="unit"><h2>Recent attempts</h2><div class="rows">${h.map((r) => `<div class="qrow"><span class="tr-main"><span class="tr-title">${r.name} · ${r.got} / ${r.max} marks</span><span class="prog-none">${new Date(r.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${Math.round(r.secs / 60)} min</span></span><b class="mock-pct">${r.pct}%</b></div>`).join('')}</div></div>` : ''}</section>`;
  app.querySelector('[data-start]').addEventListener('click', () => {
    const len = LENGTHS.find((l) => l.id === app.querySelector('[name=len]:checked').value);
    const keep = new Set([...app.querySelectorAll('.mock-units input:checked')].map((i) => i.value));
    const ts = topics.filter((t) => keep.has(t.unit));
    if (!ts.length) return;
    const m = shuffle(ts.flatMap((t) => all[t.id].mcq.map((q) => [q, t]))).slice(0, len.mcq);
    const x = shuffle(ts.flatMap((t) => all[t.id].exam.map((q) => [q, t]))).slice(0, len.exam);
    paper(len, m, x);
  });
}

function paper(len, mcq, exam) {
  const total = mcq.length + exam.reduce((a, [q]) => a + q[0], 0);
  const end = Date.now() + len.mins * 60000, start = Date.now();
  const ords = mcq.map(([q]) => shuffle([...q[1].keys()]));
  app.innerHTML = `<section class="qhub-prac mock-paper">
    <div class="mock-timer"><span><b>${esc(sub.name)}</b> · ${len.name}</span><span class="mt-time" aria-live="polite"></span><span class="mt-left">${total} marks</span><button type="button" class="pill solid" data-submit>Submit</button><i class="mt-bar"><i></i></i></div>
    <h2 class="mock-sec">Section A · Multiple choice <small>${mcq.length} marks</small></h2>
    <ol class="qs-list">${mcq.map(([q, t], i) => `<li class="mcq" data-q="${i}"><p class="q-stem"><span class="q-n">${i + 1}</span><span>${inline(q[0])}</span></p>
      <div class="q-opts">${ords[i].map((k, j) => `<button type="button" class="q-opt" data-k="${k}"><b>${L[j]}</b><span>${inline(q[1][k])}</span></button>`).join('')}</div><p class="q-why" hidden></p></li>`).join('')}</ol>
    <h2 class="mock-sec">Section B · Exam-style <small>${total - mcq.length} marks</small></h2>
    <ol class="qs-list" start="${mcq.length + 1}">${exam.map(([q], i) => `<li class="xq"><div class="xq-top"><span class="q-n">${mcq.length + i + 1}</span><span class="xq-m">${q[0]} mark${q[0] > 1 ? 's' : ''}</span></div>
      <div class="xq-stem">${renderNotes(q[1])}</div><textarea class="xq-ans" rows="${Math.min(9, 2 + q[0])}" placeholder="Your answer"></textarea><div class="xq-ms" hidden></div></li>`).join('')}</ol>
    <div class="mock-go"><button type="button" class="pill solid big" data-submit>Submit paper</button></div></section>`;
  renderTex(app);
  window.scrollTo(0, 0);
  const tEl = app.querySelector('.mt-time'), bar = app.querySelector('.mt-bar i');
  const tick = () => { const left = Math.max(0, end - Date.now()), s = Math.ceil(left / 1000); tEl.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; tEl.classList.toggle('low', s < 120); bar.style.width = `${(left / (len.mins * 60000)) * 100}%`; if (!left) submit(true); };
  const iv = setInterval(tick, 1000); tick();
  window.onbeforeunload = () => true;
  app.addEventListener('click', (e) => {
    const b = e.target.closest('.q-opt'); if (b && !app.classList.contains('marked')) { b.closest('.q-opts').querySelectorAll('.q-opt').forEach((o) => o.classList.toggle('picked', o === b)); }
    if (e.target.closest('[data-submit]') && !app.classList.contains('marked')) { if (confirm('Submit your paper now?')) submit(false); }
  });
  function submit(timeUp) {
    clearInterval(iv); window.onbeforeunload = null; app.classList.add('marked');
    let ok = 0;
    app.querySelectorAll('.mcq').forEach((li, i) => {
      const [q, t] = mcq[i], pick = li.querySelector('.picked'), right = pick?.dataset.k === '0';
      if (right) ok++;
      li.classList.add('done', right ? 'ok' : 'no'); pick?.classList.remove('picked'); pick?.classList.add(right ? 'is-ok' : 'is-no'); li.querySelector('.q-opt[data-k="0"]').classList.add('is-ok');
      li.querySelectorAll('.q-opt').forEach((o) => (o.disabled = true));
      const w = li.querySelector('.q-why'); w.hidden = false; w.innerHTML = `<strong>${right ? 'Correct.' : pick ? 'Not quite.' : 'Not answered.'}</strong> ${inline(q[2])}`;
      record(t.id, 'm', q[0], right ? 1 : 0);
    });
    const marks = exam.map(() => 0);
    app.querySelectorAll('.xq').forEach((li, i) => {
      const [q] = exam[i], ms = li.querySelector('.xq-ms'); li.querySelector('.xq-ans').readOnly = true; ms.hidden = false;
      ms.innerHTML = `<p class="xq-h">${q[3] ? 'Indicative content' : 'Mark scheme'}</p><ul>${q[2].map((p) => `<li>${inline(p)}</li>`).join('')}</ul>
        <div class="xq-self"><span>Your mark</span><span class="xq-marks">${[...Array(q[0] + 1).keys()].map((m) => `<button type="button" data-mark="${m}"${m ? '' : ' aria-pressed="true"'}>${m}</button>`).join('')}</span><span class="xq-of">/ ${q[0]}</span></div>`;
    });
    renderTex(app);
    const secs = Math.round((Date.now() - start) / 1000);
    const head = document.createElement('div'); head.className = 'mock-result';
    app.querySelector('.mock-timer').replaceWith(head);
    const save = () => {
      const got = ok + marks.reduce((a, b) => a + b, 0), pct = Math.round((got / total) * 100);
      head.innerHTML = `<div><p class="eyebrow">${timeUp ? 'Time’s up' : 'Paper submitted'} · ${Math.floor(secs / 60)} min ${secs % 60} s</p><h1>${got} / ${total} <small>${pct}%</small></h1>
        <p class="lede">Section A: ${ok} / ${mcq.length} · Section B: ${got - ok} / ${total - mcq.length}. Mark each written answer below using the mark scheme; your score updates as you go.</p></div>
        <div class="qo-acts"><a class="pill" href="mock.html?s=${sub.id}">New paper</a><a class="pill" href="questions.html?s=${sub.id}">Topic questions</a></div>`;
      const h = history().filter((r) => r.id !== start); h.unshift({ id: start, s: sub.id, name: len.name, got, max: total, pct, at: start, secs }); localStorage.setItem(HKEY(), JSON.stringify(h.slice(0, 30)));
    };
    app.querySelectorAll('.xq').forEach((li, i) => li.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mark]'); if (!b) return;
      li.querySelectorAll('[data-mark]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      marks[i] = +b.dataset.mark; record(exam[i][1].id, 'x', exam[i][0][1], marks[i], exam[i][0][0]); save();
    }));
    save(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

if (!sub) pickSubject(); else setup();
