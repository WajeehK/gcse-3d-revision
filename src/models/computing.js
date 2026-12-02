// Computer Science interactive models
import { clamp, lerp, sm, fx, part, tr, card, fill, dot, txt, line, path, ACC, INK, INK2, INK3, SOFT, COL, panelCard, rnd, arrow, grid } from './lib.js';
const M = {};
const X = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const mono = (x, y, s, size = 13, color = INK, a = 'start', w = 500) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" dominant-baseline="middle" style="font:${w} ${size}px var(--mono);fill:${color}">${X(s)}</text>`;
const box = (x, y, w, h, fillc = '#fff', stroke = 'var(--ink)', rx = 6, sw = 1.6) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fillc}" stroke="${stroke}" stroke-width="${sw}"/>`;
const bin = (n, b = 8) => (n >>> 0).toString(2).padStart(b, '0').slice(-b);
/** Code listing with a highlighted line. */
const code = (x, y, lines, hi = -1, w = 300, lh = 20) => box(x, y, w, lines.length * lh + 16, '#f6f3ec', '#e0dbcf', 8, 1) + lines.map((l, i) => (i === hi ? fill(x + 4, y + 8 + i * lh, w - 8, lh, SOFT, 4) : '') + mono(x + 12, y + 18 + i * lh, l, 12, i === hi ? ACC : INK, 'start', i === hi ? 700 : 500)).join('');
const bars = (vals, x, y, w, h, colorOf, max) => { const bw = w / vals.length; const mx = max || Math.max(...vals, 1); return vals.map((v, i) => fill(x + i * bw + 2, y + h - (v / mx) * h, bw - 4, (v / mx) * h, colorOf(i, v), 3) + txt(x + i * bw + bw / 2, y + h + 12, v, 11, INK2)).join(''); };

// ───────── Algorithms ─────────
const LISTS = [[4, 9, 2, 9, 11], [7, 3, 8, 1], [5, 5, 12, 6, 0, 14]];
M['cs-thinking'] = {
  title: 'Trace table · find the maximum', view: [600, 400], dur: 12,
  choose: [{ k: 'l', label: 'Input list', opts: LISTS.map((l, i) => [i, '[' + l.join(', ') + ']']) }],
  draw: ({ v, u }) => {
    const L0 = LISTS[v.l], rows = [{ line: 0, i: '', max: L0[0], out: '' }];
    for (let i = 1; i < L0.length; i++) { rows.push({ line: 2, i, max: rows[rows.length - 1].max, out: '', cmp: `${L0[i]} > ${rows[rows.length - 1].max}?` }); if (L0[i] > rows[rows.length - 1].max) rows.push({ line: 3, i, max: L0[i], out: '' }); }
    rows.push({ line: 6, i: '', max: rows[rows.length - 1].max, out: rows[rows.length - 1].max });
    const k = Math.min(rows.length - 1, Math.floor(u * (rows.length + 1)));
    const src = ['max ← list[0]', 'FOR i ← 1 TO LEN(list) − 1', '   IF list[i] > max THEN', '      max ← list[i]', '   ENDIF', 'ENDFOR', 'OUTPUT max'];
    let s = code(20, 20, src, rows[k].line, 270) + mono(20, 190, 'list = [' + L0.join(', ') + ']', 12, INK2);
    L0.forEach((x, j) => (s += box(20 + j * 44, 205, 38, 32, rows[k].i === j ? SOFT : '#fff', rows[k].i === j ? ACC : '#d8d3c6') + txt(39 + j * 44, 221, x, 14, INK, 'middle', 700) + txt(39 + j * 44, 248, j, 10, INK3)));
    if (rows[k].cmp) s += txt(20, 280, rows[k].cmp + (L0[rows[k].i] > rows[k].max || rows[k].line === 3 ? '' : '  no'), 13, ACC, 'start', 700);
    // trace table
    s += box(310, 20, 270, 26, '#efeadf', '#d8d3c6', 4) + ['line', 'i', 'max', 'output'].map((h, j) => mono(330 + j * 64, 33, h, 11, INK2, 'start', 700)).join('');
    rows.slice(Math.max(0, k - 11), k + 1).forEach((r, j, arr) => { const y = 54 + j * 24, last = j === arr.length - 1; s += (last ? fill(311, y - 10, 268, 22, SOFT, 3) : '') + mono(330, y + 1, r.line + 1, 12) + mono(394, y + 1, r.i, 12) + mono(458, y + 1, r.max, 12, last ? ACC : INK, 'start', 700) + mono(522, y + 1, r.out, 12, COL.green, 'start', 700); });
    return s;
  },
};

M['cs-searching'] = {
  title: 'Linear vs binary search', view: [600, 400], dur: 10,
  choose: [{ k: 'm', label: 'Algorithm', opts: [['bin', 'Binary search'], ['lin', 'Linear search']] }],
  sliders: [{ k: 't', label: 'Target', min: 1, max: 60, step: 1, v: 41 }],
  draw: ({ v, u }) => {
    const L0 = [3, 7, 11, 14, 19, 23, 27, 31, 36, 41, 45, 50, 53, 58, 60], n = L0.length, steps = [];
    if (v.m === 'lin') { for (let i = 0; i < n; i++) { steps.push({ i, lo: 0, hi: n - 1, found: L0[i] === v.t }); if (L0[i] === v.t) break; } }
    else { let lo = 0, hi = n - 1; while (lo <= hi) { const mid = Math.floor((lo + hi) / 2); steps.push({ i: mid, lo, hi, found: L0[mid] === v.t }); if (L0[mid] === v.t) break; if (v.t < L0[mid]) hi = mid - 1; else lo = mid + 1; } }
    const k = Math.min(steps.length - 1, Math.floor(sm(0, 0.8, u) * steps.length)), st = steps[k], done = k === steps.length - 1, cw = 36;
    let s = '';
    L0.forEach((x, j) => { const out = v.m === 'bin' && (j < st.lo || j > st.hi), cur = j === st.i, checked = v.m === 'lin' && j < st.i; s += box(30 + j * cw, 120, cw - 4, 44, cur ? (st.found ? '#d6f1e7' : SOFT) : out || checked ? '#eeebe3' : '#fff', cur ? ACC : '#d0cbbd') + txt(30 + j * cw + (cw - 4) / 2, 142, x, 14, out || checked ? INK3 : INK, 'middle', 700) + txt(30 + j * cw + (cw - 4) / 2, 176, j, 10, INK3); });
    s += arrow(30 + st.i * cw + (cw - 4) / 2, 92, 30 + st.i * cw + (cw - 4) / 2, 116, 'acc', 8) + txt(30 + st.i * cw + (cw - 4) / 2, 80, v.m === 'bin' ? 'mid' : 'check', 11, ACC, 'middle', 700);
    if (v.m === 'bin') s += line(30 + st.lo * cw, 196, 30 + st.hi * cw + cw - 4, 196, COL.blue, 3) + txt(30 + st.lo * cw, 210, 'low', 10, COL.blue, 'start') + txt(30 + st.hi * cw + cw - 4, 210, 'high', 10, COL.blue, 'end');
    const msg = st.found ? `found ${v.t} at index ${st.i}` : done ? `${v.t} is not in the list` : v.m === 'bin' ? `${v.t} ${v.t < L0[st.i] ? '&lt;' : '&gt;'} ${L0[st.i]} → discard the ${v.t < L0[st.i] ? 'upper' : 'lower'} half` : `${L0[st.i]} ≠ ${v.t} → next item`;
    return s + panelCard(30, 240, 540, `comparison ${k + 1}`, [msg, `${v.m === 'bin' ? 'binary' : 'linear'} search: ${steps.length} comparison${steps.length > 1 ? 's' : ''} for this target`, v.m === 'bin' ? `worst case for ${n} items: ${Math.ceil(Math.log2(n + 1))} comparisons (list must be sorted)` : `worst case for ${n} items: ${n} comparisons (works on unsorted lists)`], { hi: 0 });
  },
};

