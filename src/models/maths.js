// Maths interactive models (B2). Coordinates: view 600×400 unless stated.
import { clamp, lerp, sm, fx, part, tr, card, fill, dot, txt, line, path, ACC, INK, INK2, INK3, SOFT, COL, grid, handle, panelCard, rnd, arrow, T, C, R, L, pl, poly } from './lib.js';

const M = {};
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', '.': '·' };
const sup = (n) => String(n).split('').map((c) => SUP[c] ?? c).join('');
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const primeF = (n) => { const f = []; let d = 2; while (n > 1 && d * d <= n) { while (n % d === 0) { f.push(d); n /= d; } d++; } if (n > 1) f.push(n); return f; };
const idx = (fs) => { const c = {}; fs.forEach((p) => (c[p] = (c[p] || 0) + 1)); return Object.entries(c).map(([p, k]) => p + (k > 1 ? sup(k) : '')).join(' × ') || '1'; };
const sgn = (x, first = false) => (x < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ') + fx(Math.abs(x), 2);
const num = (x) => (x < 0 ? '−' : '') + fx(Math.abs(x), 2);
const cx = (m, v = 'x') => (m === 1 ? v : m === -1 ? '−' + v : num(m) + v);
const lin = (m, c, v = 'x') => { const a = Math.abs(m) === 1 ? (m < 0 ? '−' : '') + v : m === 0 ? '' : num(m) + v; return 'y = ' + (a || '') + (c === 0 && a ? '' : a ? sgn(c) : num(c)); };
const fr = (n, d) => { const g = gcd(n, d), s = (n < 0) !== (d < 0) ? '−' : ''; n = Math.abs(n / g); d = Math.abs(d / g); return d === 1 ? s + n : `${s}${n}/${d}`; };
const PL6 = { x0: -6, x1: 6, y0: -6, y1: 6, box: [20, 20, 360, 360] };
const inPlane = (P) => (S, k, q) => [clamp(q[0], P.x0, P.x1), clamp(q[1], P.y0, P.y1)];

// ───────────────────────── Number ─────────────────────────
const NL = { x0: 40, x1: 560, y: 150 }, nX = (n) => NL.x0 + (n + 10) / 20 * (NL.x1 - NL.x0), nI = (x) => Math.round((x - NL.x0) / (NL.x1 - NL.x0) * 20 - 10);
M['m-place-value'] = {
  title: 'Number line · negative numbers', view: [600, 400], dur: 6,
  pts: { a: [nX(-3), 150], b: [nX(5), 150] },
  constrain: (S, k, q) => [nX(clamp(nI(q[0]), -10, 10)), 150],
  choose: [{ k: 'op', label: 'Operation', opts: [['+', 'a + b'], ['-', 'a − b'], ['*', 'a × b']] }],
  draw: (S) => {
    const a = nI(S.pt.a[0]), b = nI(S.pt.b[0]), op = S.v.op;
    let s = line(NL.x0 - 10, 150, NL.x1 + 10, 150, INK, 2);
    for (let n = -10; n <= 10; n++) s += line(nX(n), 144, nX(n), 156, INK2, n === 0 ? 2.5 : 1.2) + txt(nX(n), 172, n < 0 ? '−' + -n : n, 11, n === 0 ? INK : INK3);
    const res = op === '+' ? a + b : op === '-' ? a - b : a * b, shown = clamp(res, -10, 10);
    if (op !== '*') { // hop from a by ±b
      const step = op === '+' ? b : -b, q = sm(0.1, 0.8, S.u), end = a + step * q;
      s += path(`M${nX(a)} 140 Q${(nX(a) + nX(end)) / 2} ${140 - 30 - Math.abs(step) * 4} ${nX(end)} 140`, ACC, 2.5) + arrow(nX(end) - Math.sign(step || 1) * 2, 135, nX(end), 140, 'acc', 7);
      s += txt((nX(a) + nX(a + step)) / 2, 92 - Math.abs(step) * 2, `${op === '+' ? (b >= 0 ? 'move right ' + b : 'move left ' + -b) : b >= 0 ? 'move left ' + b : 'subtracting a negative: move right ' + -b}`, 12, ACC, 'middle', 600);
    }
    s += dot(nX(shown), 150, 9, COL.green, '#fff') + txt(nX(shown), 196, res === shown ? 'answer' : 'answer (off the line)', 11, COL.green, 'middle', 700);
    s += handle('a', S.pt.a[0], 150, 'a', COL.blue) + handle('b', S.pt.b[0], 150, 'b', ACC);
    const ord = a < b ? `a &lt; b  (${num(a)} is further left)` : a > b ? `a &gt; b  (${num(a)} is further right)` : 'a = b';
    const rule = op === '*' ? (a === 0 || b === 0 ? 'anything × 0 = 0' : (a < 0) === (b < 0) ? 'same signs → positive' : 'different signs → negative') : op === '-' && b < 0 ? '− (−b) is the same as + b' : 'add: right · subtract: left';
    return s + panelCard(40, 240, 520, 'drag a and b along the line', [`a = ${num(a)},  b = ${num(b)}     ${ord}`, `${num(a)} ${op === '*' ? '×' : op === '-' ? '−' : '+'} ${b < 0 ? '(' + num(b) + ')' : num(b)} = ${num(res)}`, rule], { hi: 1 });
  },
};

M['m-fdp'] = {
  title: 'Fractions · decimals · percentages', view: [600, 400], dur: 6,
  sliders: [{ k: 'n', label: 'Numerator', min: 0, max: 24, step: 1, v: 3 }, { k: 'd', label: 'Denominator', min: 1, max: 12, step: 1, v: 8 }],
  draw: ({ v, u }) => {
    const { n, d } = v, val = n / d, bars = Math.max(1, Math.ceil(val)), w = 520, g = gcd(n, d);
    let s = '';
    for (let b = 0; b < Math.min(bars, 3); b++) for (let i = 0; i < d; i++) { const k = b * d + i, on = k < n * sm(0, 0.5, u) + 1e-9 && k < n; s += fill(40 + i * w / d, 40 + b * 50, w / d - 3, 38, on ? ACC : '#ece8de', 4, on ? 0.85 : 1); }
    if (bars > 3) s += txt(300, 200, '(more than 3 wholes)', 11, INK3);
    const whole = Math.floor(n / d), rem = n % d;
    const dec = d === 1 ? String(n) : (() => { let r = n % d, sdec = '', seen = {}; while (r && sdec.length < 12) { if (seen[r] !== undefined) { const i = seen[r]; return `${whole}.${sdec.slice(0, i)}${sdec.slice(i).split('').map((c) => c + '\u0307').join('')}`; } seen[r] = sdec.length; r *= 10; sdec += Math.floor(r / d); r %= d; } return `${whole}` + (sdec ? '.' + sdec : ''); })();
    // hundred square
    const pc = val * 100;
    for (let i = 0; i < 100; i++) { const on = i < Math.min(100, Math.round(pc)); s += fill(40 + (i % 10) * 15, 210 + Math.floor(i / 10) * 15, 13, 13, on ? COL.blue : '#ece8de', 2, on ? 0.75 : 1); }
    s += txt(115, 372, 'hundred square', 10, INK3);
    return s + panelCard(230, 210, 330, 'the same amount, three ways', [`fraction  ${n}/${d}${g > 1 ? `  =  ${fr(n, d)}  (÷${g})` : n > 0 ? '  (simplest form)' : ''}`, n >= d && d > 1 ? `mixed number  ${whole}${rem ? ' ' + rem + '/' + d : ''}` : 'proper fraction' + (n === 0 ? ' (zero)' : n < d ? '' : ''), `decimal  ${dec}${d > 1 && /\u0307/.test(dec) ? '  (recurring)' : ''}`, `percentage  ${fx(pc, 2)}%`, `${n} ÷ ${d} = ${fx(val, 4)}`], { hi: 3 });
  },
};

M['m-factors'] = {
  title: 'Prime factors · HCF & LCM', view: [600, 400], dur: 8,
  sliders: [{ k: 'a', label: 'First number', min: 2, max: 360, step: 1, v: 60 }, { k: 'b', label: 'Second number', min: 2, max: 360, step: 1, v: 84 }],
  draw: ({ v, u }) => {
    const fa = primeF(v.a), fb = primeF(v.b);
    // factor tree for a
    let s = '', n = v.a, x = 120, y = 40, rows = Math.min(fa.length, 1 + Math.floor(sm(0, 0.6, u) * fa.length));
    s += txt(x, y, n, 15, INK, 'middle', 700);
    for (let i = 0; i < fa.length - 1 && i < rows; i++) { const p = fa[i], q = n / p, ny = y + 34; s += line(x - 4, y + 9, x - 30, ny - 9, INK3, 1.4) + line(x + 4, y + 9, x + 26, ny - 9, INK3, 1.4) + dot(x - 34, ny, 13, SOFT) + txt(x - 34, ny, p, 13, ACC, 'middle', 700) + txt(x + 30, ny, q, 14, INK, 'middle', 600); n = q; x += 30; y = ny; }
    if (rows >= fa.length && fa.length > 0) s += dot(x, y, 13, SOFT);
    // Venn of prime factors
    const ca = {}, cb = {}; fa.forEach((p) => (ca[p] = (ca[p] || 0) + 1)); fb.forEach((p) => (cb[p] = (cb[p] || 0) + 1));
    const both = [], onlyA = [], onlyB = [];
    new Set([...fa, ...fb]).forEach((p) => { const c = Math.min(ca[p] || 0, cb[p] || 0); for (let i = 0; i < c; i++) both.push(p); for (let i = c; i < (ca[p] || 0); i++) onlyA.push(p); for (let i = c; i < (cb[p] || 0); i++) onlyB.push(p); });
    const hcf = both.reduce((a, b) => a * b, 1), lcm = v.a * v.b / hcf;
    s += path('M405 140 a90 80 0 1 0 0.1 0', INK, 2, 'rgba(47,91,255,.08)').replace('M405 140', 'M400 60') + `<ellipse cx="400" cy="140" rx="95" ry="85" fill="rgba(47,91,255,.08)" stroke="var(--ink)" stroke-width="2"/><ellipse cx="500" cy="140" rx="95" ry="85" fill="rgba(230,57,70,.08)" stroke="var(--ink)" stroke-width="2"/>`;
    const put = (arr, cx) => arr.slice(0, 10).map((p, i) => txt(cx + ((i % 2) - 0.5) * 26, 100 + Math.floor(i / 2) * 22, p, 14, INK, 'middle', 600)).join('');
    s += txt(370, 42, v.a, 13, COL.blue, 'middle', 700) + txt(530, 42, v.b, 13, COL.red, 'middle', 700) + put(onlyA, 360) + put(both, 450) + put(onlyB, 540);
    return s + panelCard(20, 250, 560, 'prime factor decomposition', [`${v.a} = ${idx(fa)}${fa.length === 1 ? '  (prime)' : ''}`, `${v.b} = ${idx(fb)}${fb.length === 1 ? '  (prime)' : ''}`, `HCF = product of the overlap = ${both.length ? both.join(' × ') + ' = ' : ''}${hcf}`, `LCM = product of everything in the Venn = ${lcm}`, `check: HCF × LCM = ${hcf * lcm} = ${v.a} × ${v.b}`], { hi: 2 });
  },
};

M['m-indices'] = {
  title: 'Laws of indices', view: [600, 400], dur: 8,
  choose: [{ k: 'law', label: 'Law', opts: [['mul', 'aᵐ × aⁿ'], ['div', 'aᵐ ÷ aⁿ'], ['pow', '(aᵐ)ⁿ'], ['frac', 'a^(1/n)']] }],
  sliders: [{ k: 'a', label: 'Base a', min: 2, max: 5, step: 1, v: 2 }, { k: 'm', label: 'm', min: -3, max: 5, step: 1, v: 3 }, { k: 'n', label: 'n', min: -3, max: 4, step: 1, v: 2 }],
  draw: ({ v, u }) => {
    const { a, m, n, law } = v;
    const e = law === 'mul' ? m + n : law === 'div' ? m - n : law === 'pow' ? m * n : n === 0 ? null : 1 / n;
    const val = e === null ? NaN : Math.pow(a, e);
    const expand = (k) => (k > 0 ? Array(Math.min(k, 8)).fill(a).join('×') + (k > 8 ? '×…' : '') : k === 0 ? '1' : `1/(${Array(Math.min(-k, 6)).fill(a).join('×')})`);
    let lines;
    if (law === 'mul') lines = [`${a}${sup(m)} × ${a}${sup(n)}`, `= (${expand(m)}) × (${expand(n)})`, `= ${a}${sup(m)}${sup('+')}${n < 0 ? '⁽' + sup(n) + '⁾' : sup(n)} = ${a}${sup(e)}`, `= ${fx(val, 4)}`];
    else if (law === 'div') lines = [`${a}${sup(m)} ÷ ${a}${sup(n)}`, `= (${expand(m)}) ÷ (${expand(n)})`, `= ${a}${sup(m)}⁻${n < 0 ? '⁽' + sup(n) + '⁾' : sup(n)} = ${a}${sup(e)}`, `= ${fx(val, 4)}`];
    else if (law === 'pow') lines = [`(${a}${sup(m)})${sup(n)}`, `= ${a}${sup(m)} multiplied ${n} time${Math.abs(n) === 1 ? '' : 's'}${n <= 0 ? ' (n ≤ 0: use reciprocal / 1)' : ''}`, `= ${a}${sup(m)}˙${sup(n)} = ${a}${sup(e)}`, `= ${fx(val, 4)}`];
    else lines = n === 0 ? ['a^(1/0) is undefined', 'choose n ≠ 0'] : [`${a}^(1/${n})`, n > 0 ? `= the ${n === 1 ? '' : n === 2 ? 'square ' : n === 3 ? 'cube ' : n + 'th '}root of ${a}` : `= 1 ÷ (root ${-n} of ${a})`, `= ${fx(val, 4)}`, `check: ${fx(val, 4)}${sup(n)} ≈ ${fx(Math.pow(val, n), 3)}`];
    if (e !== null && e < 0) lines.push(`negative power → reciprocal: ${a}${sup(e)} = 1/${a}${sup(-e)}`);
    if (e === 0) lines.push('any non-zero number to the power 0 is 1');
    let s = panelCard(20, 20, 560, 'step by step', lines.slice(0, 1 + Math.floor(sm(0, 0.7, u) * lines.length) + 0).concat([]), { hi: 3 });
    // graph y = a^x
    const P = { x0: -3, x1: 4, y0: 0, y1: 16, box: [60, 200, 300, 180] }, G = grid(P, { step: 1, lab: 1, ystep: 4 });
    s += G.s + G.fn((x) => Math.pow(a, x), ACC);
    if (Number.isFinite(val) && e !== null && e >= P.x0 && e <= P.x1 && val <= 16) s += G.pt([e, val], COL.blue, 6) + G.lbl([e, val], `(${fx(e, 3)}, ${fx(val, 3)})`);
    return s + txt(380, 220, `y = ${a}ˣ`, 15, ACC, 'start', 700) + txt(380, 250, 'every step right ×' + a, 12, INK2, 'start') + txt(380, 272, 'every step left ÷' + a, 12, INK2, 'start') + txt(380, 300, `${a}${sup(-1)} = 1/${a},  ${a}${sup(0)} = 1`, 12, INK2, 'start');
  },
};

const SCALE = [[-10, 'atom ≈ 1 × 10⁻¹⁰ m'], [-5, 'cell ≈ 1 × 10⁻⁵ m'], [-3, 'grain of sand ≈ 1 × 10⁻³ m'], [0, 'person ≈ 1.7 × 10⁰ m'], [3, 'small town ≈ 1 × 10³ m'], [7, 'Earth ≈ 1.3 × 10⁷ m'], [9, 'Sun ≈ 1.4 × 10⁹ m'], [12, 'Solar System ≈ 9 × 10¹² m']];
M['m-standard-form'] = {
  title: 'Standard form · A × 10ⁿ', view: [600, 400], dur: 6,
  sliders: [{ k: 'A', label: 'A (1 ≤ A < 10)', min: 1, max: 9.9, step: 0.1, v: 3.2, dp: 1 }, { k: 'n', label: 'Power n', min: -8, max: 9, step: 1, v: 4 }],
  draw: ({ v, u }) => {
    const { A, n } = v; const digits = A.toFixed(1).replace('.', ''); // two significant digits
    // place-value strip
    const cols = 18, cw = 30, x0 = 30, unitsCol = 9; // unitsCol index of 10^0
    let s = '';
    for (let i = 0; i < cols; i++) { const p = unitsCol - i; s += fill(x0 + i * cw, 60, cw - 2, 44, p === 0 ? SOFT : '#f1eee6', 4) + txt(x0 + i * cw + cw / 2 - 1, 50, p === 0 ? '1' : '10' + sup(p), 9, INK3); }
    const shift = Math.round(n * sm(0.1, 0.7, u)); // digits move left by n columns
    const first = unitsCol - shift; // column of first digit
    for (let i = 0; i < cols; i++) { const c = i - first; let d = c >= 0 && c < digits.length ? digits[c] : (i > first && i <= unitsCol) || (i < first && i > unitsCol) ? '0' : ''; if (i < first && i <= unitsCol) d = ''; s += d ? txt(x0 + i * cw + cw / 2 - 1, 82, d, 18, c >= 0 && c < digits.length ? ACC : INK2, 'middle', 700) : ''; }
    // decimal point after units column
    s += dot(x0 + (unitsCol + 1) * cw - 1, 98, 3.5, INK) + txt(300, 122, shift === 0 ? 'decimal point stays put' : `digits move ${Math.abs(shift)} place${Math.abs(shift) > 1 ? 's' : ''} ${shift > 0 ? 'left (×10 each)' : 'right (÷10 each)'}`, 12, INK2);
    const val = A * Math.pow(10, n);
    const ord = val >= 1 ? Math.round(val).toLocaleString('en-GB') : val.toFixed(Math.min(12, -n + 1)).replace(/0+$/, '');
    s += panelCard(30, 148, 540, 'value', [`${A.toFixed(1)} × 10${sup(n)}  =  ${ord}`, n > 0 ? 'large number → positive power' : n < 0 ? 'small number (less than 1) → negative power' : '10⁰ = 1'], { hi: 0 });
    // scale ladder
    const lx = (p) => 40 + (p + 10) / 22 * 520; s += line(lx(-10), 300, lx(12), 300, INK2, 2);
    SCALE.forEach(([p, l], i) => { const near = Math.abs(p - n) <= 1; s += line(lx(p), 294, lx(p), 306, INK2, 1.5) + txt(lx(p), i % 2 ? 330 : 280, l, 10, near ? ACC : INK3, 'middle', near ? 700 : 500); });
    return s + dot(lx(n + Math.log10(A)), 300, 7, ACC, '#fff') + txt(300, 370, 'multiply: multiply the A values, add the powers · then adjust so 1 ≤ A < 10', 11, INK2);
  },
};

M['m-surds'] = {
  title: 'Simplifying surds', view: [600, 400], dur: 6,
  choose: [{ k: 'mode', label: 'Show', opts: [['simp', 'Simplify √n'], ['rat', 'Rationalise 1/√n']] }],
  sliders: [{ k: 'n', label: 'n', min: 2, max: 200, step: 1, v: 72 }],
  draw: ({ v, u }) => {
    const n = v.n; let k = 1; for (let i = Math.floor(Math.sqrt(n)); i >= 1; i--) if (n % (i * i) === 0) { k = i; break; }
    const b = n / (k * k), r = Math.sqrt(n);
    let s = '';
    // tiles: k×k blocks each containing b
    const side = Math.min(200, 200), cell = side / Math.max(k, 1), shown = Math.ceil(sm(0, 0.6, u) * k * k);
    for (let i = 0; i < k * k; i++) s += fill(40 + (i % k) * cell, 40 + Math.floor(i / k) * cell, cell - 3, cell - 3, i < shown ? SOFT : '#efece4', 4) + (cell > 22 ? txt(40 + (i % k) * cell + cell / 2 - 1, 40 + Math.floor(i / k) * cell + cell / 2, b, Math.min(14, cell / 2.5), ACC, 'middle', 600) : '');
    s += txt(140, 258, `${k}² = ${k * k} squares of ${b}`, 12, INK2);
    let rows;
    if (v.mode === 'simp') rows = r % 1 === 0 ? [`√${n} = ${r}`, `${n} is a square number — not a surd`] : k === 1 ? [`√${n} has no square factor`, `it is already in simplest form`, `√${n} ≈ ${r.toFixed(4)}`] : [`√${n} = √(${k * k} × ${b})`, `= √${k * k} × √${b}`, `= ${k}√${b}`, `≈ ${r.toFixed(4)}`];
    else rows = r % 1 === 0 ? [`1/√${n} = 1/${r}`, 'rational already'] : [`1/√${n} = (1 × √${n}) / (√${n} × √${n})`, `= √${n} / ${n}`, k > 1 ? `= ${k}√${b} / ${n} = ${fr(k, n) === '1' ? '' : ''}√${b} / ${n / k}` : `≈ ${(1 / r).toFixed(4)}`, 'multiply top and bottom by the surd'];
    s += panelCard(270, 40, 310, v.mode === 'simp' ? 'find the largest square factor' : 'rationalise the denominator', rows, { hi: 2 });
    // number line
    const lo = Math.floor(r), X = (x) => 290 + (x - lo + 1) / 3 * 280;
    s += line(X(lo - 1), 320, X(lo + 2), 320, INK2, 2);
    for (let i = lo - 1; i <= lo + 2; i++) s += line(X(i), 314, X(i), 326, INK2, 1.5) + txt(X(i), 342, i, 11, INK3);
    return s + dot(X(r), 320, 6, ACC, '#fff') + txt(X(r), 300, `√${n}`, 12, ACC, 'middle', 700) + txt(430, 370, `√${n} lies between ${lo} and ${lo + 1}  (${lo}² = ${lo * lo}, ${lo + 1}² = ${(lo + 1) ** 2})`, 11, INK2);
  },
};

const ACCS = { 10: ['nearest 10', 10], 1: ['nearest whole', 1], 0.1: ['1 d.p.', 0.1], 0.01: ['2 d.p.', 0.01] };
M['m-rounding'] = {
  title: 'Rounding & error intervals', view: [600, 400], dur: 6,
  choose: [{ k: 'acc', label: 'Round to', opts: Object.entries(ACCS).map(([k, [l]]) => [+k, l]), v: 0.1 }],
  sliders: [{ k: 'x', label: 'Value', min: 0, max: 100, step: 0.001, v: 7.348, dp: 3 }],
  draw: ({ v, u }) => {
    const a = v.acc, x = v.x, dpA = a >= 1 ? 0 : Math.round(-Math.log10(a)), r = Math.round(x / a) * a, lo = Math.floor(x / a) * a, hi = lo + a;
    const X = (z) => 60 + (z - (lo - a * 0.5)) / (a * 2) * 480;
    let s = line(40, 150, 560, 150, INK2, 2);
    [lo, lo + a / 2, hi].forEach((z, i) => { s += line(X(z), i === 1 ? 140 : 136, X(z), i === 1 ? 160 : 164, i === 1 ? INK3 : INK, i === 1 ? 1.2 : 2) + txt(X(z), 182, z.toFixed(dpA + (i === 1 ? 1 : 0)), 12, i === 1 ? INK3 : INK, 'middle', i === 1 ? 500 : 700); });
    s += txt(X(lo + a / 2), 120, 'halfway', 10, INK3);
    const xx = clamp(X(x), 40, 560); s += dot(xx, 150, 7, COL.blue, '#fff') + txt(xx, 210, x.toFixed(3), 12, COL.blue, 'middle', 700);
    s += path(`M${xx} 140 Q${(xx + X(r)) / 2} ${100 - 30 * sm(0, 0.5, u)} ${X(r)} 140`, ACC, 2.2) + dot(X(r), 150, 6, ACC);
    // error interval of the rounded value
    const L0 = r - a / 2, U0 = r + a / 2, ex = 1 + 0;
    s += fill(X(L0), 238, X(U0) - X(L0), 14, SOFT, 7) + dot(X(L0), 245, 6, ACC) + `<circle cx="${X(U0).toFixed(1)}" cy="245" r="6" fill="#fff" stroke="var(--accent)" stroke-width="2"/>`;
    return s + panelCard(40, 272, 520, 'rounded value and its bounds', [`${x.toFixed(3)} → ${r.toFixed(dpA)}  (${ACCS[a][0]})`, `error interval:  ${L0.toFixed(dpA + 1)} ≤ x &lt; ${U0.toFixed(dpA + 1)}`, 'lower bound included (●), upper bound not (○) — half a unit either side'], { hi: 1 });
  },
};

const RECS = [['0.333…', 1, 3, 1], ['0.4545…', 5, 11, 2], ['0.1666…', 1, 6, 1], ['0.285714…', 2, 7, 6], ['0.8333…', 5, 6, 1]];
M['m-recurring'] = {
  title: 'Recurring decimals → fractions', view: [600, 400],
  choose: [{ k: 'r', label: 'Decimal', opts: RECS.map((q, i) => [i, q[0]]) }],
  steps: [{ label: 'Let x = the decimal', short: 'Let x', d: 3 }, { label: 'Multiply to line up', short: 'Multiply', d: 3 }, { label: 'Subtract', d: 3 }, { label: 'Solve & simplify', short: 'Solve', d: 3.5 }],
  draw: ({ v, step, p }) => {
    const [, nn, dd] = RECS[v.r]; let r = nn % dd, digs = '', seen = {}, start = 0, len = 0;
    while (true) { if (seen[r] !== undefined) { start = seen[r]; len = digs.length - start; break; } seen[r] = digs.length; r *= 10; digs += Math.floor(r / dd); r %= dd; if (!r) break; }
    const pre = digs.slice(0, start), rep = digs.slice(start), show = (k) => '0.' + pre + rep.repeat(k);
    const bigM = Math.pow(10, start + len), smallM = Math.pow(10, start);
    const nume = Math.floor(nn / dd * bigM) - Math.floor(nn / dd * smallM), deno = bigM - smallM, dotted = '0.' + pre + rep.split('').map((c, i) => (i === 0 || i === rep.length - 1 ? c + '\u0307' : c)).join('');
    const L1 = `x = ${show(3)}…`, L2a = `${bigM}x = ${(nn / dd * bigM).toFixed(6).replace(/0+$/, '')}…`, L2b = smallM > 1 ? `${smallM}x = ${(nn / dd * smallM).toFixed(6).replace(/0+$/, '')}…` : `x = ${show(3)}…`;
    const rows = [[`${dotted}  — dots mark the first and last repeating digit`, `let x = ${show(3)}…`], [L2a, L2b, `the repeating parts now line up (${len} digit${len > 1 ? 's' : ''} repeat)`], [L2a, L2b, `${deno}x = ${nume}   (subtract: the recurring tails cancel)`], [`${deno}x = ${nume}`, `x = ${nume}/${deno}`, `x = ${fr(nume, deno)}  ✓`]][step];
    let s = panelCard(40, 40, 520, `step ${step + 1}`, rows, { hi: rows.length - 1, size: 16 });
    // repeating block visual
    const all = (pre + rep.repeat(6)).slice(0, 18);
    for (let i = 0; i < all.length; i++) { const rp = i >= pre.length, k = rp ? (i - pre.length) % len : -1; s += fill(60 + i * 27, 260, 24, 34, rp ? (Math.floor((i - pre.length) / len) % 2 ? '#dbe8ff' : SOFT) : '#efece4', 4) + txt(72 + i * 27, 278, all[i], 15, INK, 'middle', 600); }
    return s + txt(60, 242, '0 .', 15, INK, 'start', 700) + txt(300, 330, `repeating block "${rep}" — multiply by 10${sup(len)}${start ? ' (and by 10' + sup(start) + ' to skip the non-repeating part)' : ''}`, 12, INK2);
  },
};

const SETDEF = { even: ['even', (n) => n % 2 === 0], m3: ['multiples of 3', (n) => n % 3 === 0], prime: ['prime', (n) => primeF(n).length === 1], sq: ['square', (n) => Math.sqrt(n) % 1 === 0], gt10: ['greater than 10', (n) => n > 10] };
M['m-sets'] = {
  title: 'Venn diagrams & set notation', view: [600, 400], dur: 6,
  choose: [{ k: 'A', label: 'A =', opts: Object.entries(SETDEF).map(([k, [l]]) => [k, l]), v: 'even' }, { k: 'B', label: 'B =', opts: Object.entries(SETDEF).map(([k, [l]]) => [k, l]), v: 'm3' }, { k: 'r', label: 'Shade', opts: [['and', 'A ∩ B'], ['or', 'A ∪ B'], ['notA', 'A′'], ['aNotB', 'A ∩ B′']] }],
  draw: ({ v }) => {
    const [la, fa] = SETDEF[v.A], [lb, fb] = SETDEF[v.B];
    const inR = (a, b) => ({ and: a && b, or: a || b, notA: !a, aNotB: a && !b }[v.r]);
    const ax = 190, bx = 300, cy = 190, rr = 105;
    let s = R(30, 40, 400, 300, 'ink', 8) + txt(44, 56, 'ξ = {1, 2, …, 20}', 12, INK2, 'start', 600);
    // shading via pixels-free approach: draw shaded cells grid clipped implicitly by tests
    const cA = `<circle cx="${ax}" cy="${cy}" r="${rr}"/>`, cB = `<circle cx="${bx}" cy="${cy}" r="${rr}"/>`, box0 = '<rect x="30" y="40" width="400" height="300" fill="#fff"/>';
    s += `<defs><clipPath id="vA">${cA}</clipPath><clipPath id="vB">${cB}</clipPath><mask id="mNA">${box0}<circle cx="${ax}" cy="${cy}" r="${rr}" fill="#000"/></mask><mask id="mNB">${box0}<circle cx="${bx}" cy="${cy}" r="${rr}" fill="#000"/></mask></defs>`;
    const sh = 'fill="var(--accent)" fill-opacity=".18"';
    s += { and: `<g clip-path="url(#vA)"><circle cx="${bx}" cy="${cy}" r="${rr}" ${sh}/></g>`, or: `<circle cx="${ax}" cy="${cy}" r="${rr}" ${sh}/><g mask="url(#mNA)"><circle cx="${bx}" cy="${cy}" r="${rr}" ${sh}/></g>`, notA: `<g mask="url(#mNA)"><rect x="30" y="40" width="400" height="300" rx="8" ${sh}/></g>`, aNotB: `<g mask="url(#mNB)"><circle cx="${ax}" cy="${cy}" r="${rr}" ${sh}/></g>` }[v.r];
    s += C(ax, cy, rr, 'ink') + C(bx, cy, rr, 'ink') + txt(ax - 70, 92, 'A', 16, COL.blue, 'middle', 700) + txt(bx + 70, 92, 'B', 16, COL.red, 'middle', 700);
    const reg = { a: [], b: [], ab: [], o: [] }; let count = 0;
    for (let n = 1; n <= 20; n++) { const a = fa(n), b = fb(n); reg[a && b ? 'ab' : a ? 'a' : b ? 'b' : 'o'].push(n); if (inR(a, b)) count++; }
    const place = (arr, cx, cy0, cols, dx = 26, dy = 24) => arr.map((n, i) => txt(cx + ((i % cols) - (cols - 1) / 2) * dx, cy0 + Math.floor(i / cols) * dy, n, 13, INK, 'middle', 600)).join('');
    s += place(reg.a, 140, 140, 3) + place(reg.ab, 245, 150, 2) + place(reg.b, 350, 140, 3) + place(reg.o, 230, 314, 9, 22, 0).replace(/y="314.0"/g, 'y="318"');
    const name = { and: 'A ∩ B (A and B)', or: 'A ∪ B (A or B or both)', notA: "A′ (not A)", aNotB: "A ∩ B′ (A but not B)" }[v.r];
    const list = []; for (let n = 1; n <= 20; n++) if (inR(fa(n), fb(n))) list.push(n);
    return s + panelCard(445, 40, 140, '', [`A: ${la}`.slice(0, 20), `B: ${lb}`.slice(0, 20), '', name.split(' (')[0], `n = ${count}`, `P = ${fr(count, 20)}`], { hi: 4, size: 12, h: 300 }) + txt(230, 370, `${name}: {${list.join(', ')}}`.slice(0, 90), 11, INK2);
  },
};
// ───────────────────────── Algebra ─────────────────────────
M['m-expressions'] = {
  title: 'Expanding brackets · grid method', view: [600, 400], dur: 8,
  sliders: [{ k: 'a', label: 'a in (x + a)', min: -6, max: 6, step: 1, v: 3 }, { k: 'b', label: 'b in (x + b)', min: -6, max: 6, step: 1, v: 2 }, { k: 'x', label: 'Check with x =', min: 1, max: 8, step: 1, v: 5 }],
  draw: ({ v, u }) => {
    const { a, b, x } = v, B = a + b, Cc = a * b;
    // area model (to scale when a,b>0): width x+a, height x+b
    const unit = 22, X0 = 40, Y0 = 50, xa = Math.abs(a), xb = Math.abs(b);
    const cells = [['x²', 'x', 'x', COL.blue], [sgn(a, true) + 'x', 'a', 'x', a < 0 ? COL.red : COL.green], [sgn(b, true) + 'x', 'x', 'b', b < 0 ? COL.red : COL.green], [num(Cc), 'a', 'b', Cc < 0 ? COL.red : COL.orange]];
    const w1 = x * unit, w2 = Math.max(xa, 0.6) * unit, h1 = x * unit, h2 = Math.max(xb, 0.6) * unit, k = Math.ceil(sm(0, 0.6, u) * 4);
    const rect = [[X0, Y0, w1, h1], [X0 + w1, Y0, w2, h1], [X0, Y0 + h1, w1, h2], [X0 + w1, Y0 + h1, w2, h2]];
    let s = txt(X0 + w1 / 2, Y0 - 14, 'x', 14, INK, 'middle', 700) + txt(X0 + w1 + w2 / 2, Y0 - 14, num(a), 14, INK, 'middle', 700) + txt(X0 - 14, Y0 + h1 / 2, 'x', 14, INK, 'middle', 700) + txt(X0 - 14, Y0 + h1 + h2 / 2, num(b), 14, INK, 'middle', 700);
    rect.forEach(([rx, ry, rw, rh], i) => { s += fill(rx, ry, rw - 2, rh - 2, cells[i][3], 4, i < k ? 0.22 : 0.06) + `<rect x="${rx}" y="${ry}" width="${rw - 2}" height="${rh - 2}" rx="4" fill="none" stroke="var(--ink-3)"/>` + (i < k ? txt(rx + rw / 2, ry + rh / 2, cells[i][0], 13, INK, 'middle', 700) : ''); });
    const ex = `x²${B === 0 ? '' : sgn(B) === ' + 1' ? ' + x' : sgn(B) === ' − 1' ? ' − x' : sgn(B) + 'x'}${Cc === 0 ? '' : sgn(Cc)}`;
    const lhs = (x + a) * (x + b), rhs = x * x + B * x + Cc;
    return s + panelCard(330, 50, 250, `(x${sgn(a)})(x${sgn(b)})`, [`= x² ${sgn(a, true)}x ${sgn(b, true)}x ${sgn(Cc, true)}`, `= ${ex}`, 'collect the like terms (x terms)', '', `check x = ${x}:`, `(${x + a})(${x + b}) = ${lhs}`, `${x}² ${sgn(B, true)}×${x} ${sgn(Cc, true)} = ${rhs} ✓`], { hi: 1 }) + txt(300, 380, 'each term in one bracket multiplies each term in the other · red = negative', 11, INK2);
  },
};

M['m-factorising'] = {
  title: 'Factorising x² + bx + c', view: [600, 400], dur: 9,
  sliders: [{ k: 'p', label: 'p', min: -6, max: 6, step: 1, v: 2 }, { k: 'q', label: 'q', min: -6, max: 6, step: 1, v: -5 }],
  draw: ({ v, u }) => {
    const { p, q } = v, b = p + q, c = p * q;
    const pairs = []; for (let i = -Math.max(1, Math.abs(c)); i <= Math.max(1, Math.abs(c)); i++) if (i !== 0 && c % i === 0 && i <= c / i) pairs.push([i, c / i]);
    if (c === 0) pairs.splice(0, pairs.length, [0, b]);
    const shown = Math.ceil(sm(0, 0.55, u) * pairs.length);
    const eq = `x²${b === 0 ? '' : b === 1 ? ' + x' : b === -1 ? ' − x' : sgn(b) + 'x'}${c === 0 ? '' : sgn(c)}`;
    let s = txt(40, 40, eq, 20, INK, 'start', 700) + txt(40, 64, `find two numbers that multiply`, 12, INK2, 'start') + txt(40, 80, `to ${num(c)} and add to ${num(b)}`, 12, INK2, 'start');
    pairs.slice(0, 10).slice(0, shown).forEach(([m1, m2], i) => { const ok = m1 + m2 === b; s += fill(40, 96 + i * 26, 250, 22, ok ? SOFT : '#f2efe7', 4) + txt(50, 107 + i * 26, `${num(m1)} × ${num(m2)} = ${num(c)}`, 12, INK, 'start') + txt(280, 107 + i * 26, `sum ${num(m1 + m2)} ${ok ? '✓' : ''}`, 12, ok ? ACC : INK3, 'end', ok ? 700 : 500); });
    const f1 = p === 0 ? 'x' : `(x${sgn(p)})`, f2 = q === 0 ? 'x' : `(x${sgn(q)})`;
    if (u > 0.6) s += txt(40, 370, `${eq} = ${p === q ? (p === 0 ? 'x²' : f1 + '²') : f1 + f2}`, 18, ACC, 'start', 700);
    // graph
    const P = { x0: -8, x1: 8, y0: -12, y1: 12, box: [320, 40, 260, 300] }, G = grid(P, { step: 2, ystep: 4 });
    s += G.s + G.fn((x) => x * x + b * x + c, ACC) + [-p, -q].map((r) => (r >= -8 && r <= 8 ? G.pt([r, 0], COL.green, 6) + G.lbl([r, 0], 'x = ' + num(r), -4, 18, COL.green, 'middle') : '')).join('');
    return s + txt(450, 360, 'roots are where the graph crosses the x-axis', 11, INK2);
  },
};

const EQS = [[3, 5, 0, 17], [5, 2, 2, 14], [4, 3, 1, 18], [2, 7, 0, 15]];
M['m-linear-equations'] = {
  title: 'Solving equations · the balance', view: [600, 400],
  choose: [{ k: 'e', label: 'Equation', opts: EQS.map(([a, b, c, d], i) => [i, `${a}x + ${b} = ${c ? (c === 1 ? 'x' : c + 'x') + ' + ' : ''}${d}`]) }],
  steps: [{ label: 'Write it as a balance', short: 'Balance', d: 3 }, { label: 'Remove x from the right', short: '− x terms', d: 3 }, { label: 'Remove the numbers', short: '− number', d: 3 }, { label: 'Divide', d: 3 }],
  draw: ({ v, step, p }) => {
    let [a, b, c, d] = EQS[v.e]; const xs = (d - b) / (a - c);
    const st = [[a, b, c, d], [a - c, b, 0, d], [a - c, 0, 0, d - b], [1, 0, 0, xs]][step];
    const fade = step > 0 ? sm(0, 0.5, p) : 1;
    const prev = [[a, b, c, d], [a, b, c, d], [a - c, b, 0, d], [a - c, 0, 0, d - b]][step];
    const cur = [0, 1].map((i) => Math.round(lerp(prev[i * 2], st[i * 2], fade))), cn = [0, 1].map((i) => Math.round(lerp(prev[i * 2 + 1], st[i * 2 + 1], fade)));
    let s = path('M300 300 l-24 50 h48z', INK, 2, '#e9e4d8') + line(80, 300, 520, 300, INK, 5);
    const pan = (cx, nx, nu) => { let g = path(`M${cx - 100} 300 v-6 M${cx + 100} 300 v-6`, INK3, 2); for (let i = 0; i < nx; i++) g += fill(cx - 95 + (i % 5) * 38, 258 - Math.floor(i / 5) * 38, 34, 34, COL.blue, 5, 0.85) + txt(cx - 78 + (i % 5) * 38, 275 - Math.floor(i / 5) * 38, 'x', 15, '#fff', 'middle', 700); const ny = 258 - Math.ceil(nx / 5) * 38; const sz = nu > 20 ? 10 : 16; for (let i = 0; i < Math.min(nu, 60); i++) g += dot(cx - 90 + (i % 10) * 20, ny + 6 - Math.floor(i / 10) * 18 - (sz === 10 ? 0 : 0), sz === 10 ? 7 : 8, ACC); return g; };
    s += pan(185, cur[0], cn[0]) + pan(415, cur[1], cn[1]);
    const E = ([A, B, Cc, D]) => `${A === 1 ? '' : A}x${B ? ' + ' + B : ''} = ${Cc ? (Cc === 1 ? '' : Cc) + 'x + ' : ''}${fx(D, 3)}`;
    const why = ['each side has the same value — the scales balance', `subtract ${c ? (c === 1 ? 'x' : c + 'x') : '0'} from both sides`, `subtract ${b} from both sides`, `divide both sides by ${a - c}`][step];
    return s + panelCard(40, 30, 520, why, [E(st), step === 3 ? `x = ${fx(xs, 3)}   check: ${a}(${fx(xs, 3)}) + ${b} = ${a * xs + b}` : 'do the same to both sides'], { hi: 0, size: 18 });
  },
};

const FORMS = [
  { n: 'v = u + at  → a', lines: ['v = u + at', 'v − u = at', 'a = (v − u) / t'], sl: [['u', 0, 20, 5], ['a', 1, 10, 3], ['t', 1, 10, 4]], f: ({ u, a, t }) => [`v = ${u} + ${a}×${t} = ${u + a * t}`, `a = (${u + a * t} − ${u}) / ${t} = ${a}`] },
  { n: 'A = πr²  → r', lines: ['A = πr²', 'A / π = r²', 'r = √(A / π)'], sl: [['u', 1, 20, 5], ['a', 1, 10, 3], ['t', 1, 10, 4]], f: ({ u }) => [`A = π × ${u}² = ${(Math.PI * u * u).toFixed(2)}`, `r = √(${(Math.PI * u * u).toFixed(2)} / π) = ${u}`] },
  { n: 'y = (x + 3) / 2  → x', lines: ['y = (x + 3) / 2', '2y = x + 3', 'x = 2y − 3'], sl: [['u', 1, 20, 5]], f: ({ u }) => [`y = (${u} + 3) / 2 = ${(u + 3) / 2}`, `x = 2 × ${(u + 3) / 2} − 3 = ${u}`] },
  { n: 'ax + b = cx  → x (x twice)', lines: ['ax + b = cx', 'b = cx − ax', 'b = x(c − a)', 'x = b / (c − a)'], sl: [], f: () => ['collect x terms on one side,', 'then factorise out x'] },
];
M['m-formulae'] = {
  title: 'Rearranging formulae', view: [600, 400], dur: 10,
  choose: [{ k: 'f', label: 'Formula', opts: FORMS.map((F, i) => [i, F.n]) }],
  sliders: [{ k: 'u', label: 'First value (u / r / x)', min: 1, max: 20, step: 1, v: 5 }, { k: 'a', label: 'a', min: 1, max: 10, step: 1, v: 3 }, { k: 't', label: 't', min: 1, max: 10, step: 1, v: 4 }],
  draw: ({ v, u }) => {
    const F = FORMS[v.f], k = Math.min(F.lines.length, 1 + Math.floor(u * 1.4 * F.lines.length));
    let s = '';
    F.lines.slice(0, k).forEach((l, i) => { const last = i === F.lines.length - 1; s += fill(40, 40 + i * 58, 520, 46, last ? SOFT : '#f4f1ea', 8) + txt(60, 63 + i * 58, l, 20, last ? ACC : INK, 'start', 700) + (i ? txt(540, 63 + i * 58, ['', 'inverse operation on both sides', 'keep going until the subject is alone', 'divide by the bracket'][i], 11, INK3, 'end') : txt(540, 63, 'subject: ' + F.lines[0].split(' ')[0], 11, INK3, 'end')); });
    const chk = F.f(v);
    return s + panelCard(40, 290, 520, 'substitute to check both versions agree', chk, { hi: 1 });
  },
};

M['m-sequences'] = {
  title: 'Sequences & the nth term', view: [600, 400], dur: 8,
  choose: [{ k: 'ty', label: 'Type', opts: [['ar', 'Arithmetic'], ['geo', 'Geometric'], ['quad', 'Quadratic'], ['fib', 'Fibonacci-type']] }],
  sliders: [{ k: 'a', label: 'First term', min: -5, max: 10, step: 1, v: 3 }, { k: 'd', label: 'Difference / ratio', min: -4, max: 5, step: 1, v: 4 }],
  draw: ({ v, u }) => {
    const { a, d, ty } = v, N = 6;
    const term = (n) => (ty === 'ar' ? a + (n - 1) * d : ty === 'geo' ? a * Math.pow(d, n - 1) : ty === 'quad' ? n * n + d * n + a : null);
    let ts = []; if (ty === 'fib') { ts = [a, d]; while (ts.length < N) ts.push(ts[ts.length - 1] + ts[ts.length - 2]); } else for (let n = 1; n <= N; n++) ts.push(term(n));
    const k = Math.ceil(sm(0, 0.5, u) * N);
    let s = '';
    ts.forEach((t, i) => { if (i >= k) return; s += fill(40 + i * 90, 40, 74, 44, SOFT, 8) + txt(77 + i * 90, 62, fx(t, 2), 16, INK, 'middle', 700) + txt(77 + i * 90, 98, 'n = ' + (i + 1), 10, INK3); });
    const d1 = ts.slice(1).map((t, i) => t - ts[i]), d2 = d1.slice(1).map((t, i) => t - d1[i]);
    d1.forEach((x, i) => { if (i + 1 < k) s += txt(122 + i * 90, 122, (ty === 'geo' && ts[i] !== 0 ? '×' + fx(ts[i + 1] / ts[i], 2) : (x >= 0 ? '+' : '') + fx(x, 2)), 12, ACC, 'middle', 600); });
    if (ty === 'quad') d2.forEach((x, i) => { if (i + 2 < k) s += txt(167 + i * 90, 144, '+' + x, 11, COL.green, 'middle', 600); });
    const rule = ty === 'ar' ? `nth term = ${d === 0 ? '' : (d === 1 ? '' : d === -1 ? '−' : d) + 'n'}${a - d === 0 ? (d === 0 ? '0' : '') : d === 0 ? num(a - d) : sgn(a - d)}` : ty === 'geo' ? `nth term = ${a} × ${d < 0 ? '(' + d + ')' : d}${sup('n−1')}` : ty === 'quad' ? `nth term = n²${d === 0 ? '' : d === 1 ? ' + n' : d === -1 ? ' − n' : sgn(d) + 'n'}${a === 0 ? '' : sgn(a)}` : 'each term = sum of the previous two';
    const why = ty === 'ar' ? `common difference ${d} → ${d}n, then adjust by ${a - d}` : ty === 'geo' ? `common ratio ${d}` : ty === 'quad' ? 'second difference 2 → coefficient of n² is 2 ÷ 2 = 1' : `first two terms ${a}, ${d}`;
    s += panelCard(40, 160, 300, 'rule', [rule, why, ty !== 'fib' ? `100th term = ${fx(term(100), 3)}` : ''], { hi: 0 });
    const P = { x0: 0, x1: 7, y0: Math.min(0, ...ts) - 1, y1: Math.max(1, ...ts) + 1, box: [370, 160, 210, 210] };
    const G = grid(P, { step: 1, ystep: Math.max(1, Math.ceil((P.y1 - P.y0) / 8)), noLabels: true });
    s += G.s + ts.slice(0, k).map((t, i) => G.pt([i + 1, t], ACC, 5)).join('') + txt(475, 385, ty === 'ar' ? 'arithmetic → straight line' : 'term against n', 10, INK3);
    return s;
  },
};

M['m-linear-graphs'] = {
  title: 'Straight lines · y = mx + c', view: [600, 400], dur: 6, plane: PL6, snap: 0.5,
  pts: { A: [-3, -2], B: [3, 2] },
  constrain: (S, k, q) => { const o = S.pt[k === 'A' ? 'B' : 'A']; return Math.abs(q[0] - o[0]) < 0.25 && Math.abs(q[1] - o[1]) < 0.25 ? null : q; },
  choose: [{ k: 'perp', label: 'Show', opts: [[0, 'Line only'], [1, 'Perpendicular'], [2, 'Parallel']] }],
  draw: (S) => {
    const { A, B } = S.pt, G = grid(PL6); let s = G.s;
    const dx = B[0] - A[0], dy = B[1] - A[1];
    if (Math.abs(dx) < 1e-9) { s += G.seg([A[0], -6], [A[0], 6], ACC, 3) + G.seg(A, B, ACC, 3); }
    else { const m = dy / dx, c = A[1] - m * A[0]; s += G.fn((x) => m * x + c, ACC, 3); s += G.seg(A, [B[0], A[1]], COL.green, 2, '5 4') + G.seg([B[0], A[1]], B, COL.red, 2, '5 4') + G.lbl([(A[0] + B[0]) / 2, A[1]], 'run ' + fx(dx, 2), 0, dy > 0 ? 14 : -10, COL.green, 'middle') + G.lbl([B[0], (A[1] + B[1]) / 2], 'rise ' + fx(dy, 2), 6, 0, COL.red);
      if (c >= -6 && c <= 6) s += G.pt([0, c], COL.blue, 5) + G.lbl([0, c], 'c = ' + fx(c, 2), -8, -12, COL.blue, 'end');
      if (S.v.perp && m !== 0) { const m2 = S.v.perp === 1 ? -1 / m : m, mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2; s += G.fn((x) => m2 * (x - mx) + my + (S.v.perp === 2 ? 2 : 0), COL.purple, 2.2); }
    }
    const mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    s += G.pt(mid, INK3, 4) + handle('A', G.X(A[0]), G.Y(A[1]), `A(${fx(A[0])}, ${fx(A[1])})`, ACC) + handle('B', G.X(B[0]), G.Y(B[1]), `B(${fx(B[0])}, ${fx(B[1])})`, ACC);
    const rows = Math.abs(dx) < 1e-9 ? [`x = ${fx(A[0])}`, 'vertical line: no gradient value'] : (() => { const m = dy / dx, c = A[1] - m * A[0]; const ms = fr(Math.round(dy * 2), Math.round(dx * 2)), cs = fr(Math.round(4 * (A[1] * dx - dy * A[0])), Math.round(4 * dx)), mx = m === 0 ? '' : ms === '1' ? 'x' : ms === '−1' ? '−x' : (ms.includes('/') ? `(${ms})` : ms) + 'x'; return [`y = ${mx}${c === 0 ? (mx ? '' : '0') : mx ? (c > 0 ? ' + ' + cs : ' − ' + cs.slice(1)) : cs}`, `m = rise / run = ${fx(dy)} / ${fx(dx)} = ${ms}`, `y-intercept c = ${fx(c, 3)}`, `midpoint (${fx(mid[0])}, ${fx(mid[1])})`, `length AB = ${fx(Math.hypot(dx, dy), 3)}`, S.v.perp === 1 ? (m === 0 ? 'perpendicular: vertical' : `perpendicular gradient −1/m = ${fx(-1 / m, 3)}`) : S.v.perp === 2 ? 'parallel lines: same gradient' : '']; })();
    return s + panelCard(392, 20, 196, 'drag A and B', rows, { hi: 0, size: 12 });
  },
};

const GTYPES = { quad: ['Quadratic', (x, a, b, c) => a * x * x + b * x + c, 'y = ax² + bx + c'], cubic: ['Cubic', (x, a, b, c) => a * x * x * x + b * x + c, 'y = ax³ + bx + c'], recip: ['Reciprocal', (x, a, b, c) => (x === 0 ? NaN : a / x + c), 'y = a/x + c'], exp: ['Exponential', (x, a, b, c) => a * Math.pow(2, x) + c, 'y = a × 2ˣ + c'] };
M['m-graphs'] = {
  title: 'Graph shapes', view: [600, 400], dur: 6, plane: PL6, snap: 0.1,
  pts: { P: [1.5, 0] },
  constrain: (S, k, q) => { const f = GTYPES[S.v.ty][1]; const y = f(q[0], S.v.a, S.v.b, S.v.c); return Number.isFinite(y) ? [q[0], y] : null; },
  choose: [{ k: 'ty', label: 'Type', opts: Object.entries(GTYPES).map(([k, [l]]) => [k, l]) }],
  sliders: [{ k: 'a', label: 'a', min: -3, max: 3, step: 0.5, v: 1, dp: 1 }, { k: 'b', label: 'b', min: -4, max: 4, step: 0.5, v: 0, dp: 1 }, { k: 'c', label: 'c', min: -4, max: 4, step: 0.5, v: -2, dp: 1 }],
  draw: (S) => {
    const { ty, a, b, c } = S.v, f = (x) => GTYPES[ty][1](x, a, b, c), G = grid(PL6);
    let s = G.s;
    if (ty === 'recip') s += G.seg([-6, c], [6, c], INK3, 1.4, '4 4') + G.seg([0, -6], [0, 6], INK3, 1.4, '4 4');
    if (ty === 'exp') s += G.seg([-6, c], [6, c], INK3, 1.4, '4 4');
    s += G.fn(f, ACC, 3);
    let px = S.pt.P[0], py = f(px); if (!Number.isFinite(py)) { px = 1.5; py = f(px); }
    if (py >= -6 && py <= 6) s += handle('P', G.X(px), G.Y(py), `(${fx(px, 1)}, ${fx(py, 2)})`, COL.blue);
    const notes = { quad: [a === 0 ? 'a = 0: not a quadratic' : a > 0 ? 'a > 0: ∪ shape (minimum)' : 'a &lt; 0: ∩ shape (maximum)', a ? `line of symmetry x = ${fx(-b / (2 * a), 2)}` : '', `y-intercept (0, ${fx(c)})`], cubic: [a > 0 ? 'a > 0: rises left to right' : a < 0 ? 'a &lt; 0: falls left to right' : 'a = 0: straight line', 'up to 3 roots', `y-intercept (0, ${fx(c)})`], recip: ['two separate branches', `asymptotes x = 0 and y = ${fx(c)}`, a > 0 ? 'branches in 1st & 3rd quadrants' : 'branches in 2nd & 4th quadrants'], exp: [`asymptote y = ${fx(c)}`, `crosses y-axis at (0, ${fx(a + c)})`, a > 0 ? 'growth: doubles each step right' : 'reflected growth'] }[ty];
    return s + panelCard(392, 20, 196, GTYPES[ty][2], notes.filter(Boolean).concat(['', 'drag the point along', 'the curve']), { size: 12 });
  },
};

M['m-quadratics'] = {
  title: 'Solving quadratics', view: [600, 400], dur: 6,
  choose: [{ k: 'm', label: 'Method', opts: [['formula', 'Formula'], ['cts', 'Complete the square'], ['graph', 'Graph']] }],
  sliders: [{ k: 'a', label: 'a', min: 1, max: 3, step: 1, v: 1 }, { k: 'b', label: 'b', min: -8, max: 8, step: 1, v: -2 }, { k: 'c', label: 'c', min: -10, max: 10, step: 1, v: -5 }],
  draw: ({ v }) => {
    const { a, b, c, m } = v, D = b * b - 4 * a * c, P = { x0: -7, x1: 7, y0: -12, y1: 12, box: [20, 20, 330, 360] }, G = grid(P, { step: 1, ystep: 2, lab: 2, laby: 4 });
    const f = (x) => a * x * x + b * x + c, h = -b / (2 * a), k = f(h);
    let s = G.s + G.fn(f, ACC, 3) + (k >= -12 && k <= 12 ? G.pt([h, k], COL.purple, 5) + G.lbl([h, k], `turning point (${fx(h, 2)}, ${fx(k, 2)})`, 8, 14, COL.purple) : '');
    const roots = D < 0 ? [] : D === 0 ? [h] : [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)];
    roots.forEach((r) => { if (r >= -7 && r <= 7) s += G.pt([r, 0], COL.green, 6); });
    const eq = `${a === 1 ? '' : a}x²${b ? (b === 1 ? ' + x' : b === -1 ? ' − x' : sgn(b) + 'x') : ''}${c ? sgn(c) : ''} = 0`;
    const sol = roots.length ? 'x = ' + roots.map((r) => fx(r, 3)).join(' or x = ') : 'no real solutions';
    let rows;
    if (m === 'formula') rows = [eq, 'x = (−b ± √(b² − 4ac)) / 2a', `b² − 4ac = ${b * b} − ${4 * a * c < 0 ? '(' + 4 * a * c + ')' : 4 * a * c} = ${D}`, D > 0 ? 'D > 0: two roots' : D === 0 ? 'D = 0: one repeated root' : 'D &lt; 0: no real roots', sol];
    else if (m === 'cts') rows = [eq, a === 1 ? `(x ${sgn(b / 2, false).trim()})² ${sgn(c - b * b / 4, true)} = 0` : `${a}[(x ${sgn(b / (2 * a)).trim()})² ${sgn(c / a - b * b / (4 * a * a), true)}] = 0`, `turning point (${fx(h, 3)}, ${fx(k, 3)})`, `(x ${sgn(-h).trim()})² = ${fx(-k / a, 3)}`, sol];
    else rows = [eq, 'solutions = where the curve', 'crosses the x-axis (y = 0)', `${roots.length} crossing${roots.length === 1 ? '' : 's'}`, sol];
    return s + panelCard(366, 20, 222, m === 'formula' ? 'quadratic formula' : m === 'cts' ? 'completing the square' : 'graphically', rows, { hi: 4, size: 12 });
  },
};

