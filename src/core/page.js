import '../style.css';
import { initShell } from './shell.js';
import { auth } from './auth.js';

if (import.meta.env.PROD && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));

export function renderTex(root = document) {
  const tex = root.querySelectorAll('.tex:not([data-done])');
  if (!tex.length) return;
  Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(([{ default: katex }]) => {
    tex.forEach((el) => { el.dataset.done = 1; katex.render(el.textContent, el, { displayMode: el.tagName === 'DIV', throwOnError: false }); });
  });
}

/** Every page except the home/app screen requires a signed-in, onboarded user. */
export function initPage({ gate = true } = {}) {
  if (gate) {
    const u = auth.current();
    if (!u || !u.profile?.courses?.length) { location.replace('./'); throw new Error('redirecting to sign in'); }
  }
  initShell();
  renderTex();
}
