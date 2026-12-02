import { TOPICS, SUBJECTS, ACCENT, topicUrl } from '../data/index.js';
import { settings, boardInfo, visible } from './store.js';

const ICON = {
  search: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="M13.2 13.2 17 17"/></svg>',
  home: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 8.5 10 3.5l6.5 5V16a.5.5 0 0 1-.5.5h-4v-5h-4v5H4a.5.5 0 0 1-.5-.5z"/></svg>',
  book: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M10 5.5C8.5 4.2 6.3 3.8 3.5 4v11.5c2.8-.2 5 .2 6.5 1.5 1.5-1.3 3.7-1.7 6.5-1.5V4c-2.8-.2-5 .2-6.5 1.5zM10 5.5V17"/></svg>',
  chart: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 16V10M8 16V5M12 16v-8M16 16V3"/></svg>',
};
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const urlFor = (t) => (t.scene ? t.scene : topicUrl(t));

export function initShell() {
  const bar = document.querySelector('.topbar');
  if (bar && !bar.querySelector('.tb-actions')) {
    const s = settings(), b = boardInfo(s.board);
    const a = document.createElement('div');
    a.className = 'tb-actions';
    a.innerHTML = `<button class="tb-search" type="button" aria-label="Search all topics">${ICON.search}<span>Search topics</span><kbd>/</kbd></button>
      <a class="tb-board" href="./#setup" title="Change exam board">${esc(b ? b.short : 'All boards')}</a>`;
    bar.appendChild(a);
    a.querySelector('.tb-search').addEventListener('click', openSearch);
  }
  if (!document.querySelector('.tabbar')) {
    const lastSub = localStorage.getItem('folio:lastSubject') || 'maths';
    const here = location.pathname.split('/').pop() || 'index.html';
    const nav = document.createElement('nav');
    nav.className = 'tabbar'; nav.setAttribute('aria-label', 'App');
    nav.innerHTML = `<a href="./" ${here === 'index.html' || here === '' ? 'aria-current="page"' : ''}>${ICON.home}<span>Home</span></a>
      <a href="subject.html?s=${lastSub}" ${here === 'subject.html' ? 'aria-current="page"' : ''}>${ICON.book}<span>Subjects</span></a>
      <button type="button" data-search>${ICON.search}<span>Search</span></button>
      <a href="./#progress">${ICON.chart}<span>Progress</span></a>`;
    document.body.appendChild(nav);
    nav.querySelector('[data-search]').addEventListener('click', openSearch);
  }
  document.querySelectorAll('[data-open-search]').forEach((e) => e.addEventListener('click', openSearch));
  window.addEventListener('keydown', (e) => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName || '');
    if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openSearch(); }
  });
}

let modal;
function index() {
  return TOPICS.map((t) => ({ t, hay: `${t.title} ${t.unit} ${t.subject} ${t.keyPoints.map((p) => p.text).join(' ')} ${t.tip}`.toLowerCase() }));
}
let IDX;
export function search(q) {
  IDX ||= index();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const s = settings();
  return IDX.map(({ t, hay }) => {
    if (!words.every((w) => hay.includes(w))) return null;
    const title = t.title.toLowerCase();
    let score = words.reduce((a, w) => a + (title.includes(w) ? 10 : 0) + (t.unit.toLowerCase().includes(w) ? 3 : 0), 0);
    if (title.startsWith(words[0])) score += 5;
    if (!visible(t, s)) score -= 20;
    return { t, score, onBoard: visible(t, s) };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 30);
}
function snippet(t, words) {
  const p = t.keyPoints.find((k) => words.some((w) => k.text.toLowerCase().includes(w)));
  return p ? p.text : t.keyPoints[0].text;
}
export function openSearch() {
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.innerHTML = `<div class="sm-backdrop"></div><div class="sm-panel" role="dialog" aria-label="Search">
      <div class="sm-input">${ICON.search}<input type="search" placeholder="Search every topic, e.g. “moles”, “osmosis”, “sine rule”" aria-label="Search"><kbd>Esc</kbd></div>
      <div class="sm-results" role="listbox"></div></div>`;
    document.body.appendChild(modal);
    const input = modal.querySelector('input'), res = modal.querySelector('.sm-results');
    let sel = 0, items = [];
    const draw = () => {
      const q = input.value.trim(), words = q.toLowerCase().split(/\s+/).filter(Boolean);
      items = search(q);
      if (!q) { res.innerHTML = `<div class="sm-empty">${SUBJECTS.map((s) => `<a href="subject.html?s=${s.id}" style="--c:${ACCENT[s.id]}"><i></i>${s.name}</a>`).join('')}</div>`; return; }
      if (!items.length) { res.innerHTML = '<p class="sm-none">No topics match. Try a shorter word.</p>'; return; }
      sel = Math.min(sel, items.length - 1);
      res.innerHTML = items.map(({ t, onBoard }, i) => `<a class="sm-item${i === sel ? ' sel' : ''}${onBoard ? '' : ' off'}" href="${urlFor(t)}" role="option" style="--c:${ACCENT[t.subject]}">
        <span class="sm-meta"><i></i>${t.subject[0].toUpperCase() + t.subject.slice(1)} · ${esc(t.unit)}${t.scene ? ' · <b>3D</b>' : ''}${onBoard ? '' : ' · not on your board/tier'}</span>
        <span class="sm-title">${esc(t.title)}</span><span class="sm-snip">${esc(snippet(t, words))}</span></a>`).join('');
    };
    input.addEventListener('input', () => { sel = 0; draw(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % Math.max(1, items.length); draw(); res.querySelector('.sel')?.scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'Enter' && items[sel]) location.href = urlFor(items[sel].t);
      if (e.key === 'Escape') close();
    });
    modal.querySelector('.sm-backdrop').addEventListener('click', close);
    modal._draw = draw;
  }
  modal.classList.add('open');
  document.documentElement.style.overflow = 'hidden';
  const input = modal.querySelector('input');
  input.value = ''; modal._draw(); setTimeout(() => input.focus(), 30);
}
function close() { modal.classList.remove('open'); document.documentElement.style.overflow = ''; }