M['m-simultaneous'] = {
  title: 'Simultaneous equations', view: [600, 400], dur: 6,
  choose: [{ k: 'ty', label: 'Pair', opts: [['ll', 'Two lines'], ['lq', 'Line & curve']] }],
  sliders: [{ k: 'm1', label: 'Line 1 gradient', min: -3, max: 3, step: 0.5, v: 1, dp: 1 }, { k: 'c1', label: 'Line 1 intercept', min: -5, max: 5, step: 0.5, v: 1, dp: 1 }, { k: 'm2', label: 'Line 2 gradient / curve shift', min: -3, max: 3, step: 0.5, v: -0.5, dp: 1 }, { k: 'c2', label: 'Line 2 intercept', min: -5, max: 5, step: 0.5, v: 4, dp: 1 }],
  draw: ({ v }) => {
    const { m1, c1, m2, c2, ty } = v, G = grid(PL6); let s = G.s, rows;
    s += G.fn((x) => m1 * x + c1, ACC, 3);
    if (ty === 'll') {
      s += G.fn((x) => m2 * x + c2, COL.blue, 3);
      if (m1 === m2) rows = [lin(m1, c1), lin(m2, c2), 'parallel lines', c1 === c2 ? 'same line: infinitely many solutions' : 'no solution'];
      else { const x = (c2 - c1) / (m1 - m2), y = m1 * x + c1; if (Math.abs(x) <= 6 && Math.abs(y) <= 6) s += G.pt([x, y], COL.green, 7); rows = [lin(m1, c1) + '   ①', lin(m2, c2) + '   ②', `① = ②: ${cx(m1)}${c1 ? sgn(c1) : ''} = ${cx(m2)}${c2 ? sgn(c2) : ''}`, `${cx(m1 - m2)} = ${num(c2 - c1)}`, `x = ${fx(x, 3)},  y = ${fx(y, 3)}`]; }
    } else {
      const f = (x) => x * x + m2; s += G.fn(f, COL.blue, 3);
      const A = 1, B = -m1, Cc = m2 - c1, D = B * B - 4 * A * Cc, xs = D < 0 ? [] : D === 0 ? [-B / 2] : [(-B - Math.sqrt(D)) / 2, (-B + Math.sqrt(D)) / 2];
      xs.forEach((x) => { const y = m1 * x + c1; if (Math.abs(x) <= 6 && Math.abs(y) <= 6) s += G.pt([x, y], COL.green, 7); });
      rows = [lin(m1, c1), `y = x²${m2 ? sgn(m2) : ''}`, `substitute: x² ${sgn(-m1, true)}x ${sgn(m2 - c1, true)} = 0`, D < 0 ? 'no intersection' : D === 0 ? 'line is a tangent (1 point)' : '2 intersections', ...xs.map((x) => `x = ${fx(x, 3)}, y = ${fx(m1 * x + c1, 3)}`)];
    }
    return s + panelCard(392, 20, 196, 'solution = intersection', rows, { hi: rows.length - 1, size: 12 });
  },
};

