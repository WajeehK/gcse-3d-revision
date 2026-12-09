import { TOPICS, SUBJECTS, ACCENT } from '../data/index.js';
import { visible, mySubjects, courseFor } from './store.js';
import { auth } from './auth.js';

const ICON = {
  search: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="M13.2 13.2 17 17"/></svg>',
  home: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 8.5 10 3.5l6.5 5V16a.5.5 0 0 1-.5.5h-4v-5h-4v5H4a.5.5 0 0 1-.5-.5z"/></svg>',
  user: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="7" r="3.2"/><path d="M3.8 16.5c.9-3 3.3-4.6 6.2-4.6s5.3 1.6 6.2 4.6"/></svg>',
  mock: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="11" r="6.5"/><path d="M10 7.5V11l2.2 1.6M8 2.5h4"/></svg>',
  cards: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="5.5" width="11" height="12" rx="2"/><path d="M6.5 3h8.5a2 2 0 0 1 2 2v9.5"/></svg>',
  questions: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="2.5" width="11" height="15" rx="2"/><path d="M7.5 7h5M7.5 10.5h5M7.5 14h3"/></svg>',
};
/** Extra phone tabs beyond Home and Questions (search and account live in the header). */
const TABS_EXTRA = [['mock.html', 'mock', 'Mocks'], ['cards.html', 'cards', 'Flashcards']];
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const urlFor = (t) => t.scene || `topic.html?id=${t.id}`;
export const initials = (n) => String(n || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

/** Top bar actions (search + account menu), subject nav limited to the user's subjects, phone tab bar. */
export function initShell() {
  const bar = document.querySelector('.topbar');
  const u = auth.current();
  if (!bar || bar.dataset.shell) return;
  bar.dataset.shell = 1;
  const nav = bar.querySelector('.subnav');
  if (nav && !u?.profile?.courses?.length) nav.remove();
  else if (nav) {
    const cur = nav.querySelector('[aria-current]')?.getAttribute('href');
    nav.innerHTML = mySubjects().map(({ subject }) => { const s = SUBJECTS.find((x) => x.id === subject); const href = `subject.html?s=${subject}`; return `<a href="${href}"${href === cur ? ' aria-current="page"' : ''}>${s.name}</a>`; }).join('');
  }
  if (!u) return;
  const act = document.createElement('div');
  act.className = 'tb-actions';
  act.innerHTML = `${u.profile?.courses?.length ? `<button class="tb-search" type="button" aria-label="Search topics">${ICON.search}<span>Search</span><kbd>/</kbd></button>` : ''}
    <div class="acct"><button class="avatar" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Account">${esc(initials(u.name))}</button>
    <div class="acct-menu" role="menu" hidden><div class="am-who"><b>${esc(u.name)}</b><span>${esc(u.email)}</span></div>
    ${u.profile?.courses?.length ? '<a role="menuitem" href="./">Dashboard</a><a role="menuitem" href="./#settings">Subjects &amp; settings</a>' : ''}<button role="menuitem" type="button" data-logout>Log out</button></div></div>`;
  bar.appendChild(act);
  act.querySelector('.tb-search')?.addEventListener('click', openSearch);
  const av = act.querySelector('.avatar'), menu = act.querySelector('.acct-menu');
  const toggle = (open) => { menu.hidden = !open; av.setAttribute('aria-expanded', String(open)); };
  av.addEventListener('click', (e) => { e.stopPropagation(); toggle(menu.hidden); });
  document.addEventListener('click', (e) => { if (!act.contains(e.target)) toggle(false); });
  menu.querySelector('[data-logout]').addEventListener('click', async () => { await auth.signOut(); location.href = './'; });
  if (!u.profile?.courses?.length) return;
  const here = location.pathname.split('/').pop() || 'index.html';
  const onHome = here === 'index.html' || here === '';
  const onQ = here === 'questions.html';
  const appnav = document.createElement('nav');
  appnav.className = 'appnav';
  appnav.setAttribute('aria-label', 'Sections');
  appnav.innerHTML = `<a href="./"${onHome && location.hash !== '#settings' ? ' aria-current="page"' : ''}>Home</a><a href="questions.html"${onQ ? ' aria-current="page"' : ''}>Questions</a>${TABS_EXTRA.map(([h, , l]) => `<a href="${h}"${here === h ? ' aria-current="page"' : ''}>${l}</a>`).join('')}`;
  bar.querySelector('.brand')?.after(appnav);
  const tab = document.createElement('nav');
  tab.className = 'tabbar';
  tab.setAttribute('aria-label', 'App');
  tab.innerHTML = `<a href="./" ${onHome && location.hash !== '#settings' ? 'aria-current="page"' : ''}>${ICON.home}<span>Home</span></a>
    <a href="questions.html" ${onQ ? 'aria-current="page"' : ''}>${ICON.questions}<span>Questions</span></a>
    ${TABS_EXTRA.map(([href, icon, label]) => `<a href="${href}" ${here === href ? 'aria-current="page"' : ''}>${ICON[icon]}<span>${label}</span></a>`).join('')}`;
  tab.style.setProperty('--tabs', 2 + TABS_EXTRA.length);
  document.body.appendChild(tab);
  document.body.classList.add('has-tabbar');
  document.addEventListener('keydown', (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
    if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openSearch(); }
  });
}

let modal;
function index() {
  return TOPICS.map((t) => ({ t, hay: `${t.title} ${t.unit} ${t.subject} ${t.keyPoints.map((p) => p.text).join(' ')} ${t.tip} ${t.notesText || ''}`.toLowerCase() }));
}
let IDX;
export function search(q) {
  IDX ||= index();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
    return IDX.map(({ t, hay }) => {
    if (!words.every((w) => hay.includes(w))) return null;
    const title = t.title.toLowerCase();
    let score = words.reduce((a, w) => a + (title.includes(w) ? 10 : 0) + (t.unit.toLowerCase().includes(w) ? 3 : 0), 0);
    if (title.startsWith(words[0])) score += 5;
    const vis = visible(t) && courseFor(t.subject).mine;
    if (!vis) score -= 20;
    return { t, score, onBoard: vis };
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
      if (!q) { res.innerHTML = `<div class="sm-empty">${(mySubjects().length ? mySubjects().map((m) => SUBJECTS.find((s) => s.id === m.subject)) : SUBJECTS).map((s) => `<a href="subject.html?s=${s.id}" style="--c:${ACCENT[s.id]}"><i></i>${s.name}</a>`).join('')}</div>`; return; }
      if (!items.length) { res.innerHTML = '<p class="sm-none">No topics match. Try a shorter word.</p>'; return; }
      sel = Math.min(sel, items.length - 1);
      res.innerHTML = items.map(({ t, onBoard }, i) => `<a class="sm-item${i === sel ? ' sel' : ''}${onBoard ? '' : ' off'}" href="${urlFor(t)}" role="option" style="--c:${ACCENT[t.subject]}">
        <span class="sm-meta"><i></i>${t.subject[0].toUpperCase() + t.subject.slice(1)} · ${esc(t.unit)}${t.model ? ' · <b>Interactive</b>' : ''}${onBoard ? '' : ' · not on your course'}</span>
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
