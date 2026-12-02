import '../style.css';

export function initPage() {
  const tex = document.querySelectorAll('.tex');
  if (tex.length) Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(([{ default: katex }]) => {
    tex.forEach((el) => katex.render(el.textContent, el, { displayMode: el.tagName === 'DIV', throwOnError: false }));
  });
  // tick-off checklist, remembered per page
  const key = 'chk:' + location.pathname;
  const saved = JSON.parse(localStorage.getItem(key) || '[]');
  document.querySelectorAll('.checklist li').forEach((li, i) => {
    if (saved.includes(i)) li.classList.add('done');
    li.addEventListener('click', () => {
      li.classList.toggle('done');
      const s = [...document.querySelectorAll('.checklist li')].map((l, j) => (l.classList.contains('done') ? j : -1)).filter((j) => j >= 0);
      localStorage.setItem(key, JSON.stringify(s));
    });
  });
}