function traceSort(a0, m) {
  const a = [...a0], fr = [{ a: [...a], hl: [], note: 'start', sorted: [] }];
  if (m === 'bubble') { let n = a.length, pass = 0, swapped = true; while (swapped) { swapped = false; pass++; for (let i = 0; i < n - 1; i++) { const sw = a[i] > a[i + 1]; if (sw) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; swapped = true; } fr.push({ a: [...a], hl: [i, i + 1], note: `pass ${pass}: ${sw ? 'swap' : 'no swap'}`, sorted: Array.from({ length: a.length - n }, (_, j) => a.length - 1 - j) }); } n--; } fr.push({ a: [...a], hl: [], note: 'a pass with no swaps → sorted', sorted: a.map((_, i) => i) }); }
  if (m === 'insert') { for (let i = 1; i < a.length; i++) { const key = a[i]; let j = i - 1; fr.push({ a: [...a], hl: [i], note: `insert ${key} into the sorted part`, sorted: Array.from({ length: i }, (_, q) => q) }); while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; a[j] = key; fr.push({ a: [...a], hl: [j], note: `shift ${a[j + 1]} right`, sorted: Array.from({ length: i + 1 }, (_, q) => q) }); j--; } } fr.push({ a: [...a], hl: [], note: 'sorted', sorted: a.map((_, i) => i) }); }
  if (m === 'merge') { let runs = a.map((x) => [x]); fr.push({ a: [...a], hl: [], note: 'split into single items', runs: runs.map((r) => r.length), sorted: [] }); while (runs.length > 1) { const nx = []; for (let i = 0; i < runs.length; i += 2) { if (i + 1 < runs.length) { const L = runs[i], R = runs[i + 1], o = []; let p = 0, q = 0; while (p < L.length || q < R.length) o.push(q >= R.length || (p < L.length && L[p] <= R[q]) ? L[p++] : R[q++]); nx.push(o); } else nx.push(runs[i]); } runs = nx; const flat = runs.flat(); fr.push({ a: flat, hl: [], note: `merge pairs → ${runs.length} sorted list${runs.length > 1 ? 's' : ''}`, runs: runs.map((r) => r.length), sorted: runs.length === 1 ? flat.map((_, i) => i) : [] }); } }
  return fr;
}
const SORTDATA = [[5, 1, 4, 2, 8, 3, 7, 6], [9, 8, 7, 6, 5, 4, 3, 2], [2, 1, 3, 4, 6, 5, 7, 8]];
M['cs-sorting'] = {
  title: 'Sorting algorithms', view: [600, 400], dur: 16,
  choose: [{ k: 'm', label: 'Algorithm', opts: [['bubble', 'Bubble'], ['insert', 'Insertion'], ['merge', 'Merge']] }, { k: 'd', label: 'Data', opts: [[0, 'Random'], [1, 'Reversed'], [2, 'Nearly sorted']] }],
  draw: ({ v, u }) => {
    const fr = traceSort(SORTDATA[v.d], v.m), k = Math.min(fr.length - 1, Math.floor(u * 1.15 * fr.length)), f = fr[k];
    let s = bars(f.a, 40, 40, 400, 220, (i) => (f.hl.includes(i) ? ACC : f.sorted.includes(i) ? COL.green : '#b9c2d6'), 9);
    if (f.runs) { let x = 0; f.runs.forEach((n) => { s += path(`M${40 + x * 50 + 3} 290 v6 h${n * 50 - 6} v-6`, INK2, 1.5); x += n; }); }
    const comps = fr.slice(1, k + 1).filter((q) => q.hl.length === 2).length;
    return s + panelCard(456, 40, 132, `step ${k}/${fr.length - 1}`, [f.note.slice(0, 18), f.note.slice(18, 36), '', v.m === 'bubble' ? `compares: ${comps}` : '', `total steps: ${fr.length - 1}`], { size: 11.5, hi: 0 }) + txt(240, 330, v.m === 'merge' ? 'brackets show each sorted sub-list' : 'orange = being compared/moved · green = in final place', 11, INK2) + txt(240, 352, v.m === 'bubble' ? 'about n² comparisons: slow on big lists' : v.m === 'insert' ? 'fast on nearly-sorted data' : 'divide and conquer: about n log n steps', 11, INK2);
  },
};

// ───────── Programming ─────────
M['cs-programming'] = {
  title: 'Selection & iteration', view: [600, 400], dur: 10,
  choose: [{ k: 'c', label: 'Construct', opts: [['if', 'IF / ELSE'], ['for', 'FOR loop'], ['while', 'WHILE loop']] }],
  sliders: [{ k: 'n', label: 'Input', min: 0, max: 100, step: 1, v: 64 }],
  draw: ({ v, u }) => {
    const n = v.n; let src, trace = [];
    if (v.c === 'if') { src = ['mark ← ' + n, 'IF mark >= 70 THEN', '   OUTPUT "Distinction"', 'ELSEIF mark >= 50 THEN', '   OUTPUT "Pass"', 'ELSE', '   OUTPUT "Not yet"', 'ENDIF']; trace = [[0, ''], [1, `${n} >= 70 is ${n >= 70}`]]; if (n >= 70) trace.push([2, 'Distinction']); else { trace.push([3, `${n} >= 50 is ${n >= 50}`]); trace.push(n >= 50 ? [4, 'Pass'] : [6, 'Not yet']); } trace.push([7, '']); }
    if (v.c === 'for') { const m = Math.max(1, Math.round(n / 10)); src = [`n ← ${m}`, 'total ← 0', 'FOR i ← 1 TO n', '   total ← total + i', 'ENDFOR', 'OUTPUT total']; trace = [[0, ''], [1, 'total = 0']]; let t = 0; for (let i = 1; i <= m; i++) { trace.push([2, `i = ${i}`]); t += i; trace.push([3, `total = ${t}`]); } trace.push([5, String(t)]); }
    if (v.c === 'while') { src = [`x ← ${n}`, 'steps ← 0', 'WHILE x > 1', '   x ← x DIV 2', '   steps ← steps + 1', 'ENDWHILE', 'OUTPUT steps']; let x = n, st = 0; trace = [[0, ''], [1, '']]; while (x > 1) { trace.push([2, `${x} > 1 is true`]); x = Math.floor(x / 2); trace.push([3, `x = ${x}`]); st++; trace.push([4, `steps = ${st}`]); } trace.push([2, `${x} > 1 is false`]); trace.push([6, String(st)]); }
    const k = Math.min(trace.length - 1, Math.floor(u * 1.2 * trace.length)), [ln, note] = trace[k], outs = trace.slice(0, k + 1).filter(([l]) => /OUTPUT/.test(src[l])).map(([, o]) => o);
    return code(20, 20, src, ln, 300) + panelCard(340, 20, 248, 'running', [note || '…', '', `step ${k + 1} of ${trace.length}`], { hi: 0 }) + box(340, 140, 248, 60, '#1c2333', '#1c2333', 8) + mono(354, 160, '> output', 11, '#8a93a8') + mono(354, 182, outs.join(' ') || '', 14, '#9ef0c6', 'start', 700) + txt(300, 330, v.c === 'if' ? 'selection: only one branch runs' : v.c === 'for' ? 'count-controlled: the number of repeats is known' : 'condition-controlled: repeats until the condition is false', 12, INK2);
  },
};

M['cs-data-structures'] = {
  title: '2D arrays & records', view: [600, 400], dur: 6,
  sliders: [{ k: 'r', label: 'Row index', min: 0, max: 3, step: 1, v: 2 }, { k: 'c', label: 'Column index', min: 0, max: 4, step: 1, v: 1 }],
  draw: ({ v }) => {
    const names = ['Amir', 'Bea', 'Chen', 'Dara'], marks = [[12, 15, 9, 18, 14], [17, 11, 16, 13, 19], [8, 14, 12, 10, 15], [19, 18, 17, 20, 16]];
    let s = mono(40, 30, 'marks[row][col]  — 4 students × 5 tests', 12, INK2);
    for (let c = 0; c < 5; c++) s += txt(130 + c * 56, 56, c, 11, c === v.c ? ACC : INK3, 'middle', 700);
    marks.forEach((row, r) => { s += txt(60, 86 + r * 40, r, 11, r === v.r ? ACC : INK3, 'middle', 700); row.forEach((m, c) => { const on = r === v.r && c === v.c, ln = r === v.r || c === v.c; s += box(104 + c * 56, 68 + r * 40, 52, 36, on ? ACC : ln ? SOFT : '#fff', on ? ACC : '#d0cbbd') + txt(130 + c * 56, 86 + r * 40, m, 14, on ? '#fff' : INK, 'middle', 700); }); });
    const rowSum = marks[v.r].reduce((a, b) => a + b, 0);
    s += panelCard(400, 60, 188, 'access', [`marks[${v.r}][${v.c}] = ${marks[v.r][v.c]}`, `row ${v.r} total = ${rowSum}`, `row ${v.r} mean = ${fx(rowSum / 5, 2)}`], { hi: 0, size: 12 });
    s += box(40, 250, 540, 120, '#f6f3ec', '#e0dbcf', 8) + mono(56, 270, 'RECORD Student  ← one record per row', 12, INK2, 'start', 700);
    [['name', 'STRING', `"${names[v.r]}"`], ['year', 'INTEGER', '11'], ['marks', 'ARRAY OF INTEGER', '[' + marks[v.r].join(', ') + ']'], ['paid', 'BOOLEAN', v.r % 2 ? 'False' : 'True']].forEach(([f, t, val], i) => (s += mono(70, 294 + i * 19, f, 12, INK, 'start', 700) + mono(150, 294 + i * 19, ': ' + t, 12, INK2) + mono(350, 294 + i * 19, '= ' + val, 12, ACC, 'start', 700)));
    return s;
  },
};

