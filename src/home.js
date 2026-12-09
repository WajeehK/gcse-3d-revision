import { initPage } from './core/page.js';
import { auth } from './core/auth.js';
import { BOARDS, TOPICS, SUBJECTS } from './data/index.js';
import { COURSE_OPTIONS, SCIENCES, boardInfo, tierLabels, tierName, courseName, mySubjects, courseFor, visible, hasTier } from './core/store.js';
import { esc, openSearch } from './core/shell.js';
import { ART } from './core/art.js';
import { openDevPrompt } from './core/dev.js';

initPage({ gate: false });
const app = document.getElementById('app');
const restart = () => { history.replaceState(null, '', './'); location.reload(); };

function route() {
  const u = auth.current();
  window.scrollTo(0, 0);
  if (!u) return viewAuth(location.hash === '#signup' ? 'signup' : 'login');
  if (!u.profile?.courses?.length) return viewOnboarding(u);
  if (location.hash === '#settings') return viewSettings(u);
  viewDashboard(u);
}
window.addEventListener('hashchange', route);

/* ───────────── Sign in / sign up ───────────── */
function viewAuth(mode) {
  document.body.dataset.view = 'auth';
  const up = mode === 'signup';
  app.innerHTML = `<section class="auth">
    <div class="auth-art" aria-hidden="true">
      <div class="aa-grid"></div>
      <div class="aa-copy"><p class="aa-eyebrow">GCSE &amp; International GCSE</p>
        <h2>Revision notes that match <em>your</em> exam board.</h2>
        <ul><li>Full notes for every topic, written to the specification</li><li>A clear diagram on every page</li><li>Interactive 3D models for the hardest ideas</li></ul></div>
      <div class="aa-art">${['maths', 'physics', 'chemistry', 'biology'].map((s) => `<div class="aa-tile s-${s}">${ART[s]}</div>`).join('')}</div>
    </div>
    <div class="auth-main"><form class="auth-card" novalidate>
      <h1>${up ? 'Create your account' : 'Welcome back'}</h1>
      <p class="auth-sub">${up ? 'Takes 30 seconds. Then pick your subjects and exam boards.' : 'Log in to get back to your subjects.'}</p>
      ${up ? '<label class="field"><span>Your name</span><input name="name" autocomplete="name" required></label>' : ''}
      <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
      <label class="field"><span>Password</span><input name="password" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" minlength="8" required>${up ? '<small>At least 8 characters</small>' : ''}</label>
      <p class="form-err" role="alert" hidden></p>
      <button class="btn-primary" type="submit">${up ? 'Create account' : 'Log in'}</button>
      <p class="auth-switch">${up ? 'Already have an account? <a href="#login">Log in</a>' : 'New to Folio? <a href="#signup">Create an account</a>'}</p>
      <p class="auth-fine">Accounts are currently saved on this device only.</p>
      <button type="button" class="dev-link" data-dev>Dev</button>
    </form></div></section>`;
  const f = app.querySelector('form'), err = f.querySelector('.form-err'), btn = f.querySelector('button');
  f.querySelector('input').focus();
  app.querySelector('[data-dev]').addEventListener('click', () => openDevPrompt());
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    err.hidden = true; btn.disabled = true; btn.textContent = up ? 'Creating account…' : 'Logging in…';
    try { await (up ? auth.signUp(d) : auth.signIn(d)); restart(); }
    catch (ex) { err.textContent = ex.message || 'Something went wrong.'; err.hidden = false; btn.disabled = false; btn.textContent = up ? 'Create account' : 'Log in'; }
  });
}

