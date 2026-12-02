/**
 * Question DSL (src/questions/<subject>.js export parse(String.raw`...`)):
 *   @ topic-id
 *   ? MCQ question          + correct option (exactly one)   - wrong option   = explanation
 *   # 4                     exam question worth 4 marks; following lines are the stem (notes markup: tables, $tex$, > quotes)
 *   * marking point         L Level 3 (5–6) :: descriptor
 */
export function parse(src) {
  const out = {}, errs = [];
  let cur = null, m = null, x = null, id = '';
  const endM = () => { if (m) { if (m.c.length !== 1) errs.push(`${id}: MCQ "${m.t.slice(0, 40)}" has ${m.c.length} correct options`); cur.mcq.push([m.t, [...m.c, ...m.w], m.e]); m = null; } };
  const endX = () => { if (x) { cur.exam.push(x.l.length ? [x.k, x.s.join('\n'), x.p, x.l] : [x.k, x.s.join('\n'), x.p]); x = null; } };
  for (const raw of src.split('\n')) {
    const line = raw.trim();
    if (line.startsWith('@ ')) { endM(); endX(); id = line.slice(2).trim(); cur = out[id] = { mcq: [], exam: [] }; continue; }
    if (!cur) continue;
    if (line.startsWith('? ')) { endM(); endX(); m = { t: line.slice(2), c: [], w: [], e: '' }; continue; }
    if (m) {
      if (line.startsWith('+ ')) m.c.push(line.slice(2)); else if (line.startsWith('- ')) m.w.push(line.slice(2)); else if (line.startsWith('= ')) m.e = line.slice(2); else if (line && !line.startsWith('# ')) m.t += ' ' + line;
      if (!line.startsWith('# ')) continue;
    }
    if (line.startsWith('# ')) { endM(); endX(); x = { k: +line.slice(2), s: [], p: [], l: [] }; continue; }
    if (x) {
      if (line.startsWith('* ')) x.p.push(line.slice(2)); else if (line.startsWith('L ')) { const [a, b] = line.slice(2).split('::').map((s) => s.trim()); x.l.push([a, b]); } else if (!x.p.length) x.s.push(raw.replace(/^\s{0,2}/, ''));
    }
  }
  endM(); endX();
  Object.defineProperty(out, '_errors', { value: errs });
  return out;
}