M['m-inequalities'] = {
  title: 'Inequalities', view: [600, 400], dur: 6,
  choose: [{ k: 'm', label: 'View', opts: [['line', 'Number line'], ['region', 'Region']] }, { k: 'inc', label: 'Ends', opts: [['ii', '≤ … ≤'], ['ei', '&lt; … ≤'], ['ee', '&lt; … &lt;']] }],
  pts: { a: [-2, 0], b: [3, 0] },
  plane: { x0: -6, x1: 6, y0: -6, y1: 6, box: [20, 20, 360, 360] }, snap: 0.5,
  draw: (S) => {
    const { m, inc } = S.v;
    if (m === 'line') {
      const X = (n) => 40 + (n + 6) / 12 * 520; let a = Math.round(Math.min(S.pt.a[0], S.pt.b[0])), b = Math.round(Math.max(S.pt.a[0], S.pt.b[0]));
      let s = line(30, 150, 570, 150, INK2, 2); for (let n = -6; n <= 6; n++) s += line(X(n), 144, X(n), 156, INK2, 1.2) + txt(X(n), 172, num(n), 11, INK3);
      const l = inc[0] === 'i', r = inc[1] === 'i';
      s += line(X(a), 120, X(b), 120, ACC, 5) + `<circle cx="${X(a)}" cy="120" r="8" fill="${l ? 'var(--accent)' : '#fff'}" stroke="var(--accent)" stroke-width="3"/><circle cx="${X(b)}" cy="120" r="8" fill="${r ? 'var(--accent)' : '#fff'}" stroke="var(--accent)" stroke-width="3"/>`;
      s += `<g data-drag="a"><circle class="halo" cx="${X(a)}" cy="120" r="18"/></g><g data-drag="b"><circle class="halo" cx="${X(b)}" cy="120" r="18"/></g>`;
      const ints = []; for (let n = Math.ceil(a); n <= b; n++) if ((n > a || l) && (n < b || r)) ints.push(n);
      return s + panelCard(40, 220, 520, 'drag the ends', [`${num(a)} ${l ? '≤' : '&lt;'} x ${r ? '≤' : '&lt;'} ${num(b)}`, `integer solutions: ${ints.length ? ints.map(num).join(', ') : 'none'}`, '● closed circle = included (≤ ≥),  ○ open = not included (&lt; >)', 'multiply/divide by a negative → flip the inequality sign'], { hi: 0, size: 14 });
    }
    // region: y > x − 1, y ≤ 4, x ≥ a-handle
    const P = S.pt, G = grid({ x0: -6, x1: 6, y0: -6, y1: 6, box: [20, 20, 360, 360] }); let s = G.s;
    const k = Math.round(P.a[0]), mY = Math.round(P.b[0]);
    const ok = (x, y) => y > x - 1 && y <= mY && x >= k;
    let poly0 = [[-6, -6], [6, -6], [6, 6], [-6, 6]];
    const clipH = (pg, f) => { const out = []; for (let i = 0; i < pg.length; i++) { const a = pg[i], b = pg[(i + 1) % pg.length], fa = f(a), fb = f(b); if (fa >= 0) out.push(a); if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; };
    [(q) => q[1] - (q[0] - 1), (q) => mY - q[1], (q) => q[0] - k].forEach((f) => { poly0 = clipH(poly0, f); });
    if (poly0.length > 2) s += G.polyg(poly0, 'none', 'rgba(47,91,255,.16)', 0);
    s += G.fn((x) => x - 1, ACC, 2.5) .replace('stroke-width="2.5"', 'stroke-width="2.5" stroke-dasharray="7 5"') + G.seg([-6, mY], [6, mY], COL.blue, 2.5) + G.seg([k, -6], [k, 6], COL.green, 2.5);
    let pts = []; for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) if (ok(x, y)) { pts.push([x, y]); s += G.pt([x, y], INK, 2.6); }
    s += handle('a', G.X(k), G.Y(-5), 'x ≥ ' + k, COL.green) + handle('b', G.X(5) , G.Y(mY), 'y ≤ ' + mY, COL.blue);
    return s + panelCard(392, 20, 196, 'shaded region', ['y > x − 1  (dashed)', `y ≤ ${mY}  (solid)`, `x ≥ ${k}  (solid)`, `${pts.length} integer points`, '', 'dashed: &lt; or > (not on line)', 'solid: ≤ or ≥'], { size: 12 });
  },
  constrain: (S, k, q) => (S.v.m === 'line' ? [clamp(Math.round(q[0]), -6, 6), 0] : k === 'a' ? [clamp(Math.round(q[0]), -5, 4), 0] : [clamp(Math.round(q[1]), -4, 5), 0]),
};