/* ───────────── Course editor (used by onboarding + settings) ───────────── */
function subjectPicker(sel) {
  return `<div class="pick-grid">${COURSE_OPTIONS.map((o) => {
    const on = sel.some((c) => c.subject === o.id);
    const art = o.id === 'combined' ? `<span class="pk-combo">${SCIENCES.map((s) => `<i class="s-${s}"></i>`).join('')}</span>` : `<span class="pk-ico s-${o.id}"><i></i></span>`;
    return `<button type="button" class="pick${o.id === 'combined' ? ' pick-wide' : ''}" data-subj="${o.id}" aria-pressed="${on}">${art}<span class="pk-txt"><b>${o.name}</b><small>${o.desc}</small></span><span class="pk-tick" aria-hidden="true"></span></button>`;
  }).join('')}</div>
  <p class="pick-note">Combined Science and the separate sciences can’t both be chosen. Pick one route.</p>`;
}
function boardRows(sel) {
  return sel.map((c) => {
    const [lo, hi] = tierLabels(c.board);
    const b = (x) => `<button type="button" data-board="${x.id}" aria-pressed="${c.board === x.id}">${x.short === 'Edexcel IG' ? 'Pearson Edexcel' : x.short}</button>`;
    return `<div class="brow s-${c.subject === 'combined' ? 'chemistry' : c.subject}" data-row="${c.subject}">
      <div class="brow-h"><span class="pk-ico s-${c.subject === 'combined' ? 'chemistry' : c.subject}"><i></i></span><b>${courseName(c)}</b>${c.board ? `<span class="brow-sel">${esc(boardInfo(c.board).name)}</span>` : '<span class="brow-sel need">Choose a board</span>'}</div>
      <div class="brow-boards"><div><span>GCSE</span><div class="chips">${BOARDS.filter((x) => !x.igcse).map(b).join('')}</div></div>
      <div><span>International GCSE</span><div class="chips">${BOARDS.filter((x) => x.igcse).map(b).join('')}</div></div></div>
      ${!hasTier(c.subject) ? '<div class="brow-tier"><span>Tier</span><span class="brow-none">No tiers for this subject</span></div>' : `<div class="brow-tier"><span>Tier</span><div class="seg"><button type="button" data-tier="foundation" aria-pressed="${c.tier !== 'higher'}">${lo}</button><button type="button" data-tier="higher" aria-pressed="${c.tier === 'higher'}">${hi}</button></div></div>`}
    </div>`;
  }).join('');
}
function toggleSubject(sel, id) {
  const has = sel.find((c) => c.subject === id);
  if (has) return sel.filter((c) => c !== has);
  let next = sel;
  if (id === 'combined') next = sel.filter((c) => !SCIENCES.includes(c.subject));
  if (SCIENCES.includes(id)) next = sel.filter((c) => c.subject !== 'combined');
  const prev = sel.find((c) => c.board);
  return [...next, { subject: id, board: prev?.board || '', tier: prev?.tier || 'higher' }]
    .sort((a, b) => COURSE_OPTIONS.findIndex((o) => o.id === a.subject) - COURSE_OPTIONS.findIndex((o) => o.id === b.subject));
}
function editRow(sel, row, btn) {
  const c = sel.find((x) => x.subject === row);
  if (btn.dataset.board) c.board = btn.dataset.board;
  if (btn.dataset.tier) c.tier = btn.dataset.tier;
}

/* ───────────── Onboarding ───────────── */
function viewOnboarding(u) {
  document.body.dataset.view = 'onboard';
  let step = 1, sel = (u.profile?.draft || []).map((c) => ({ ...c }));
  const draw = () => {
    const ready = step === 1 ? sel.length > 0 : sel.every((c) => c.board);
    app.innerHTML = `<section class="onboard">
      <ol class="steps"><li class="${step === 1 ? 'on' : 'done'}"><i>1</i>Subjects</li><li class="${step === 2 ? 'on' : ''}"><i>2</i>Exam boards &amp; tiers</li></ol>
      ${step === 1 ? `<h1>What are you studying, ${esc(u.name.split(' ')[0])}?</h1><p class="ob-sub">Choose every subject you’re taking. You can change this later.</p>${subjectPicker(sel)}`
        : `<h1>Which exam board for each subject?</h1><p class="ob-sub">Your notes are filtered to exactly what your board and tier can examine. Ask your teacher if you’re not sure.</p><div class="brows">${boardRows(sel)}</div>`}
      <div class="ob-foot">${step === 2 ? '<button type="button" class="btn-ghost" data-back>Back</button>' : '<span></span>'}
        <span class="ob-count">${step === 1 ? `${sel.length} selected` : `${sel.filter((c) => c.board).length} of ${sel.length} boards chosen`}</span>
        <button type="button" class="btn-primary" data-next ${ready ? '' : 'disabled'}>${step === 1 ? 'Continue' : 'Finish setup'}</button></div>
    </section>`;
  };
  app.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.subj) { sel = toggleSubject(sel, b.dataset.subj); draw(); }
    else if (b.closest('[data-row]')) { editRow(sel, b.closest('[data-row]').dataset.row, b); draw(); }
    else if (b.hasAttribute('data-back')) { step = 1; draw(); }
    else if (b.hasAttribute('data-next')) {
      if (step === 1) { step = 2; draw(); window.scrollTo(0, 0); }
      else { await auth.saveProfile({ courses: sel, onboardedAt: Date.now() }); app.onclick = null; restart(); }
    }
  };
  draw();
}

