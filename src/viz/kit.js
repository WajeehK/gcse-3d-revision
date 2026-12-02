// SVG drawing kit for note figures. Every helper returns an SVG string. Classes are styled in style.css (.fig …).
const f = (n) => +n.toFixed(1);
export const svg = (w, h, body, label = 'Diagram') => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
export const L = (x1, y1, x2, y2, c = 'ink') => `<line class="${c}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
export const P = (d, c = 'ink') => `<path class="${c}" d="${d}"/>`;
export const R = (x, y, w, h, c = 'ink', rx = 0) => `<rect class="${c}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}"/>`;
export const C = (cx, cy, r, c = 'ink') => `<circle class="${c}" cx="${f(cx)}" cy="${f(cy)}" r="${r}"/>`;
export const E = (cx, cy, rx, ry, c = 'ink') => `<ellipse class="${c}" cx="${f(cx)}" cy="${f(cy)}" rx="${rx}" ry="${ry}"/>`;
export const T = (x, y, s, c = '', a = 'middle') => `<text class="${c}" x="${f(x)}" y="${f(y)}" text-anchor="${a}" dominant-baseline="middle">${s}</text>`;
export const poly = (pts, c = 'ink') => `<polygon class="${c}" points="${pts.map((p) => p.map(f).join(',')).join(' ')}"/>`;
export const pl = (pts, c = 'ink') => `<polyline class="${c}" points="${pts.map((p) => p.map(f).join(',')).join(' ')}"/>`;
export const g = (tr, body) => `<g transform="${tr}">${body}</g>`;
/** Arrow from (x1,y1) to (x2,y2) with a filled head. c: 'ink' | 'acc' | 'blue' | 'green' */
export function arrow(x1, y1, x2, y2, c = 'ink', hs = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - hs * Math.cos(a), by = y2 - hs * Math.sin(a);
  const fill = { ink: 'inkf', acc: 'accf', blue: 'bluef', green: 'greenf', thin: 'inkf' }[c] || 'inkf';
  return L(x1, y1, bx, by, c) + poly([[x2, y2], [bx + hs * 0.45 * Math.sin(a), by - hs * 0.45 * Math.cos(a)], [bx - hs * 0.45 * Math.sin(a), by + hs * 0.45 * Math.cos(a)]], fill);
}
/** Leader-line label: points at (x,y), text at (tx,ty). */
export const lab = (x, y, tx, ty, s, c = 'sm') => L(x, y, tx + (tx > x ? -4 : 4), ty, 'thin') + C(x, y, 2.2, 'inkf') + T(tx, ty, s, c, tx > x ? 'start' : 'end');
/** Axes with a data→pixel map. o = { x, y, w, h, x0, x1, y0, y1, xl, yl, xt:[[v,'lbl']], yt:[[v,'lbl']], origin } */
export function axes(o) {
  const { x, y, w, h, x0 = 0, x1 = 1, y0 = 0, y1 = 1 } = o;
  const X = (v) => x + ((v - x0) / (x1 - x0)) * w, Y = (v) => y + h - ((v - y0) / (y1 - y0)) * h;
  const ax = y0 < 0 && y1 > 0 ? Y(0) : y + h, ay = x0 < 0 && x1 > 0 ? X(0) : x;
  let s = arrow(ay, y + h, ay, y - 10, 'ink', 8) + arrow(x, ax, x + w + 10, ax, 'ink', 8);
  if (o.xl) s += T(x + w + 6, ax + 20, o.xl, 'sm', 'end');
  if (o.yl) s += T(ay + 8, y - 12, o.yl, 'sm', 'start');
  (o.xt || []).forEach(([v, l]) => { s += L(X(v), ax, X(v), ax + 5, 'thin') + T(X(v), ax + 16, l, 'mono'); });
  (o.yt || []).forEach(([v, l]) => { s += L(ay - 5, Y(v), ay, Y(v), 'thin') + T(ay - 9, Y(v), l, 'mono', 'end'); });
  if (o.origin !== false && !(y0 < 0) && !(x0 < 0)) s += T(x - 9, y + h + 12, '0', 'mono', 'end');
  return { s, X, Y };
}
export function curve(fn, a, b, m, c = 'acc', n = 80) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const v = a + ((b - a) * i) / n, yv = fn(v); if (Number.isFinite(yv)) pts.push([m.X(v), m.Y(yv)]); }
  return pl(pts, c);
}
export const dataLine = (pts, m, c = 'acc') => pl(pts.map(([a, b]) => [m.X(a), m.Y(b)]), c);
/** Sine wave from x over length, amplitude A, wavelength wl (px). */
export function wave(x, y, len, A, wl, c = 'acc', phase = 0) {
  const pts = []; for (let i = 0; i <= len; i += 2) pts.push([x + i, y - A * Math.sin((2 * Math.PI * i) / wl + phase)]);
  return pl(pts, c);
}

/* ── circuit symbols (centred at 0,0, horizontal; use at(x,y,rot, sym)) ── */
export const at = (x, y, rot, s) => g(`translate(${f(x)} ${f(y)}) rotate(${rot})`, s);
const mask = (w, h) => R(-w / 2, -h / 2, w, h, 'paper');
export const SYM = {
  resistor: (l = '') => mask(44, 18) + R(-20, -8, 40, 16) + (l ? T(0, -20, l, 'sm') : ''),
  varres: () => SYM.resistor() + arrow(-18, 14, 18, -16, 'ink', 7),
  lamp: () => mask(26, 26) + C(0, 0, 11, 'paper') + C(0, 0, 11) + L(-7.8, -7.8, 7.8, 7.8) + L(-7.8, 7.8, 7.8, -7.8),
  cell: () => mask(20, 34) + L(-5, -15, -5, 15) + L(5, -8, 5, 8, 'ink') + `<line class="ink" x1="5" y1="-8" x2="5" y2="8" style="stroke-width:4"/>`,
  battery: () => mask(40, 34) + [-15, 5].map((d) => L(d, -15, d, 15) + `<line class="ink" x1="${d + 10}" y1="-8" x2="${d + 10}" y2="8" style="stroke-width:4"/>`).join('') + L(-5, 0, 5, 0, 'dash'),
  meter: (ch) => mask(30, 30) + C(0, 0, 13, 'paper') + C(0, 0, 13) + T(0, 1, ch, ''),
  switch: (closed = false) => mask(40, 24) + C(-14, 0, 2.6, 'inkf') + C(14, 0, 2.6, 'inkf') + L(-14, 0, closed ? 14 : 12, closed ? 0 : -12),
  diode: () => mask(30, 26) + poly([[-9, -10], [-9, 10], [8, 0]], 'paper') + poly([[-9, -10], [-9, 10], [8, 0]]) + L(9, -10, 9, 10),
  ldr: () => SYM.resistor() + C(0, 0, 17) + arrow(-26, -30, -12, -18, 'ink', 6) + arrow(-14, -34, 0, -22, 'ink', 6),
  thermistor: () => SYM.resistor() + pl([[-20, 14], [-14, 14], [18, -14]]),
  fuse: () => mask(40, 18) + R(-18, -7, 36, 14) + L(-24, 0, 24, 0),
  led: () => SYM.diode() + arrow(2, -12, 14, -26, 'ink', 6) + arrow(10, -10, 22, -24, 'ink', 6),
};
/** Rectangular circuit loop: corners (x1,y1)-(x2,y2) + list of [x, y, rot, svg] placed on it. */
export const loop = (x1, y1, x2, y2, parts = []) => R(x1, y1, x2 - x1, y2 - y1, 'ink', 4) + parts.map(([x, y, r, s]) => at(x, y, r, s)).join('');

/* ── particles ── */
export function particles(x, y, w, h, state, r = 7, c = 'soft') {
  let s = '';
  const dot = (cx, cy) => C(cx, cy, r, c) + C(cx, cy, r, 'thin');
  if (state === 'solid') { const d = 2 * r + 1; for (let j = 0; y + r + j * d < y + h; j++) for (let i = 0; x + r + i * d < x + w; i++) s += dot(x + r + 1 + i * d, y + h - r - 1 - j * d); }
  else if (state === 'liquid') { const d = 2 * r + 2; let k = 0; for (let j = 0; j < Math.floor((h * 0.75) / d); j++) for (let i = 0; i < Math.floor(w / d); i++) { k++; if (k % 7 === 3) continue; s += dot(x + r + 2 + i * d + (j % 2) * 3 + ((k * 37) % 5) - 2, y + h - r - 2 - j * (d - 1) - ((k * 13) % 4)); } }
  else { const pts = [[.15, .2], [.55, .12], [.85, .3], [.3, .55], [.7, .62], [.12, .85], [.5, .88], [.88, .82], [.42, .35]]; pts.forEach(([a, b], i) => { s += dot(x + a * w, y + b * h); const ang = i * 2.1; s += arrow(x + a * w + Math.cos(ang) * (r + 2), y + b * h + Math.sin(ang) * (r + 2), x + a * w + Math.cos(ang) * (r + 16), y + b * h + Math.sin(ang) * (r + 16), 'thin', 5); }); }
  return s;
}

/* ── lab apparatus ── */
export const beaker = (x, y, w, h, lvl = 0.6, liq = 'water') => P(`M${x} ${y}v${h - 6}q0 6 6 6h${w - 12}q6 0 6-6v${-h}`, 'paper') + R(x + 2, y + h * (1 - lvl), w - 4, h * lvl - 2, liq, 4) + P(`M${x - 4} ${y}h4v${h - 6}q0 6 6 6h${w - 12}q6 0 6-6v${-h}h4`);
export function flask(x, y, w, h, lvl = 0.35, liq = 'water') {
  const n = w * 0.22, nh = h * 0.35, a = x + w / 2 - n / 2, b = x + w / 2 + n / 2;
  const out = `M${a} ${y}v${nh}L${x} ${y + h}h${w}L${b} ${y + nh}v${-nh}`;
  const yl = y + h * (1 - lvl), t = (yl - (y + nh)) / (h - nh), xl = a + t * (x - a), xr = b + t * (x + w - b);
  return P(out, 'paper') + P(`M${xl + 2} ${yl}L${x + 3} ${y + h - 2}h${w - 6}L${xr - 2} ${yl}z`, liq) + P(out);
}
export const tube = (x, y, w, h, lvl = 0.4, liq = 'water') => P(`M${x} ${y}v${h - w / 2}a${w / 2} ${w / 2} 0 0 0 ${w} 0v${-(h - w / 2)}`, 'paper') + P(`M${x + 2} ${y + h * (1 - lvl)}v${h * lvl - w / 2}a${w / 2 - 2} ${w / 2 - 2} 0 0 0 ${w - 4} 0v${-(h * lvl - w / 2)}z`, liq) + P(`M${x} ${y}v${h - w / 2}a${w / 2} ${w / 2} 0 0 0 ${w} 0v${-(h - w / 2)}`);
export const bunsen = (x, y, h = 70) => R(x - 22, y + h - 8, 44, 8, 'ink', 2) + R(x - 6, y + 10, 12, h - 18) + P(`M${x} ${y + 10}c-10-14-6-26 0-40c6 14 10 26 0 40z`, 'soft') + P(`M${x} ${y + 10}c-10-14-6-26 0-40c6 14 10 26 0 40z`, 'acc');
export const thermo = (x, y, h, lvl = 0.5) => R(x - 5, y, 10, h, 'paper', 5) + R(x - 5, y, 10, h, 'ink', 5) + C(x, y + h + 4, 8, 'accf') + R(x - 2, y + h * (1 - lvl), 4, h * lvl + 2, 'accf');
export const stand = (x, y, h) => R(x - 30, y + h, 60, 8, 'ink', 2) + L(x - 20, y + h, x - 20, y);

/* ── atoms ── */
export function atom(cx, cy, shells, sym = '', o = {}) {
  const r0 = o.r0 || 18, dr = o.dr || 18;
  let s = C(cx, cy, r0 - 4, 'soft') + C(cx, cy, r0 - 4, 'acc') + (sym ? T(cx, cy + 1, sym, 'acct') : '');
  shells.forEach((n, i) => {
    const r = r0 + dr * (i + 1); s += C(cx, cy, r, 'thin');
    for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (k * 2 * Math.PI) / n + (i % 2 ? 0.3 : 0); s += C(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.2, (o.mark && i === shells.length - 1 && k >= n - o.mark) ? 'accf' : 'inkf'); }
  });
  return s;
}