M['cs-subroutines'] = {
  title: 'Calling a function · parameters & scope', view: [600, 400],
  steps: [{ label: 'Main program calls area(3, 4)', short: 'Call', d: 3 }, { label: 'Arguments copied into parameters', short: 'Parameters', d: 3 }, { label: 'Local variable calculated', short: 'Local', d: 3 }, { label: 'Value returned', short: 'Return', d: 3 }, { label: 'Local variables destroyed', short: 'Scope', d: 3 }],
  draw: ({ step, p }) => {
    const main = ['FUNCTION area(length, width)', '   result ← length * width', '   RETURN result', 'ENDFUNCTION', '', 'units ← "cm²"   // global', 'total ← area(3, 4)', 'OUTPUT total, units'];
    const hl = [6, 0, 1, 2, 7][step];
    let s = code(20, 20, main, hl, 300);
    const frame = (y, title, vars, alive = 1) => `<g opacity="${alive.toFixed(2)}">` + box(350, y, 230, 30 + vars.length * 22, '#fff', '#d0cbbd', 8) + mono(362, y + 16, title, 11, INK2, 'start', 700) + vars.map(([k, val], i) => mono(370, y + 40 + i * 22, `${k} = ${val}`, 13, INK, 'start', 600)).join('') + '</g>';
    s += frame(20, 'GLOBAL', [['units', '"cm²"'], ['total', step >= 3 ? '12' : '—']]);
    if (step >= 1) s += frame(130, 'area()  LOCAL — while it runs', [['length', '3'], ['width', '4'], ['result', step >= 2 ? '12' : '—']], step === 4 ? 1 - sm(0, 0.7, p) : 1);
    if (step === 0) s += arrow(330, 155, 350, 155, 'acc', 8);
    if (step === 3) s += path(`M350 200 C320 220 320 60 350 60`, ACC, 2.2) + txt(312, 132, 'returns 12', 11, ACC, 'end', 700);
    return s + txt(300, 330, ['arguments 3 and 4 are passed in the call', 'parameters length and width receive them', 'result is local: it cannot be used outside area()', 'RETURN sends the value back to the call', 'only global variables remain'][step], 13, INK2) + txt(300, 356, 'function = returns a value · procedure = does not', 11, INK3);
  },
};

const CHECKS = { range: ['Range check', 'age between 11 and 18', (x) => /^\d+$/.test(x) && +x >= 11 && +x <= 18], length: ['Length check', 'password 8–20 characters', (x) => x.length >= 8 && x.length <= 20], presence: ['Presence check', 'surname is not empty', (x) => x.trim().length > 0], type: ['Type check', 'quantity is a whole number', (x) => /^-?\d+$/.test(x)], format: ['Format check', 'date as dd/mm/yyyy', (x) => /^\d\d\/\d\d\/\d{4}$/.test(x)] };
const TESTS = { range: [['15', 'normal'], ['11', 'boundary'], ['18', 'boundary'], ['19', 'erroneous'], ['ten', 'erroneous']], length: [['sunflower99', 'normal'], ['abcdefgh', 'boundary'], ['abc123', 'erroneous']], presence: [['Khan', 'normal'], ['', 'erroneous']], type: [['12', 'normal'], ['0', 'boundary'], ['2.5', 'erroneous'], ['six', 'erroneous']], format: [['03/09/2026', 'normal'], ['3/9/26', 'erroneous'], ['31/02/2026', 'passes but invalid!']] };
M['cs-robust'] = {
  title: 'Validation & test data', view: [600, 400], dur: 10,
  choose: [{ k: 'c', label: 'Check', opts: Object.entries(CHECKS).map(([k, [l]]) => [k, l.split(' ')[0]]) }],
  draw: ({ v, u }) => {
    const [nm, rule, f] = CHECKS[v.c], T = TESTS[v.c], k = Math.min(T.length, 1 + Math.floor(u * 1.2 * T.length));
    let s = panelCard(30, 24, 540, nm, [`rule: ${rule}`], { hi: 0, size: 14 });
    s += box(30, 110, 540, 28, '#efeadf', '#d8d3c6', 4) + ['test data', 'type of test', 'result'].map((h, j) => mono(46 + j * 190, 124, h, 11, INK2, 'start', 700)).join('');
    T.slice(0, k).forEach(([d, ty], i) => { const ok = f(d), y = 156 + i * 34; s += box(30, y - 14, 540, 30, i === k - 1 ? SOFT : '#fff', '#e0dbcf', 4) + mono(46, y + 1, d === '' ? '(blank)' : `"${d}"`, 13, INK, 'start', 700) + txt(236, y + 1, ty, 13, INK2, 'start') + txt(426, y + 1, ok ? '✓ accepted' : '✗ rejected', 13, ok ? COL.green : COL.red, 'start', 700); });
    return s + txt(300, 370, v.c === 'format' ? 'validation checks data is sensible, not correct: 31/02 has the right format' : 'test normal, boundary and erroneous data for every input', 12, INK2);
  },
};

// ───────── Data representation ─────────
M['cs-number'] = {
  title: 'Binary, denary & hex · click the bits', view: [600, 400], static: true,
  init: (S) => { S.st.b = [0, 1, 1, 0, 1, 1, 0, 1]; },
  act: (S, a) => { if (!S.st.b) S.st.b = [0, 1, 1, 0, 1, 1, 0, 1]; const i = +a; S.st.b[i] = 1 - S.st.b[i]; },
  acts: ['0', '3'],
  draw: (S) => {
    const b = S.st.b || [0, 1, 1, 0, 1, 1, 0, 1], pv = [128, 64, 32, 16, 8, 4, 2, 1], val = b.reduce((a, x, i) => a + x * pv[i], 0);
    let s = txt(300, 34, 'click a bit to flip it', 12, INK3);
    b.forEach((x, i) => { const cx = 72 + i * 66; s += txt(cx, 66, pv[i], 13, INK2, 'middle', 600) + `<g data-act="${i}" style="cursor:pointer">` + box(cx - 26, 82, 52, 60, x ? ACC : '#fff', x ? ACC : '#c9c4b6', 10, 2) + txt(cx, 113, x, 26, x ? '#fff' : INK3, 'middle', 700) + '</g>' + (i === 3 ? line(cx + 33, 78, cx + 33, 148, INK3, 1.4, '4 4') : ''); });
    const terms = pv.filter((_, i) => b[i]).join(' + ') || '0', hex = val.toString(16).toUpperCase().padStart(2, '0');
    s += txt(300, 172, `${terms} = ${val}`, 15, INK, 'middle', 700);
    s += panelCard(40, 200, 250, 'conversions', [`denary: ${val}`, `binary: ${b.join('')}`, `hex: ${hex}`, `nibbles: ${b.slice(0, 4).join('')} → ${hex[0]}, ${b.slice(4).join('')} → ${hex[1]}`], { hi: 2, size: 13 });
    return s + panelCard(310, 200, 250, 'facts', ['8 bits = 1 byte: 0 to 255', 'hex digit = 4 bits (A=10 … F=15)', 'hex is shorter for humans to read;', 'the computer still stores binary', `${val} = ${Math.floor(val / 16)} × 16 + ${val % 16}`], { size: 12 });
  },
};

M['cs-binary-arith'] = {
  title: 'Binary addition, overflow & shifts', view: [600, 400], dur: 10,
  choose: [{ k: 'm', label: 'Show', opts: [['add', 'Addition'], ['shl', 'Left shift'], ['shr', 'Right shift'], ['neg', 'Two’s complement']] }],
  sliders: [{ k: 'a', label: 'A (denary)', min: 0, max: 255, step: 1, v: 109 }, { k: 'b', label: 'B / shift places', min: 0, max: 255, step: 1, v: 91 }],
  draw: ({ v, u }) => {
    const { a, b, m } = v, cw = 42, x0 = 150; let s = '';
    const row = (bits, y, color = INK, lab = '') => bits.split('').map((c, i) => txt(x0 + i * cw, y, c, 22, color, 'middle', 700)).join('') + (lab ? txt(x0 - 40, y, lab, 13, INK2, 'end', 600) : '');
    if (m === 'add') {
      const A = bin(a), B = bin(b), sum = a + b, k = Math.ceil(sm(0, 0.8, u) * 8); let carry = 0; const carries = [], res = [];
      for (let i = 7; i >= 0; i--) { const t = +A[i] + +B[i] + carry; res[i] = t % 2; carry = t > 1 ? 1 : 0; carries[i - 1] = carry; }
      s += row(A, 100, INK, `${a}`) + row(B, 140, INK, `+ ${b}`) + line(x0 - 20, 162, x0 + 7 * cw + 20, 162, INK, 2);
      for (let i = 7; i >= 8 - k; i--) { s += txt(x0 + i * cw, 190, res[i], 22, ACC, 'middle', 700); if (carries[i - 1] && i - 1 >= -1) s += txt(x0 + (i - 1) * cw, 72, '1', 13, COL.red, 'middle', 700); }
      const over = sum > 255;
      if (over && k === 8) s += txt(x0 - cw, 190, '1', 22, COL.red, 'middle', 700) + txt(x0 - cw, 214, 'lost', 10, COL.red);
      return s + panelCard(40, 250, 520, 'result', [`${a} + ${b} = ${sum}`, over ? `OVERFLOW: ${sum} needs 9 bits; 8 bits store ${sum - 256}` : `fits in 8 bits (max 255)`, 'rules: 1 + 1 = 0 carry 1 · 1 + 1 + 1 = 1 carry 1'], { hi: 1 });
    }
    if (m === 'neg') { const n = a > 127 ? a - 256 : a, mag = Math.min(128, Math.abs(Math.min(127, Math.max(-128, a - 128)))), x = Math.max(1, Math.min(127, a % 128)); const pos = bin(x), inv = pos.split('').map((c) => (c === '0' ? '1' : '0')).join(''), neg = bin(256 - x); const k = Math.floor(u * 3.4);
      s += row(pos, 90, INK, `+${x}`) + (k >= 1 ? row(inv, 140, INK2, 'flip') : '') + (k >= 2 ? row(neg, 190, ACC, `−${x}`) : '') + txt(x0, 220, '−128', 11, COL.red) + [64, 32, 16, 8, 4, 2, 1].map((pv, i) => txt(x0 + (i + 1) * cw, 220, pv, 11, INK3)).join('');
      return s + panelCard(40, 250, 520, 'two’s complement (8-bit)', ['step 1: write the positive number', 'step 2: flip every bit · step 3: add 1', `check: −128 + ${128 - x} = −${x}`], { hi: 2 }); }
    const sh = clamp(b % 8, 0, 7) || 1, r = m === 'shl' ? (a << sh) & 255 : a >> sh, q = sm(0.1, 0.7, u), dir = m === 'shl' ? -1 : 1;
    bin(a).split('').forEach((c, i) => { const ni = i + dir * sh * q; if (ni >= -0.5 && ni <= 7.5) s += txt(x0 + ni * cw, 120, c, 22, INK, 'middle', 700); });
    s += row(bin(r), 190, ACC, `${r}`) + txt(x0 - 40, 120, `${a}`, 13, INK2, 'end', 600);
    const lost = m === 'shl' ? a * 2 ** sh > 255 : a % 2 ** sh !== 0;
    return s + panelCard(40, 250, 520, `${m === 'shl' ? 'left' : 'right'} shift by ${sh}`, [`${m === 'shl' ? `× 2^${sh} = × ${2 ** sh}` : `÷ 2^${sh} = ÷ ${2 ** sh}`}: ${a} → ${r}`, lost ? (m === 'shl' ? 'bits fell off the left: overflow' : 'bits fell off the right: remainder lost') : 'no bits lost', 'empty places are filled with 0s'], { hi: 0 });
  },
};

