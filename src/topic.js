import { initPage, renderTex, bindChecklist } from './core/page.js';
import { TOPICS, TOPIC, SUBJECTS } from './data/index.js';
import { settings, visible, points, progress, setLast } from './core/store.js';
import { ring, boardBadges, tierBadges, cap } from './core/ui.js';
import { esc, urlFor } from './core/shell.js';

const id = new URLSearchParams(location.search).get('id');
const t = TOPIC[id] || TOPICS[0];
const sub = SUBJECTS.find((s) => s.id === t.subject);
document.body.classList.add('s-' + t.subject);
document.title = `${t.title} · ${sub.name} · Folio`;
document.querySelectorAll('.subnav a').forEach((a) => a.href.endsWith('s=' + t.subject) && a.setAttribute('aria-current', 'page'));
document.getElementById('crumbs').innerHTML = `<span class="sep">/</span><span class="dot"></span><a class="subj" href="subject.html?s=${t.subject}">${sub.name}</a><span class="sep subj">/</span><b>${esc(t.title)}</b>`;
initPage();
setLast({ id: t.id, title: t.title, subject: t.subject, url: 'topic.html?id=' + t.id });
localStorage.setItem('folio:lastSubject', t.subject);

const app = document.getElementById('app');
function draw() {
  const s = settings(), ps = points(t, s), p = progress(t, s);
  const list = TOPICS.filter((x) => x.subject === t.subject && (visible(x, s) || x === t));
  const k = list.indexOf(t), prev = list[k - 1], next = list[k + 1];
  const unitList = list.filter((x) => x.unit === t.unit);
  const tierName = s.board === 'cie' ? 'Extended' : 'Higher';
  app.innerHTML = `<aside class="side"><p class="side-h">${esc(t.unit)}</p>${unitList.map((x) => `<a href="${urlFor(x)}" ${x === t ? 'aria-current="page"' : ''}>${ring(progress(x, s).pct, 18)}<span>${esc(x.title)}</span>${x.scene ? '<i class="kind k3d">3D</i>' : ''}</a>`).join('')}
      <a class="side-all" href="subject.html?s=${t.subject}">All ${sub.name} topics →</a></aside>
    <article class="notes notes-page">
      <p class="eyebrow">${sub.name} · ${esc(t.unit)}</p>
      <h1>${esc(t.title)}</h1>
      <div class="t-badges">${tierBadges(t, s)}${boardBadges(t, s)}</div>
      ${visible(t, s) ? '' : '<div class="callout warn"><strong>Not on your course:</strong> this topic isn’t in your selected board or tier. It’s shown here for reference.</div>'}
      ${t.scene ? `<a class="scene-cta" href="${t.scene}"><span class="sc-ico">3D</span><span><b>Open the interactive 3D model</b><span>Drag, scrub the timeline and hover terms to explore.</span></span><span class="tile-go">→</span></a>` : ''}
      <h2><span class="n">01</span>Key points</h2>
      <p class="hint-line">Tick each point once you can recall it without looking.</p>
      <ul class="checklist kp">${ps.map((q) => `<li data-i="${q.i}">${esc(q.text)}${q.higher ? `<em class="flag">${tierName}</em>` : ''}${q.separate ? '<em class="flag">Separate</em>' : ''}</li>`).join('')}</ul>
      ${t.equations.length ? `<h2><span class="n">02</span>Key equations</h2><div class="eq-card">${t.equations.map((e) => `<div class="eq-row"><span class="tex">${esc(e)}</span></div>`).join('')}</div>` : ''}
      <h2><span class="n">${t.equations.length ? '03' : '02'}</span>Exam tip</h2>
      <div class="callout"><strong>Common mistake:</strong> ${esc(t.tip)}</div>
      <div class="t-progress" id="tprog"></div>
      <nav class="pager">${prev ? `<a href="${urlFor(prev)}"><span>← Previous</span>${esc(prev.title)}</a>` : `<a href="subject.html?s=${t.subject}"><span>← Back</span>${sub.name}</a>`}${next ? `<a href="${urlFor(next)}"><span>Next →</span>${esc(next.title)}</a>` : ''}</nav>
    </article>`;
  const prog = () => { const q = progress(t, settings()); document.getElementById('tprog').innerHTML = `${ring(q.pct, 40)}<span><b>${q.done} of ${q.total}</b> key points ticked${q.total && q.done === q.total ? ' · topic complete ✓' : ''}</span>`; };
  bindChecklist(t.id, app, prog);
  prog();
  renderTex(app);
}
window.addEventListener('folio:settings', draw);
draw();