const FNS = { f1: ['2x + 3', (x) => 2 * x + 3, '(x − 3)/2', (x) => (x - 3) / 2], f2: ['x²', (x) => x * x, '√x (x ≥ 0)', (x) => (x >= 0 ? Math.sqrt(x) : NaN)], f3: ['3x − 1', (x) => 3 * x - 1, '(x + 1)/3', (x) => (x + 1) / 3], f4: ['x/2 + 1', (x) => x / 2 + 1, '2(x − 1)', (x) => 2 * (x - 1)] };
M['m-functions'] = {
  title: 'Composite & inverse functions', view: [600, 400], dur: 8,
  choose: [{ k: 'f', label: 'f(x) =', opts: Object.entries(FNS).map(([k, F]) => [k, F[0]]) }, { k: 'g', label: 'g(x) =', opts: Object.entries(FNS).map(([k, F]) => [k, F[0]]), v: 'f2' }],
  sliders: [{ k: 'x', label: 'Input x', min: -3, max: 4, step: 0.5, v: 2, dp: 1 }],
  draw: ({ v, u }) => {
    const F = FNS[v.f], Gf = FNS[v.g], x = v.x, gx = Gf[1](x), fgx = F[1](gx), gfx = Gf[1](F[1](x));
    const q = (u * 2) % 1, stage = Math.floor(u * 2); // two passes: fg then gf
    const mach = (mx, name, expr, c) => fill(mx, 50, 120, 60, c, 10, 0.16) + `<rect x="${mx}" y="50" width="120" height="60" rx="10" fill="none" stroke="var(--ink)" stroke-width="2"/>` + txt(mx + 60, 72, name, 16, INK, 'middle', 700) + txt(mx + 60, 94, expr, 12, INK2);
    const isfg = stage === 0, first = isfg ? Gf : F, second = isfg ? F : Gf;
    let s = mach(170, isfg ? 'g' : 'f', first[0], isfg ? COL.blue : ACC) + mach(340, isfg ? 'f' : 'g', second[0], isfg ? ACC : COL.blue) + arrow(110, 80, 168, 80, 'thin', 7) + arrow(292, 80, 338, 80, 'thin', 7) + arrow(462, 80, 520, 80, 'thin', 7);
    const v1 = first[1](x), v2 = second[1](v1), bx = q < 0.33 ? lerp(70, 230, q / 0.33) : q < 0.66 ? lerp(230, 400, (q - 0.33) / 0.33) : lerp(400, 545, (q - 0.66) / 0.34), bv = q < 0.33 ? x : q < 0.66 ? v1 : v2;
    s += txt(80, 80, fx(x, 2), 15, INK, 'middle', 700) + txt(545, 80, fx(v2, 3), 15, ACC, 'middle', 700) + dot(bx, 130, 16, SOFT) + txt(bx, 130, fx(bv, 2), 11, INK, 'middle', 700);
    s += txt(300, 30, isfg ? 'fg(x): do g first, then f' : 'gf(x): do f first, then g', 13, INK, 'middle', 700);
    // inverse graph
    const P = { x0: -4, x1: 8, y0: -4, y1: 8, box: [20, 170, 220, 210] }, G = grid(P, { step: 1, lab: 2 });
    s += G.s + G.fn((t) => t, INK3, 1.4) + G.fn(F[1], ACC, 2.6) + G.fn(F[3], COL.green, 2.6) + txt(270, 380, 'graph: f and f⁻¹ (green) are reflections in y = x', 10, INK2, 'start');
    return s + panelCard(270, 160, 318, 'results', [`g(${fx(x)}) = ${fx(gx, 3)}`, `fg(${fx(x)}) = f(${fx(gx, 3)}) = ${fx(fgx, 3)}`, `gf(${fx(x)}) = g(${fx(F[1](x), 3)}) = ${fx(gfx, 3)}`, fgx === gfx ? 'here fg = gf (rare!)' : 'fg ≠ gf in general', `f⁻¹(x) = ${F[2]}`, `f⁻¹(f(${fx(x)})) = ${fx(F[3](F[1](x)), 3)}  — undoes f`], { hi: 1, size: 13 });
  },
};

const BASE = { sq: ['x²', (x) => x * x], cu: ['x³', (x) => x * x * x / 2], sin: ['sin x', (x) => 2 * Math.sin(x)], abs: ['|x|', (x) => Math.abs(x)] };
M['m-graph-transformations'] = {
  title: 'Transforming y = f(x)', view: [600, 400], dur: 6,
  choose: [{ k: 'f', label: 'f(x)', opts: Object.entries(BASE).map(([k, [l]]) => [k, l]) }, { k: 'r', label: 'Reflect', opts: [['none', 'None'], ['x', '−f(x)'], ['y', 'f(−x)']] }],
  sliders: [{ k: 'a', label: 'f(x) + a', min: -4, max: 4, step: 0.5, v: 0, dp: 1 }, { k: 'b', label: 'f(x + b)', min: -4, max: 4, step: 0.5, v: 0, dp: 1 }],
  draw: ({ v }) => {
    const [nm, f0] = BASE[v.f], { a, b, r } = v, G = grid(PL6);
    const g = (x) => { const xx = r === 'y' ? -x : x; const y = f0(xx + b); return (r === 'x' ? -y : y) + a; };
    let s = G.s + G.fn(f0, INK3, 2).replace('stroke-width="2"', 'stroke-width="2" stroke-dasharray="6 5"') + G.fn(g, ACC, 3);
    const tp = [0, 0], img = [r === 'y' ? b : -b, (r === 'x' ? -0 : 0) + a];
    if (a || b) s += `<line x1="${G.X(0)}" y1="${G.Y(0)}" x2="${G.X(img[0])}" y2="${G.Y(img[1])}" stroke="${COL.green}" stroke-width="2.4"/>` + G.pt(img, COL.green, 5);
    const name = `${r === 'x' ? '−' : ''}f(${r === 'y' ? '−x' : 'x'}${b ? sgn(b) : ''})${a ? sgn(a) : ''}`;
    const rows = [`y = ${name}`, a ? `+${'a'} outside: up ${fx(a)} (vector (0, ${fx(a)}))` : 'a = 0: no vertical shift', b ? `+b inside: LEFT ${fx(b)} — opposite to the sign` : 'b = 0: no horizontal shift', r === 'x' ? '−f(x): reflect in the x-axis' : r === 'y' ? 'f(−x): reflect in the y-axis' : 'no reflection', '', `dashed: y = ${nm}`];
    return s + panelCard(392, 20, 196, 'transformation', rows, { hi: 0, size: 12 });
  },
};

M['m-real-graphs'] = {
  title: 'Velocity–time graphs', view: [600, 400], dur: 8,
  plane: { x0: 0, x1: 20, y0: 0, y1: 20, box: [50, 30, 330, 280] }, snap: 1,
  pts: { p1: [4, 12], p2: [12, 12], p3: [16, 6] },
  constrain: (S, k, q) => { const o = { p1: [1, S.pt.p2[0] - 1], p2: [S.pt.p1[0] + 1, S.pt.p3[0] - 1], p3: [S.pt.p2[0] + 1, 19] }[k]; return [clamp(q[0], o[0], o[1]), q[1]]; },
  draw: (S) => {
    const P = { x0: 0, x1: 20, y0: 0, y1: 20, box: [50, 30, 330, 280] }, G = grid(P, { step: 2, xl: 't (s)', yl: 'v (m/s)' });
    const pts = [[0, 0], S.pt.p1, S.pt.p2, S.pt.p3, [20, 0]];
    let s = G.s, dist = 0, rows = [];
    for (let i = 0; i < 4; i++) { const [a, b] = [pts[i], pts[i + 1]], area = (b[0] - a[0]) * (a[1] + b[1]) / 2, gr = (b[1] - a[1]) / (b[0] - a[0]); dist += area; s += G.polyg([[a[0], 0], a, b, [b[0], 0]], 'none', ['rgba(47,91,255,.14)', 'rgba(15,157,116,.14)', 'rgba(242,183,5,.18)', 'rgba(230,57,70,.12)'][i], 0); rows.push(`${fx(a[0])}–${fx(b[0])} s: a = ${fx(gr, 2)} m/s², d = ${fx(area, 1)} m`); }
    s += pl(pts.map((q) => [G.X(q[0]), G.Y(q[1])]), 'acc').replace('class="acc"', 'class="acc" style="stroke-width:3"');
    ['p1', 'p2', 'p3'].forEach((k) => (s += handle(k, G.X(S.pt[k][0]), G.Y(S.pt[k][1]), '', ACC)));
    // car
    const tt = S.u * 20; let pos = 0; for (let i = 0; i < 4; i++) { const [a, b] = [pts[i], pts[i + 1]]; if (tt <= a[0]) break; const t2 = Math.min(tt, b[0]), va = a[1], vb = a[1] + (b[1] - a[1]) * (t2 - a[0]) / (b[0] - a[0]); pos += (t2 - a[0]) * (va + vb) / 2; }
    s += line(50, 352, 380, 352, INK3, 2) + tr(50 + pos / Math.max(dist, 1) * 300, 340, path('M0 10 h30 v-8 l-6 -6 h-14 l-6 6z', INK, 1.5, ACC) + dot(7, 12, 3.5, INK) + dot(24, 12, 3.5, INK)) + txt(215, 375, `t = ${tt.toFixed(1)} s, distance so far ${pos.toFixed(0)} m`, 11, INK2);
    return s + panelCard(392, 30, 196, 'gradient = acceleration', [...rows.map((r) => r.replace('m/s², d', 'm/s²,').replace(' m', ' m')), `total distance = area = ${fx(dist, 1)} m`], { hi: 4, size: 10.5 });
  },
};

const PROOFS = [
  { n: 'odd + odd = even', lines: ['let the odd numbers be 2n + 1 and 2m + 1', '(2n + 1) + (2m + 1) = 2n + 2m + 2', '= 2(n + m + 1)', '2 × an integer, so even ∎'] },
  { n: '(n + 1)² − n² is odd', lines: ['(n + 1)² − n² = n² + 2n + 1 − n²', '= 2n + 1', '2n is even, so 2n + 1 is odd ∎', 'the picture: an L-shaped border of 2n + 1 dots'] },
  { n: 'sum of 3 consecutive integers is a multiple of 3', lines: ['let them be n, n + 1, n + 2', 'n + (n + 1) + (n + 2) = 3n + 3', '= 3(n + 1)', 'a multiple of 3 ∎'] },
  { n: 'square of an odd number is odd', lines: ['(2n + 1)² = 4n² + 4n + 1', '= 2(2n² + 2n) + 1', '2 × integer + 1, so odd ∎', ''] },
];
M['m-proof'] = {
  title: 'Algebraic proof', view: [600, 400], dur: 10,
  choose: [{ k: 'p', label: 'Prove', opts: PROOFS.map((q, i) => [i, q.n]) }],
  sliders: [{ k: 'n', label: 'Try n =', min: 1, max: 8, step: 1, v: 4 }],
  draw: ({ v, u }) => {
    const Pf = PROOFS[v.p], n = v.n, k = Math.min(Pf.lines.length, 1 + Math.floor(u * 1.3 * Pf.lines.length));
    let s = panelCard(20, 20, 560, Pf.n, Pf.lines.slice(0, k).filter(Boolean), { hi: Math.min(k, Pf.lines.filter(Boolean).length) - 1, size: 15 });
    const y0 = 175, cw = 17;
    if (v.p === 0) { const m = Math.max(1, n - 1); for (let i = 0; i < 2 * n + 1; i++) s += dot(60 + Math.floor(i / 2) * cw, y0 + 20 + (i % 2) * cw, 6, i === 2 * n ? COL.red : COL.blue); for (let i = 0; i < 2 * m + 1; i++) s += dot(60 + (n + 1) * cw + 20 + Math.floor(i / 2) * cw, y0 + 20 + (i % 2) * cw, 6, i === 2 * m ? COL.red : ACC); s += txt(300, y0 + 90, `${2 * n + 1} + ${2 * m + 1} = ${2 * n + 2 * m + 2}: the two odd ones out pair up`, 13, INK2); }
    if (v.p === 1) { for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) s += dot(60 + i * cw, y0 + j * cw, 6, i === n || j === n ? ACC : '#c9cdd6'); s += txt(300 + 60, y0 + 70, `${n + 1}² − ${n}² = ${(n + 1) ** 2 - n * n} = 2(${n}) + 1`, 15, INK, 'middle', 700); }
    if (v.p === 2) { for (let r = 0; r < 3; r++) for (let i = 0; i < n + r; i++) s += dot(60 + i * cw, y0 + r * cw * 1.4, 6, i >= n ? ACC : COL.blue); s += txt(380, y0 + 30, `${n} + ${n + 1} + ${n + 2} = ${3 * n + 3} = 3 × ${n + 1}`, 15, INK, 'middle', 700); }
    if (v.p === 3) { const m = 2 * n + 1; for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) s += dot(60 + i * 9.5, y0 + j * 9.5, 3.6, i === m - 1 && j === m - 1 ? COL.red : '#9fb3ff'); s += txt(400, y0 + 60, `${m}² = ${m * m} = 2 × ${(m * m - 1) / 2} + 1`, 15, INK, 'middle', 700); }
    return s + txt(300, 385, 'a numerical example is not a proof — the algebra works for every integer n', 11, INK3);
  },
};

const ITS = [{ n: 'x³ + x − 3 = 0', g: (x) => Math.cbrt(3 - x), gs: 'xₙ₊₁ = ∛(3 − xₙ)', x0: 1, P: { x0: -1, x1: 3, y0: -1, y1: 3 } }, { n: 'x² − 5x + 2 = 0', g: (x) => (x * x + 2) / 5, gs: 'xₙ₊₁ = (xₙ² + 2) / 5', x0: 0, P: { x0: -1, x1: 3, y0: -1, y1: 3 } }, { n: 'x³ − 2x − 5 = 0', g: (x) => Math.cbrt(2 * x + 5), gs: 'xₙ₊₁ = ∛(2xₙ + 5)', x0: 1, P: { x0: 0, x1: 3, y0: 0, y1: 3 } }];
M['m-iteration'] = {
  title: 'Iteration · cobweb diagram', view: [600, 400], dur: 10,
  choose: [{ k: 'e', label: 'Equation', opts: ITS.map((q, i) => [i, q.n]) }],
  sliders: [{ k: 'x0', label: 'Starting value x₀', min: 0, max: 3, step: 0.1, v: 1, dp: 1 }],
  draw: ({ v, u }) => {
    const It = ITS[v.e], P = { ...It.P, box: [20, 20, 330, 330] }, G = grid(P, { step: 0.5, lab: 1 });
    const xs = [v.x0]; for (let i = 0; i < 8; i++) xs.push(It.g(xs[i]));
    const k = Math.min(8, Math.floor(u * 10));
    let s = G.s + G.fn((x) => x, INK3, 1.6) + G.fn(It.g, ACC, 3);
    for (let i = 0; i < k; i++) { const a = xs[i], b = xs[i + 1]; if (![a, b].every(Number.isFinite)) break; s += G.seg([a, Math.max(P.y0, Math.min(P.y1, i ? a : P.y0 > 0 ? P.y0 : 0))], [a, b], COL.blue, 1.8) + G.seg([a, b], [b, b], COL.blue, 1.8); }
    s += G.pt([clamp(v.x0, P.x0, P.x1), clamp(0, P.y0, P.y1)], COL.blue, 5) + txt(185, 370, 'grey: y = x · curve: y = g(x) · the root is where they meet', 10, INK2);
    const rows = xs.slice(0, Math.max(2, k + 1)).map((x, i) => `x${'₀₁₂₃₄₅₆₇₈'[i]} = ${Number.isFinite(x) ? x.toFixed(5) : '—'}`);
    return s + panelCard(366, 20, 222, It.gs, rows.slice(0, 9), { hi: rows.length - 1, size: 12 }) + (k >= 6 && Number.isFinite(xs[8]) ? txt(477, 345, `converges to x ≈ ${xs[8].toFixed(3)}`, 12, ACC, 'middle', 700) : '');
  },
};