const WORDS = ['Cat', 'GCSE', 'a1!', 'Hi 😀'];
M['cs-text'] = {
  title: 'Character sets · ASCII & Unicode', view: [600, 400], dur: 8,
  choose: [{ k: 'w', label: 'Text', opts: WORDS.map((w, i) => [i, w]) }],
  draw: ({ v, u }) => {
    const chars = [...WORDS[v.w]], k = Math.ceil(sm(0, 0.6, u) * chars.length);
    let s = '';
    chars.forEach((c, i) => { const cp = c.codePointAt(0), uni = cp > 127, y = 40 + i * 62; if (i >= k) return; s += box(30, y, 54, 50, uni ? '#fde7e7' : SOFT, uni ? COL.red : ACC, 8) + txt(57, y + 25, c === ' ' ? '␣' : c, 22, INK, 'middle', 700) + mono(100, y + 16, `code ${cp}${uni ? ' (Unicode)' : ''}`, 12, INK2) + mono(100, y + 36, uni ? cp.toString(2).padStart(24, '0').replace(/(.{8})/g, '$1 ') : bin(cp, 7) + '  (7-bit ASCII)', 13, uni ? COL.red : INK, 'start', 700); });
    const anyU = chars.some((c) => c.codePointAt(0) > 127);
    return s + panelCard(400, 40, 188, 'storage', [`${chars.length} characters`, anyU ? 'needs Unicode' : 'fits in ASCII', `ASCII: ${chars.length} × 8 = ${chars.length * 8} bits`, `UTF-32: ${chars.length * 32} bits`, '', "'A' = 65 · 'a' = 97", 'case differs by 32'], { hi: 1, size: 12 });
  },
};

M['cs-images'] = {
  title: 'Bitmaps: resolution & colour depth', view: [600, 400], dur: 6,
  sliders: [{ k: 'r', label: 'Resolution (pixels across)', min: 4, max: 32, step: 4, v: 16 }, { k: 'd', label: 'Colour depth (bits)', min: 1, max: 8, step: 1, v: 3 }],
  draw: ({ v }) => {
    const n = v.r, levels = 2 ** v.d, px = 280 / n; let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i + 0.5) / n, y = (j + 0.5) / n; let val = clamp(0.15 + 0.8 * Math.exp(-((x - 0.5) ** 2 + (y - 0.42) ** 2) * 9) + (y > 0.72 ? 0.25 : 0) - (Math.hypot(x - 0.38, y - 0.36) < 0.05 || Math.hypot(x - 0.62, y - 0.36) < 0.05 ? 0.7 : 0)); const q = Math.round(val * (levels - 1)) / (levels - 1), hue = v.d === 1 ? (q > 0.5 ? 'rgb(240,240,240)' : 'rgb(30,35,51)') : `hsl(${200 - q * 170},${45 + q * 30}%,${18 + q * 62}%)`; s += `<rect x="${(30 + i * px).toFixed(1)}" y="${(40 + j * px).toFixed(1)}" width="${(px + 0.4).toFixed(1)}" height="${(px + 0.4).toFixed(1)}" fill="${hue}"/>`; }
    if (n <= 16) for (let i = 0; i <= n; i++) s += line(30 + i * px, 40, 30 + i * px, 320, 'rgba(255,255,255,.35)', 0.6) + line(30, 40 + i * px, 310, 40 + i * px, 'rgba(255,255,255,.35)', 0.6);
    const bits = n * n * v.d;
    return s + panelCard(330, 40, 258, 'file size', [`resolution ${n} × ${n} = ${n * n} pixels`, `colour depth ${v.d} bit${v.d > 1 ? 's' : ''} → ${levels} colours`, `size = ${n} × ${n} × ${v.d}`, `= ${bits} bits = ${fx(bits / 8, 2)} bytes`, '', 'more pixels → more detail', 'more bits → more colours', 'both → bigger file'], { hi: 3, size: 12 }) + txt(170, 350, 'metadata stores width, height and colour depth', 11, INK2);
  },
};

M['cs-sound'] = {
  title: 'Sampling sound', view: [600, 400], dur: 6, live: true,
  sliders: [{ k: 'f', label: 'Sample rate', min: 4, max: 40, step: 2, v: 12, unit: 'samples/cycle' }, { k: 'd', label: 'Bit depth', min: 1, max: 6, step: 1, v: 3 }],
  draw: ({ v, t }) => {
    const W = 520, x0 = 40, y0 = 160, A = 100, wave = (x) => Math.sin(x * 2 * Math.PI * 2 + t * 0.6) * 0.8 + Math.sin(x * 2 * Math.PI * 5) * 0.15, lv = 2 ** v.d, n = v.f * 2;
    let s = line(x0, y0, x0 + W, y0, INK3, 1);
    for (let i = 0; i < lv; i++) { const y = y0 + A - (i / (lv - 1)) * 2 * A; if (lv <= 16) s += line(x0, y, x0 + W, y, '#ece8de', 1); }
    let d = ''; for (let i = 0; i <= 200; i++) { const x = i / 200; d += `${i ? 'L' : 'M'}${(x0 + x * W).toFixed(1)} ${(y0 - wave(x) * A).toFixed(1)}`; } s += path(d, INK3, 2, 'none', 'stroke-dasharray="5 4"');
    let st = '', prevY = null; const q = (val) => Math.round(((val + 1) / 2) * (lv - 1)) / (lv - 1) * 2 - 1;
    for (let i = 0; i < n; i++) { const x = i / n, y = y0 - q(wave(x)) * A, X0 = x0 + x * W, X1 = x0 + ((i + 1) / n) * W; st += (i ? `L${X0.toFixed(1)} ${y.toFixed(1)}` : `M${X0.toFixed(1)} ${y.toFixed(1)}`) + `L${X1.toFixed(1)} ${y.toFixed(1)}`; s += dot(X0, y, 3, ACC); }
    s += path(st, ACC, 2.4);
    const rate = v.f * 2 * 1000, size = rate * v.d * 10;
    return s + panelCard(40, 280, 520, 'dashed = analogue wave · solid = stored samples', [`${lv} amplitude levels (2^${v.d}) · more samples and levels → closer to the original`, `e.g. at ${rate.toLocaleString('en-GB')} Hz, ${v.d}-bit, 10 s mono: ${rate.toLocaleString('en-GB')} × ${v.d} × 10 = ${fx(size / 8 / 1000, 1)} kB`], { size: 12 });
  },
};

