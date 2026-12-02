import { initPage } from './core/page.js';
import { TOPICS, TOPIC, SUBJECTS } from './data/index.js';
import { courseFor, visible, tierLabels } from './core/store.js';
import { boardBadges, tierBadges } from './core/ui.js';
import { esc, urlFor } from './core/shell.js';
import { renderNotes } from './core/notes.js';
import { renderTex } from './core/page.js';
import { mountTopicQuestions } from './core/questions.js';

const id = new URLSearchParams(location.search).get('id');
const t = TOPIC[id] || TOPICS[0];
if (t.scene) location.replace(t.scene);
const sub = SUBJECTS.find((s) => s.id === t.subject);
document.body.classList.add('s-' + t.subject);
document.title = `${t.title} · ${sub.name} · Folio`;
initPage();
document.querySelectorAll('.subnav a').forEach((a) => a.href.endsWith('s=' + t.subject) && a.setAttribute('aria-current', 'page'));
document.getElementById('crumbs').innerHTML = `<span class="sep">/</span><span class="dot"></span><a class="subj" href="subject.html?s=${t.subject}">${sub.name}</a><span class="sep subj">/</span><b>${esc(t.title)}</b>`;

const NOTES = import.meta.glob('./notes/*.js'), FIGS = import.meta.glob('./viz/*.js'), MODELS = import.meta.glob('./models/[a-z]*.js');
const load = (g, k) => (g[k] ? g[k]().then((m) => m.default) : Promise.resolve({}));

const app = document.getElementById('app');
const s = courseFor(t.subject), tierWord = tierLabels(s.board)[1];
const list = TOPICS.filter((x) => x.subject === t.subject && (visible(x, s) || x === t));
const k = list.indexOf(t), prev = list[k - 1], next = list[k + 1];
const unitList = list.filter((x) => x.unit === t.unit);
const pts = t.keyPoints.filter((p) => !(p.separate && !s.separate));
const eqs = t.equations.length ? `<div class="eq-card"><p class="eq-h">Key equations</p>${t.equations.map((e) => `<div class="tex">${esc(e)}</div>`).join('')}</div>` : '';

function draw(notes, figs, model) {
  const body = notes ? renderNotes(notes, { figs, course: s, tierWord }) : '';
  const fig0 = !notes && figs[t.id] ? `<figure class="fig">${figs[t.id]()}</figure>` : '';
  const side = model ? '' : `<aside class="side"><p class="side-h">${esc(t.unit)}</p>${unitList.map((x) => `<a href="${urlFor(x)}" ${x === t ? 'aria-current="page"' : ''}><span>${esc(x.title)}</span>${x.model ? '<i class="kind k3d">◆</i>' : ''}</a>`).join('')}
      <a class="side-all" href="subject.html?s=${t.subject}">All ${sub.name} topics →</a></aside>`;
  app.className = model ? 'topic m-topic' : 'topic-notes';
  app.innerHTML = `${side}<article class="notes notes-page">
      <p class="eyebrow">${sub.name} · ${esc(t.unit)}</p>
      <h1>${esc(t.title)}</h1>
      <div class="t-badges">${tierBadges(t, s)}${boardBadges(t, s)}<a class="q-jump" href="#questions">Practice questions ↓</a></div>
      ${visible(t, s) ? '' : '<div class="callout warn"><strong>Not on your course.</strong> Your board or tier doesn’t examine this topic. It’s shown for reference.</div>'}
      <div class="summary-card"><p class="eq-h">At a glance</p><ul>${pts.map((p) => `<li>${esc(p.text)}${p.higher ? `<em class="flag">${tierWord}</em>` : ''}</li>`).join('')}</ul></div>
      ${eqs}
      <div class="note-body">${fig0}${body || ''}</div>
      ${t.tip && !notes ? `<div class="callout tip"><strong>Exam tip</strong> ${esc(t.tip)}</div>` : ''}
      <section class="qs-mount" id="questions"></section>
      <nav class="pager">${prev ? `<a href="${urlFor(prev)}"><span>← Previous</span>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="nx" href="${urlFor(next)}"><span>Next →</span>${esc(next.title)}</a>` : ''}</nav>
    </article>${model ? '<div class="stage-col"></div>' : ''}`;
  renderTex(app);
  mountTopicQuestions(app.querySelector('.qs-mount'), t);
  if (model) import('./models/engine.js').then(({ mountModel }) => mountModel(app.querySelector('.stage-col'), model, app.querySelector('.note-body')));
}
const pending = Promise.all([load(NOTES, `./notes/${t.subject}.js`), load(FIGS, `./viz/${t.subject}.js`), t.model ? load(MODELS, `./models/${t.subject}.js`) : Promise.resolve({})]);
if (!t.model) draw(null, {});
pending.then(([n, f, m]) => draw(n[t.id] || null, f, m[t.id] || null));