const CURVES = [{ n: 'y = x² − 2x − 3', f: (x) => x * x - 2 * x - 3, d: (x) => 2 * x - 2, ds: 'dy/dx = 2x − 2', st: [1] }, { n: 'y = x³ − 3x', f: (x) => x ** 3 - 3 * x, d: (x) => 3 * x * x - 3, ds: 'dy/dx = 3x² − 3', st: [-1, 1] }, { n: 'y = ⅓x³ − x² − 3x + 2', f: (x) => x ** 3 / 3 - x * x - 3 * x + 2, d: (x) => x * x - 2 * x - 3, ds: 'dy/dx = x² − 2x − 3', st: [-1, 3] }];
M['m-calculus'] = {
  title: 'Differentiation · gradient of a curve', view: [600, 400], dur: 6, plane: { x0: -5, x1: 5, y0: -8, y1: 8, box: [20, 20, 350, 360] }, snap: 0.1,
  pts: { P: [2, 0] },
  constrain: (S, k, q) => [q[0], 0],
  choose: [{ k: 'c', label: 'Curve', opts: CURVES.map((q, i) => [i, q.n]) }, { k: 'dv', label: 'Show dy/dx', opts: [[0, 'Off'], [1, 'On']] }],
  draw: (S) => {
    const Cv = CURVES[S.v.c], P = { x0: -5, x1: 5, y0: -8, y1: 8, box: [20, 20, 350, 360] }, G = grid(P, { step: 1, ystep: 2 });
    const x = S.pt.P[0], y = Cv.f(x), m = Cv.d(x);
    let s = G.s + (S.v.dv ? G.fn(Cv.d, COL.green, 2.2) : '') + G.fn(Cv.f, ACC, 3) + G.fn((t) => m * (t - x) + y, COL.blue, 2, x - 2.5, x + 2.5);
    Cv.st.forEach((sx) => { const sy = Cv.f(sx); if (Math.abs(sy) < 8) s += G.pt([sx, sy], COL.purple, 5) + G.lbl([sx, sy], Cv.d(sx + 0.01) > 0 ? 'min' : 'max', 0, sy > 0 ? -14 : 16, COL.purple, 'middle'); });
    if (Math.abs(y) <= 8) s += handle('P', G.X(x), G.Y(y), '', COL.blue);
    return s + panelCard(386, 20, 202, Cv.n, [Cv.ds, `at x = ${fx(x, 1)}:`, `y = ${fx(y, 3)}`, `gradient = ${fx(m, 3)}`, Math.abs(m) < 0.05 ? 'stationary point (dy/dx = 0)' : m > 0 ? 'increasing' : 'decreasing', '', `tangent: y = ${fx(m, 2)}x ${sgn(+(y - m * x).toFixed(2), true)}`, '', 'drag the point', S.v.dv ? 'green = dy/dx curve' : ''], { hi: 3, size: 12 });
  },
};

M['m-circle-equation'] = {
  title: 'Circle x² + y² = r² and tangents', view: [600, 400], dur: 6, plane: PL6,
  pts: { P: [3, 4] },
  sliders: [{ k: 'r', label: 'Radius r', min: 1, max: 5.5, step: 0.5, v: 5, dp: 1 }],
  constrain: (S, k, q) => { const a = Math.atan2(q[1], q[0]); return [Math.cos(a) * S.v.r, Math.sin(a) * S.v.r]; },
  onChange: (S, k) => { if (k === 'r') { const a = Math.atan2(S.pt.P[1], S.pt.P[0]); S.pt.P = [Math.cos(a) * S.v.r, Math.sin(a) * S.v.r]; } },
  draw: (S) => {
    const G = grid(PL6), r = S.v.r, a0 = Math.atan2(S.pt.P[1], S.pt.P[0]), P = [Math.cos(a0) * r, Math.sin(a0) * r];
    let s = G.s + `<circle cx="${G.X(0)}" cy="${G.Y(0)}" r="${(r * 30).toFixed(1)}" fill="none" stroke="var(--accent)" stroke-width="3"/>` + G.seg([0, 0], P, COL.purple, 2.4);
    const mr = Math.abs(P[0]) < 1e-6 ? Infinity : P[1] / P[0];
    if (Math.abs(P[1]) < 1e-6) s += G.seg([P[0], -6], [P[0], 6], COL.blue, 2.4); else { const mt = -P[0] / P[1]; s += G.fn((x) => mt * (x - P[0]) + P[1], COL.blue, 2.4); }
    // right-angle marker
    const ux = P[0] / r, uy = P[1] / r, q1 = [P[0] - ux * 0.5, P[1] - uy * 0.5], q2 = [q1[0] - uy * 0.5, q1[1] + ux * 0.5], q3 = [P[0] - uy * 0.5, P[1] + ux * 0.5];
    s += path(`M${G.X(q1[0])} ${G.Y(q1[1])} L${G.X(q2[0])} ${G.Y(q2[1])} L${G.X(q3[0])} ${G.Y(q3[1])}`, INK, 1.5) + handle('P', G.X(P[0]), G.Y(P[1]), `P(${fx(P[0], 2)}, ${fx(P[1], 2)})`, COL.blue);
    const mt = Math.abs(P[1]) < 1e-6 ? null : -P[0] / P[1], c = mt === null ? null : P[1] - mt * P[0];
    return s + panelCard(392, 20, 196, 'centre (0, 0)', [`x² + y² = ${fx(r * r, 2)}`, `radius gradient = ${Number.isFinite(mr) ? fx(mr, 3) : 'vertical'}`, `tangent gradient = ${mt === null ? 'vertical' : fx(mt, 3)}`, '(negative reciprocal)', mt === null ? `tangent: x = ${fx(P[0], 2)}` : `tangent: y = ${fx(mt, 2)}x ${sgn(+c.toFixed(2), true)}`, '', 'tangent ⟂ radius', 'drag P round the circle'], { hi: 4, size: 12 });
  },
};

// ───────────────────── Ratio, proportion & rates ─────────────────────
M['m-ratio'] = {
  title: 'Sharing in a ratio · bar model', view: [600, 400], dur: 6,
  sliders: [{ k: 'a', label: 'Ratio a', min: 1, max: 9, step: 1, v: 3 }, { k: 'b', label: 'Ratio b', min: 1, max: 9, step: 1, v: 5 }, { k: 'T', label: 'Total', min: 8, max: 400, step: 8, v: 240, unit: '£' }],
  draw: ({ v, u }) => {
    const { a, b, T: tot } = v, parts = a + b, one = tot / parts, W = 520 / parts, g = gcd(a, b), k = Math.ceil(sm(0, 0.6, u) * parts);
    let s = txt(40, 40, 'Ali', 13, INK, 'start', 700) + txt(40, 110, 'Bea', 13, INK, 'start', 700);
    for (let i = 0; i < a; i++) s += fill(40 + i * W, 52, W - 4, 40, ACC, 5, i < k ? 0.85 : 0.15) + (i < k ? txt(40 + i * W + W / 2 - 2, 72, '£' + fx(one, 2), W > 50 ? 12 : 9, '#fff', 'middle', 700) : '');
    for (let i = 0; i < b; i++) s += fill(40 + i * W, 122, W - 4, 40, COL.orange, 5, i + a < k ? 0.85 : 0.15) + (i + a < k ? txt(40 + i * W + W / 2 - 2, 142, '£' + fx(one, 2), W > 50 ? 12 : 9, '#fff', 'middle', 700) : '');
    return s + panelCard(40, 190, 520, `share £${tot} in the ratio ${a} : ${b}`, [`total parts = ${a} + ${b} = ${parts}`, `one part = £${tot} ÷ ${parts} = £${fx(one, 2)}`, `Ali gets ${a} × £${fx(one, 2)} = £${fx(a * one, 2)},  Bea gets ${b} × £${fx(one, 2)} = £${fx(b * one, 2)}`, g > 1 ? `simplest form ${a / g} : ${b / g}` : 'already in simplest form', `Ali's fraction of the total: ${fr(a, parts)}   ·   1 : n form: 1 : ${fx(b / a, 3)}`], { hi: 2, size: 13 });
  },
};

const PROPS = { d: ['y ∝ x', (k, x) => k * x, 'y = kx'], i: ['y ∝ 1/x', (k, x) => k / x, 'y = k/x'], d2: ['y ∝ x²', (k, x) => k * x * x, 'y = kx²'], i2: ['y ∝ 1/x²', (k, x) => k / (x * x), 'y = k/x²'] };
M['m-proportion'] = {
  title: 'Direct & inverse proportion', view: [600, 400], dur: 6, plane: { x0: 0, x1: 8, y0: 0, y1: 16, box: [30, 20, 330, 340] }, snap: 0.5,
  pts: { P: [2, 0] }, constrain: (S, k, q) => [Math.max(0.5, q[0]), 0],
  choose: [{ k: 't', label: 'Type', opts: Object.entries(PROPS).map(([k, [l]]) => [k, l]) }],
  sliders: [{ k: 'k', label: 'Constant k', min: 0.5, max: 8, step: 0.5, v: 2, dp: 1 }],
  draw: (S) => {
    const [nm, f, eq] = PROPS[S.v.t], k = S.v.k, P = { x0: 0, x1: 8, y0: 0, y1: 16, box: [30, 20, 330, 340] }, G = grid(P, { step: 1, ystep: 2 });
    const x = S.pt.P[0], y = f(k, x), x2 = x * 2, y2 = f(k, x2);
    let s = G.s + G.fn((t) => (t <= 0.02 ? NaN : f(k, t)), ACC, 3, 0.02, 8);
    if (y <= 16) s += handle('P', G.X(x), G.Y(y), `(${fx(x)}, ${fx(y, 2)})`, COL.blue);
    if (y2 <= 16 && x2 <= 8) s += G.pt([x2, y2], COL.green, 5) + G.lbl([x2, y2], `(${fx(x2)}, ${fx(y2, 2)})`, 8, -10, COL.green);
    const eff = { d: 'double x → y doubles', i: 'double x → y halves', d2: 'double x → y × 4', i2: 'double x → y ÷ 4' }[S.v.t];
    return s + panelCard(378, 20, 210, nm, [`${eq},  k = ${fx(k)}`, `x = ${fx(x)} → y = ${fx(y, 3)}`, `x = ${fx(x2)} → y = ${fx(y2, 3)}`, eff, '', 'find k from one pair,', 'then use the formula'], { hi: 3, size: 12 });
  },
};

M['m-percentages'] = {
  title: 'Interest, growth & depreciation', view: [600, 400], dur: 8,
  choose: [{ k: 'm', label: 'Type', opts: [['c', 'Compound interest'], ['s', 'Simple interest'], ['d', 'Depreciation']] }],
  sliders: [{ k: 'P', label: 'Start amount', min: 100, max: 5000, step: 100, v: 2000, unit: '£' }, { k: 'r', label: 'Rate', min: 1, max: 20, step: 0.5, v: 5, unit: '%', dp: 1 }, { k: 'n', label: 'Years', min: 1, max: 10, step: 1, v: 5 }],
  draw: ({ v, u }) => {
    const { P: p0, r, n, m } = v, mult = m === 'd' ? 1 - r / 100 : 1 + r / 100;
    const val = (t) => (m === 's' ? p0 * (1 + r / 100 * t) : p0 * Math.pow(mult, t));
    const k = Math.ceil(sm(0, 0.7, u) * n), top = Math.max(val(n), p0) * 1.1, bw = Math.min(44, 300 / (n + 1));
    let s = line(40, 330, 380, 330, INK2, 2);
    for (let t = 0; t <= n; t++) { const h = val(t) / top * 270, x = 50 + t * (320 / (n + 1)); s += fill(x, 330 - h, bw, h, t === 0 ? INK3 : ACC, 4, t <= k ? 0.85 : 0.12) + txt(x + bw / 2, 346, t, 11, INK3) + (t <= k && bw > 30 ? txt(x + bw / 2, 322 - h, '£' + Math.round(val(t)), 9, INK2) : ''); }
    s += txt(210, 368, 'year', 11, INK3);
    const rows = m === 's' ? [`interest each year = ${fx(r)}% of £${p0} = £${fx(p0 * r / 100, 2)}`, `after ${n} years: £${p0} + ${n} × £${fx(p0 * r / 100, 2)}`, `= £${val(n).toFixed(2)}`, 'same amount added every year'] : [`multiplier = ${m === 'd' ? '1 − ' : '1 + '}${fx(r / 100, 3)} = ${fx(mult, 4)}`, `after ${n} years: £${p0} × ${fx(mult, 4)}${sup(n)}`, `= £${val(n).toFixed(2)}`, m === 'd' ? 'value falls by the same %' : 'interest earns interest', `${m === 'd' ? 'loss' : 'growth'}: ${fx(Math.abs(val(n) / p0 - 1) * 100, 1)}% overall`];
    return s + panelCard(396, 30, 192, m === 's' ? 'simple interest' : m === 'c' ? 'compound interest' : 'depreciation', rows, { hi: 2, size: 11.5 });
  },
};

M['m-compound-measures'] = {
  title: 'Speed, density & pressure', view: [600, 400], dur: 6, live: true,
  choose: [{ k: 'm', label: 'Measure', opts: [['s', 'Speed'], ['d', 'Density'], ['p', 'Pressure']] }],
  sliders: [{ k: 'a', label: 'Distance / mass / force', min: 10, max: 200, step: 10, v: 120 }, { k: 'b', label: 'Time / volume / area', min: 1, max: 10, step: 1, v: 4 }],
  draw: ({ v, t }) => {
    const { a, b, m } = v, q = a / b;
    const tri = (top, l, r) => path('M470 40 L560 190 L380 190 Z', INK, 2, '#f6f3ec') + line(410, 140, 530, 140, INK, 2) + line(470, 140, 470, 190, INK, 2) + txt(470, 105, top, 18, ACC, 'middle', 700) + txt(432, 168, l, 18, INK, 'middle', 700) + txt(508, 168, r, 18, INK, 'middle', 700);
    let s = '';
    if (m === 's') { const ph = (t % (b * 0.6)) / (b * 0.6); s += line(40, 140, 340, 140, INK3, 2) + tr(40 + ph * 280, 120, path('M0 14 h34 v-10 l-8 -8 h-16 l-8 8z', INK, 1.5, ACC) + dot(8, 16, 4, INK) + dot(27, 16, 4, INK)) + txt(190, 170, `${a} km in ${b} h`, 13, INK2) + tri('D', 'S', 'T'); }
    if (m === 'd') { const side = 40 + b * 10; s += path(`M80 ${200 - side} h${side} l26 -20 h-${side} z M${80 + side} ${200 - side} v${side} l26 -20 v-${side} z`, INK, 1.5, SOFT) + fill(80, 200 - side, side, side, ACC, 2, Math.min(0.9, q / 50)) + txt(80 + side / 2, 220, `${a} g, ${b} cm³`, 12, INK2) + tri('M', 'D', 'V'); }
    if (m === 'p') { const w = 30 + b * 22; s += fill(40, 180, 300, 10, '#d9d2c0', 2) + fill(190 - w / 2, 120, w, 60, ACC, 4, 0.75) + [0, 1, 2].map((i) => arrow(190 - w / 3 + i * w / 3, 70, 190 - w / 3 + i * w / 3, 116, 'acc', 8)).join('') + txt(190, 210, `${a} N on ${b} m²`, 12, INK2) + tri('F', 'P', 'A'); }
    const rows = m === 's' ? [`speed = distance ÷ time`, `= ${a} ÷ ${b} = ${fx(q, 2)} km/h`, `= ${fx(q / 3.6, 3)} m/s (÷ 3.6)`] : m === 'd' ? ['density = mass ÷ volume', `= ${a} ÷ ${b} = ${fx(q, 2)} g/cm³`, q > 1 ? 'denser than water: sinks' : 'less dense than water: floats'] : ['pressure = force ÷ area', `= ${a} ÷ ${b} = ${fx(q, 2)} N/m² (Pa)`, 'bigger area → smaller pressure'];
    return s + panelCard(40, 250, 520, 'cover the one you want in the triangle', rows, { hi: 1, size: 14 });
  },
};

// ───────────────────── Geometry & measures ─────────────────────
M['m-angles'] = {
  title: 'Angles: parallel lines & polygons', view: [600, 400], dur: 6,
  choose: [{ k: 'm', label: 'Topic', opts: [['par', 'Parallel lines'], ['poly', 'Polygons']] }, { k: 'r', label: 'Pair', opts: [['corr', 'Corresponding'], ['alt', 'Alternate'], ['co', 'Co-interior']] }],
  sliders: [{ k: 'n', label: 'Polygon sides', min: 3, max: 12, step: 1, v: 6 }],
  pts: { T: [380, 60] }, constrain: (S, k, q) => [clamp(q[0], 120, 480), 60],
  draw: (S) => {
    if (S.v.m === 'poly') {
      const n = S.v.n, R0 = 120, cx = 180, cy = 205, pts = Array.from({ length: n }, (_, i) => [cx + R0 * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / n), cy + R0 * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / n)]);
      let s = path('M' + pts.map((p) => p.map((z) => z.toFixed(1)).join(' ')).join('L') + 'Z', INK, 2.4, SOFT);
      const k = Math.ceil(sm(0, 0.6, S.u) * (n - 2)); for (let i = 1; i <= k; i++) s += line(pts[0][0], pts[0][1], pts[i + 1 < n ? i + 1 : 1][0], pts[i + 1 < n ? i + 1 : 1][1], INK3, 1.2, '4 4');
      const p0 = pts[1], p1 = pts[2], dx = p1[0] - p0[0], dy = p1[1] - p0[1], ext = [p1[0] + dx * 0.5, p1[1] + dy * 0.5]; s += line(p1[0], p1[1], ext[0], ext[1], ACC, 2, '5 4') + txt(p1[0] + 14, p1[1] - 4, 'ext', 11, ACC, 'start', 700);
      return s + panelCard(330, 40, 258, `regular ${n}-sided polygon`, [`split into ${n} − 2 = ${n - 2} triangles`, `interior sum = (${n} − 2) × 180° = ${(n - 2) * 180}°`, `each interior = ${fx((n - 2) * 180 / n, 2)}°`, `each exterior = 360° ÷ ${n} = ${fx(360 / n, 2)}°`, 'exterior angles always sum to 360°', 'interior + exterior = 180°'], { hi: 2, size: 12 });
    }
    const T = S.pt.T, B = [600 - T[0] - 40, 340], ang = Math.atan2(B[1] - T[1], B[0] - T[0]);
    const atY = (y) => T[0] + (B[0] - T[0]) * (y - T[1]) / (B[1] - T[1]), y1 = 150, y2 = 260, X1 = atY(y1), X2 = atY(y2);
    const deg = ((Math.atan2(-(B[1] - T[1]), B[0] - T[0]) * 180) / Math.PI + 360) % 180, acute = deg > 90 ? 180 - deg : deg, a = deg; // angle between transversal and parallel line (right side, above)
    let s = line(40, y1, 560, y1, INK, 2.5) + line(40, y2, 560, y2, INK, 2.5) + txt(560, y1 - 10, '›', 18, INK, 'end') + txt(560, y2 - 10, '›', 18, INK, 'end') + line(T[0], T[1], B[0], B[1], INK2, 2.5);
    const arc = (cx, cy, a0, a1, c) => { const r = 28, p = (q) => [cx + r * Math.cos(q), cy - r * Math.sin(q)]; const [x0, y0] = p(a0), [x1, y1b] = p(a1); return path(`M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 0 ${x1.toFixed(1)} ${y1b.toFixed(1)} Z`, c, 1.5, c === ACC ? 'rgba(47,91,255,.25)' : 'rgba(15,157,116,.25)'); };
    const tA = (Math.PI * a) / 180, up = tA, dn = tA + Math.PI; // direction of transversal going up
    // angle above-right at top intersection: from 0 to up
    let s2 = arc(X1, y1, 0, up, ACC);
    const r = S.v.r;
    if (r === 'corr') s2 += arc(X2, y2, 0, up, COL.green);
    if (r === 'alt') s2 = arc(X1, y1, Math.PI, Math.PI + up, ACC) + arc(X2, y2, 0, up, COL.green);
    if (r === 'co') s2 = arc(X1, y1, Math.PI + up, 2 * Math.PI, ACC) + arc(X2, y2, 0, up, COL.green);
    const shown = r === 'co' ? [`${fx(180 - a, 1)}° + ${fx(a, 1)}° = 180°`, 'co-interior angles add to 180° (C shape)'] : r === 'alt' ? [`both ${fx(a, 1)}°`, 'alternate angles are equal (Z shape)'] : [`both ${fx(a, 1)}°`, 'corresponding angles are equal (F shape)'];
    return s + s2 + handle('T', T[0], T[1], 'drag', COL.blue) + panelCard(40, 300, 520, '', [...shown, 'vertically opposite angles are equal · angles on a straight line add to 180°'], { hi: 0, size: 13 });
  },
};

