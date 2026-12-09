/** Dev mode: a password-gated local "Dev" account for reviewing every subject, board and tier. Only the SHA-256 of the password is stored. */
import { auth } from './auth.js';
import { BOARDS } from '../data/index.js';
import { COURSE_OPTIONS } from './store.js';

const DEV_SHA256 = 'ecadf14e1f943543bdd0fa54d590d5db9345d43f59d18147fb59049b40c57d80';
const FLAG = 'folio:dev';
export const isDev = () => auth.current()?.profile?.dev === true;

export async function checkDevPassword(pw) {
  if (!crypto?.subtle) return false;
  const bits = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(pw)));
  const hex = [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('');
  let diff = hex.length ^ DEV_SHA256.length;
  for (let i = 0; i < hex.length; i++) diff |= hex.charCodeAt(i) ^ DEV_SHA256.charCodeAt(i);
  return diff === 0;
}

const allCourses = (board = 'all') => COURSE_OPTIONS.filter((o) => o.id !== 'combined').map((o) => ({ subject: o.id, board, tier: 'higher' }));
export const devFlag = () => { try { return JSON.parse(localStorage.getItem(FLAG)) || {}; } catch { return {}; } };
const setFlag = (p) => localStorage.setItem(FLAG, JSON.stringify({ ...devFlag(), ...p }));

/** Create (once) and sign into the local Dev account with every subject on all boards. */
export async function enterDev() {
  const users = JSON.parse(localStorage.getItem('folio:users') || '{}');
  const u = Object.values(users).find((x) => x.profile?.dev);
  if (u) localStorage.setItem('folio:session', u.id);
  else await auth.signUp({ name: 'Dev', email: 'dev@folio.local', password: crypto.randomUUID() + crypto.randomUUID() });
  await auth.saveProfile({ dev: true, courses: allCourses(), onboardedAt: Date.now() });
  setFlag({ showAll: true });
}
export async function exitDev() { localStorage.removeItem(FLAG); await auth.signOut(); }

/** Small password prompt on the sign-in page. */
export function openDevPrompt() {
  let m = document.querySelector('.dev-prompt');
  if (!m) {
    m = document.createElement('div'); m.className = 'dev-modal dev-prompt';
    m.innerHTML = `<div class="sm-backdrop"></div><form class="dev-card" novalidate>
      <p class="eyebrow">Dev</p><h2>Enter the dev password</h2>
      <label class="field"><input name="pw" type="password" autocomplete="off" aria-label="Dev password" placeholder="Password"></label>
      <p class="form-err" role="alert" hidden>Wrong password.</p>
      <div class="dev-row"><button type="button" class="pill" data-cancel>Cancel</button><button type="submit" class="pill solid">Continue</button></div></form>`;
    document.body.appendChild(m);
    const close = () => { m.classList.remove('open'); m.querySelector('input').value = ''; m.querySelector('.form-err').hidden = true; };
    m.querySelector('.sm-backdrop').addEventListener('click', close);
    m.querySelector('[data-cancel]').addEventListener('click', close);
    m.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    m.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!(await checkDevPassword(m.querySelector('input').value))) { m.querySelector('.form-err').hidden = false; m.querySelector('input').select(); return; }
      await enterDev(); location.href = './';
    });
  }
  m.classList.add('open'); setTimeout(() => m.querySelector('input').focus(), 30);
}

/** Account-menu entry + panel (dev account only). */
export function initDevPanel() {
  const menu = document.querySelector('.acct-menu');
  if (!isDev() || !menu || menu.querySelector('[data-dev-panel]')) return;
  const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.dataset.devPanel = 1; b.textContent = 'Dev panel';
  menu.querySelector('[data-logout]').before(b);
  b.addEventListener('click', () => { menu.hidden = true; openDevPanel(); });
}

function openDevPanel() {
  document.querySelector('.dev-panel')?.remove();
  const flag = devFlag(), board = auth.current()?.profile?.courses?.[0]?.board || 'all';
  const p = document.createElement('div'); p.className = 'dev-modal dev-panel open';
  p.innerHTML = `<div class="sm-backdrop"></div><div class="dev-card" role="dialog" aria-label="Dev panel">
    <p class="eyebrow">Dev mode</p><h2>Dev panel</h2>
    <label class="dev-opt"><span><b>Show all topics</b><small>Ignore the exam board and tier filter everywhere</small></span><input type="checkbox" data-showall ${flag.showAll !== false ? 'checked' : ''}></label>
    <div class="dev-opt col"><span><b>Exam board</b><small>Apply one board (or all boards) to every subject</small></span>
      <div class="dev-boards">${[['all', 'All boards'], ...BOARDS.map((x) => [x.id, x.short])].map(([id, n]) => `<button type="button" class="pill" data-board="${id}" aria-pressed="${board === id}">${n}</button>`).join('')}</div></div>
    <div class="dev-opt col"><span><b>Reset data</b><small>Clears progress, flashcards and mock history for the Dev account</small></span>
      <button type="button" class="pill" data-reset>Reset progress, flashcards &amp; mocks</button></div>
    <div class="dev-opt col"><span><b>Offline cache</b><small>Deletes cached files and unregisters the service worker, then reloads</small></span>
      <button type="button" class="pill" data-cache>Clear offline cache</button></div>
    <p class="dev-msg" hidden></p>
    <div class="dev-row"><button type="button" class="pill" data-close>Close</button><button type="button" class="pill solid" data-exit>Exit dev mode</button></div></div>`;
  document.body.appendChild(p);
  const close = () => p.remove();
  p.querySelector('.sm-backdrop').addEventListener('click', close);
  p.addEventListener('click', async (e) => {
    if (e.target.closest('[data-close]')) return close();
    if (e.target.closest('[data-exit]')) { await exitDev(); location.href = './'; return; }
    const bd = e.target.closest('[data-board]');
    if (bd) { await auth.saveProfile({ courses: allCourses(bd.dataset.board) }); location.reload(); return; }
    if (e.target.closest('[data-reset]')) {
      if (!confirm('Reset progress, flashcards and mock history for the Dev account?')) return;
      const id = auth.current().id; ['progress', 'cards', 'mocks'].forEach((k) => localStorage.removeItem(`folio:${k}:${id}`));
      const m = p.querySelector('.dev-msg'); m.textContent = 'Progress, flashcards and mock history reset.'; m.hidden = false; return;
    }
    if (e.target.closest('[data-cache]')) {
      const regs = (await navigator.serviceWorker?.getRegistrations?.()) || []; await Promise.all(regs.map((r) => r.unregister()));
      for (const k of await caches.keys()) await caches.delete(k);
      location.reload();
    }
  });
  p.addEventListener('change', (e) => { if (e.target.matches('[data-showall]')) { setFlag({ showAll: e.target.checked }); location.reload(); } });
}