const RLE_S = ['WWWWWBBBWWWW', 'AAAAABBBCCDAA', 'ABABABAB'], HUFF_S = ['MISSISSIPPI', 'BANANA BANDANA', 'GOOGLE'];
function huff(str) { const c = {}; for (const ch of str) c[ch] = (c[ch] || 0) + 1; let nodes = Object.entries(c).map(([ch, n]) => ({ ch, n })); while (nodes.length > 1) { nodes.sort((a, b) => a.n - b.n || (a.ch || '~').localeCompare(b.ch || '~')); const [a, b] = nodes.splice(0, 2); nodes.push({ n: a.n + b.n, l: a, r: b }); } const codes = {}; const walk = (nd, p) => { if (nd.ch !== undefined) codes[nd.ch] = p || '0'; else { walk(nd.l, p + '0'); walk(nd.r, p + '1'); } }; walk(nodes[0], ''); return { codes, root: nodes[0], c }; }
M['cs-compression'] = {
  title: 'Compression · RLE & Huffman', view: [600, 400], dur: 8,
  choose: [{ k: 'm', label: 'Method', opts: [['rle', 'Run-length'], ['huff', 'Huffman']] }, { k: 'i', label: 'Data', opts: [[0, 'Example 1'], [1, 'Example 2'], [2, 'Example 3']] }],
  draw: ({ v, u }) => {
    let s = '';
    if (v.m === 'rle') { const str = RLE_S[v.i], runs = []; for (const ch of str) { if (runs.length && runs[runs.length - 1][1] === ch) runs[runs.length - 1][0]++; else runs.push([1, ch]); } const k = Math.ceil(sm(0, 0.7, u) * runs.length); let x = 30, ri = 0;
      runs.forEach(([n, ch], r) => { for (let j = 0; j < n; j++) { s += box(x, 60, 36, 40, ch === 'W' ? '#fff' : ch === 'B' ? '#1c2333' : r < k ? SOFT : '#f4f1ea', r < k ? ACC : '#d0cbbd') + txt(x + 18, 80, ch, 14, ch === 'B' ? '#fff' : INK, 'middle', 700); x += 40; } });
      const enc = runs.slice(0, k).map(([n, ch]) => `${n}${ch}`).join(' ');
      s += txt(30, 140, 'encoded:', 13, INK2, 'start') + mono(110, 140, enc, 18, ACC, 'start', 700);
      return s + panelCard(30, 180, 540, 'run-length encoding (lossless)', [`original: ${str.length} characters`, `encoded: ${runs.length} pairs = ${runs.length * 2} symbols`, runs.length * 2 < str.length ? `smaller: saves ${str.length - runs.length * 2} symbols` : 'BIGGER: RLE only helps when there are long runs'], { hi: 2 }); }
    const str = HUFF_S[v.i], { codes, root, c } = huff(str); let depth = 0; const pos = []; const lay = (nd, x, y, w, d) => { depth = Math.max(depth, d); pos.push({ nd, x, y }); if (nd.l) { s += line(x, y, x - w / 2, y + 48, INK3, 1.4) + txt(x - w / 4 - 8, y + 20, '0', 10, INK3) + line(x, y, x + w / 2, y + 48, INK3, 1.4) + txt(x + w / 4 + 8, y + 20, '1', 10, INK3); lay(nd.l, x - w / 2, y + 48, w / 2, d + 1); lay(nd.r, x + w / 2, y + 48, w / 2, d + 1); } };
    lay(root, 200, 40, 180, 0); pos.forEach(({ nd, x, y }) => (s += `<circle cx="${x}" cy="${y}" r="15" fill="${nd.ch !== undefined ? SOFT : '#fff'}" stroke="var(--ink)" stroke-width="1.4"/>` + txt(x, y, nd.ch !== undefined ? (nd.ch === ' ' ? '␣' : nd.ch) : nd.n, 11, INK, 'middle', 700) + (nd.ch !== undefined ? txt(x, y + 24, nd.n, 9, INK3) : '')));
    const bits = [...str].reduce((a, ch) => a + codes[ch].length, 0);
    return s + panelCard(400, 30, 188, 'codes', Object.entries(codes).sort((a, b) => a[1].length - b[1].length).slice(0, 7).map(([ch, cd]) => `${ch === ' ' ? '␣' : ch} (${c[ch]}): ${cd}`).concat([`Huffman: ${bits} bits`, `ASCII: ${str.length} × 7 = ${str.length * 7}`]), { size: 11.5, hi: Math.min(7, Object.keys(codes).length) });
  },
};

// ───────── Computer systems ─────────
const GATES = { AND: (a, b) => a & b, OR: (a, b) => a | b, NOT: (a) => 1 - a, XOR: (a, b) => a ^ b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b) };
function gateShape(g, x, y, on) {
  const st = on ? 'var(--accent)' : 'var(--ink)', f = on ? 'var(--accent-soft)' : '#fff';
  const bub = (bx) => `<circle cx="${bx}" cy="${y}" r="6" fill="#fff" stroke="${st}" stroke-width="2"/>`;
  if (g === 'NOT') return path(`M${x} ${y - 30} L${x + 60} ${y} L${x} ${y + 30} Z`, st, 2.2, f) + bub(x + 66);
  if (g === 'AND' || g === 'NAND') return path(`M${x} ${y - 32} H${x + 40} A32 32 0 0 1 ${x + 40} ${y + 32} H${x} Z`, st, 2.2, f) + (g === 'NAND' ? bub(x + 78) : '');
  return path(`M${x} ${y - 32} Q${x + 50} ${y - 32} ${x + 76} ${y} Q${x + 50} ${y + 32} ${x} ${y + 32} Q${x + 18} ${y} ${x} ${y - 32} Z`, st, 2.2, f) + (g === 'XOR' ? path(`M${x - 10} ${y - 32} Q${x + 8} ${y} ${x - 10} ${y + 32}`, st, 2.2) : '') + (g === 'NOR' ? bub(x + 82) : '');
}
M['cs-logic'] = {
  title: 'Logic gates · click the inputs', view: [600, 400], static: true,
  choose: [{ k: 'g', label: 'Gate', opts: [...Object.keys(GATES).map((g) => [g, g]), ['CIRC', '(A AND B) OR NOT C']] }],
  init: (S) => { S.st.in = [1, 0, 1]; },
  act: (S, a) => { S.st.in ||= [1, 0, 1]; S.st.in[+a] = 1 - S.st.in[+a]; }, acts: ['0', '1', '2'],
  draw: (S) => {
    const I = S.st.in || [1, 0, 1], g = S.v.g, [A, B, Cc] = I; let s = '', out, rows;
    const sw = (i, x, y, lab) => `<g data-act="${i}" style="cursor:pointer">` + box(x - 22, y - 18, 44, 36, I[i] ? ACC : '#fff', I[i] ? ACC : '#c9c4b6', 8, 2) + txt(x, y, I[i], 18, I[i] ? '#fff' : INK, 'middle', 700) + '</g>' + txt(x - 34, y, lab, 14, INK, 'end', 700);
    const wire = (x1, y1, x2, y2, on) => path(`M${x1} ${y1} H${(x1 + x2) / 2} V${y2} H${x2}`, on ? ACC : INK3, on ? 3 : 2);
    if (g === 'CIRC') {
      const P = A & B, R = 1 - Cc; out = P | R;
      s += sw(0, 70, 70, 'A') + sw(1, 70, 140, 'B') + sw(2, 70, 230, 'C') + wire(92, 70, 160, 86, A) + wire(92, 140, 160, 120, B) + gateShape('AND', 160, 103, P) + wire(92, 230, 160, 230, Cc) + gateShape('NOT', 160, 230, R) + wire(232, 103, 320, 150, P) + wire(232, 230, 320, 186, R) + gateShape('OR', 320, 168, out) + wire(396, 168, 440, 168, out) + txt(236, 92, 'P', 12, INK2, 'start', 700) + txt(236, 218, 'R', 12, INK2, 'start', 700);
      rows = []; for (let n = 0; n < 8; n++) { const a = n >> 2 & 1, b = n >> 1 & 1, c = n & 1; rows.push([a, b, c, a & b, 1 - c, (a & b) | (1 - c)]); }
      s += `<circle cx="470" cy="168" r="22" fill="${out ? '#f2b705' : '#e9e6de'}" stroke="var(--ink)" stroke-width="2"/>` + txt(470, 204, 'Q = ' + out, 14, INK, 'middle', 700);
      const hdr = ['A', 'B', 'C', 'P', 'R', 'Q']; s += hdr.map((h, j) => txt(372 + j * 34, 262, h, 11, INK2, 'middle', 700)).join('');
      rows.forEach((r, i) => { const on = r[0] === A && r[1] === B && r[2] === Cc; if (i < 4 || on) {} s += (on ? fill(352, 270 + i * 15, 206, 15, SOFT, 3) : '') + r.map((x, j) => txt(372 + j * 34, 278 + i * 15, x, 11, j === 5 ? ACC : INK, 'middle', on ? 700 : 500)).join(''); });
      return s;
    }
    const one = g === 'NOT'; out = one ? GATES.NOT(A) : GATES[g](A, B);
    s += sw(0, 90, one ? 150 : 110, 'A') + (one ? '' : sw(1, 90, 190, 'B')) + wire(112, one ? 150 : 110, 220, one ? 150 : 134, A) + (one ? '' : wire(112, 190, 220, 166, B)) + gateShape(g, 220, 150, out) + wire(one ? 292 : g === 'NAND' ? 304 : g === 'NOR' ? 308 : 296, 150, 350, 150, out) + `<circle cx="374" cy="150" r="22" fill="${out ? '#f2b705' : '#e9e6de'}" stroke="var(--ink)" stroke-width="2"/>` + txt(374, 186, 'Q = ' + out, 14, INK, 'middle', 700) + txt(255, 222, g, 15, INK, 'middle', 700);
    rows = one ? [[0, 1], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => [a, b, GATES[g](a, b)]);
    s += (one ? ['A', 'Q'] : ['A', 'B', 'Q']).map((h, j) => txt(450 + j * 40, 70, h, 12, INK2, 'middle', 700)).join('');
    rows.forEach((r, i) => { const on = one ? r[0] === A : r[0] === A && r[1] === B; s += (on ? fill(428, 82 + i * 26, one ? 84 : 124, 24, SOFT, 4) : '') + r.map((x, j) => txt(450 + j * 40, 94 + i * 26, x, 14, j === r.length - 1 ? ACC : INK, 'middle', on ? 700 : 500)).join(''); });
    const desc = { AND: 'output 1 only if both inputs are 1', OR: 'output 1 if at least one input is 1', NOT: 'output is the opposite of the input', XOR: 'output 1 if the inputs are different', NAND: 'NOT AND: 0 only when both are 1', NOR: 'NOT OR: 1 only when both are 0' }[g];
    return s + panelCard(40, 280, 520, 'click A or B to change the inputs', [desc, `Q = ${one ? 'NOT A' : `A ${g} B`}`], { hi: 0 });
  },
};