M['m-shapes'] = {
  title: 'Similar shapes · scale factors', view: [600, 400], dur: 6,
  pts: { A: [40, 320], B: [150, 320], Cc: [80, 240] },
  constrain: (S, k, q) => [clamp(q[0], 30, 150), clamp(q[1], 230, 330)],
  sliders: [{ k: 'k', label: 'Scale factor k', min: 0.5, max: 2, step: 0.25, v: 1.5, dp: 2 }],
  draw: (S) => {
    const { A, B, Cc } = S.pt, k = S.v.k, d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) / 20;
    const tri = (p, c, f) => path(`M${p[0][0]} ${p[0][1]} L${p[1][0]} ${p[1][1]} L${p[2][0]} ${p[2][1]} Z`, c, 2.4, f);
    const area = Math.abs((B[0] - A[0]) * (Cc[1] - A[1]) - (Cc[0] - A[0]) * (B[1] - A[1])) / 2 / 400;
    const img = [A, B, Cc].map((p) => [320 + (p[0] - 30) * k, 330 - (330 - p[1]) * k]);
    let s = tri([A, B, Cc], INK, SOFT) + tri(img, ACC, 'rgba(47,91,255,.08)');
    const ang = (p, q, r) => { const a1 = Math.atan2(q[1] - p[1], q[0] - p[0]), a2 = Math.atan2(r[1] - p[1], r[0] - p[0]); let x = Math.abs(a1 - a2) * 180 / Math.PI; return x > 180 ? 360 - x : x; };
    const angs = [ang(A, B, Cc), ang(B, Cc, A), ang(Cc, A, B)];
    [[A, B], [B, Cc], [Cc, A]].forEach(([p, q], i) => { const L0 = d(p, q); s += txt((p[0] + q[0]) / 2 + (i === 0 ? 0 : -14), (p[1] + q[1]) / 2 + (i === 0 ? 16 : 0), fx(L0, 1), 11, INK2, 'middle', 600); const pi = img[[0, 1, 2][i]], qi = img[[1, 2, 0][i]]; s += txt((pi[0] + qi[0]) / 2 + (i === 0 ? 0 : -14), (pi[1] + qi[1]) / 2 + (i === 0 ? 16 : 0), fx(L0 * k, 1), 11, ACC, 'middle', 700); });
    s += handle('A', A[0], A[1], '', INK2) + handle('B', B[0], B[1], '', INK2) + handle('Cc', Cc[0], Cc[1], '', INK2);
    return s + panelCard(20, 20, 290, 'similar: same angles, sides × k', [`angles: ${angs.map((x) => fx(x, 0) + '°').join(', ')} (unchanged)`, `lengths × ${k}`, `area: ${fx(area, 2)} → ${fx(area * k * k, 2)}  (× k² = ${fx(k * k, 3)})`, `volume of similar solids × k³ = ${fx(k ** 3, 3)}`, 'congruent: k = 1 (SSS, SAS, ASA, RHS)'], { hi: 2, size: 11.5 });
  },
};

M['m-constructions'] = {
  title: 'Constructions & bearings', view: [600, 400], dur: 8,
  choose: [{ k: 'm', label: 'Construct', opts: [['pb', 'Perpendicular bisector'], ['ab', 'Angle bisector'], ['br', 'Bearing']] }],
  pts: { A: [150, 250], B: [430, 210] }, constrain: (S, k, q) => { const o = S.pt[k === 'A' ? 'B' : 'A'], c = [clamp(q[0], 40, 560), clamp(q[1], 40, 360)]; return Math.hypot(c[0] - o[0], c[1] - o[1]) < 60 ? null : c; },
  draw: (S) => {
    const { A, B } = S.pt, u = S.u, m = S.v.m; let s = '';
    if (m === 'br') {
      const dx = B[0] - A[0], dy = B[1] - A[1], brg = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360, back = (brg + 180) % 360, f3 = (x) => String(Math.round(x) % 360).padStart(3, '0');
      s += arrow(A[0], A[1], A[0], A[1] - 90, 'thin', 8) + txt(A[0], A[1] - 102, 'N', 13, INK, 'middle', 700) + arrow(B[0], B[1], B[0], B[1] - 70, 'thin', 8) + txt(B[0], B[1] - 82, 'N', 13, INK, 'middle', 700) + line(A[0], A[1], B[0], B[1], ACC, 2.5);
      const r = 44, a1 = (brg * Math.PI) / 180, ex = A[0] + r * Math.sin(a1), ey = A[1] - r * Math.cos(a1);
      s += path(`M${A[0]} ${A[1] - r} A${r} ${r} 0 ${brg > 180 ? 1 : 0} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`, COL.green, 2.5) + handle('A', A[0], A[1], 'A', COL.blue) + handle('B', B[0], B[1], 'B', COL.blue);
      return s + panelCard(40, 300, 520, 'bearings: from North, clockwise, 3 figures', [`bearing of B from A = ${f3(brg)}°`, `bearing of A from B = ${f3(back)}°  (± 180°)`], { hi: 0, size: 14 });
    }
    if (m === 'pb') {
      const d = Math.hypot(B[0] - A[0], B[1] - A[1]), r = d * 0.72, mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, ux = (B[0] - A[0]) / d, uy = (B[1] - A[1]) / d, h = Math.sqrt(Math.max(0, r * r - (d / 2) ** 2));
      const P1 = [mx - uy * h, my + ux * h], P2 = [mx + uy * h, my - ux * h], q = sm(0, 0.35, u), q2 = sm(0.3, 0.6, u), q3 = sm(0.6, 0.85, u);
      const arcAt = (c, base) => { const a0 = Math.atan2(P1[1] - c[1], P1[0] - c[0]), a1 = Math.atan2(P2[1] - c[1], P2[0] - c[0]); let da = a1 - a0; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; const pts = []; for (let i = 0; i <= 30; i++) { const a = a0 - da * 0.15 + da * 1.3 * i / 30 * base; pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); } return pl(pts, 'thin'); };
      s += line(A[0], A[1], B[0], B[1], INK, 2.5) + (q > 0 ? arcAt(A, q) : '') + (q2 > 0 ? arcAt(B, q2) : '') + (q3 > 0 ? line(P1[0], P1[1], lerp(P1[0], P2[0], q3), lerp(P1[1], P2[1], q3), ACC, 2.5) : '') + dot(P1[0], P1[1], 4, INK) + dot(P2[0], P2[1], 4, INK);
      s += handle('A', A[0], A[1], 'A', COL.blue) + handle('B', B[0], B[1], 'B', COL.blue);
      return s + panelCard(30, 30, 230, 'perpendicular bisector', ['compasses more than half AB', 'arc from A, then the same from B', 'join the crossing points', 'every point on it is equidistant', 'from A and B (a locus)'], { size: 11.5 });
    }
    // angle bisector at vertex A between ray to B and horizontal ray
    const V = A, r = 80, a1 = 0, a2 = Math.atan2(-(B[1] - V[1]), B[0] - V[0]), mid = a2 / 2, P1 = [V[0] + r, V[1]], P2 = [V[0] + r * Math.cos(a2), V[1] - r * Math.sin(a2)];
    const q = sm(0, 0.3, u), q2 = sm(0.3, 0.6, u), q3 = sm(0.6, 0.85, u), deg = (a2 * 180) / Math.PI;
    s += line(V[0], V[1], 560, V[1], INK, 2.5) + line(V[0], V[1], B[0], B[1], INK, 2.5) + (q ? path(`M${P1[0]} ${P1[1]} A${r} ${r} 0 0 ${a2 > 0 ? 0 : 1} ${(V[0] + r * Math.cos(a2 * q)).toFixed(1)} ${(V[1] - r * Math.sin(a2 * q)).toFixed(1)}`, INK3, 1.5) : '');
    const W = [P1[0] + P2[0] - V[0], P1[1] + P2[1] - V[1]];
    const smallArc = (c, k2) => { const a0 = Math.atan2(W[1] - c[1], W[0] - c[0]), pts = []; for (let i = 0; i <= 12; i++) { const a = a0 - 0.3 + 0.6 * (i / 12) * k2; pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); } return pl(pts, 'thin'); };
    s += dot(P1[0], P1[1], 3, INK) + dot(P2[0], P2[1], 3, INK) + (q2 ? smallArc(P1, q2) + smallArc(P2, q2) : '') + (q2 > 0.99 ? dot(W[0], W[1], 3.5, INK) : '');
    s += q3 ? line(V[0], V[1], lerp(V[0], V[0] + 300 * Math.cos(mid), q3), lerp(V[1], V[1] - 300 * Math.sin(mid), q3), ACC, 2.5) : '';
    s += handle('A', V[0], V[1], 'vertex', COL.blue) + handle('B', B[0], B[1], '', COL.blue);
    return s + panelCard(30, 30, 240, 'angle bisector', [`angle = ${fx(Math.abs(deg), 1)}°, halves = ${fx(Math.abs(deg) / 2, 1)}°`, 'arc from the vertex cuts both arms', 'equal arcs from those two points', 'join the vertex to the crossing', 'points on it are equidistant from both arms'], { size: 11.5, hi: 0 });
  },
};

M['m-transformations'] = {
  title: 'Transformations', view: [600, 400], dur: 6, plane: { x0: -8, x1: 8, y0: -8, y1: 8, box: [20, 20, 360, 360] }, snap: 1,
  pts: { O: [0, 0] },
  choose: [{ k: 't', label: 'Transformation', opts: [['tr', 'Translation'], ['rf', 'Reflection'], ['ro', 'Rotation'], ['en', 'Enlargement']] }, { k: 'l', label: 'Mirror / angle', opts: [['x', 'x-axis / 90° cw'], ['y', 'y-axis / 90° acw'], ['yx', 'y = x / 180°']] }],
  sliders: [{ k: 'a', label: 'Vector x / scale factor', min: -3, max: 3, step: 0.5, v: 2, dp: 1 }, { k: 'b', label: 'Vector y', min: -6, max: 6, step: 1, v: -3 }],
  draw: (S) => {
    const P = { x0: -8, x1: 8, y0: -8, y1: 8, box: [20, 20, 360, 360] }, G = grid(P, { step: 1, lab: 2 }), obj = [[1, 1], [3, 1], [3, 2], [2, 2], [2, 4], [1, 4]];
    const { t, l, a, b } = S.v, O = S.pt.O, q = sm(0.1, 0.7, S.u);
    const map = (p) => { const [x, y] = p; if (t === 'tr') return [x + Math.round(a), y + b]; if (t === 'rf') return l === 'x' ? [x, -y] : l === 'y' ? [-x, y] : [y, x]; if (t === 'ro') { const dx = x - O[0], dy = y - O[1]; return l === 'x' ? [O[0] + dy, O[1] - dx] : l === 'y' ? [O[0] - dy, O[1] + dx] : [O[0] - dx, O[1] - dy]; } return [O[0] + a * (x - O[0]), O[1] + a * (y - O[1])]; };
    const img = obj.map(map), mid = obj.map((p, i) => [lerp(p[0], img[i][0], q), lerp(p[1], img[i][1], q)]);
    let s = G.s + G.polyg(obj, INK, SOFT) + G.polyg(mid, ACC, 'rgba(47,91,255,.12)', 2.4);
    if (t === 'rf') s += l === 'x' ? G.seg([-8, 0], [8, 0], COL.red, 2.4) : l === 'y' ? G.seg([0, -8], [0, 8], COL.red, 2.4) : G.seg([-8, -8], [8, 8], COL.red, 2.4);
    if (t === 'en') obj.forEach((p, i) => (s += G.seg(O, img[i], INK3, 1, '4 4')));
    if (t === 'ro' || t === 'en') s += handle('O', G.X(O[0]), G.Y(O[1]), 'centre', COL.red);
    const desc = { tr: [`translation by vector (${Math.round(a)}, ${b})`, 'every point moves the same way', 'image is congruent'], rf: [`reflection in ${l === 'x' ? 'the x-axis (y = 0)' : l === 'y' ? 'the y-axis (x = 0)' : 'the line y = x'}`, 'same distance on the other side', 'image is congruent'], ro: [`rotation ${l === 'yx' ? '180°' : '90° ' + (l === 'x' ? 'clockwise' : 'anticlockwise')}`, `about (${O[0]}, ${O[1]})`, 'give angle, direction & centre'], en: [`enlargement, scale factor ${fx(a)}`, `centre (${O[0]}, ${O[1]})`, a < 0 ? 'negative: image is inverted through the centre' : Math.abs(a) < 1 ? '|k| &lt; 1: image is smaller' : 'image is similar, not congruent'] }[t];
    return s + panelCard(392, 20, 196, 'describe it fully', desc.concat(['', 'object: grey · image: coloured']), { hi: 0, size: 11.5 });
  },
};

M['m-area'] = {
  title: 'Area by rearranging', view: [600, 400], dur: 8,
  choose: [{ k: 's', label: 'Shape', opts: [['tri', 'Triangle'], ['par', 'Parallelogram'], ['trap', 'Trapezium'], ['cir', 'Circle'], ['sec', 'Sector']] }],
  sliders: [{ k: 'a', label: 'Base a / radius r', min: 2, max: 10, step: 0.5, v: 6, unit: 'cm', dp: 1 }, { k: 'h', label: 'Height h / top b / angle', min: 1, max: 8, step: 0.5, v: 4, dp: 1 }],
  draw: ({ v, u }) => {
    const { s: sh, a, h } = v, X0 = 40, Y0 = 320, q = sm(0.2, 0.75, u); let s = '', rows;
    const poly2 = (pts, c, w, f) => path('M' + pts.map((p) => p.map((z) => z.toFixed(1)).join(' ')).join('L') + 'Z', c, w, f);
    if (sh === 'tri') { const U = 28, w = a * U, H = h * U, ap = X0 + w * 0.35; s += poly2([[X0, Y0], [X0 + w, Y0], [X0 + w, Y0 - H], [X0, Y0 - H]], INK3, 1.2, `rgba(47,91,255,${(0.1 * q).toFixed(2)})`) + poly2([[X0, Y0], [X0 + w, Y0], [ap, Y0 - H]], INK, 2.4, SOFT) + line(ap, Y0, ap, Y0 - H, ACC, 2, '4 3') + txt(X0 + w / 2, Y0 + 16, `base ${a}`, 12, INK2) + txt(ap + 6, Y0 - H / 2, `h ${h}`, 12, ACC, 'start', 600); rows = ['A = ½ × base × height', `= ½ × ${a} × ${h} = ${fx(a * h / 2, 2)} cm²`, 'half of the surrounding rectangle']; }
    if (sh === 'par') { const U = 26, w = a * U, H = h * U, off = 50; s += poly2([[X0 + off, Y0], [X0 + w, Y0], [X0 + w + off, Y0 - H], [X0 + off, Y0 - H]], INK, 2.2, SOFT) + poly2([[X0 + q * w, Y0], [X0 + off + q * w, Y0 - H], [X0 + off + q * w, Y0]], INK, 2, 'rgba(47,91,255,.35)') + line(X0 + off, Y0, X0 + off, Y0 - H, ACC, 2, '4 3') + txt(X0 + off + w / 2, Y0 + 16, `base ${a}`, 12, INK2); rows = ['A = base × perpendicular height', `= ${a} × ${h} = ${fx(a * h, 2)} cm²`, 'slide the triangle across → rectangle']; }
    if (sh === 'trap') { const U = 15, w = a * U, t2 = h * U, H = 4 * U * 1.6, off = (w - t2) / 2; s += poly2([[X0, Y0], [X0 + w, Y0], [X0 + w - off, Y0 - H], [X0 + off, Y0 - H]], INK, 2.4, SOFT) + `<g opacity="${q.toFixed(2)}">${poly2([[X0 + w - off, Y0 - H], [X0 + 2 * w - off, Y0 - H], [X0 + 2 * w - 2 * off, Y0], [X0 + w, Y0]], ACC, 2, 'rgba(47,91,255,.14)')}</g>` + txt(X0 + w / 2, Y0 + 16, `a = ${a}`, 12, INK2) + txt(X0 + w / 2, Y0 - H - 12, `b = ${h}`, 12, INK2) + txt(X0 - 6, Y0 - H / 2, 'h = 4', 12, INK2, 'end'); rows = ['A = ½(a + b)h', `= ½(${a} + ${h}) × 4 = ${fx((a + h) * 2, 2)} cm²`, 'two copies make a parallelogram', 'with base a + b']; }
    if (sh === 'sec') { const r = a * 12, cx = 160, cy = 190, th = Math.min(360, h * 45), t = (th * Math.PI) / 180; s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--ink-3)" stroke-dasharray="4 4"/>` + (th >= 360 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="2.4"/>` : path(`M${cx} ${cy} L${cx + r} ${cy} A${r} ${r} 0 ${th > 180 ? 1 : 0} 0 ${(cx + r * Math.cos(t)).toFixed(1)} ${(cy - r * Math.sin(t)).toFixed(1)} Z`, INK, 2.4, SOFT)); rows = [`r = ${a}, angle θ = ${th}°`, `A = (θ/360) × πr² = ${fx((th / 360) * Math.PI * a * a, 3)} cm²`, `arc = (θ/360) × 2πr = ${fx((th / 360) * 2 * Math.PI * a, 3)} cm`]; }
    if (sh === 'cir') {
      const r = a * 9, cx = 150, cy = 190, n = 16, wArc = (2 * Math.PI * r) / n, x0 = 40;
      for (let i = 0; i < n; i++) {
        const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI, mid = ((i + 0.5) / n) * 360, down = i % 2 === 0;
        const tx = down ? x0 + (i / 2) * wArc + wArc / 2 : x0 + ((i - 1) / 2) * wArc + wArc, ty = down ? cy - r / 2 : cy + r / 2, rot = down ? 90 + mid : mid - 90;
        const rr = rot > 180 ? rot - 360 : rot;
        const piece = path(`M0 0 L${(r * Math.cos(a0)).toFixed(1)} ${(-r * Math.sin(a0)).toFixed(1)} A${r} ${r} 0 0 0 ${(r * Math.cos(a1)).toFixed(1)} ${(-r * Math.sin(a1)).toFixed(1)} Z`, INK, 1.2, i % 2 ? 'rgba(47,91,255,.35)' : 'var(--accent-soft)');
        s += tr(lerp(cx, tx, q), lerp(cy, ty, q), piece, 1, lerp(0, rr, q) || 0.0001);
      }
      if (q > 0.95) s += txt(x0 + (n / 4) * wArc, cy + r / 2 + 18, `≈ πr = ${fx(Math.PI * a, 2)}`, 12, INK2) + txt(x0 - 6, cy, 'r', 12, INK2, 'end');
      rows = ['A = πr²', `= π × ${a}² = ${fx(Math.PI * a * a, 3)} cm²`, `circumference = 2πr = ${fx(2 * Math.PI * a, 3)} cm`, 'sectors rearrange into a', '“rectangle” πr by r'];
    }
    return s + panelCard(360, 30, 228, 'area', rows, { hi: 1, size: 12 });
  },
};

