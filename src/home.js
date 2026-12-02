import { initPage } from './core/page.js';
import { BOARDS, TOPICS, SUBJECTS, TOPIC } from './data/index.js';
import { settings, saveSettings, tierLabels, visible, subjectProgress, progress, last, boardInfo } from './core/store.js';
import { ring, cap } from './core/ui.js';
import { esc, urlFor } from './core/shell.js';
initPage();

const groups = document.querySelector('.board-groups');
function drawSetup() {
  const s = settings();
  const btn = (id, label, sub) => `<button type="button" data-b="${id}" aria-pressed="${s.board === id}"><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</button>`;
  groups.innerHTML = `<div class="bg"><span>GCSE</span><div>${BOARDS.filter((b) => !b.igcse).map((b) => btn(b.id, b.short)).join('')}</div></div>
    <div class="bg"><span>International GCSE</span><div>${btn('iedexcel', 'Pearson Edexcel')}${btn('cie', 'Cambridge')}</div></div>
    <div class="bg"><span>Not sure?</span><div>${btn('all', 'All boards')}</div></div>`;
  const [lo, hi] = tierLabels(s);
  document.getElementById('seg-tier').innerHTML = `<button type="button" data-v="0" aria-pressed="${!s.higher}">${lo}</button><button type="button" data-v="1" aria-pressed="${s.higher}">${hi}</button>`;
  document.querySelectorAll('#seg-sci button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.v === +s.separate)));
  const n = TOPICS.filter((t) => visible(t, s)).length;
  const b = boardInfo(s.board);
  document.getElementById('setup-note').innerHTML = `Showing <b>${n}</b> of ${TOPICS.length} topics for <b>${b ? esc(b.name) : 'all boards'}</b>. Saved on this device.`;
  document.getElementById('search-ph').textContent = `Search ${n} topics…`;
  const chip = document.querySelector('.tb-board'); if (chip) chip.textContent = b ? b.short : 'All boards';
}
document.getElementById('setup').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.b) saveSettings({ board: b.dataset.b });
  else if (b.closest('#seg-tier')) saveSettings({ higher: b.dataset.v === '1' });
  else if (b.closest('#seg-sci')) saveSettings({ separate: b.dataset.v === '1' });
});

function drawStats() {
  const s = settings();
  for (const el of document.querySelectorAll('.tile-stats')) {
    const sp = subjectProgress(el.dataset.s, s), n3 = TOPICS.filter((t) => t.subject === el.dataset.s && t.scene && visible(t, s)).length;
    el.innerHTML = `${sp.topics} topics · ${n3} in 3D · ${Math.round(sp.pct * 100)}% done`;
  }
  document.getElementById('subj-count').textContent = `${TOPICS.filter((t) => visible(t, s)).length} topics on your course`;
  // continue
  const l = last(), cont = document.getElementById('continue');
  const t = l && TOPIC[l.id];
  if (t) {
    const p = progress(t, s);
    cont.hidden = false;
    cont.className = `continue s-${t.subject}`;
    cont.innerHTML = `<a href="${urlFor(t)}">${ring(p.pct, 46)}<span class="c-main"><span class="c-lbl">Continue where you left off</span><b>${esc(t.title)}</b><span>${cap(t.subject)} · ${esc(t.unit)} · ${p.done}/${p.total} points ticked</span></span><span class="tile-go">→</span></a>`;
  } else cont.hidden = true;
  // dashboard
  document.getElementById('dash').innerHTML = SUBJECTS.map((sub) => {
    const sp = subjectProgress(sub.id, s);
    const units = sub.units.map((u) => {
      const list = TOPICS.filter((t) => t.subject === sub.id && t.unit === u && visible(t, s));
      if (!list.length) return '';
      let d = 0, tot = 0; list.forEach((t) => { const p = progress(t, s); d += p.done; tot += p.total; });
      return `<li><span>${esc(u)}</span><span class="ub"><i style="width:${tot ? (d / tot) * 100 : 0}%"></i></span><b>${tot ? Math.round((d / tot) * 100) : 0}%</b></li>`;
    }).join('');
    return `<a class="dcard s-${sub.id}" href="subject.html?s=${sub.id}"><div class="dc-head">${ring(sp.pct, 58)}<div><b>${sub.name}</b><span>${Math.round(sp.pct * 100)}% · ${sp.complete} of ${sp.topics} topics complete</span></div></div><ul>${units}</ul></a>`;
  }).join('');
}
function draw() { drawSetup(); drawStats(); }
window.addEventListener('folio:settings', draw);
draw();
