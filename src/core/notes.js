/**
 * Tiny markup for revision notes (see src/notes/*.js).
 *   ## Heading            ### Sub-heading         blank line = new paragraph
 *   - bullet              1. numbered             :: Term :: definition
 *   $$ display tex $$     $inline tex$            **bold**  _italic_
 *   @fig key | caption    (figure from src/viz/<subject>.js)
 *   !ex Title … !end      worked example (Q: / A: lines are styled)
 *   !tip text             exam tip callout
 *   !! text               common mistake (collected into a box at the end)
 *   ~~~ … ~~~ code block    > quotation    @@code@@ inline code
 *   [H] / [S] prefix      Higher-only / separate-science-only block
 */
import { esc } from './shell.js';

let TW = 'Higher';
export const inline = (s) => esc(s)
  .replace(/\[H\] /g, () => `<em class="flag">${TW} only</em> `)
  .replace(/\$([^$]+)\$/g, (_, t) => `<span class="tex">${t}</span>`)
  .replace(/@@([^@]+)@@/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[\s(])_([^_]+)_(?=[\s.,;:)]|$)/g, '$1<em>$2</em>');

export function renderNotes(src, { figs = {}, course, tierWord = 'Higher' } = {}) {
  TW = tierWord;
  const out = [], mistakes = [];
  let list = null, dl = null, para = [], ex = null, sec = 0, tbl = null;
  const flush = () => {
    if (tbl) { const [hd, ...rows] = tbl; (ex || out).push(`<div class="tbl"><table><thead><tr>${hd.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); tbl = null; }
    if (para.length) { (ex || out).push(`<p>${inline(para.join(' '))}</p>`); para = []; }
    if (list) { (ex || out).push(`<${list.tag}>${list.items.join('')}</${list.tag}>`); list = null; }
    if (dl) { out.push(`<dl class="defs">${dl.join('')}</dl>`); dl = null; }
  };
  const flags = (line) => {
    let h = false, s = false;
    for (;;) { if (line.startsWith('[H] ')) { h = true; line = line.slice(4); } else if (line.startsWith('[S] ')) { s = true; line = line.slice(4); } else break; }
    return { line, h, s };
  };
  const tag = (h, s) => (h ? `<em class="flag">${tierWord} only</em>` : '') + (s ? '<em class="flag">Separate science</em>' : '');
  let code = null;
  for (const raw of src.trim().split('\n')) {
    if (raw.trim() === '~~~') { if (code) { (ex || out).push(`<pre class="code">${esc(code.join('\n'))}</pre>`); code = null; } else { flush(); code = []; } continue; }
    if (code) { code.push(raw.replace(/\s+$/, '')); continue; }
    let { line, h, s } = flags(raw.trim());
    if (line.startsWith('> ')) { flush(); (ex || out).push(`<blockquote class="quote">${inline(line.slice(2))}</blockquote>`); continue; }
    if (s && course && !course.separate) continue;
    if (!line) { flush(); continue; }
    if (line.startsWith('| ')) { const cells = line.replace(/^\|\s*|\s*\|$/g, '').split(/\s*\|\s*/); if (!tbl) { flush(); tbl = []; } tbl.push(cells); continue; }
    if (tbl) flush();
    if (line === '!end') { flush(); out.push(`<div class="ex"><p class="ex-h"><span>Worked example</span>${inline(ex.title)}</p>${ex.join('')}</div>`); ex = null; continue; }
    if (line.startsWith('!ex ')) { flush(); ex = []; ex.title = line.slice(4); continue; }
    if (ex && /^(Q|A):/.test(line)) { flush(); ex.push(`<p class="ex-${line[0].toLowerCase()}"><b>${line[0] === 'Q' ? 'Question' : 'Answer'}</b> ${inline(line.slice(2).trim())}</p>`); continue; }
    if (line.startsWith('## ')) { flush(); sec++; out.push(`<h2 class="${h || s ? 'flagged' : ''}"><span class="n">${String(sec).padStart(2, '0')}</span>${inline(line.slice(3))}${tag(h, s)}</h2>`); continue; }
    if (line.startsWith('### ')) { flush(); out.push(`<h3>${inline(line.slice(4))}${tag(h, s)}</h3>`); continue; }
    if (line.startsWith('$$')) { flush(); (ex || out).push(`<div class="eqn"><div class="tex">${esc(line.replace(/^\$\$|\$\$$/g, '').trim())}</div>${tag(h, s)}</div>`); continue; }
    if (line.startsWith('@fig ')) {
      flush();
      const [key, cap] = line.slice(5).split('|').map((x) => x.trim());
      const f = figs[key];
      out.push(f ? `<figure class="fig">${typeof f === 'function' ? f() : f}${cap ? `<figcaption>${inline(cap)}</figcaption>` : ''}</figure>` : '');
      continue;
    }
    if (line.startsWith('!tip ')) { flush(); out.push(`<div class="callout tip"><strong>Exam tip</strong> ${inline(line.slice(5))}</div>`); continue; }
    if (line.startsWith('!! ')) { flush(); mistakes.push(inline(line.slice(3))); continue; }
    if (line.startsWith(':: ')) {
      if (para.length || list) { const d = dl; dl = null; flush(); dl = d; }
      const [, term, def] = line.split('::').map((x) => x.trim());
      (dl ||= []).push(`<div><dt>${inline(term)}</dt><dd>${inline(def)}${tag(h, s)}</dd></div>`); continue;
    }
    const m = line.match(/^(-|\d+\.)\s+(.*)/);
    if (m) {
      const t = /\d/.test(m[1]) ? 'ol' : 'ul';
      if (para.length || dl || (list && list.tag !== t)) flush();
      (list ||= { tag: t, items: [] }).items.push(`<li>${inline(m[2])}${tag(h, s)}</li>`); continue;
    }
    if (list || dl) flush();
    if (h || s) { flush(); (ex || out).push(`<p class="flagged">${inline(line)}${tag(h, s)}</p>`); continue; }
    para.push(line);
  }
  flush();
  if (mistakes.length) out.push(`<div class="mistakes"><p class="mk-h">Common mistakes</p><ul>${mistakes.map((m) => `<li>${m}</li>`).join('')}</ul></div>`);
  return out.join('\n');
}