/* ───────────── Dashboard ───────────── */
function greeting() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; }
function viewDashboard(u) {
  document.body.dataset.view = 'dash';
  app.onclick = null;
  const mine = mySubjects();
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const cards = mine.map(({ subject, course }) => {
    const s = SUBJECTS.find((x) => x.id === subject), cf = courseFor(subject);
    const list = TOPICS.filter((t) => t.subject === subject && visible(t, cf));
    const units = new Set(list.map((t) => t.unit)).size, n3 = list.filter((t) => t.model).length;
    return `<a class="scard s-${subject}" href="subject.html?s=${subject}">
      <div class="scard-art">${ART[subject]}</div>
      <div class="scard-body"><span class="scard-board">${esc(boardInfo(course.board).name)}</span>
        <h2>${course.subject === 'combined' ? `<small>Combined Science</small>` : ''}${s.name}</h2>
        <p class="scard-meta"><span>${hasTier(subject) ? tierName(course) + ' tier' : 'No tiers: one paper for everyone'}</span></p>
        <div class="scard-foot"><span>${list.length} topics · ${units} units${n3 ? ` · ${n3} interactive` : ''}</span><span class="go">→</span></div></div></a>`;
  }).join('');
  app.innerHTML = `<section class="home-dash">
    <header class="dash-head"><div><p class="eyebrow">${today}</p><h1>${greeting()}, ${esc(u.name.split(' ')[0])}</h1></div>
      <button type="button" class="dash-search" data-search><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="M13.2 13.2 17 17"/></svg><span>Search your topics</span><kbd>/</kbd></button></header>
    <div class="dash-label"><h2>Your subjects</h2><a href="#settings">Edit subjects</a></div>
    <div class="scard-grid">${cards}<a class="scard scard-add" href="#settings"><span class="plus">+</span><b>Add or change subjects</b><span>Switch boards or tiers at any time</span></a></div>
  </section>`;
  app.querySelector('[data-search]').addEventListener('click', openSearch);
}

/* ───────────── Settings ───────────── */
function viewSettings(u) {
  document.body.dataset.view = 'settings';
  let sel = u.profile.courses.map((c) => ({ ...c })), dirty = false, msg = '';
  const draw = () => {
    const ok = sel.length && sel.every((c) => c.board);
    app.innerHTML = `<section class="settings">
      <a class="back" href="./">← Dashboard</a>
      <h1>Subjects &amp; settings</h1>
      <div class="set-card"><h2>Profile</h2>
        <form class="set-profile"><label class="field"><span>Name</span><input name="name" value="${esc(u.name)}" required></label>
        <label class="field"><span>Email</span><input value="${esc(u.email)}" disabled></label><button class="btn-ghost" type="submit">Save name</button></form></div>
      <div class="set-card"><h2>Your subjects</h2><p class="set-sub">Tap to add or remove a subject.</p>${subjectPicker(sel)}
        <h2 class="mt">Exam boards &amp; tiers</h2><div class="brows">${boardRows(sel)}</div>
        <div class="set-save"><span class="set-msg">${msg || (dirty ? 'Unsaved changes' : '')}</span><button type="button" class="btn-primary" data-save ${ok && dirty ? '' : 'disabled'}>Save changes</button></div></div>
      <div class="set-card"><h2>Account</h2><p class="set-sub">Your account is stored on this device.</p>
        <div class="set-actions"><button type="button" class="btn-ghost" data-logout>Log out</button><button type="button" class="btn-danger" data-delete>Delete account</button></div></div>
    </section>`;
  };
  app.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.subj) { sel = toggleSubject(sel, b.dataset.subj); dirty = true; msg = ''; draw(); }
    else if (b.closest('[data-row]')) { editRow(sel, b.closest('[data-row]').dataset.row, b); dirty = true; msg = ''; draw(); }
    else if (b.hasAttribute('data-save')) { u = await auth.saveProfile({ courses: sel }); dirty = false; msg = 'Saved ✓'; draw(); }
    else if (b.hasAttribute('data-logout')) { await auth.signOut(); restart(); }
    else if (b.hasAttribute('data-delete')) { if (confirm('Delete your account and settings from this device?')) { await auth.deleteAccount(); restart(); } }
  };
  app.onsubmit = async (e) => { e.preventDefault(); const n = new FormData(e.target).get('name').trim(); if (n) { u = await auth.updateName(n); msg = 'Name saved ✓'; draw(); } };
  draw();
}

route();