const PROG = [['LDA 5', 'load the value at address 5 into the ACC'], ['ADD 6', 'add the value at address 6 to the ACC'], ['STO 7', 'store the ACC at address 7'], ['HLT', 'stop']];
M['cs-architecture'] = {
  title: 'Fetch–decode–execute', view: [600, 400],
  steps: (() => { const st = []; PROG.slice(0, 3).forEach(([ins], i) => { st.push({ label: `Fetch ${ins}: PC → MAR`, short: `F${i + 1}a`, d: 2 }, { label: `Fetch: memory → MDR → CIR, PC + 1`, short: `F${i + 1}b`, d: 2.4 }, { label: `Decode & execute ${ins}`, short: `E${i + 1}`, d: 2.6 }); }); return st; })(),
  draw: ({ step, p }) => {
    const i = Math.floor(step / 3), ph = step % 3, mem = [...PROG.map((q) => q[0]), '', '12', '30', i >= 2 && ph === 2 ? '42' : i > 2 ? '42' : '']; let pc = i + (ph >= 1 ? 1 : 0);
    const mar = ph === 0 ? i : ph === 1 ? i : i === 0 ? 5 : i === 1 ? 6 : 7, mdr = ph === 0 ? '' : ph === 1 ? PROG[i][0] : i === 0 ? '12' : i === 1 ? '30' : '42', cir = ph >= 1 ? PROG[i][0] : i ? PROG[i - 1][0] : '', acc = i === 0 ? (ph === 2 ? '12' : '') : i === 1 ? (ph === 2 ? '42' : '12') : '42';
    let s = box(20, 20, 330, 300, '#fbfaf6', 'var(--ink)', 14, 2) + txt(185, 38, 'CPU', 13, INK2, 'middle', 700);
    const reg = (x, y, n, val, on) => box(x, y, 140, 46, on ? SOFT : '#fff', on ? ACC : '#c9c4b6', 8) + mono(x + 10, y + 14, n, 10, INK2, 'start', 700) + mono(x + 10, y + 32, val, 14, INK, 'start', 700);
    s += reg(40, 56, 'PC', pc, ph === 1) + reg(190, 56, 'MAR', mar, ph === 0 || ph === 2) + reg(40, 118, 'CIR', cir, ph === 1) + reg(190, 118, 'MDR', mdr, ph === 1 || ph === 2) + reg(40, 180, 'ACC', acc, ph === 2 && i < 2) + box(190, 180, 140, 46, ph === 2 && i === 1 ? SOFT : '#fff', ph === 2 && i === 1 ? ACC : '#c9c4b6', 8) + mono(200, 208, 'ALU', 14, INK, 'start', 700) + box(40, 244, 290, 56, ph === 2 ? SOFT : '#fff', ph === 2 ? ACC : '#c9c4b6', 8) + mono(52, 262, 'CONTROL UNIT', 10, INK2, 'start', 700) + mono(52, 282, ph === 2 ? 'decode: ' + PROG[i][1].slice(0, 30) : 'coordinates the cycle', 11, INK);
    s += box(420, 20, 160, 300, '#fff', 'var(--ink)', 10, 2) + txt(500, 38, 'MEMORY (RAM)', 11, INK2, 'middle', 700);
    mem.forEach((m, a) => { const on = a === mar; s += (on ? fill(424, 50 + a * 32, 152, 28, SOFT, 4) : '') + mono(432, 64 + a * 32, a, 12, INK3) + mono(462, 64 + a * 32, m, 14, on ? ACC : INK, 'start', 700); });
    s += arrow(350, 80, 418, 80, ph === 0 ? 'acc' : 'thin', 8) + txt(384, 70, 'address bus', 9, INK3) + arrow(418, 140, 350, 140, ph >= 1 ? 'acc' : 'thin', 8) + txt(384, 130, 'data bus', 9, INK3);
    return s + txt(300, 346, ['the address in the PC is copied to the MAR', 'the instruction comes back along the data bus into the MDR, is copied to the CIR, and the PC is incremented', 'the CU decodes; ' + PROG[i][1]][ph], 12, INK2) + txt(300, 368, 'Von Neumann: instructions and data share the same memory', 11, INK3);
  },
};

const STORE = { hdd: ['Hard disk (magnetic)', [9, 4, 9, 3, 4], 'spinning platters; a head magnetises tiny regions'], ssd: ['SSD (solid state)', [6, 9, 4, 9, 8], 'flash memory cells trap charge; no moving parts'], usb: ['USB flash drive', [3, 6, 5, 8, 10], 'solid state; small, light and portable'], opt: ['Optical disc', [2, 2, 7, 4, 8], 'a laser reads pits and lands on the disc'], tape: ['Magnetic tape', [10, 1, 10, 6, 3], 'huge, cheap capacity; slow sequential access for backups'] };
M['cs-memory'] = {
  title: 'Choosing secondary storage', view: [600, 400], dur: 6, live: true,
  choose: [{ k: 'd', label: 'Device', opts: Object.entries(STORE).map(([k, [l]]) => [k, l.split(' (')[0]]) }],
  draw: ({ v, t }) => {
    const [nm, vals, how] = STORE[v.d], labels = ['capacity', 'speed', 'cheap per GB', 'durability', 'portability'];
    let s = '';
    labels.forEach((l, i) => { s += txt(310, 60 + i * 40, l, 12, INK2, 'start', 600) + fill(410, 50 + i * 40, 160, 18, '#ece8de', 9) + fill(410, 50 + i * 40, 16 * vals[i], 18, ACC, 9, 0.85); });
    const cx = 150, cy = 150, a = t * (v.d === 'hdd' ? 4 : v.d === 'opt' ? 3 : 0);
    if (v.d === 'hdd' || v.d === 'opt') { s += `<circle cx="${cx}" cy="${cy}" r="100" fill="${v.d === 'opt' ? 'url(#cdg)' : '#c9ced8'}" stroke="var(--ink)" stroke-width="2"/><defs><radialGradient id="cdg"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfe3ff"/></radialGradient></defs>` + `<circle cx="${cx}" cy="${cy}" r="14" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/>`; for (let k = 0; k < 6; k++) { const an = a + k; s += line(cx + 30 * Math.cos(an), cy + 30 * Math.sin(an), cx + 95 * Math.cos(an), cy + 95 * Math.sin(an), 'rgba(255,255,255,.6)', 1.2); } s += v.d === 'hdd' ? path(`M270 260 L${cx + 50} ${cy - 30}`, INK, 6) + dot(cx + 50, cy - 30, 6, ACC) : line(cx + 60, 270, cx + 60, cy + 10, '#e5484d', 2.4, '4 3'); }
    else if (v.d === 'tape') { s += `<circle cx="90" cy="150" r="56" fill="#3a3f4c"/><circle cx="210" cy="150" r="56" fill="#3a3f4c"/>` + line(90, 206, 210, 206, '#3a3f4c', 4) + [90, 210].map((x) => `<circle cx="${x}" cy="150" r="12" fill="#fff"/>`).join(''); }
    else { for (let r0 = 0; r0 < 6; r0++) for (let c0 = 0; c0 < 8; c0++) { const on = rnd(r0 * 8 + c0 + Math.floor(t * 2)) > 0.5; s += fill(40 + c0 * 28, 70 + r0 * 28, 22, 22, on ? ACC : '#d6dbe4', 3); } s += txt(150, 258, 'cells: 1 = charge trapped', 11, INK2); }
    return s + panelCard(20, 280, 568, nm, [how, 'RAM is volatile (working memory) · ROM stores the boot-up instructions', 'virtual memory: secondary storage used as RAM when RAM is full (slow)'], { hi: 0, size: 12 });
  },
};

M['cs-software'] = {
  title: 'The OS shares the CPU · round robin', view: [600, 400], dur: 12,
  choose: [{ k: 'q', label: 'Time slice', opts: [[1, 'Short'], [2, 'Medium'], [3, 'Long']], v: 2 }],
  draw: ({ v, u }) => {
    const procs = [['Music', 4, COL.blue], ['Browser', 6, ACC], ['Word', 3, COL.green], ['Antivirus', 5, COL.purple]], q = v.q, sched = [], left = procs.map((p) => p[1]);
    while (left.some((x) => x > 0)) for (let i = 0; i < procs.length; i++) if (left[i] > 0) { const d = Math.min(q, left[i]); sched.push([i, d]); left[i] -= d; }
    const total = sched.reduce((a, [, d]) => a + d, 0), now = u * total, W = 500 / total; let s = '', x = 0;
    procs.forEach(([n, , c], i) => (s += txt(40, 70 + i * 34, n, 13, INK, 'start', 600) + line(130, 70 + i * 34, 560, 70 + i * 34, '#ece8de', 1)));
    sched.forEach(([i, d]) => { const x0 = 60 + x * W; if (x < now) s += fill(x0 + 70, 58 + i * 34, Math.min(d, now - x) * W, 24, procs[i][2], 4, 0.85); x += d; });
    s += line(130 + now * W, 44, 130 + now * W, 196, INK, 1.5, '4 3');
    let cur = 0, acc = 0; for (const [i, d] of sched) { if (now < acc + d) { cur = i; break; } acc += d; }
    return s + txt(130, 216, 'time →', 11, INK3, 'start') + panelCard(40, 236, 520, 'operating system: processor management', [`now running: ${procs[cur][0]} — each program gets the CPU in turn`, 'programs appear to run at the same time (multitasking)', 'the OS also manages memory, peripherals (drivers), users, files and the interface', 'utilities: encryption, defragmentation, compression, backup'], { hi: 0, size: 12 });
  },
};

