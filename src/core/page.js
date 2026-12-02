import '../style.css';
import { initShell } from './shell.js';
import { ticks, setTicks, setLast } from './store.js';
import { TOPIC } from '../data/index.js';

export function renderTex(root = document) {
  const tex = root.querySelectorAll('.tex:not([data-done])');
  if (!tex.length) return;
  Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(([{ default: katex }]) => {
    tex.forEach((el) => { el.dataset.done = 1; katex.render(el.textContent, el, { displayMode: el.tagName === 'DIV', throwOnError: false }); });
  });
}

/** Tick-off checklist. Each li may carry data-i (key-point index); default is its position. */
export function bindChecklist(id, root = document, onChange) {
  const saved = new Set(ticks(id));
  root.querySelectorAll('.checklist li').forEach((li, n) => {
    const i = li.dataset.i != null ? +li.dataset.i : n;
    li.classList.toggle('done', saved.has(i));
    li.addEventListener('click', () => {
      li.classList.toggle('done');
      li.classList.contains('done') ? saved.add(i) : saved.delete(i);
      setTicks(id, [...saved]);
      onChange?.();
    });
  });
}

export function initPage() {
  initShell();
  renderTex();
  const id = document.body.dataset.topic;
  if (id) {
    bindChecklist(id);
    const t = TOPIC[id];
    if (t) { setLast({ id, title: t.title, subject: t.subject, url: location.pathname.split('/').pop() }); localStorage.setItem('folio:lastSubject', t.subject); }
  }
}
