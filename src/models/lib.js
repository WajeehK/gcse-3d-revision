export * from '../viz/kit.js';
import { L, R, C, T, P, pl, arrow, axes, curve } from '../viz/kit.js';
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const fx = (x, d = 2) => (Math.abs(x) >= 1e4 || (Math.abs(x) < 1e-2 && x !== 0) ? (+x).toExponential(d) : (+x).toFixed(d).replace(/\.?0+$/, (m) => (m.includes('.') ? '' : m)));
export const part = (k, body) => `<g data-part="${k}">${body}</g>`;
export const op = (o, body) => `<g opacity="${o.toFixed(2)}">${body}</g>`;
export const tr = (x, y, body, s = 1, r = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})${r ? ` rotate(${r.toFixed(1)})` : ''}${s !== 1 ? ` scale(${s})` : ''}">${body}</g>`;
export const card = (x, y, w, h) => R(x, y, w, h, 'paper', 10) + R(x, y, w, h, 'thin', 10);
export const fill = (x, y, w, h, color, rx = 3, o = 1) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" rx="${rx}" fill="${color}" opacity="${o}"/>`;
export const dot = (x, y, r, color, stroke = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"${stroke ? ` stroke="${stroke}" stroke-width="1.2"` : ''}/>`;
export const txt = (x, y, s, size = 13, color = 'var(--ink)', a = 'middle', w = 500) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" dominant-baseline="middle" style="font:${w} ${size}px var(--sans);fill:${color}">${s}</text>`;
export const line = (x1, y1, x2, y2, color = 'var(--ink)', w = 2, dash = '') => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (d, color = 'var(--ink)', w = 2, fillc = 'none', extra = '') => `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="${fillc}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const ACC = 'var(--accent)', INK = 'var(--ink)', INK2 = 'var(--ink-2)', INK3 = 'var(--ink-3)', SOFT = 'var(--accent-soft)';
export const COL = { blue: '#2f5bff', red: '#e5484d', green: '#0f9d74', orange: '#ff8a3d', purple: '#6a4fc9', yellow: '#f2b705', grey: '#9aa1ad', brown: '#8a5a2b', pink: '#c2417f', teal: '#14a3b8', water: '#dbe8ff' };

/** Graph card. o: {x,y,w,h,x0,x1,y0,y1,xl,yl,xt,yt,fns:[[fn,cls]],pts:[[x,y]],lines:[[pts,cls]],title} */
export function plot(o) {
  const pad = { l: 40, r: 16, t: o.title ? 44 : 20, b: 30 };
  const m = axes({ x: o.x + pad.l, y: o.y + pad.t, w: o.w - pad.l - pad.r, h: o.h - pad.t - pad.b, x0: o.x0 ?? 0, x1: o.x1, y0: o.y0 ?? 0, y1: o.y1, xl: o.xl, yl: o.yl, xt: o.xt, yt: o.yt, origin: o.origin });
  let s = card(o.x, o.y, o.w, o.h) + (o.title ? T(o.x + 12, o.y + 14, o.title, 'mono', 'start') : '') + m.s;
  for (const [ps, c] of o.lines || []) s += pl(ps.map(([a, b]) => [m.X(a), m.Y(clamp(b, o.y0 ?? 0, o.y1))]), c || 'acc');
  for (const [fn, c, a, b] of o.fns || []) s += curve((x) => clamp(fn(x), (o.y0 ?? 0) - 1e-9, o.y1 + 1e-9), a ?? o.x0 ?? 0, b ?? o.x1, m, c || 'acc', 120);
  for (const [a, b, c] of o.pts || []) { const X = m.X(a), Y = m.Y(clamp(b, o.y0 ?? 0, o.y1)); s += L(X, Y, X, m.Y(Math.max(0, o.y0 ?? 0)), 'dash') + L(X, Y, m.X(Math.max(0, o.x0 ?? 0)), Y, 'dash') + C(X, Y, 5.5, c || 'accf') + C(X, Y, 5.5, 'thin'); }
  return { s, m };
}

/** Moving dots along a closed or open polyline (current, flow). */
export function flowDots(pts, t, speed, spacing = 34, r = 3.5, color = ACC) {
  const seg = []; let len = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([len, l, pts[i - 1], pts[i]]); len += l; }
  let s = ''; const off = ((t * speed) % spacing + spacing) % spacing;
  for (let d = off; d < len; d += spacing) { const sg = seg.find(([a, l]) => d >= a && d <= a + l) || seg[seg.length - 1]; const k = (d - sg[0]) / sg[1]; s += dot(lerp(sg[2][0], sg[3][0], k), lerp(sg[2][1], sg[3][1], k), r, color); }
  return s;
}

/** Simple particle box. st holds state; mode 'solid'|'liquid'|'gas'; speed scale; returns circles. */
export function swarm(st, key, n, box, mode, speed, dt, o = {}) {
  const [x, y, w, h] = box, r = o.r || 7;
  let ps = st[key];
  if (!ps || ps.length !== n) {
    const cols = Math.ceil(Math.sqrt(n * w / h));
    ps = st[key] = Array.from({ length: n }, (_, i) => { const a = i * 2.399; return { x: x + r + ((i % cols) + 0.5) * (w - 2 * r) / cols, y: y + h - r - (Math.floor(i / cols) + 0.5) * 2 * r * 1.05, vx: Math.cos(a), vy: Math.sin(a), hx: 0, hy: 0, c: o.color ? o.color(i) : null }; });
    const cols2 = Math.max(1, Math.floor(w / (2 * r + 1)));
    ps.forEach((p, i) => { p.hx = x + r + 1 + (i % cols2) * (2 * r + 1) + (o.lattice ? (Math.floor(i / cols2) % 2) * 0 : 0); p.hy = y + h - r - 1 - Math.floor(i / cols2) * (2 * r + 1); });
  }
  let hits = 0;
  for (const p of ps) {
    if (mode === 'solid') { p.x += (p.hx - p.x) * Math.min(1, dt * 8); p.y += (p.hy - p.y) * Math.min(1, dt * 8); p.jx = Math.sin(performance.now() / 60 + p.hx) * speed * 1.8; p.jy = Math.cos(performance.now() / 53 + p.hy) * speed * 1.8; continue; }
    p.jx = p.jy = 0;
    const sp = speed * 120 * (mode === 'liquid' ? 0.45 : 1);
    if (mode === 'liquid') { p.vy += dt * 3; p.vx += (Math.random() - 0.5) * dt * 6; p.vy += (Math.random() - 0.5) * dt * 6; }
    const m = Math.hypot(p.vx, p.vy) || 1; p.vx /= m; p.vy /= m;
    p.x += p.vx * sp * dt; p.y += p.vy * sp * dt;
    const top = mode === 'liquid' ? y + h - Math.ceil(n / Math.floor(w / (2 * r + 2))) * (2 * r) * 1.15 - r : y + r;
    if (p.x < x + r) { p.x = x + r; p.vx = Math.abs(p.vx); hits++; } if (p.x > x + w - r) { p.x = x + w - r; p.vx = -Math.abs(p.vx); hits++; }
    if (p.y < top) { p.y = top; p.vy = Math.abs(p.vy); hits++; } if (p.y > y + h - r) { p.y = y + h - r; p.vy = -Math.abs(p.vy); hits++; }
  }
  st[key + 'hits'] = (st[key + 'hits'] || 0) * 0.97 + hits;
  return ps.map((p) => dot(p.x + (p.jx || 0), p.y + (p.jy || 0), r, p.c || (o.fill || SOFT), o.stroke ?? 'var(--ink-2)')).join('');
}

/** Field lines from point poles [{x,y,q}] traced from seeds around positive poles. */
export function fieldLines(poles, box, o = {}) {
  const [bx, by, bw, bh] = box; let s = '';
  const E = (x, y) => { let ex = 0, ey = 0; for (const p of poles) { const dx = x - p.x, dy = y - p.y, d2 = dx * dx + dy * dy + 1; const k = p.q / (d2 * Math.sqrt(d2)); ex += k * dx; ey += k * dy; } return [ex, ey]; };
  const n = o.n || 12;
  for (const p of poles.filter((q) => q.q > 0)) for (let i = 0; i < n; i++) {
    const a = (i + 0.5) / n * Math.PI * 2; let x = p.x + Math.cos(a) * (o.r0 || 10), y = p.y + Math.sin(a) * (o.r0 || 10);
    const pts = [[x, y]];
    for (let k = 0; k < 600; k++) { const [ex, ey] = E(x, y), m = Math.hypot(ex, ey) || 1; x += ex / m * 4; y += ey / m * 4; pts.push([x, y]); if (x < bx || x > bx + bw || y < by || y > by + bh) break; if (poles.some((q) => q.q < 0 && Math.hypot(x - q.x, y - q.y) < 8)) break; }
    s += pl(pts, o.cls || 'thin');
    const mid = pts[Math.floor(pts.length * 0.45)], nx = pts[Math.floor(pts.length * 0.45) + 1];
    if (nx && pts.length > 12) s += arrow(mid[0], mid[1], nx[0] + (nx[0] - mid[0]) * 2, nx[1] + (nx[1] - mid[1]) * 2, 'thin', 7);
  }
  return s;
}
/** Seeded pseudo-random 0..1 */
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** Coordinate plane. P: {x0,x1,y0,y1,box:[x,y,w,h]}; o: {step, lab, noLabels}. Returns helpers in plane coords. */
export function grid(P, o = {}) {
  const [bx, by, bw, bh] = P.box;
  const X = (x) => bx + (x - P.x0) / (P.x1 - P.x0) * bw, Y = (y) => by + (P.y1 - y) / (P.y1 - P.y0) * bh;
  const st = o.step || 1, lab = o.lab || st * ((P.x1 - P.x0) / st > 16 ? 2 : 1), sy = o.ystep || st, laby = o.laby || (o.ystep ? sy : null) || sy * ((P.y1 - P.y0) / sy > 16 ? 2 : 1);
  let s = fill(bx, by, bw, bh, '#fbfaf6', 4) + `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="none" stroke="#d8d4c8"/>`;
  for (let x = Math.ceil(P.x0 / st) * st; x <= P.x1 + 1e-9; x += st) s += line(X(x), by, X(x), by + bh, Math.abs(x) < 1e-9 ? INK2 : '#e6e2d8', Math.abs(x) < 1e-9 ? 1.6 : 1);
  for (let y = Math.ceil(P.y0 / sy) * sy; y <= P.y1 + 1e-9; y += sy) s += line(bx, Y(y), bx + bw, Y(y), Math.abs(y) < 1e-9 ? INK2 : '#e6e2d8', Math.abs(y) < 1e-9 ? 1.6 : 1);
  if (!o.noLabels) {
    const ax = P.y0 <= 0 && P.y1 >= 0 ? Y(0) : by + bh, ay = P.x0 <= 0 && P.x1 >= 0 ? X(0) : bx;
    for (let x = Math.ceil(P.x0 / lab) * lab; x <= P.x1 + 1e-9; x += lab) if (Math.abs(x) > 1e-9) s += txt(X(x), Math.min(by + bh - 7, ax + 11), fx(x, 2), 10, INK3);
    for (let y = Math.ceil(P.y0 / laby) * laby; y <= P.y1 + 1e-9; y += laby) if (Math.abs(y) > 1e-9) s += txt(Math.max(bx + 8, ay - 6), Y(y), fx(y, 2), 10, INK3, 'end');
    s += txt(bx + bw - 6, Math.min(by + bh - 18, ax - 9), o.xl || 'x', 11, INK2, 'end', 600) + txt(Math.min(bx + bw - 10, ay + 9), by + 10, o.yl || 'y', 11, INK2, 'start', 600);
  }
  const inY = (y) => y >= P.y0 - 1e-6 && y <= P.y1 + 1e-6;
  const fn = (f, color = ACC, w = 2.6, a = P.x0, b = P.x1, n = 240) => {
    let d = '', pen = false, prev = null;
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); const ok = Number.isFinite(y) && inY(y) && !(prev !== null && Math.abs(y - prev) > (P.y1 - P.y0) * 0.8); d += ok ? `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}` : ''; pen = ok; prev = Number.isFinite(y) ? y : null; }
    return d ? path(d, color, w) : '';
  };
  const seg = (a, b, color = INK, w = 2, dash = '') => line(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), color, w, dash);
  const pt = (q, color = ACC, r = 5) => dot(X(q[0]), Y(q[1]), r, color, '#fff');
  const lbl = (q, s2, dx = 8, dy = -10, color = INK, a = 'start') => txt(X(q[0]) + dx, Y(q[1]) + dy, s2, 12, color, a, 600);
  const polyg = (qs, color = ACC, fillc = 'none', w = 2) => path('M' + qs.map((q) => `${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join('L') + 'Z', color, w, fillc);
  return { s, X, Y, fn, seg, pt, lbl, polyg };
}
/** Draggable handle (view coords). */
export const handle = (k, x, y, label = '', color = ACC) => `<g data-drag="${k}"><circle class="halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="${color}" stroke="#fff" stroke-width="2"/>${label ? txt(x + 12, y - 12, label, 13, INK, 'start', 700) : ''}</g>`;
/** Readout card with lines (strings may contain <tspan>). */
export function panelCard(x, y, w, title, rows, o = {}) {
  const h = o.h || 34 + rows.length * 21;
  return card(x, y, w, h) + (title ? `<text x="${x + 14}" y="${y + 20}" class="mono" dominant-baseline="middle">${title}</text>` : '') + rows.map((r, i) => txt(x + 14, y + (title ? 44 : 22) + i * 21, r, o.size || 13, i === (o.hi ?? -1) ? ACC : INK, 'start', i === (o.hi ?? -1) ? 700 : 500)).join('');
}
