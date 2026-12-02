import { initPage } from './core/page.js';
import { TOPICS, SUBJECTS } from './data/index.js';
import { settings, visible, onBoard, progress, subjectProgress, boardInfo, saveSettings } from './core/store.js';
import { ring, boardBadges, tierBadges, kindBadge } from './core/ui.js';
import { esc, urlFor } from './core/shell.js';

const id = new URLSearchParams(location.search).get('s') || 'maths';
const sub = SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
document.body.classList.add('s-' + sub.id);
document.title = `${sub.name} · Folio`;
localStorage.setItem('folio:lastSubject', sub.id);
document.querySelectorAll('.subnav a').forEach((a) => a.href.endsWith('s=' + sub.id) && a.setAttribute('aria-current', 'page'));
document.getElementById('crumbs').innerHTML = `<span class="sep">/</span><span class="dot"></span><b>${sub.name}</b>`;
initPage();

let filter = 'all', showAll = false;
const app = document.getElementById('app');
function draw() {
  const s = settings(), b = boardInfo(s.board), sp = subjectProgress(sub.id, s);
  const all = TOPICS.filter((t) => t.subject === sub.id);
  const hiddenCount = all.filter((t) => !visible(t, s)).length;
  const keep = (t) => (showAll || visible(t, s)) && (filter === 'all' || (filter === '3d' && t.scene) || (filter === 'todo' && progress(t, s).pct < 1));
  const units = sub.units.map((u, ui) => {
    const list = all.filter((t) => t.unit === u && keep(t));
    if (!list.length) return '';
    return `<section class="unit"><h2><span class="n">${String(ui + 1).padStart(2, '0')}</span>${esc(u)}<small>${list.length} topic${list.length > 1 ? 's' : ''}</small></h2><div class="rows">${list.map((t) => {
      const p = progress(t, s), vis = visible(t, s);
      return `<a class="trow${vis ? '' : ' off'}" href="${urlFor(t)}">${ring(p.pct, 32)}<span class="tr-main"><span class="tr-title">${esc(t.title)}</span><span class="tr-badges">${kindBadge(t)}${tierBadges(t, s)}${boardBadges(t, s)}</span></span><span class="tr-pct">${p.done}/${p.total}</span></a>`;
    }).join('')}</div></section>`;
  }).join('');
  app.innerHTML = `<header class="sub-head">
      <div><p class="eyebrow">${b ? esc(b.name) : 'All boards'} · ${s.higher ? (s.board === 'cie' ? 'Extended' : 'Higher') : (s.board === 'cie' ? 'Core' : 'Foundation')}${sub.id !== 'maths' ? ' · ' + (s.separate ? 'Separate' : 'Combined') : ''}</p>
      <h1>${sub.name}</h1><p class="lede">${sp.topics} topics across ${sub.units.length} units. Tick key points on each page to build your progress.</p></div>
      <div class="sub-prog">${ring(sp.pct, 84)}<div><b>${Math.round(sp.pct * 100)}%</b><span>${sp.done} of ${sp.total} key points</span><span>${sp.complete} topics complete</span></div></div>
    </header>
    <div class="filters"><div class="seg">${[['all', 'All topics'], ['3d', '3D models'], ['todo', 'Not finished']].map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="${filter === k}">${l}</button>`).join('')}</div>
      ${hiddenCount ? `<label class="chk"><input type="checkbox" ${showAll ? 'checked' : ''} id="showall"> Show ${hiddenCount} topic${hiddenCount > 1 ? 's' : ''} not on your course</label>` : ''}
      <a class="change" href="./#setup">Change board or tier</a></div>
    ${units || '<p class="empty">Nothing here with these filters yet.</p>'}`;
}
app.addEventListener('click', (e) => { const f = e.target.closest('[data-f]'); if (f) { filter = f.dataset.f; draw(); } });
app.addEventListener('change', (e) => { if (e.target.id === 'showall') { showAll = e.target.checked; draw(); } });
window.addEventListener('folio:settings', draw);
draw();