const SOLIDS = { prism: 'Triangular prism', cyl: 'Cylinder', cone: 'Cone', sph: 'Sphere', pyr: 'Square pyramid', cub: 'Cuboid' };
M['m-volume'] = {
  title: 'Volume & surface area', view: [600, 400], dur: 8, live: true,
  choose: [{ k: 's', label: 'Solid', opts: Object.entries(SOLIDS) }],
  sliders: [{ k: 'r', label: 'Radius / width', min: 1, max: 6, step: 0.5, v: 3, unit: 'cm', dp: 1 }, { k: 'h', label: 'Height / length', min: 1, max: 10, step: 0.5, v: 6, unit: 'cm', dp: 1 }],
  draw: ({ v, t }) => {
    const { s: sh, r, h } = v, U = 22, cx = 170, base = 330, R0 = r * U, H = h * U * 0.8, k = 0.35, rot = Math.sin(t * 0.6) * 0.25;
    let s = '', rows;
    const ell = (y, rx, dash) => `<ellipse cx="${cx}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * k).toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="2"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
    if (sh === 'cyl') { s += path(`M${cx - R0} ${base} V${base - H} M${cx + R0} ${base} V${base - H}`, INK, 2) + `<ellipse cx="${cx}" cy="${base - H}" rx="${R0}" ry="${R0 * k}" fill="rgba(47,91,255,.15)" stroke="var(--ink)" stroke-width="2"/>` + path(`M${cx - R0} ${base} A${R0} ${R0 * k} 0 0 0 ${cx + R0} ${base}`, INK, 2) + path(`M${cx - R0} ${base} A${R0} ${R0 * k} 0 0 1 ${cx + R0} ${base}`, INK3, 1.5, 'none', 'stroke-dasharray="5 4"'); rows = ['V = πr²h', `= π × ${r}² × ${h} = ${fx(Math.PI * r * r * h, 4)} cm³`, `SA = 2πr² + 2πrh = ${fx(2 * Math.PI * r * r + 2 * Math.PI * r * h, 4)} cm²`]; }
    if (sh === 'cone') { s += path(`M${cx - R0} ${base} L${cx} ${base - H} L${cx + R0} ${base}`, INK, 2, 'rgba(47,91,255,.1)') + path(`M${cx - R0} ${base} A${R0} ${R0 * k} 0 0 0 ${cx + R0} ${base}`, INK, 2) + path(`M${cx - R0} ${base} A${R0} ${R0 * k} 0 0 1 ${cx + R0} ${base}`, INK3, 1.5, 'none', 'stroke-dasharray="5 4"') + line(cx, base, cx, base - H, ACC, 1.5, '4 3'); const l = Math.hypot(r, h); rows = ['V = ⅓πr²h', `= ${fx(Math.PI * r * r * h / 3, 4)} cm³`, `slant l = √(r² + h²) = ${fx(l, 3)}`, `SA = πr² + πrl = ${fx(Math.PI * r * r + Math.PI * r * l, 4)} cm²`]; }
    if (sh === 'sph') { s += `<circle cx="${cx}" cy="${base - R0}" r="${R0}" fill="rgba(47,91,255,.12)" stroke="var(--ink)" stroke-width="2"/>` + path(`M${cx - R0} ${base - R0} A${R0} ${R0 * k} 0 0 0 ${cx + R0} ${base - R0}`, INK, 1.5) + path(`M${cx - R0} ${base - R0} A${R0} ${R0 * k} 0 0 1 ${cx + R0} ${base - R0}`, INK3, 1.2, 'none', 'stroke-dasharray="5 4"'); rows = ['V = ⁴⁄₃πr³', `= ${fx(4 / 3 * Math.PI * r ** 3, 4)} cm³`, `SA = 4πr² = ${fx(4 * Math.PI * r * r, 4)} cm²`, '(height slider not used)']; }
    const box3 = (pts2, faces) => faces.map(([idx2, f]) => path('M' + idx2.map((i) => pts2[i].map((z) => z.toFixed(1)).join(' ')).join('L') + 'Z', INK, 2, f)).join('');
    const V3 = 34, proj = (x, y, z) => { const c = Math.cos(rot), sn = Math.sin(rot), xr = x * c - z * sn, zr = x * sn + z * c; return [cx + xr * V3 + zr * V3 * 0.5, base - 10 - y * V3 * 0.45 - zr * V3 * 0.3]; };
    if (sh === 'cub') { const w = r, d = r * 0.7, P0 = [[0, 0, 0], [w, 0, 0], [w, 0, d], [0, 0, d], [0, h, 0], [w, h, 0], [w, h, d], [0, h, d]].map(([x, y, z]) => proj(x - w / 2, y, z - d / 2)); s += box3(P0, [[[0, 1, 5, 4], 'rgba(47,91,255,.12)'], [[1, 2, 6, 5], 'rgba(47,91,255,.2)'], [[4, 5, 6, 7], 'rgba(47,91,255,.06)']]); rows = ['V = l × w × h', `= ${r} × ${fx(d, 2)} × ${h} = ${fx(w * d * h, 4)} cm³`, `SA = 2(lw + lh + wh) = ${fx(2 * (w * d + w * h + d * h), 4)} cm²`]; }
    if (sh === 'prism') { const b = r, ht = r * 0.9, L0 = h * 0.6, P0 = [[0, 0, 0], [b, 0, 0], [b / 2, ht, 0], [0, 0, L0], [b, 0, L0], [b / 2, ht, L0]].map(([x, y, z]) => proj(x - b / 2, y, z - L0 / 2)); s += box3(P0, [[[0, 1, 4, 3], 'rgba(47,91,255,.06)'], [[1, 2, 5, 4], 'rgba(47,91,255,.18)'], [[0, 1, 2], 'rgba(47,91,255,.3)'], [[3, 4, 5], 'rgba(47,91,255,.1)']]); rows = ['V = area of cross-section × length', `= (½ × ${r} × ${fx(ht, 2)}) × ${fx(L0, 2)}`, `= ${fx(0.5 * b * ht * L0, 4)} cm³`]; }
    if (sh === 'pyr') { const w = r, P0 = [[0, 0, 0], [w, 0, 0], [w, 0, w], [0, 0, w], [w / 2, h, w / 2]].map(([x, y, z]) => proj(x - w / 2, y, z - w / 2)); s += box3(P0, [[[0, 1, 4], 'rgba(47,91,255,.16)'], [[1, 2, 4], 'rgba(47,91,255,.26)'], [[0, 1, 2, 3], 'none']]); rows = ['V = ⅓ × base area × height', `= ⅓ × ${r}² × ${h}`, `= ${fx(w * w * h / 3, 4)} cm³`]; }
    return s + panelCard(340, 30, 248, SOLIDS[sh], rows, { hi: 1, size: 12 });
  },
};

M['m-pythagoras-trig'] = {
  title: 'Pythagoras & SOH CAH TOA', view: [600, 400], dur: 6,
  pts: { C: [290, 150] }, constrain: (S, k, q) => [clamp(q[0], 220, 300), clamp(q[1], 130, 215)],
  choose: [{ k: 'm', label: 'Show', opts: [['py', 'Pythagoras'], ['tr', 'Trig ratios']] }],
  draw: (S) => {
    const A = [170, 250], C0 = S.pt.C, B = [C0[0], 250], U = 20, a = (B[0] - A[0]) / U, b = (B[1] - C0[1]) / U, c = Math.hypot(a, b), th = Math.atan2(b, a) * 180 / Math.PI;
    let s = '';
    if (S.v.m === 'py') { const sq = (p, q, col) => { const dx = q[0] - p[0], dy = q[1] - p[1]; return path(`M${p[0]} ${p[1]} L${q[0]} ${q[1]} L${q[0] + dy} ${q[1] - dx} L${p[0] + dy} ${p[1] - dx} Z`, INK3, 1.2, col); }; s += sq(B, A, 'rgba(47,91,255,.10)') + sq(C0, B, 'rgba(15,157,116,.14)') + sq(A, C0, 'rgba(242,183,5,.18)'); }
    s += path(`M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${C0[0]} ${C0[1]} Z`, INK, 2.6, '#fff') + path(`M${B[0] - 14} ${B[1]} v-14 h14`, INK, 1.5);
    s += path(`M${A[0] + 36} ${A[1]} A36 36 0 0 0 ${(A[0] + 36 * Math.cos(th * Math.PI / 180)).toFixed(1)} ${(A[1] - 36 * Math.sin(th * Math.PI / 180)).toFixed(1)}`, ACC, 2) + txt(A[0] + 50, A[1] - 12, 'θ', 14, ACC, 'middle', 700);
    const lab2 = S.v.m === 'tr' ? ['adjacent', 'opposite', 'hypotenuse'] : ['a', 'b', 'c'];
    s += txt((A[0] + B[0]) / 2, A[1] + 16, `${lab2[0]} ${fx(a, 2)}`, 12, INK, 'middle', 600) + txt(B[0] + 8, (B[1] + C0[1]) / 2, `${lab2[1]} ${fx(b, 2)}`, 12, INK, 'start', 600) + txt((A[0] + C0[0]) / 2 - 12, (A[1] + C0[1]) / 2 - 12, `${lab2[2]} ${fx(c, 2)}`, 12, ACC, 'end', 700);
    s += handle('C', C0[0], C0[1], '', COL.blue);
    const rows = S.v.m === 'py' ? ['a² + b² = c²', `${fx(a * a, 2)} + ${fx(b * b, 2)} = ${fx(c * c, 2)}`, `c = √${fx(c * c, 2)} = ${fx(c, 3)}`, 'c is the hypotenuse (longest side,', 'opposite the right angle)'] : [`θ = ${fx(th, 1)}°`, `sin θ = O/H = ${fx(b / c, 3)}`, `cos θ = A/H = ${fx(a / c, 3)}`, `tan θ = O/A = ${fx(b / a, 3)}`, `θ = tan⁻¹(${fx(b, 2)}/${fx(a, 2)})`];
    return s + panelCard(410, 30, 178, S.v.m === 'py' ? 'Pythagoras' : 'SOH CAH TOA', rows.concat(['', 'drag the top corner']), { hi: S.v.m === 'py' ? 2 : 0, size: 12 });
  },
};

M['m-trig-advanced'] = {
  title: 'Sine rule, cosine rule & area', view: [600, 400], dur: 6,
  pts: { A: [70, 320], B: [360, 330], Cc: [230, 90] }, constrain: (S, k, q) => { const c = [clamp(q[0], 30, 380), clamp(q[1], 40, 360)], p = { ...S.pt, [k]: c }, ar = Math.abs((p.B[0] - p.A[0]) * (p.Cc[1] - p.A[1]) - (p.Cc[0] - p.A[0]) * (p.B[1] - p.A[1])) / 2, sides = [[p.A, p.B], [p.B, p.Cc], [p.Cc, p.A]].map(([x, y]) => Math.hypot(x[0] - y[0], x[1] - y[1])); return ar < 1500 || Math.min(...sides) < 40 ? null : c; },
  draw: (S) => {
    const { A, B, Cc } = S.pt, U = 30, d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) / U;
    const a = d(B, Cc), b = d(A, Cc), c = d(A, B);
    const angle = (x, y, z) => Math.acos(clamp((y * y + z * z - x * x) / (2 * y * z || 1), -1, 1)) * 180 / Math.PI;
    const Aa = angle(a, b, c), Bb = angle(b, a, c), Cg = 180 - Aa - Bb, rad = (x) => x * Math.PI / 180, area = 0.5 * a * b * Math.sin(rad(Cg));
    let s = path(`M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${Cc[0]} ${Cc[1]} Z`, INK, 2.6, SOFT);
    const mid = (p, q, l, off = 14) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, cxm = (A[0] + B[0] + Cc[0]) / 3, cym = (A[1] + B[1] + Cc[1]) / 3, dx = mx - cxm, dy = my - cym, n = Math.hypot(dx, dy) || 1; return txt(mx + dx / n * off, my + dy / n * off, l, 12, INK, 'middle', 600); };
    s += mid(B, Cc, `a = ${fx(a, 2)}`) + mid(A, Cc, `b = ${fx(b, 2)}`) + mid(A, B, `c = ${fx(c, 2)}`);
    [[A, 'A', Aa], [B, 'B', Bb], [Cc, 'C', Cg]].forEach(([p, n, an]) => { s += handle(n === 'C' ? 'Cc' : n, p[0], p[1], '', COL.blue) + txt(p[0] + (p[0] < 200 ? -16 : 16), p[1] + (p[1] > 200 ? 18 : -16), `${n} ${fx(an, 1)}°`, 12, ACC, 'middle', 700); });
    return s + panelCard(400, 30, 188, 'any triangle', [`a/sin A = ${fx(a / Math.sin(rad(Aa)), 3)}`, `b/sin B = ${fx(b / Math.sin(rad(Bb)), 3)}`, `c/sin C = ${fx(c / Math.sin(rad(Cg)), 3)}`, '↑ sine rule: all equal', '', 'cosine rule:', `c² = a² + b² − 2ab cos C`, `${fx(c * c, 2)} = ${fx(a * a + b * b - 2 * a * b * Math.cos(rad(Cg)), 2)} ✓`, '', `area = ½ab sin C = ${fx(area, 3)}`], { hi: 9, size: 11.5 });
  },
};

M['m-trig-graphs'] = {
  title: 'Trig graphs & the unit circle', view: [600, 400], dur: 12,
  choose: [{ k: 'f', label: 'Graph', opts: [['sin', 'y = sin x'], ['cos', 'y = cos x'], ['tan', 'y = tan x']] }],
  sliders: [{ k: 'k', label: 'Solve f(x) = k', min: -1, max: 1, step: 0.05, v: 0.5, dp: 2 }],
  draw: ({ v, u }) => {
    const deg = u * 360, rad = (deg * Math.PI) / 180, f = { sin: Math.sin, cos: Math.cos, tan: Math.tan }[v.f];
    const cx = 90, cy = 200, R0 = 60; let s = `<circle cx="${cx}" cy="${cy}" r="${R0}" fill="none" stroke="var(--ink-3)" stroke-width="1.5"/>` + line(cx - 70, cy, cx + 70, cy, INK3, 1) + line(cx, cy - 70, cx, cy + 70, INK3, 1);
    const px = cx + R0 * Math.cos(rad), py = cy - R0 * Math.sin(rad); s += line(cx, cy, px, py, ACC, 2.4) + line(px, py, px, cy, COL.red, 2) + line(cx, cy, px, cy, COL.green, 2) + dot(px, py, 5, ACC) + txt(cx, cy + 86, `x = ${deg.toFixed(0)}°`, 12, INK, 'middle', 700) + txt(cx, 110, 'sin = red, cos = green', 10, INK3);
    const P = { x0: 0, x1: 360, y0: v.f === 'tan' ? -4 : -1.4, y1: v.f === 'tan' ? 4 : 1.4, box: [180, 60, 400, 280] }, G = grid(P, { step: 90, ystep: v.f === 'tan' ? 1 : 0.5, xl: 'x°' });
    s += G.s + G.fn((x) => f((x * Math.PI) / 180), ACC, 2.8);
    if (v.f === 'tan') s += G.seg([90, P.y0], [90, P.y1], INK3, 1.2, '4 4') + G.seg([270, P.y0], [270, P.y1], INK3, 1.2, '4 4');
    const y = f(rad); if (y >= P.y0 && y <= P.y1) s += G.pt([deg, y], COL.red, 5);
    s += G.seg([0, v.k], [360, v.k], COL.purple, 1.8, '6 4');
    const sols = []; const kk = v.k; if (v.f === 'sin') { const a = (Math.asin(kk) * 180) / Math.PI; [a, 180 - a, a + 360].forEach((x) => { if (x >= 0 && x <= 360 && !sols.some((z) => Math.abs(z - x) < 0.01)) sols.push(x); }); } else if (v.f === 'cos') { const a = (Math.acos(kk) * 180) / Math.PI; [a, 360 - a].forEach((x) => { if (x >= 0 && x <= 360 && !sols.some((z) => Math.abs(z - x) < 0.01)) sols.push(x); }); } else { const a = (Math.atan(kk) * 180) / Math.PI; [a, a + 180, a + 360].forEach((x) => { if (x >= 0 && x <= 360) sols.push(x); }); }
    sols.forEach((x) => (s += G.pt([x, kk], COL.purple, 5)));
    return s + txt(380, 362, `${v.f} x = ${fx(kk, 2)} for 0 ≤ x ≤ 360:  x = ${sols.map((x) => fx(x, 1) + '°').join(', ') || 'none'}`, 12, COL.purple, 'middle', 700) + txt(380, 384, v.f === 'tan' ? 'tan repeats every 180°, asymptotes at 90° and 270°' : 'period 360°, values between −1 and 1 · use symmetry for the second solution', 11, INK2);
  },
};

M['m-vectors'] = {
  title: 'Vectors', view: [600, 400], dur: 6, plane: PL6, snap: 1,
  pts: { a: [3, 1], b: [1, 3] },
  choose: [{ k: 'op', label: 'Show', opts: [['add', 'a + b'], ['sub', 'a − b'], ['k', 'k × a']] }],
  sliders: [{ k: 'k', label: 'k', min: -2, max: 2, step: 0.5, v: 2, dp: 1 }],
  draw: (S) => {
    const G = grid(PL6), { a, b } = S.pt, { op, k } = S.v, O = [0, 0];
    const vec = (p, q, c, w = 3) => { const X1 = G.X(p[0]), Y1 = G.Y(p[1]), X2 = G.X(q[0]), Y2 = G.Y(q[1]); return Math.hypot(X2 - X1, Y2 - Y1) < 2 ? '' : arrow(X1, Y1, X2, Y2, c, 10); };
    let s = G.s + vec(O, a, 'acc') + vec(O, b, 'blue'), r;
    if (op === 'add') { r = [a[0] + b[0], a[1] + b[1]]; s += vec(a, r, 'thin') + vec(b, r, 'thin') + vec(O, r, 'green'); }
    else if (op === 'sub') { r = [a[0] - b[0], a[1] - b[1]]; s += vec(b, a, 'green') + vec(O, [-b[0], -b[1]], 'thin'); }
    else { r = [k * a[0], k * a[1]]; s += vec(O, r, 'green'); }
    s += handle('a', G.X(a[0]), G.Y(a[1]), 'a', ACC) + handle('b', G.X(b[0]), G.Y(b[1]), 'b', COL.blue);
    const col = (p) => `(${fx(p[0], 2)}, ${fx(p[1], 2)})`;
    return s + panelCard(392, 20, 196, 'column vectors', [`a = ${col(a)}`, `b = ${col(b)}`, `${op === 'add' ? 'a + b' : op === 'sub' ? 'a − b' : fx(k) + 'a'} = ${col(r)}`, `|result| = ${fx(Math.hypot(r[0], r[1]), 3)}`, '', op === 'add' ? 'nose to tail' : op === 'sub' ? 'a − b = a + (−b): from b to a' : k < 0 ? 'negative k reverses direction' : 'parallel to a, k times as long', 'drag a and b'], { hi: 2, size: 12 });
  },
};

// ───────────────────── Probability ─────────────────────
const EXPS = { coin: ['Coin: heads', 0.5, 2], die: ['Die: a six', 1 / 6, 6], spin: ['Spinner: red (¼)', 0.25, 4], two: ['Two dice: total 7', 1 / 6, 36] };
M['m-probability'] = {
  title: 'Relative frequency → probability', view: [600, 400], dur: 10, live: true,
  choose: [{ k: 'e', label: 'Experiment', opts: Object.entries(EXPS).map(([k, [l]]) => [k, l]) }],
  sliders: [{ k: 'sp', label: 'Trials per second', min: 1, max: 200, step: 1, v: 40 }],
  init: (S) => { S.st.n = 0; S.st.hits = 0; S.st.hist = []; S.st.acc = 0; S.st.e = null; },
  draw: (S) => {
    const st = S.st, [nm, p] = EXPS[S.v.e];
    if (st.e !== S.v.e || st.n === undefined) { st.n = 0; st.hits = 0; st.hist = []; st.acc = 0; st.e = S.v.e; }
    st.acc += S.dt * S.v.sp; let last = null;
    while (st.acc >= 1 && st.n < 2000) { st.acc -= 1; const r = rnd(st.n * 7.13 + (S.v.e.length * 101)); last = r < p; st.hits += last ? 1 : 0; st.n++; if (st.n % Math.max(1, Math.floor(st.n / 200)) === 0) st.hist.push([st.n, st.hits / st.n]); }
    if (st.n >= 2000) { st.n = 0; st.hits = 0; st.hist = []; }
    const P = { x0: 0, x1: Math.max(50, st.n), y0: 0, y1: 1, box: [40, 30, 340, 300] }, G = grid(P, { step: Math.max(10, Math.pow(10, Math.floor(Math.log10(Math.max(50, st.n))))), ystep: 0.1, laby: 0.2, xl: 'trials', yl: 'rel. freq.' });
    let s = G.s + G.seg([0, p], [P.x1, p], COL.green, 2, '6 4') + (st.hist.length > 1 ? path('M' + st.hist.map(([x, y]) => `${G.X(x).toFixed(1)} ${G.Y(y).toFixed(1)}`).join('L'), ACC, 2.4) : '');
    const rf = st.n ? st.hits / st.n : 0;
    return s + panelCard(398, 30, 190, nm, [`theoretical P = ${fr(Math.round(p * EXPS[S.v.e][2]), EXPS[S.v.e][2])} = ${fx(p, 3)}`, `trials n = ${st.n}`, `successes = ${st.hits}`, `relative freq. = ${fx(rf, 3)}`, `expected = n × P = ${fx(st.n * p, 1)}`, '', 'more trials → closer', 'to the true probability'], { hi: 3, size: 12 });
  },
};

M['m-combined-probability'] = {
  title: 'Tree diagrams', view: [600, 400], dur: 10,
  choose: [{ k: 'rep', label: 'Second pick', opts: [['with', 'With replacement'], ['without', 'Without replacement']] }],
  sliders: [{ k: 'r', label: 'Red counters', min: 1, max: 9, step: 1, v: 4 }, { k: 'b', label: 'Blue counters', min: 1, max: 9, step: 1, v: 6 }],
  draw: ({ v, u }) => {
    const { r, b, rep } = v, n = r + b, w = rep === 'with';
    const pR = [r, n], pB = [b, n], RR = w ? [r, n] : [r - 1, n - 1], RB = w ? [b, n] : [b, n - 1], BR = w ? [r, n] : [r, n - 1], BB = w ? [b, n] : [b - 1, n - 1];
    const f = ([x, y]) => `${x}/${y}`, mul = (a, c) => [a[0] * c[0], a[1] * c[1]], outs = [['RR', mul(pR, RR)], ['RB', mul(pR, RB)], ['BR', mul(pB, BR)], ['BB', mul(pB, BB)]];
    const hi = Math.floor(u * 4) % 4;
    const X0 = 40, X1 = 170, X2 = 300, ys = [90, 150, 230, 290], y1 = [120, 260];
    let s = '';
    [[y1[0], pR, 'R', COL.red], [y1[1], pB, 'B', COL.blue]].forEach(([y, pp, l, c], i) => { const on = Math.floor(hi / 2) === i; s += line(X0, 190, X1, y, on ? ACC : INK3, on ? 3 : 1.6) + txt((X0 + X1) / 2 - 8, (190 + y) / 2 + (i ? 14 : -14), f(pp), 12, INK, 'middle', 700) + dot(X1 + 10, y, 12, c) + txt(X1 + 10, y, l, 11, '#fff', 'middle', 700); });
    [[0, RR, 'R', COL.red], [1, RB, 'B', COL.blue], [2, BR, 'R', COL.red], [3, BB, 'B', COL.blue]].forEach(([i, pp, l, c]) => { const on = hi === i, py = y1[Math.floor(i / 2)]; s += line(X1 + 24, py, X2, ys[i], on ? ACC : INK3, on ? 3 : 1.6) + txt((X1 + X2) / 2 + 12, (py + ys[i]) / 2 + (i % 2 ? 12 : -12), f(pp), 12, INK, 'middle', 700) + dot(X2 + 10, ys[i], 12, c) + txt(X2 + 10, ys[i], l, 11, '#fff', 'middle', 700) + txt(X2 + 32, ys[i], `${outs[i][0]}: ${f(outs[i][1])}${outs[i][1][0] ? ' = ' + fr(outs[i][1][0], outs[i][1][1]) : ''}`, 12, on ? ACC : INK, 'start', on ? 700 : 500); });
    const same = [outs[0][1][0] + outs[3][1][0], outs[0][1][1]];
    return s + panelCard(40, 326, 520, '', [`multiply along branches, add between outcomes · P(same colour) = ${fr(same[0], same[1])} · ${w ? 'independent events' : 'dependent: the second pick changes'}`], { size: 12 });
  },
};

// ───────────────────── Statistics ─────────────────────
const DX = (x) => 40 + x * 26, DXi = (px) => Math.round((px - 40) / 26);
M['m-averages'] = {
  title: 'Mean, median, mode & range', view: [600, 400], dur: 6,
  pts: { d0: [DX(3), 0], d1: [DX(5), 0], d2: [DX(5), 0], d3: [DX(6), 0], d4: [DX(8), 0], d5: [DX(9), 0], d6: [DX(12), 0] },
  constrain: (S, k, q) => [DX(clamp(DXi(q[0]), 0, 20)), 0],
  draw: (S) => {
    const vals = Object.keys(S.pt).map((k) => [k, DXi(S.pt[k][0])]), xs = vals.map((q) => q[1]).sort((a, b) => a - b), n = xs.length;
    const mean = xs.reduce((a, b) => a + b, 0) / n, med = xs[(n - 1) / 2], cnt = {}; xs.forEach((x) => (cnt[x] = (cnt[x] || 0) + 1)); const mx = Math.max(...Object.values(cnt)), modes = Object.keys(cnt).filter((k) => cnt[k] === mx).map(Number);
    let s = line(30, 220, 570, 220, INK, 2); for (let i = 0; i <= 20; i++) s += line(DX(i), 214, DX(i), 226, INK2, 1.2) + txt(DX(i), 240, i, 10, INK3);
    const stack = {}; vals.forEach(([k, x]) => { const h = (stack[x] = (stack[x] || 0) + 1); s += handle(k, DX(x), 220 - h * 26, '', modes.includes(x) && mx > 1 ? COL.orange : ACC); });
    s += path(`M${DX(mean)} 226 l-10 18 h20 z`, INK, 1.5, COL.green) + txt(DX(mean), 262, `mean ${fx(mean, 2)}`, 11, COL.green, 'middle', 700) + line(DX(med), 70, DX(med), 214, COL.purple, 2, '5 4') + txt(DX(med), 60, `median ${med}`, 11, COL.purple, 'middle', 700);
    s += line(DX(xs[0]), 282, DX(xs[n - 1]), 282, INK2, 1.5) + txt((DX(xs[0]) + DX(xs[n - 1])) / 2, 296, `range ${xs[n - 1] - xs[0]}`, 11, INK2);
    return s + panelCard(40, 310, 520, 'drag the data points', [`data: ${xs.join(', ')}   (n = ${n})`, `mean = ${xs.reduce((a, b) => a + b, 0)} ÷ ${n} = ${fx(mean, 2)} · median = ${med} (middle value) · mode = ${mx > 1 ? modes.join(', ') : 'none'} · range = ${xs[n - 1] - xs[0]}`], { size: 12 });
  },
};

M['m-charts'] = {
  title: 'Scatter graphs & pie charts', view: [600, 400], dur: 6,
  choose: [{ k: 'c', label: 'Chart', opts: [['sc', 'Scatter graph'], ['pie', 'Pie chart']] }],
  sliders: [{ k: 'f1', label: 'Pie: walk', min: 0, max: 30, step: 1, v: 12 }, { k: 'f2', label: 'Pie: bus', min: 0, max: 30, step: 1, v: 8 }, { k: 'f3', label: 'Pie: car', min: 0, max: 30, step: 1, v: 6 }, { k: 'f4', label: 'Pie: cycle', min: 0, max: 30, step: 1, v: 4 }],
  plane: { x0: 0, x1: 10, y0: 0, y1: 10, box: [40, 30, 330, 330] }, snap: 0.5,
  pts: { o: [8, 2] },
  draw: (S) => {
    if (S.v.c === 'pie') {
      const fs = [S.v.f1, S.v.f2, S.v.f3, S.v.f4], tot = fs.reduce((a, b) => a + b, 0) || 1, names = ['walk', 'bus', 'car', 'cycle'], cols = [ACC, COL.orange, COL.green, COL.purple];
      let s = '', a0 = -Math.PI / 2; const cx = 170, cy = 200, R0 = 140, q = sm(0, 0.6, S.u);
      fs.forEach((f, i) => { const da = (f / tot) * 2 * Math.PI * q; if (f > 0) { const a1 = a0 + da; s += da >= 2 * Math.PI - 1e-6 ? `<circle cx="${cx}" cy="${cy}" r="${R0}" fill="${cols[i]}" opacity=".8"/>` : path(`M${cx} ${cy} L${(cx + R0 * Math.cos(a0)).toFixed(1)} ${(cy + R0 * Math.sin(a0)).toFixed(1)} A${R0} ${R0} 0 ${da > Math.PI ? 1 : 0} 1 ${(cx + R0 * Math.cos(a1)).toFixed(1)} ${(cy + R0 * Math.sin(a1)).toFixed(1)} Z`, '#fff', 2, cols[i], 'opacity=".85"'); const am = a0 + da / 2; if (da > 0.3) s += txt(cx + R0 * 0.62 * Math.cos(am), cy + R0 * 0.62 * Math.sin(am), names[i], 12, '#fff', 'middle', 700); a0 = a1; } });
      return s + panelCard(340, 30, 248, `angle = frequency ÷ ${tot} × 360°`, fs.map((f, i) => `${names[i]}: ${f} → ${fx((f / tot) * 360, 1)}°`).concat([`total ${tot} → 360°`]), { size: 12, hi: 4 });
    }
    const P = { x0: 0, x1: 10, y0: 0, y1: 10, box: [40, 30, 330, 330] }, G = grid(P, { step: 1, xl: 'hours revised', yl: 'score' });
    const base = Array.from({ length: 14 }, (_, i) => { const x = 0.6 + i * 0.65; return [x, clamp(1 + 0.8 * x + (rnd(i) - 0.5) * 2.2, 0, 10)]; });
    const all = base.concat([S.pt.o]), n = all.length, mx = all.reduce((a, p) => a + p[0], 0) / n, my = all.reduce((a, p) => a + p[1], 0) / n;
    const sxy = all.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0), sxx = all.reduce((a, p) => a + (p[0] - mx) ** 2, 0), syy = all.reduce((a, p) => a + (p[1] - my) ** 2, 0), m = sxy / sxx, c = my - m * mx, rr = sxy / Math.sqrt(sxx * syy || 1);
    let s = G.s + G.fn((x) => m * x + c, COL.green, 2.4) + base.map((p) => G.pt(p, INK2, 4)).join('') + G.pt([mx, my], COL.purple, 5) + handle('o', G.X(S.pt.o[0]), G.Y(S.pt.o[1]), 'drag me', COL.red);
    const strength = Math.abs(rr) > 0.8 ? 'strong' : Math.abs(rr) > 0.5 ? 'moderate' : Math.abs(rr) > 0.25 ? 'weak' : 'no';
    return s + panelCard(392, 30, 196, 'scatter graph', [`${strength}${strength === 'no' ? '' : rr > 0 ? ' positive' : ' negative'} correlation`, `line of best fit:`, `y ≈ ${fx(m, 2)}x ${sgn(+c.toFixed(2), true)}`, 'passes through the mean point', `(${fx(mx, 2)}, ${fx(my, 2)})`, '', 'an outlier pulls the line', 'correlation ≠ causation', `estimate at 5 h: ${fx(m * 5 + c, 1)}`], { hi: 0, size: 11.5 });
  },
};

const CLASSES = [[0, 10], [10, 20], [20, 30], [30, 40], [40, 60], [60, 80]];
M['m-cumulative-frequency'] = {
  title: 'Cumulative frequency, box plots & histograms', view: [600, 400], dur: 8,
  choose: [{ k: 'v', label: 'View', opts: [['cf', 'Cumulative frequency + box plot'], ['hist', 'Histogram']] }],
  sliders: [{ k: 'sk', label: 'Shift the data', min: -2, max: 2, step: 0.5, v: 0, dp: 1 }],
  draw: ({ v, u }) => {
    const base = [4, 10, 18, 14, 10, 4], sh = v.sk, fs = base.map((f, i) => Math.max(1, Math.round(f + sh * (i - 2.2) * 1.2))), tot = fs.reduce((a, b) => a + b, 0);
    if (v.v === 'hist') {
      const P = { x0: 0, x1: 80, y0: 0, y1: 2.2, box: [50, 30, 330, 320] }, G = grid(P, { step: 10, ystep: 0.2, laby: 0.4, xl: 'time (min)', yl: 'freq. density' });
      let s = G.s; const q = sm(0, 0.6, u);
      CLASSES.forEach(([a, b], i) => { const fd = fs[i] / (b - a); s += path(`M${G.X(a)} ${G.Y(0)} V${G.Y(fd * q)} H${G.X(b)} V${G.Y(0)}`, INK, 1.8, 'rgba(47,91,255,.25)'); });
      return s + panelCard(398, 30, 190, 'frequency density', CLASSES.map(([a, b], i) => `${a}–${b}: ${fs[i]} ÷ ${b - a} = ${fx(fs[i] / (b - a), 2)}`).concat(['', 'area of bar = frequency']), { size: 11 });
    }
    const pts = [[0, 0]]; let c = 0; CLASSES.forEach(([, b], i) => { c += fs[i]; pts.push([b, c]); });
    const inv = (y) => { for (let i = 1; i < pts.length; i++) if (pts[i][1] >= y) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return x0 + (x1 - x0) * (y - y0) / ((y1 - y0) || 1); } return 80; };
    const Q1 = inv(tot / 4), Q2 = inv(tot / 2), Q3 = inv(3 * tot / 4);
    const P = { x0: 0, x1: 80, y0: 0, y1: Math.ceil(tot / 10) * 10, box: [50, 30, 330, 250] }, G = grid(P, { step: 10, ystep: 10, xl: 'time (min)', yl: 'cum. freq.' });
    const k = Math.ceil(sm(0, 0.5, u) * (pts.length - 1));
    let s = G.s + path('M' + pts.slice(0, k + 1).map(([x, y]) => `${G.X(x).toFixed(1)} ${G.Y(y).toFixed(1)}`).join('L'), ACC, 2.8) + pts.slice(1, k + 1).map((p) => G.pt(p, ACC, 4)).join('');
    if (u > 0.5) [[tot / 4, Q1, 'LQ'], [tot / 2, Q2, 'median'], [3 * tot / 4, Q3, 'UQ']].forEach(([y, x, l]) => (s += G.seg([0, y], [x, y], COL.purple, 1.4, '4 3') + G.seg([x, y], [x, 0], COL.purple, 1.4, '4 3')));
    const bx = (x) => G.X(x), by = 330; const mn = 2 + sh, mxv = 78 + sh;
    s += line(bx(mn), by, bx(Q1), by, INK, 2) + line(bx(Q3), by, bx(mxv), by, INK, 2) + `<rect x="${bx(Q1).toFixed(1)}" y="${by - 16}" width="${(bx(Q3) - bx(Q1)).toFixed(1)}" height="32" fill="rgba(47,91,255,.15)" stroke="var(--ink)" stroke-width="2"/>` + line(bx(Q2), by - 16, bx(Q2), by + 16, ACC, 3) + line(bx(mn), by - 8, bx(mn), by + 8, INK, 2) + line(bx(mxv), by - 8, bx(mxv), by + 8, INK, 2);
    return s + panelCard(398, 30, 190, `n = ${tot}`, [`median ≈ ${fx(Q2, 1)}  (n/2 = ${fx(tot / 2, 1)})`, `LQ ≈ ${fx(Q1, 1)}  (n/4)`, `UQ ≈ ${fx(Q3, 1)}  (3n/4)`, `IQR ≈ ${fx(Q3 - Q1, 1)}`, '', 'plot at the upper', 'class boundary', 'box plot: min, LQ,', 'median, UQ, max'], { hi: 0, size: 11.5 });
  },
};

const GROUPS = [['Year 7', 80, COL.blue], ['Year 8', 60, COL.orange], ['Year 9', 40, COL.green], ['Year 10', 20, COL.purple]];
M['m-sampling'] = {
  title: 'Sampling methods', view: [600, 400], dur: 8,
  choose: [{ k: 'm', label: 'Method', opts: [['rand', 'Simple random'], ['sys', 'Systematic'], ['strat', 'Stratified']] }],
  sliders: [{ k: 'n', label: 'Sample size', min: 10, max: 50, step: 5, v: 20 }],
  draw: ({ v, u }) => {
    const pop = []; GROUPS.forEach(([g, c, col], gi) => { for (let i = 0; i < c; i++) pop.push(gi); });
    const N = pop.length, n = v.n; let chosen = new Set();
    if (v.m === 'rand') { const idx2 = pop.map((_, i) => i).sort((a, b) => rnd(a * 3.7 + n) - rnd(b * 3.7 + n)); idx2.slice(0, n).forEach((i) => chosen.add(i)); }
    if (v.m === 'sys') { const k = N / n, st = Math.floor(rnd(n) * k); for (let i = 0; i < n; i++) chosen.add(Math.floor(st + i * k)); }
    const quotas = GROUPS.map(([, c]) => (c / N) * n);
    if (v.m === 'strat') { let off = 0; GROUPS.forEach(([, c], gi) => { const q = Math.round(quotas[gi]); const ids = Array.from({ length: c }, (_, i) => off + i).sort((a, b) => rnd(a * 1.3) - rnd(b * 1.3)); ids.slice(0, q).forEach((i) => chosen.add(i)); off += c; }); }
    const reveal = sm(0, 0.6, u); let s = '', shown = 0;
    pop.forEach((gi, i) => { const x = 40 + (i % 20) * 16, y = 40 + Math.floor(i / 20) * 26, on = chosen.has(i) && (shown++ / Math.max(1, chosen.size)) < reveal; s += dot(x, y, on ? 6.5 : 4.5, GROUPS[gi][2], on ? 'var(--ink)' : '') + (on ? `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="var(--ink)" stroke-width="1.4"/>` : ''); });
    const cnt = GROUPS.map((_, gi) => [...chosen].filter((i) => pop[i] === gi).length);
    const rows = v.m === 'rand' ? ['every member equally likely', '(number them, use random numbers)'] : v.m === 'sys' ? [`every ${fx(N / n, 2)}th member`, 'after a random start'] : ['each group in proportion:', ...GROUPS.map(([g, c], gi) => `${g}: ${c}/${N} × ${n} = ${fx(quotas[gi], 2)} → ${Math.round(quotas[gi])}`)];
    return s + GROUPS.map(([g, c, col], gi) => dot(380, 52 + gi * 22, 5, col) + txt(392, 52 + gi * 22, `${g} (${c}) — sampled ${cnt[gi]}`, 11, INK, 'start')).join('') + panelCard(372, 150, 216, `population ${N}, sample ${n}`, rows, { size: 11.5 });
  },
};

export default M;