M['cs-languages'] = {
  title: 'Compiler vs interpreter', view: [600, 400], dur: 10,
  choose: [{ k: 't', label: 'Translator', opts: [['comp', 'Compiler'], ['int', 'Interpreter']] }, { k: 'e', label: 'Error on line 3?', opts: [[0, 'No'], [1, 'Yes']] }],
  draw: ({ v, u }) => {
    const src = ['x ← 5', 'y ← 7', v.e ? 'OUTPT x + y' : 'OUTPUT x + y', 'z ← x * y', 'OUTPUT z'], n = src.length, k = Math.floor(u * (n + 2));
    let s = code(20, 30, src, v.t === 'int' ? Math.min(k, v.e ? 2 : n - 1) : -1, 230) + txt(135, 20, 'source code (high-level)', 11, INK2);
    if (v.t === 'comp') { const done = k >= 2; s += arrow(260, 80, 330, 80, done ? 'acc' : 'thin', 9) + txt(295, 66, 'compile all', 10, INK2); s += box(340, 30, 240, 120, done && !v.e ? '#e7f6ef' : '#fff', '#d0cbbd', 8) + mono(352, 50, v.e && done ? 'error report:' : done ? 'program.exe (machine code)' : 'translating…', 11, INK2, 'start', 700); if (done) s += v.e ? mono(352, 76, 'line 3: unknown OUTPT', 12, COL.red, 'start', 700) + mono(352, 98, 'no executable produced', 11, INK2) : [0, 1, 2].map((j) => mono(352, 76 + j * 20, ['10110000 00000101', '00000100 00000111', '11101011 …'][j], 12)).join(''); if (done && !v.e && k >= 4) s += box(340, 170, 240, 50, '#1c2333', '#1c2333', 8) + mono(352, 196, '> 12   35', 14, '#9ef0c6', 'start', 700); }
    else { const upTo = v.e ? Math.min(k, 2) : Math.min(k, n - 1), outs = []; for (let j = 0; j <= upTo; j++) { if (j === 2 && !v.e) outs.push('12'); if (j === 4) outs.push('35'); } s += box(340, 30, 240, 50, '#1c2333', '#1c2333', 8) + mono(352, 56, '> ' + outs.join('   '), 14, '#9ef0c6', 'start', 700) + (v.e && k >= 2 ? mono(340, 104, 'stopped at line 3: unknown OUTPT', 12, COL.red, 'start', 700) + mono(340, 124, '(lines 1–2 already ran)', 11, INK2) : mono(340, 104, `translating and running line ${upTo + 1}`, 12, INK2)); }
    return s + panelCard(20, 240, 560, v.t === 'comp' ? 'compiler' : 'interpreter', v.t === 'comp' ? ['translates the whole program at once → executable file', 'errors reported after translation; runs fast; source not shared'] : ['translates and runs one line at a time', 'stops at the first error: easier debugging; slower; needs the interpreter'], { size: 13 }) + txt(300, 340, 'assembler: assembly language → machine code (one-to-one)', 11, INK3);
  },
};

// ───────── Networks & security ─────────
const NODES = [[300, 70], [460, 130], [470, 270], [300, 330], [130, 270], [140, 130]];
M['cs-networks'] = {
  title: 'Topologies · click a link or switch to break it', view: [600, 400], dur: 4,
  choose: [{ k: 't', label: 'Topology', opts: [['star', 'Star'], ['mesh', 'Mesh'], ['bus', 'Bus']] }],
  init: (S) => { S.st.down = {}; }, act: (S, a) => { S.st.down ||= {}; S.st.down[a] = !S.st.down[a]; }, acts: ['hub', 'e0-1'],
  draw: ({ v, u, st }) => {
    const down = st.down || {}, t = v.t, hub = [300, 200]; let s = '', edges = [];
    if (t === 'star') edges = NODES.map((_, i) => ['h', i]);
    if (t === 'mesh') { for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (j - i === 1 || j - i === 5 || j - i === 2) edges.push([i, j]); }
    const P = (k) => (k === 'h' ? hub : NODES[k]), key = (e) => `e${e[0]}-${e[1]}`;
    if (t === 'bus') { s += line(60, 200, 540, 200, down.bus ? COL.red : INK, 4, down.bus ? '8 6' : '') + `<g data-act="bus" style="cursor:pointer"><rect x="60" y="190" width="480" height="20" fill="transparent"/></g>`; NODES.forEach(([x], i) => { const bx = 80 + i * 88; s += line(bx, 200, bx, i % 2 ? 260 : 140, INK2, 2); }); }
    else edges.forEach((e) => { const [a, b] = [P(e[0]), P(e[1])], dn = down[key(e)] || (t === 'star' && down.hub); s += `<g data-act="${key(e)}" style="cursor:pointer"><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="transparent" stroke-width="14"/>` + line(a[0], a[1], b[0], b[1], dn ? COL.red : INK3, dn ? 2 : 2.4, dn ? '6 5' : '') + '</g>'; });
    if (t === 'star') s += `<g data-act="hub" style="cursor:pointer">` + box(hub[0] - 34, hub[1] - 18, 68, 36, down.hub ? '#fde7e7' : SOFT, down.hub ? COL.red : ACC, 8, 2) + txt(hub[0], hub[1], 'switch', 12, INK, 'middle', 700) + '</g>';
    const pos = t === 'bus' ? NODES.map((_, i) => [80 + i * 88, i % 2 ? 260 : 140]) : NODES;
    pos.forEach(([x, y], i) => (s += box(x - 22, y - 16, 44, 32, '#fff', 'var(--ink)', 6, 1.8) + txt(x, y, 'PC' + (i + 1), 11, INK, 'middle', 700)));
    // connectivity
    const adj = {}; const add = (a, b) => { (adj[a] ||= []).push(b); (adj[b] ||= []).push(a); };
    if (t === 'bus') { if (!down.bus) for (let i = 1; i < 6; i++) add(0, i); } else edges.forEach((e) => { if (!(down[key(e)] || (t === 'star' && down.hub))) add(e[0], e[1]); });
    const seen = new Set([0]), qq = [0]; while (qq.length) { const a = qq.shift(); for (const b of adj[a] || []) if (!seen.has(b)) { seen.add(b); qq.push(b); } }
    const reach = [...seen].filter((x) => x !== 'h').length;
    // packet
    if (reach > 1) { const tgt = [...seen].filter((x) => x !== 'h' && x !== 0).pop(); const a = pos[0], b = tgt === undefined ? pos[0] : pos[tgt], q = (u * 2) % 1; const mid = t === 'star' ? hub : t === 'bus' ? [lerp(a[0], b[0], 0.5), 200] : null; let px, py; if (mid) { if (q < 0.5) { px = lerp(a[0], mid[0], q * 2); py = lerp(a[1], mid[1], q * 2); } else { px = lerp(mid[0], b[0], q * 2 - 1); py = lerp(mid[1], b[1], q * 2 - 1); } } else { px = lerp(a[0], b[0], q); py = lerp(a[1], b[1], q); } s += dot(px, py, 6, '#f2b705', 'var(--ink)'); }
    const info = { star: 'central switch: fails → whole network fails', mesh: 'many routes: one broken link is not fatal', bus: 'one shared backbone: a break stops everything' }[t];
    return s + txt(300, 372, `PC1 can reach ${reach - 1} of 5 other devices · ${info}`, 12, reach < 6 ? COL.red : INK2, 'middle', 600);
  },
};

