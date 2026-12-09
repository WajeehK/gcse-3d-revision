import { initPage, renderTex } from './core/page.js';
import { TOPICS, TOPIC, SUBJECTS } from './data/index.js';
import { courseFor, visible, boardInfo, mySubjects } from './core/store.js';
import { esc } from './core/shell.js';
import { ART } from './core/art.js';
import { inline } from './core/notes.js';
import { qid } from './core/progress.js';
import { auth } from './core/auth.js';

initPage();
const app = document.getElementById('app'), crumbs = document.getElementById('crumbs');
const params = new URLSearchParams(location.search);
const sub = SUBJECTS.find((s) => s.id === params.get('s'));
const tid = params.get('id'), study = params.get('study') === '1';
const NOTES = import.meta.glob('./notes/*.js');
/** Leitner boxes: a card in box n comes back after DAYS[n] days. */
const DAYS = [0, 1, 3, 7, 16, 35];
const KEY = () => `folio:cards:${auth.current()?.id || 'guest'}`;
const loadS = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch { return {}; } };
const S = loadS();
const saveS = () => localStorage.setItem(KEY(), JSON.stringify(S));
const now = () => Date.now();
const isDue = (c) => !S[c.id] || S[c.id].due <= now();
const crumb = (parts) => { crumbs.innerHTML = ['<span class="sep">/</span><span class="dot"></span>', ...parts.map((p, i) => (i ? '<span class="sep">/</span>' : '') + (p.href ? `<a class="subj" href="${p.href}">${esc(p.label)}</a>` : `<b>${esc(p.label)}</b>`))].join(''); };

/** Cards for a topic: every ":: Term :: definition" line in its notes, else its key points split at "is/are/=". */
function cardsFor(t, notes) {
  const out = [], src = notes[t.id] || '';
  for (const line of src.split('\n')) {
    const m = line.trim().replace(/^(\[[HS]\] )+/, '').match(/^::\s*(.+?)\s*::\s*(.+)$/);
    if (m) out.push({ front: m[1], back: m[2], kind: 'Key term' });
  }
  if (!out.length) t.keyPoints.forEach((p) => {
    const m = p.text.match(/^(.{6,80}?)\s(is|are|=|means|measures)\s(.{8,})$/);
    if (m) out.push({ front: `${m[1]} ${m[2]} …`, back: p.text, kind: 'Key fact' });
    else out.push({ front: `${t.title}: recall this key point`, back: p.text, kind: 'Key fact', hint: true });
  });
  return out.map((c) => ({ ...c, t, id: qid(t.id + '|' + c.front) }));
}

function pickSubject() {
  crumb([{ label: 'Flashcards' }]);
  app.innerHTML = `<section class="home-dash"><header class="dash-head"><div><p class="eyebrow">Spaced repetition</p><h1>Flashcards</h1>
    <p class="lede" style="margin:12px 0 0">Cards made from each topic’s key terms. Ones you know come back less often; ones you miss come back tomorrow.</p></div></header>
    <div class="dash-label"><h2>Choose a subject</h2></div>
    <div class="scard-grid">${mySubjects().map(({ subject, course }) => `<a class="scard s-${subject}" href="cards.html?s=${subject}"><div class="scard-art">${ART[subject]}</div><div class="scard-body"><span class="scard-board">${esc(boardInfo(course.board).name)}</span><h2>${SUBJECTS.find((x) => x.id === subject).name}</h2><div class="scard-foot"><span>Study or browse decks</span><span class="go">→</span></div></div></a>`).join('')}</div></section>`;
}

