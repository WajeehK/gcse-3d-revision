import { initPage } from './core/page.js';
import { TOPICS, SUBJECTS } from './data/index.js';
import { courseFor, visible, boardInfo, tierLabels } from './core/store.js';
import { tierBadges, kindBadge, boardBadges } from './core/ui.js';
import { esc, urlFor } from './core/shell.js';

const id = new URLSearchParams(location.search).get('s') || 'maths';
const sub = SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
document.body.classList.add('s-' + sub.id);
document.title = `${sub.name} · Folio`;
document.querySelector('.subnav')?.querySelectorAll('a').forEach((a) => a.href.endsWith('s=' + sub.id) && a.setAttribute('aria-current', 'page'));
initPage();
document.querySelectorAll('.subnav a').forEach((a) => a.href.endsWith('s=' + sub.id) && a.setAttribute('aria-current', 'page'));
document.getElementById('crumbs').innerHTML = `<span class="sep">/</span><span class="dot"></span><b>${sub.name}</b>`;

const NOTE_I = '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5 3h7l3 3v11H5z"/><path d="M8 9h4M8 12h4"/></svg>';
const Q_I = '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M8 8a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6 1V12M10 14.5v.01"/></svg>';
let filter = 'all', showAll = false;
const app = document.getElementById('app');
function draw() {
  const s = courseFor(sub.id), b = boardInfo(s.board);
  const all = TOPICS.filter((t) => t.subject === sub.id);
  const mine = all.filter((t) => visible(t, s));
  const hiddenCount = all.length - mine.length;
  const keep = (t) => (showAll || visible(t, s)) && (filter !== '3d' || t.model);
  let n = 0;
  const units = sub.units.map((u) => {
    const list = all.filter((t) => t.unit === u && keep(t));
    if (!list.length) return '';
    n++;
    return `<section class="unit"><h2><span class="n">${String(n).padStart(2, '0')}</span>${esc(u)}<small>${list.length} topic${list.length > 1 ? 's' : ''}</small></h2><div class="rows">${list.map((t) => {
      const vis = visible(t, s);
      return `<div class="trow-wrap" data-t="${t.id}"><a class="trow${vis ? '' : ' off'}" href="${urlFor(t)}"><span class="tr-main"><span class="tr-title">${esc(t.title)}</span><span class="tr-badges">${kindBadge(t)}${tierBadges(t, s)}${vis ? '' : boardBadges(t, s)}</span></span></a><span class="tr-acts"><a class="pill" href="${urlFor(t)}" aria-label="Revision notes">${NOTE_I}<span>Notes</span></a><a class="pill" href="questions.html?s=${sub.id}&id=${t.id}&type=mcq" aria-label="Questions">${Q_I}<span>Questions</span></a></span></div>`;
    }).join('')}</div></section>`;
  }).join('');
  const tier = s.tiered === false ? 'all content' : tierLabels(s.board)[s.higher ? 1 : 0];
  app.innerHTML = `<header class="sub-head"><div>
      <p class="eyebrow">${s.mine ? `${esc(b.name)} · ${tier}${s.combined ? ' · Combined Science' : ''}` : 'All boards'}</p>
      <h1>${sub.name}</h1>
      <p class="lede">${mine.length} topics across ${new Set(mine.map((t) => t.unit)).size} units${s.mine ? ', matched to your specification' : ''}.</p></div>
      ${s.mine ? '<a class="change" href="./#settings">Change board or tier</a>' : ''}
    </header>
    ${s.mine ? '' : `<div class="callout">${sub.name} isn’t one of your subjects, so every board’s topics are shown. <a href="./#settings">Add ${sub.name}</a></div>`}
    <div class="filters"><div class="seg">${[['all', 'All topics'], ['3d', 'Interactive']].map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="${filter === k}">${l}</button>`).join('')}</div>
      ${hiddenCount ? `<label class="chk"><input type="checkbox" ${showAll ? 'checked' : ''} id="showall"> Also show ${hiddenCount} topic${hiddenCount > 1 ? 's' : ''} not on your course</label>` : ''}</div>
    ${units || '<p class="empty">No topics match this filter.</p>'}`;
}
app.addEventListener('click', (e) => { const f = e.target.closest('[data-f]'); if (f) { filter = f.dataset.f; draw(); } });
app.addEventListener('change', (e) => { if (e.target.id === 'showall') { showAll = e.target.checked; draw(); } });
draw();