M['cs-protocols'] = {
  title: 'Packet switching & the TCP/IP layers', view: [600, 400], dur: 12,
  draw: ({ u }) => {
    const R = [[170, 80], [300, 40], [300, 140], [430, 80], [300, 225], [430, 190]], E = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [4, 5], [3, 5], [1, 2]], src = [50, 135], dst = [555, 135];
    let s = line(src[0], src[1], R[0][0], R[0][1], INK3, 2) + line(src[0], src[1], R[4][0], R[4][1], INK3, 2) + line(R[3][0], R[3][1], dst[0], dst[1], INK3, 2) + line(R[5][0], R[5][1], dst[0], dst[1], INK3, 2);
    E.forEach(([a, b]) => (s += line(R[a][0], R[a][1], R[b][0], R[b][1], INK3, 2)));
    R.forEach(([x, y]) => (s += `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="var(--ink)" stroke-width="1.8"/>` + path(`M${x - 6} ${y} h12 M${x} ${y - 6} v12`, INK2, 1.5)));
    s += box(src[0] - 28, src[1] - 22, 56, 44, SOFT, ACC, 8) + txt(src[0], src[1], 'sender', 10, INK, 'middle', 700) + box(dst[0] - 28, dst[1] - 22, 56, 44, SOFT, ACC, 8) + txt(dst[0], dst[1], 'receiver', 10, INK, 'middle', 700);
    const routes = [[src, R[0], R[1], R[3], dst], [src, R[4], R[5], dst], [src, R[0], R[2], R[3], dst], [src, R[4], R[2], R[3], dst]], cols = [COL.blue, COL.orange, COL.green, COL.purple];
    const arrived = [];
    routes.forEach((rt, i) => { const q = clamp((u * 1.4 - i * 0.12) * (i === 1 ? 1.35 : 1)), segs = rt.length - 1, f = q * segs, k = Math.min(segs - 1, Math.floor(f)), r0 = f - k, x = lerp(rt[k][0], rt[k + 1][0], r0), y = lerp(rt[k][1], rt[k + 1][1], r0); if (q >= 1) arrived.push(i); else s += box(x - 13, y - 10, 26, 20, cols[i], 'var(--ink)', 4, 1) + txt(x, y, i + 1, 11, '#fff', 'middle', 700); });
    const order = [1, 0, 2, 3].filter((i) => arrived.includes(i));
    s += txt(300, 268, 'arrived: ' + (order.map((i) => i + 1).join(', ') || '—'), 12, INK2, 'middle', 700) + txt(300, 286, arrived.length === 4 ? 'reassembled in order 1, 2, 3, 4 ✓' : 'packets take different routes', 11, arrived.length === 4 ? COL.green : INK3);
    const L0 = [['Application', 'HTTP, FTP, SMTP'], ['Transport', 'TCP: packets, numbering'], ['Internet', 'IP: addressing, routing'], ['Link', 'Ethernet, Wi-Fi']], act = Math.min(3, Math.floor(u * 4));
    L0.forEach(([n, d], i) => (s += box(20 + i * 142, 318, 134, 46, i === act ? SOFT : '#fff', i === act ? ACC : '#d0cbbd', 6) + txt(87 + i * 142, 334, n, 12, INK, 'middle', 700) + txt(87 + i * 142, 351, d, 9.5, INK2, 'middle')));
    return s + txt(300, 384, 'TCP/IP layers · each packet header holds source IP, destination IP and a sequence number', 10, INK3);
  },
};

const THREATS = { phish: ['Phishing', 'a fake email links to a copy of a bank login page', 'staff training, email filters, check URLs, 2FA'], brute: ['Brute force', 'software tries every possible password', 'long complex passwords, lockout after failed attempts, 2FA'], mal: ['Malware / ransomware', 'malicious software encrypts files and demands payment', 'anti-malware, updates/patches, backups, don’t open unknown attachments'], dos: ['Denial of service', 'a flood of requests overwhelms a web server', 'firewalls, traffic filtering, extra server capacity'], sql: ['SQL injection', "typing ' OR 1=1 -- into a login box changes the query", 'input validation, parameterised queries, access levels'], social: ['Social engineering', 'blagging a password over the phone; shouldering a PIN', 'training, policies, never share passwords'] };
M['cs-security'] = {
  title: 'Threats & password strength', view: [600, 400], dur: 6,
  choose: [{ k: 'th', label: 'Threat', opts: Object.entries(THREATS).map(([k, [l]]) => [k, l.split(' /')[0]]) }],
  sliders: [{ k: 'n', label: 'Password length', min: 4, max: 16, step: 1, v: 8 }, { k: 'c', label: 'Character types', min: 1, max: 4, step: 1, v: 2, fmt: (x) => ['', 'lowercase', '+ uppercase', '+ digits', '+ symbols'][x] }],
  draw: ({ v }) => {
    const [nm, how, stop] = THREATS[v.th], cs = [0, 26, 52, 62, 94][v.c], comb = Math.pow(cs, v.n), secs = comb / 1e10;
    const human = secs < 1 ? 'under a second' : secs < 3600 ? `${fx(secs / 60, 2)} minutes` : secs < 86400 * 365 ? `${fx(secs / 86400, 3)} days` : `${(secs / 31536000).toExponential(1)} years`;
    let s = panelCard(20, 20, 560, nm, [how, 'prevention: ' + stop], { hi: 1, size: 13 });
    const bw = clamp(Math.log10(comb) / 32) * 520;
    s += txt(40, 150, 'brute-force search space', 12, INK2, 'start', 600) + fill(40, 162, 520, 22, '#ece8de', 11) + fill(40, 162, bw, 22, bw > 300 ? COL.green : bw > 160 ? '#f2b705' : COL.red, 11);
    return s + panelCard(40, 200, 520, `${v.n} characters from a set of ${cs}`, [`combinations = ${cs}^${v.n} ≈ ${comb.toExponential(2)}`, `at 10 billion guesses per second: about ${human}`, 'each extra character multiplies the work by the size of the set'], { hi: 1 });
  },
};

const DB = [[1, 'Amir', 11, 'Leeds', 72], [2, 'Bea', 10, 'York', 85], [3, 'Chen', 11, 'York', 64], [4, 'Dara', 11, 'Leeds', 91], [5, 'Eve', 10, 'Leeds', 58], [6, 'Finn', 11, 'Hull', 77]];
const QUERIES = [['SELECT * FROM Students WHERE Year = 11', (r) => r[2] === 11, null], ['SELECT Name FROM Students WHERE Town = "Leeds" AND Score > 60', (r) => r[3] === 'Leeds' && r[4] > 60, [1]], ['SELECT Name, Score FROM Students ORDER BY Score DESC', () => true, [1, 4], 'desc'], ['SELECT Name FROM Students WHERE Score < 70 OR Town = "Hull"', (r) => r[4] < 70 || r[3] === 'Hull', [1]]];
M['cs-databases'] = {
  title: 'Relational databases & SQL', view: [600, 400], dur: 6,
  choose: [{ k: 'q', label: 'Query', opts: QUERIES.map((q, i) => [i, `Query ${i + 1}`]) }],
  draw: ({ v, u }) => {
    const [sql, f, cols, ord] = QUERIES[v.q], F = ['StudentID', 'Name', 'Year', 'Town', 'Score'];
    let s = box(20, 20, 560, 44, '#1c2333', '#1c2333', 8) + mono(34, 42, sql, 12, '#9ef0c6', 'start', 700);
    s += box(20, 80, 560, 28, '#efeadf', '#d8d3c6', 4) + F.map((h, j) => mono(32 + j * 110, 94, h + (j === 0 ? ' 🔑' : ''), 11, cols && !cols.includes(j) ? INK3 : INK2, 'start', 700)).join('');
    let rows = DB.map((r) => [r, f(r)]); if (ord) rows = [...rows].sort((a, b) => b[0][4] - a[0][4]);
    const q = sm(0.1, 0.6, u);
    rows.forEach(([r, ok], i) => { const y = 116 + i * 30; s += box(20, y, 560, 26, ok && q > 0.5 ? SOFT : '#fff', ok && q > 0.5 ? ACC : '#e6e1d5', 4) + r.map((x, j) => mono(32 + j * 110, y + 13, x, 12, !ok && q > 0.5 ? INK3 : cols && !cols.includes(j) ? INK3 : INK, 'start', ok ? 700 : 500)).join(''); });
    const n = rows.filter(([, ok]) => ok).length;
    return s + panelCard(20, 310, 560, '', [`${n} record${n === 1 ? '' : 's'} returned · StudentID is the primary key (unique for each record)`, 'a foreign key (e.g. StudentID in a Results table) links tables and avoids repeated data'], { size: 12 });
  },
};

const CASES = [['A student guesses a teacher’s password and changes their grades', 'Computer Misuse Act 1990', 'unauthorised access with intent to commit a further offence'], ['A shop emails customers’ details to a marketing firm without consent', 'Data Protection Act 2018', 'personal data must be used fairly and only for the stated purpose'], ['Someone shares a paid-for game online for free downloads', 'Copyright, Designs and Patents Act 1988', 'software is protected creative work'], ['A company keeps CVs of rejected applicants for 10 years', 'Data Protection Act 2018', 'data must not be kept longer than necessary'], ['A hacker launches a DDoS attack on a council website', 'Computer Misuse Act 1990', 'impairing the operation of a computer'], ['Old laptops are shipped abroad and burned for copper', 'Environmental issue', 'e-waste, toxic fumes: recycle responsibly, extend device life']];
M['cs-impacts'] = {
  title: 'Which law or issue applies?', view: [600, 400], dur: 18,
  draw: ({ u }) => {
    const k = Math.min(CASES.length - 1, Math.floor(u * CASES.length)), q = (u * CASES.length) % 1, [sc, law, why] = CASES[k];
    let s = panelCard(30, 30, 540, `scenario ${k + 1} of ${CASES.length}`, [sc], { size: 15 });
    const laws = ['Data Protection Act 2018', 'Computer Misuse Act 1990', 'Copyright, Designs and Patents Act 1988', 'Environmental issue'];
    laws.forEach((l, i) => { const on = l === law && q > 0.35; s += box(30 + (i % 2) * 275, 130 + Math.floor(i / 2) * 64, 265, 52, on ? SOFT : '#fff', on ? ACC : '#d0cbbd', 8, on ? 2.4 : 1.4) + txt(42 + (i % 2) * 275, 156 + Math.floor(i / 2) * 64, l, 12.5, on ? ACC : INK, 'start', on ? 700 : 500); });
    return s + (q > 0.35 ? panelCard(30, 270, 540, 'why', [why], { size: 13 }) : txt(300, 300, 'think: which law or issue fits?', 13, INK3));
  },
};

export default M;
