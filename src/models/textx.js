// Annotated text explorer factory: text uses [[cat|phrase|note]] spans.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function explorer({ title, src, text, cats, intro, verse = false, multi }) {
  const passages = multi || [{ label: 'Text', src, text, intro }];
  const parse = (t) => { const spans = []; const html = esc(t).replace(/\[\[([a-z0-9]+)\|([^|\]]+)\|([^\]]+)\]\]/g, (_, c, ph, note) => { spans.push({ c, ph, note }); return `\u0000${spans.length - 1}\u0000`; }); return { html, spans }; };
  const P = passages.map((p) => ({ ...p, ...parse(p.text) }));
  const choose = [{ k: 'f', label: 'Highlight', opts: [['all', 'All'], ...Object.entries(cats).map(([k, [l]]) => [k, l])] }];
  if (P.length > 1) choose.unshift({ k: 'p', label: 'Passage', opts: P.map((p, i) => [i, p.label]) });
  const maxSpans = Math.max(...P.map((p) => p.spans.length));
  return {
    title, view: [600, 400], static: true, choose,
    init: (S) => { S.st.pick = -1; },
    act: (S, a) => { S.st.pick = +a === S.st.pick ? -1 : +a; }, acts: Array.from({ length: maxSpans }, (_, i) => String(i)),
    onChange: (S) => { S.st.pick = -1; },
    html: (S) => {
      const p = P[S.v.p ?? 0] || P[0], f = S.v.f, pick = S.st.pick ?? -1, sp = p.spans[pick];
      const body = p.html.replace(/\u0000(\d+)\u0000/g, (_, i) => { const s = p.spans[+i], [, col] = cats[s.c] || ['', '#888']; const dim = f !== 'all' && f !== s.c; return `<span class="hl${+i === pick ? ' pick' : ''}" data-act="${i}" style="--c:${col};${dim ? 'opacity:.35;box-shadow:none;background:none' : ''}">${s.ph}</span>`; });
      const paras = body.split(/\n\n+/).map((x) => `<p${verse || p.verse ? ' class="verse"' : ''}>${x}</p>`).join('');
      const legend = `<div class="legend">${Object.entries(cats).map(([k, [l, c]]) => `<span style="--c:${c}"><i></i>${esc(l)} (${p.spans.filter((s) => s.c === k).length})</span>`).join('')}</div>`;
      const note = sp ? `<div class="note" style="--c:${cats[sp.c][1]}"><b>${esc(cats[sp.c][0])}:</b> “${sp.ph}” ${sp.note}</div>` : `<div class="note">${esc(p.intro || 'Click a highlighted phrase to see the annotation.')}</div>`;
      return `<span class="src">${esc(p.src)}</span>${legend}${paras}${note}`;
    },
  };
}