async function deck() {
  document.body.classList.add('s-' + sub.id);
  const notes = NOTES[`./notes/${sub.id}.js`] ? (await NOTES[`./notes/${sub.id}.js`]()).default : {};
  const cf = courseFor(sub.id);
  const topics = tid && TOPIC[tid] ? [TOPIC[tid]] : TOPICS.filter((t) => t.subject === sub.id && visible(t, cf));
  const cards = topics.flatMap((t) => cardsFor(t, notes));
  if (study) return session(cards.filter(isDue), topics.length === 1 ? topics[0].title : sub.name);
  document.title = `${sub.name} flashcards · Folio`;
  crumb([{ href: 'cards.html', label: 'Flashcards' }, { label: sub.name }]);
  const due = cards.filter(isDue).length, learnt = cards.filter((c) => S[c.id]?.b >= 3).length;
  const units = [...new Set(topics.map((t) => t.unit))];
  app.innerHTML = `<section class="qhub-sub"><a class="back" href="cards.html">← All flashcards</a>
    <header class="sub-head"><div><p class="eyebrow">${esc(boardInfo(cf.board)?.name || 'All boards')} · Flashcards</p><h1>${sub.name}</h1>
      <p class="lede">${cards.length} cards from ${topics.length} topics on your course.</p></div></header>
    <div class="q-overview"><div><span class="qo-k">Due now</span><b>${due}</b><small>cards to review</small></div><div><span class="qo-k">Learnt</span><b>${learnt}</b><small>in box 3 or higher</small></div>
      <div class="qo-acts">${due ? `<a class="pill solid" href="cards.html?s=${sub.id}&study=1">Study ${due} due card${due > 1 ? 's' : ''}</a>` : '<span class="pill" aria-disabled="true">All caught up</span>'}</div></div>
    ${units.map((u) => { const ts = topics.filter((t) => t.unit === u); return `<section class="unit"><h2>${esc(u)}<small>${ts.length} topic${ts.length > 1 ? 's' : ''}</small></h2><div class="rows">${ts.map((t) => { const cs = cards.filter((c) => c.t === t), d = cs.filter(isDue).length, l = cs.filter((c) => S[c.id]?.b >= 3).length;
      return `<div class="qrow"><span class="tr-main"><span class="tr-title">${esc(t.title)}</span><span class="prog"><span class="prog-bar"><i class="good" style="width:${cs.length ? Math.round((l / cs.length) * 100) : 0}%"></i></span>${l} / ${cs.length} learnt</span></span><span class="qrow-acts"><a class="qtype" href="cards.html?s=${sub.id}&id=${t.id}&study=1">${d ? 'Study' : 'Review'}<i>${d || cs.length}</i></a></span></div>`; }).join('')}</div></section>`; }).join('')}</section>`;
}

function session(list, label) {
  document.title = `Flashcards · ${label} · Folio`;
  crumb([{ href: 'cards.html', label: 'Flashcards' }, { href: `cards.html?s=${sub.id}`, label: sub.name }, { label: 'Study' }]);
  const q = [...list].sort(() => Math.random() - 0.5);
  let i = 0, knew = 0, missed = 0;
  const draw = () => {
    if (i >= q.length) {
      app.innerHTML = `<section class="qhub-prac fc-done"><p class="eyebrow">Session complete</p><h1>${q.length ? `${knew} of ${q.length} known` : 'Nothing due'}</h1>
        <p class="lede">${q.length ? `${missed} card${missed === 1 ? '' : 's'} will come back tomorrow. The rest are scheduled further out.` : 'Every card in this deck is scheduled for later. Come back tomorrow.'}</p>
        <p class="q-switch"><a class="pill solid" href="cards.html?s=${sub.id}">Back to ${esc(sub.name)} decks</a></p></section>`;
      return;
    }
    const c = q[i], box = S[c.id]?.b || 0;
    app.innerHTML = `<section class="qhub-prac fc"><a class="back" href="cards.html?s=${sub.id}">← ${esc(sub.name)} decks</a>
      <div class="fc-meta"><span>${esc(label)}</span><span>${i + 1} / ${q.length}</span></div><i class="mt-bar fc-bar"><i style="width:${(i / q.length) * 100}%"></i></i>
      <button type="button" class="fc-card" aria-label="Flip card"><span class="fc-face fc-front"><small>${c.kind} · ${esc(c.t.title)}</small><b>${inline(c.front)}</b><em>Tap to reveal</em></span>
        <span class="fc-face fc-back"><small>${esc(c.front)}</small><span>${inline(c.back)}</span></span></button>
      <div class="fc-acts" hidden><button type="button" class="pill big" data-r="0">Didn’t know</button><button type="button" class="pill solid big" data-r="1">Knew it</button></div>
      <p class="fc-box">Box ${box + 1} of ${DAYS.length}</p></section>`;
    renderTex(app);
  };
  app.onclick = (e) => {
    if (e.target.closest('.fc-card')) { app.querySelector('.fc-card').classList.toggle('flipped'); app.querySelector('.fc-acts').hidden = false; return; }
    const r = e.target.closest('[data-r]'); if (!r) return;
    const c = q[i], st = S[c.id] || { b: 0 };
    if (r.dataset.r === '1') { st.b = Math.min(DAYS.length - 1, st.b + 1); knew++; } else { st.b = 0; missed++; }
    st.due = now() + DAYS[st.b] * 864e5 - 36e5; if (r.dataset.r === '0') st.due = now() + 864e5 - 36e5;
    S[c.id] = st; saveS(); i++; draw();
  };
  draw();
}

if (!sub) pickSubject(); else deck();
