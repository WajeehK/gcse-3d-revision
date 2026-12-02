// Geography interactive models
import { clamp, lerp, sm, fx, part, fill, dot, txt, line, path, ACC, INK, INK2, INK3, SOFT, COL, panelCard, grid, rnd, handle, flowDots } from './lib.js';
const M = {};
const box = (x, y, w, h, fillc = '#fff', stroke = 'var(--ink)', rx = 6, sw = 1.6) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" rx="${rx}" fill="${fillc}" stroke="${stroke}" stroke-width="${sw}"/>`;
const poly = (pts, fillc, stroke = 'none', sw = 1.5) => `<path d="M${pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}Z" fill="${fillc}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const arr = (x1, y1, x2, y2, c = INK, w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 8; return line(x1, y1, x2, y2, c, w) + poly([[x2, y2], [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)]], c); };
const interp = (xs, ys, x) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
const OCEAN = '#5b7fa8', CONT = '#b9a27c', MANT = '#f3d9b8', MAGMA = '#e8572a', SEA = '#cfe0f2', LAND = '#dfe8c9', SAND = '#ecd9a6';
const wrap = (s, n) => { const out = []; let cur = ''; s.split(' ').forEach((w) => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); out.push(cur); return out; };

// ───────── Hazards ─────────
const BOUND = { con: ['Constructive', 'plates move apart; magma rises to form new crust', 'Mid-Atlantic Ridge (Iceland)', 'shield volcanoes, small shallow earthquakes'], des: ['Destructive', 'denser oceanic plate subducts under continental plate', 'Nazca under South American plate (Andes)', 'explosive volcanoes, powerful earthquakes, trench'], col: ['Collision', 'two continental plates push together and buckle', 'Indian and Eurasian plates (Himalayas)', 'fold mountains, earthquakes, few volcanoes'], cons: ['Conservative', 'plates slide past each other; stress builds and is released', 'San Andreas Fault (California)', 'earthquakes, no volcanoes'] };
M['gg-tectonics'] = {
  title: 'Plate boundaries in cross-section', view: [600, 400], dur: 8,
  choose: [{ k: 'b', label: 'Boundary', opts: Object.entries(BOUND).map(([k, v]) => [k, v[0]]) }],
  draw: ({ v, u }) => {
    const b = v.b, sh = (u * 40) % 40; let s = '';
    const ticks = (x0, x1, y, dir) => { let t = ''; for (let x = x0 - 40 + (dir > 0 ? sh : 40 - sh); x < x1; x += 40) if (x > x0 + 4 && x < x1 - 4) t += line(x, y - 6, x, y + 6, 'rgba(255,255,255,.6)', 2); return t; };
    if (b === 'cons') {
      s += fill(40, 40, 520, 110, '#d9cfb8', 4) + fill(40, 150, 520, 110, '#cdbf9f', 4) + line(40, 150, 560, 150, BAD2, 3, '10 6');
      const off = u * 60;
      s += line(220 - off, 60, 220 - off, 150, INK, 4) + line(220 + off, 150, 220 + off, 240, INK, 4) + txt(220, 52, 'a road crossing the fault is offset', 11, INK2);
      s += arr(470, 100, 380, 100, INK, 3) + arr(130, 200, 220, 200, INK, 3) + txt(470, 84, 'Pacific plate', 12, INK, 'middle', 700) + txt(130, 230, 'North American plate', 12, INK, 'middle', 700);
      if ((u * 4) % 1 < 0.35) s += star(300, 150, 16);
      s += txt(300, 278, 'map view: the plates slide past each other in the same or different directions', 11.5, INK3);
    } else {
      s += fill(20, 240, 560, 120, MANT, 4);
      for (let i = 0; i < 2; i++) { const cx = 160 + i * 280, d = `M${cx - 110} 340 C ${cx - 110} 270, ${cx + 110} 270, ${cx + 110} 340`; s += path(d, '#d9a066', 1.4, 'none', 'stroke-dasharray="5 5"'); }
      s += txt(300, 350, 'mantle (convection currents)', 11, '#9a6a3a');
      if (b === 'con') {
        s += fill(20, 120, 560, 60, SEA, 0) + poly([[20, 180], [290, 180], [290, 240], [20, 240]], OCEAN) + poly([[310, 180], [580, 180], [580, 240], [310, 240]], OCEAN);
        s += poly([[290, 240], [310, 240], [306, 176], [300, 162], [294, 176]], MAGMA) + poly([[260, 180], [300, 160], [340, 180]], '#6b5a4a');
        s += ticks(20, 290, 210, -1) + ticks(310, 580, 210, 1) + arr(250, 110, 180, 110, INK, 3) + arr(350, 110, 420, 110, INK, 3);
        for (let i = 0; i < 4; i++) { const y = 330 - (((u * 3 + i / 4) % 1) * 140); s += dot(300 + Math.sin(i * 2 + u * 6) * 4, y, 4, MAGMA); }
        s += txt(150, 228, 'oceanic plate', 12, '#fff', 'middle', 700) + txt(450, 228, 'oceanic plate', 12, '#fff', 'middle', 700) + txt(300, 140, 'ridge', 11, INK, 'middle', 700);
      } else if (b === 'des') {
        s += fill(20, 120, 300, 60, SEA, 0) + poly([[20, 180], [300, 180], [440, 330], [400, 345], [280, 222], [20, 222]], OCEAN) + poly([[300, 130], [580, 130], [580, 250], [380, 250], [300, 180]], CONT) + poly([[420, 130], [450, 80], [480, 130]], '#6b5a4a');
        s += path('M402 250 C 420 210, 440 170, 450 86', MAGMA, 4);
        s += ticks(20, 280, 200, 1) + arr(120, 110, 200, 110, INK, 3) + arr(540, 110, 500, 110, INK, 3) + star(330, 205, 12) + txt(300, 190, 'trench', 10.5, INK, 'end', 700);
        s += txt(140, 204, 'oceanic (dense)', 12, '#fff', 'middle', 700) + txt(520, 200, 'continental', 12, INK, 'middle', 700) + txt(470, 70, 'composite volcano', 11, INK, 'start', 700) + txt(380, 320, 'subducting plate melts', 10.5, INK, 'end');
      } else {
        const up = 24 + 30 * u;
        s += poly([[20, 160], [300 - 20, 160], [300, 160 - up], [320, 160], [580, 160], [580, 250], [20, 250]], CONT) + path(`M240 160 Q 270 ${160 - up * 0.6} 300 ${160 - up} Q 330 ${160 - up * 0.6} 360 160`, '#8a6a42', 2) + path(`M250 190 Q 300 ${190 - up * 0.7} 350 190`, '#8a6a42', 2, 'none', 'stroke-dasharray="4 3"');
        s += ticks(20, 270, 210, 1) + ticks(330, 580, 210, -1) + arr(110, 110, 190, 110, INK, 3) + arr(490, 110, 410, 110, INK, 3) + star(300, 200, 12);
        s += txt(140, 230, 'continental (Indian)', 12, INK, 'middle', 700) + txt(460, 230, 'continental (Eurasian)', 12, INK, 'middle', 700) + txt(300, 160 - up - 14, 'fold mountains', 11, INK, 'middle', 700);
      }
    }
    const [n, how, ex, feat] = BOUND[b];
    return s + panelCard(20, b === 'cons' ? 296 : 14, 560, '', [`${n}: ${how}`], { size: 12.5, h: 34 }) + (b === 'cons' ? '' : '') + txt(20, 382, `example: ${ex} · ${feat}`, 11.5, INK2, 'start', 600);
  },
};
const BAD2 = '#e5484d';
function star(x, y, r) { let d = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } return `<path d="${d}Z" fill="#f2b705" stroke="${INK}" stroke-width="1.2"/>`; }

M['gg-eq-volcano'] = {
  title: 'Earthquake shaking: magnitude, depth and distance', view: [600, 400], dur: 6,
  choose: [{ k: 'd', label: 'Country', opts: [['hic', 'Higher-income (strict building codes)'], ['lic', 'Lower-income (weak buildings)']] }],
  sliders: [{ k: 'm', label: 'Magnitude', min: 4, max: 9, step: 0.1, v: 7 }, { k: 'h', label: 'Focus depth', min: 5, max: 100, step: 5, v: 10, unit: ' km' }],
  draw: ({ v, u }) => {
    const I = (R) => 1.5 * v.m + 3 - 3.5 * Math.log10(Math.max(R, 1)), radius = (Iv) => { const R = Math.pow(10, (1.5 * v.m + 3 - Iv) / 3.5); return R > v.h ? Math.sqrt(R * R - v.h * v.h) : 0; };
    const cx = 190, cy = 200, kpx = 0.45;
    let s = `<clipPath id="eqc"><rect x="20" y="20" width="340" height="360" rx="8"/></clipPath>` + fill(20, 20, 340, 360, '#eef1e4', 8);
    const bands = [[9, '#b3261e'], [7, '#e5484d'], [5, '#ff8a3d'], [3, '#f2d36b']];
    let g = '';
    [...bands].reverse().forEach(([iv, c]) => { const r = radius(iv) * kpx; if (r > 0) g += `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${c}" fill-opacity=".55"/>`; });
    const wave = ((u * 3) % 1) * 170; g += `<circle cx="${cx}" cy="${cy}" r="${wave.toFixed(1)}" fill="none" stroke="${INK}" stroke-opacity="${(1 - wave / 170).toFixed(2)}" stroke-width="1.5"/>`;
    s += `<g clip-path="url(#eqc)">${g}</g>` + star(cx, cy, 10) + txt(cx, cy + 22, 'epicentre', 11, INK, 'middle', 700);
    s += line(40, 360, 40 + 100 * kpx, 360, INK, 2) + txt(40 + 50 * kpx, 350, '100 km', 10, INK2);
    const I0 = I(v.h), lic = v.d === 'lic';
    const dmg = I0 >= 9 ? (lic ? 'widespread collapse of buildings' : 'serious damage, some collapses') : I0 >= 7 ? (lic ? 'many weak buildings collapse' : 'moderate damage; most buildings stand') : I0 >= 5 ? (lic ? 'cracks; some weak buildings damaged' : 'felt by all; little damage') : 'felt by some; no damage';
    const E = Math.pow(31.6, v.m - 5);
    s += panelCard(376, 20, 210, 'at the epicentre', [`intensity about ${Math.round(clamp(I0, 1, 12))} (of 12)`, ...wrap(dmg, 28)], { hi: 1, size: 12 });
    s += panelCard(376, 150, 210, 'magnitude scale', [`energy ≈ ${E >= 1000 ? E.toExponential(1) : fx(E, 1)} × a magnitude 5`, '+1 magnitude: 10× shaking,', 'about 32× more energy'], { size: 11.5 });
    [[9, 'IX+ violent'], [7, 'VII–VIII severe'], [5, 'V–VI strong'], [3, 'III–IV light']].forEach(([iv, l], i) => (s += fill(380, 262 + i * 20, 14, 14, bands[i][1], 3, 0.7) + txt(402, 269 + i * 20, l, 11, INK2, 'start')));
    return s + txt(480, 360, 'deeper focus: weaker shaking at the surface', 10.5, INK3) + txt(480, 376, 'a simplified intensity model', 10.5, INK3);
  },
};

M['gg-storms'] = {
  title: 'Tropical storm formation', view: [600, 400], dur: 8,
  sliders: [{ k: 't', label: 'Sea surface temperature', min: 20, max: 32, step: 0.5, v: 28, unit: ' °C' }, { k: 'l', label: 'Latitude', min: 0, max: 35, step: 1, v: 15, unit: '°' }],
  draw: ({ v, u }) => {
    const warm = v.t >= 26.5, cor = v.l >= 5, notTooFar = v.l <= 30, ok = warm && cor && notTooFar, power = ok ? clamp((v.t - 26) / 5) : 0;
    const wind = ok ? Math.round(120 + power * 160) : 0, cat = wind >= 252 ? 5 : wind >= 209 ? 4 : wind >= 178 ? 3 : wind >= 154 ? 2 : wind >= 119 ? 1 : 0;
    const seaY = 300;
    let s = fill(20, 20, 560, seaY - 20, '#eaf1f8', 6) + fill(20, seaY, 560, 60, v.t >= 26.5 ? '#6fa3d1' : '#9fbad3', 0) + txt(36, seaY + 30, `ocean ${v.t} °C`, 12, '#fff', 'start', 700);
    if (ok) {
      const h = 110 + power * 80;
      for (const sgn of [-1, 1]) {
        s += path(`M${300 + sgn * 40} ${seaY} C ${300 + sgn * 46} ${seaY - h * 0.6}, ${300 + sgn * 70} ${seaY - h}, ${300 + sgn * 120} ${seaY - h - 10} C ${300 + sgn * 160} ${seaY - h + 20}, ${300 + sgn * 150} ${seaY - h * 0.5}, ${300 + sgn * 100} ${seaY - h * 0.4} Z`, '#9aa1ad', 1.2, '#e3e6eb');
        for (let i = 0; i < 3; i++) s += path(`M${300 + sgn * (170 + i * 70)} ${seaY - 30 - i * 6} c ${sgn * 18} -26 ${sgn * 44} -26 ${sgn * 58} 0 Z`, '#b6bcc6', 1, '#eef0f3');
        for (let i = 0; i < 3; i++) { const q = (u * 2 + i / 3) % 1; s += dot(300 + sgn * (260 - q * 200), seaY - 10, 4, ACC); }
        s += flowDots([[300 + sgn * 46, seaY - 6], [300 + sgn * 52, seaY - h * 0.6], [300 + sgn * 90, seaY - h]], u * 10, 30, 22, 3.5, COL.orange);
      }
      s += flowDots([[300, seaY - h], [300, seaY - 20]], u * 10, 16, 26, 3, '#2f5bff');
      s += txt(300, seaY - h - 24, 'eye: calm, sinking air', 11.5, INK, 'middle', 700) + txt(300 - 126, seaY - h + 4, 'eyewall: strongest winds', 11, INK, 'end', 700) + txt(480, seaY - 50, 'rainbands', 11, INK2) + txt(300, seaY - 14, '', 1);
    } else s += path(`M200 200 c 20 -30 60 -30 80 0 Z`, '#b6bcc6', 1, '#eef0f3') + path(`M330 220 c 16 -24 46 -24 60 0 Z`, '#b6bcc6', 1, '#eef0f3') + txt(300, 150, 'no storm: only scattered clouds', 13, INK3, 'middle', 700);
    const tick = (b) => (b ? '✓' : '✗');
    return s + panelCard(370, 30, 210, 'conditions', [`${tick(warm)} sea at least 26.5 °C`, `${tick(cor)} 5° or more from the Equator`, `${tick(notTooFar)} within about 30°`, ok ? `category ${cat}: winds about ${wind} km/h` : 'a tropical storm cannot form'], { hi: 3, size: 11.5 }) + txt(300, 380, 'warm moist air rises, condenses and releases heat · in the northern hemisphere it spins anticlockwise', 10.5, INK3);
  },
};

M['gg-climate'] = {
  title: 'The enhanced greenhouse effect', view: [600, 400], dur: 6,
  sliders: [{ k: 'c', label: 'CO₂ concentration', min: 280, max: 840, step: 10, v: 420, unit: ' ppm' }],
  draw: ({ v, u }) => {
    const back = clamp(0.35 + 0.35 * Math.log2(v.c / 280) / 1.6, 0, 0.9), dT = 3 * Math.log2(v.c / 280);
    let s = fill(20, 20, 560, 300, '#eef3fa', 8) + fill(20, 300, 560, 60, '#c8d6a8', 0) + fill(20, 110, 560, 50, `rgba(160,160,170,${(0.12 + back * 0.4).toFixed(2)})`, 0) + txt(570, 135, 'greenhouse gases', 11, INK2, 'end', 700);
    s += dot(60, 50, 22, '#f2b705') + txt(60, 86, 'Sun', 11, INK2);
    for (let i = 0; i < 3; i++) { const x = 90 + i * 34; s += arr(x, 60, x + 70, 296, '#f2b705', 3); }
    s += txt(150, 240, 'sunlight', 11, '#a67c00', 'end', 700) + txt(150, 254, '(short-wave)', 10, '#a67c00', 'end');
    const N = 6;
    for (let i = 0; i < N; i++) {
      const x = 230 + i * 26, q = (u * 1.5 + i / N) % 1, trapped = i < Math.round(back * N);
      s += line(x, 300, x, 118, '#e5484d', 1.2, '3 4');
      if (!trapped) s += arr(x, 300, x, 40, '#e5484d', 2.2) + (q < 0.95 ? dot(x, 300 - q * 260, 4, '#e5484d') : '');
      else { const y = q < 0.5 ? 300 - q * 2 * 170 : 130 + (q - 0.5) * 2 * 170; s += path(`M${x} 300 L${x} 132 L${x + 12} 300`, '#e5484d', 2.2) + dot(q < 0.5 ? x : x + (q - 0.5) * 2 * 12, y, 4, '#b3261e'); }
    }
    s += txt(295, 30, 'heat escaping', 11, '#e5484d', 'middle', 700) + txt(300, 318, 'infrared (long-wave) from the surface', 11, '#b3261e', 'middle', 700);
    return s + panelCard(396, 168, 190, `CO₂ ${v.c} ppm`, [`${Math.round(back * N)} of ${N} heat rays trapped`, `long-term warming ≈ ${dT >= 0 ? '+' : ''}${fx(dT, 1)} °C`, v.c <= 290 ? 'pre-industrial (about 280)' : v.c >= 410 && v.c <= 430 ? 'about today\u2019s level' : v.c > 430 ? 'above today\u2019s level' : 'between 1800s and today'], { hi: 1, size: 12 }) + txt(300, 380, 'estimate uses about 3 °C per doubling of CO₂ (IPCC best estimate); observed warming so far is about 1.2 °C', 10.5, INK3);
  },
};

// ───────── Rivers & coasts ─────────
M['gg-rivers'] = {
  title: 'Source to mouth: the long profile', view: [600, 400], dur: 6,
  sliders: [{ k: 'x', label: 'Position along the river', min: 0, max: 1, step: 0.01, v: 0.15, fmt: (x) => (x < 0.33 ? 'upper course' : x < 0.66 ? 'middle course' : 'lower course') }],
  draw: ({ v }) => {
    const X = (q) => 40 + q * 520, H = (q) => 40 + 150 * (1 - Math.pow(1 - q, 2.4)) * 1, x = v.x;
    let d = ''; for (let i = 0; i <= 60; i++) { const q = i / 60; d += (i ? 'L' : 'M') + X(q).toFixed(1) + ' ' + H(q).toFixed(1); }
    let s = path(d + `L${X(1)} 200 L${X(0)} 200 Z`, 'none', 0, '#e9e2cf') + path(d, ACC, 3) + txt(X(0), 30, 'source', 11, INK2, 'start', 700) + txt(X(1), 180, 'mouth', 11, INK2, 'end', 700) + line(X(x), 26, X(x), 200, INK, 1.2, '4 3') + dot(X(x), H(x), 6, ACC, '#fff');
    ['upper', 'middle', 'lower'].forEach((n, i) => (s += txt(X(i / 3 + 1 / 6), 214, n, 11, INK3, 'middle', 700)));
    const cx = 160, base = 360, w = 20 + x * 110, dep = 8 + x * 22, valley = lerp(60, 140, x), vh = lerp(110, 30, x), flood = x * 110;
    s += poly([[cx - valley - flood, base - vh], [cx - w / 2 - flood, base - dep * 0.2], [cx - w / 2, base - 4], [cx + w / 2, base - 4], [cx + w / 2 + flood, base - dep * 0.2], [cx + valley + flood, base - vh], [cx + valley + flood, base + 10], [cx - valley - flood, base + 10]], '#d9cfb8', '#8a7a5a');
    s += path(`M${cx - w / 2} ${base - 4} Q ${cx} ${base - 4 + dep} ${cx + w / 2} ${base - 4} Z`, '#2f5bff', 1, '#9fc1ea') + txt(cx, 234, 'cross-section', 11, INK2, 'middle', 700);
    const B = [['discharge', x], ['width', x], ['depth', x], ['velocity', 0.2 + x * 0.6], ['gradient', 1 - x], ['sediment size', 1 - x * 0.85]];
    B.forEach(([n, q], i) => (s += txt(320, 244 + i * 22, n, 11, INK2, 'start') + fill(420, 236 + i * 22, 100 * q, 14, i < 4 ? ACC : COL.orange, 3) + box(420, 236 + i * 22, 100, 14, 'none', '#d8d3c6', 3, 1)));
    const lf = x < 0.33 ? 'V-shaped valley, interlocking spurs, waterfalls, gorges' : x < 0.66 ? 'meanders, river cliffs, slip-off slopes, ox-bow lakes' : 'wide floodplain, levees, meanders, estuary';
    return s + wrap('landforms: ' + lf, 44).map((l, i) => txt(320, 378 + i * 15 - 8, l, 11, INK, 'start', 600)).join('') + txt(530, 252, 'increase', 10, ACC, 'start', 700) + txt(530, 342, 'decrease', 10, COL.orange, 'start', 700);
  },
};

M['gg-floods'] = {
  title: 'Storm hydrograph', view: [600, 400], dur: 6,
  choose: [{ k: 'b', label: 'Basin', opts: [['steep', 'Steep, small'], ['gentle', 'Gentle, large']] }, { k: 'g', label: 'Ground', opts: [['dry', 'Dry soil'], ['sat', 'Saturated soil']] }],
  sliders: [{ k: 'r', label: 'Total rainfall', min: 10, max: 80, step: 5, v: 40, unit: ' mm' }, { k: 'w', label: 'Urban area', min: 0, max: 80, step: 5, v: 10, unit: '%' }],
  draw: ({ v }) => {
    const urb = v.w / 100, c = clamp(0.25 + 0.5 * urb + (v.g === 'sat' ? 0.25 : 0), 0, 0.9), lag = Math.max(3, (v.b === 'steep' ? 8 : 16) * (1 - 0.5 * urb) * (v.g === 'sat' ? 0.85 : 1));
    const tr = 5, tp = tr + lag, base = 5, peak = base + v.r * c * 2.2 * Math.sqrt(10 / lag);
    const Q = (t) => (t <= 1 ? base : base + (peak - base) * Math.pow((t - 1) / (tp - 1), 3) * Math.exp(3 * (1 - (t - 1) / (tp - 1))));
    const y1 = Math.max(100, Math.ceil(peak / 20) * 20 + 20);
    const G = grid({ x0: 0, x1: 48, y0: 0, y1, box: [50, 30, 360, 320] }, { step: 4, lab: 8, ystep: y1 / 10, laby: y1 / 5, xl: 'hours', yl: 'm³/s' });
    let s = G.s;
    const rain = [0.05, 0.12, 0.2, 0.26, 0.2, 0.12, 0.05], rs = 260 / 40;
    rain.forEach((f, i) => (s += fill(G.X(2 + i) + 0.5, 30, G.X(1) - G.X(0) - 1, f * v.r * 4, '#2f5bff', 1, 0.6)));
    s += G.seg([0, 40], [48, 40], BAD2, 1.6, '6 4') + G.lbl([48, 40], 'bankfull', -4, -8, BAD2, 'end');
    s += G.fn(Q, ACC, 3, 0, 48) + G.seg([tr, 0], [tr, y1], '#2f5bff', 1.2, '3 3') + G.seg([tp, 0], [tp, peak], INK, 1.2, '3 3') + G.pt([tp, peak], INK, 5);
    s += path(`M${G.X(tr)} ${G.Y(y1 * 0.62)} H${G.X(tp)}`, INK, 2) + txt((G.X(tr) + G.X(tp)) / 2, G.Y(y1 * 0.62) - 10, `lag ${fx(lag, 1)} h`, 11, INK, 'middle', 700);
    const flood = peak > 40;
    return s + panelCard(424, 30, 166, 'hydrograph', [`peak ${fx(peak, 0)} m³/s`, `lag time ${fx(lag, 1)} hours`, `runoff ${Math.round(c * 100)}% of rain`, flood ? 'river floods!' : 'stays in channel'], { hi: 3, size: 12 }) + txt(507, 200, 'rain (bars)', 11, '#2f5bff', 'middle', 700) + txt(507, 220, flood ? 'flashy hydrograph' : '', 11, BAD2, 'middle', 700) + txt(230, 385, 'urban surfaces, steep slopes and saturated ground: shorter lag time, higher peak', 11, INK3);
  },
};

M['gg-coasts'] = {
  title: 'Longshore drift and groynes', view: [600, 400], dur: 10,
  choose: [{ k: 'w', label: 'Waves', opts: [['con', 'Constructive'], ['des', 'Destructive']] }, { k: 'g', label: 'Defence', opts: [['none', 'No groynes'], ['gro', 'Groynes']] }],
  sliders: [{ k: 'a', label: 'Wave angle (prevailing wind)', min: 20, max: 70, step: 5, v: 45, unit: '°' }],
  draw: ({ v, u }) => {
    const top = 70, beachTop = 140, beachBot = 250, con = v.w === 'con', gro = v.g === 'gro';
    let s = fill(20, 20, 560, beachTop - 20, LAND, 0) + fill(20, beachTop, 560, beachBot - beachTop, SAND, 0) + fill(20, beachBot, 560, 130, SEA, 0) + txt(40, 44, 'land', 11, INK2, 'start', 700) + txt(40, 360, 'sea', 11, '#3d6a99', 'start', 700);
    const gx = [170, 330, 490];
    if (gro) gx.forEach((x) => (s += poly([[x - 60, beachBot], [x, beachBot], [x, beachTop + 30]], '#e2c98a') + fill(x - 3, beachTop + 4, 6, beachBot - beachTop + 40, '#6b4f2a', 2)));
    const ang = (v.a * Math.PI) / 180, swash = con ? 90 : 60, back = con ? 60 : 90, step = Math.sin(ang) * swash * 0.9;
    for (let k = 0; k < 6; k++) { const x = 60 + k * 100 + ((u * 120) % 100); s += path(`M${x - 40} ${beachBot + 70} l ${Math.tan(ang) * 40} -40`, '#3d6a99', 2); }
    s += arr(520, 330, 520 + Math.sin(ang) * 40, 330 - Math.cos(ang) * 40, '#3d6a99', 2.5) + txt(540, 350, 'wind', 10.5, '#3d6a99', 'middle', 700);
    const cyc = u * 9, n = Math.floor(cyc), f = cyc - n, low = beachBot - 10, high = beachBot - 10 - Math.cos(ang) * swash * 0.9;
    const xs = [60]; for (let i = 0; i <= n; i++) { let nx = xs[i] + step; if (gro) { const g = gx.find((g2) => xs[i] < g2 - 8 && nx >= g2 - 8); if (g) nx = g - 8; } xs.push(Math.min(nx, 570)); }
    let trail = `M${xs[0]} ${low}`; for (let i = 0; i < n; i++) trail += `L${xs[i + 1].toFixed(1)} ${high.toFixed(1)}L${xs[i + 1].toFixed(1)} ${low}`;
    const cur = f < 0.5 ? [lerp(xs[n], xs[n + 1], f * 2), lerp(low, high, f * 2)] : [xs[n + 1], lerp(high, low, f * 2 - 1)];
    trail += `L${cur[0].toFixed(1)} ${cur[1].toFixed(1)}`;
    s += path(trail, '#8a5a2b', 1.6, 'none', 'stroke-dasharray="4 3"') + dot(cur[0], cur[1], 7, '#8a5a2b', '#fff');
    s += txt(300, 112, 'swash: up the beach at the angle of the waves · backwash: straight down (gravity)', 11, INK, 'middle', 600);
    return s + panelCard(20, 264, 300, con ? 'constructive waves' : 'destructive waves', con ? ['strong swash, weak backwash', 'deposit sediment: beach builds up'] : ['weak swash, strong backwash', 'erode and drag sediment out to sea'], { hi: 0, size: 12 }) + (gro ? txt(450, 290, 'groynes trap sand on the', 11, INK, 'middle', 600) + txt(450, 306, 'updrift side; beaches further', 11, INK, 'middle', 600) + txt(450, 322, 'along are starved of sediment', 11, INK, 'middle', 600) : '');
  },
};

const CORRIE = [['Snow collects', 'snow gathers in a north-facing hollow, sheltered from the Sun'], ['Snow becomes ice', 'layers compact into firn and then glacier ice'], ['Ice erodes the hollow', 'rotational slip: plucking steepens the back wall, abrasion deepens the floor'], ['Ice melts: a tarn', 'a lake fills the armchair-shaped hollow behind the rock lip']];
M['gg-glacial'] = {
  title: 'How a corrie forms', view: [600, 400],
  steps: CORRIE.map(([l]) => ({ label: l, short: l.split(' ')[0], d: 3 })),
  draw: ({ step, p }) => {
    const deep = step < 2 ? 0 : step === 2 ? p : 1;
    const hollow = (k) => `M20 120 L150 70 L230 ${110 + k * 20} Q 260 ${220 + k * 70} 330 ${230 + k * 40} Q 380 ${238 + k * 20} 400 ${215 - k * 5} L 440 ${222} L580 300 L580 380 L20 380 Z`;
    let s = fill(20, 20, 560, 360, '#eef3fa', 8) + path(hollow(deep), '#6b5a4a', 2, '#cdbf9f');
    if (step === 0) s += path(`M240 ${180} Q 300 ${255} 390 ${222} L 380 210 Q 300 230 250 175 Z`, '#9aa1ad', 1.2, '#fff') + [0, 1, 2, 3, 4].map((i) => dot(250 + i * 30, 60 + ((p * 120 + i * 30) % 110), 3, '#9aa6bf')).join('');
    if (step === 1) s += path(`M236 150 Q 300 ${250} 395 ${220} L 380 190 Q 300 200 245 140 Z`, '#7fa6cf', 1.2, '#cfe0f2') + txt(310, 196, 'firn → ice', 12, '#3d6a99', 'middle', 700);
    if (step === 2) { const k = deep; s += path(`M236 ${130 + k * 10} Q 300 ${250 + k * 60} 400 ${215 - k * 5} L 400 195 Q 300 ${195 + k * 20} 245 ${120 + k * 10} Z`, '#7fa6cf', 1.2, '#cfe0f2'); const a = p * Math.PI * 2; s += path(`M${300 + Math.cos(a) * 34} ${220 + k * 30 + Math.sin(a) * 18} A 34 18 0 1 1 ${300 + Math.cos(a + 0.01) * 34} ${220 + k * 30 + Math.sin(a + 0.01) * 18}`, INK, 1.4, 'none', 'stroke-dasharray="5 4"') + txt(150, 150, 'plucking', 12, INK, 'middle', 700) + arr(180, 150, 228, 150, INK, 1.5) + txt(300, 330, 'abrasion', 12, INK, 'middle', 700) + arr(300, 318, 300, 290 + k * 20, INK, 1.5) + txt(320, 150, 'rotational slip', 11, INK2, 'middle', 700); }
    if (step === 3) s += path(`M250 ${205} Q 300 ${245} 398 ${212} Z`, '#2f5bff', 1, '#9fc1ea') + txt(320, 200, 'tarn', 12, '#2f5bff', 'middle', 700) + txt(420, 200, 'rock lip', 11, INK, 'start', 700) + txt(170, 90, 'steep back wall', 11, INK, 'middle', 700);
    const [l, d] = CORRIE[step];
    return s + panelCard(30, 30, 270, `${step + 1}. ${l}`, wrap(d, 40), { size: 12 }) + txt(560, 370, 'examples: Red Tarn (Lake District) · arêtes form between two corries', 11, INK3, 'end');
  },
};

// ───────── Living world ─────────
const SP = { algae: ['Algae', 70, 330, 'p'], reeds: ['Reeds', 200, 330, 'p'], snail: ['Water snail', 70, 240, 'c1'], tadpole: ['Tadpole', 200, 240, 'c1'], mayfly: ['Mayfly larva', 330, 240, 'c1'], stick: ['Stickleback', 140, 150, 'c2'], frog: ['Frog', 330, 150, 'c2'], dragon: ['Dragonfly larva', 470, 240, 'c2'], pike: ['Pike', 200, 60, 'c3'], heron: ['Heron', 380, 60, 'c3'] };
const EATS = { snail: ['algae'], tadpole: ['algae'], mayfly: ['algae', 'reeds'], stick: ['snail', 'tadpole', 'mayfly'], frog: ['mayfly', 'snail'], dragon: ['tadpole', 'mayfly'], pike: ['stick', 'frog'], heron: ['stick', 'frog', 'pike'] };
M['gg-ecosystems'] = {
  title: 'Pond food web · click a species to remove it', view: [600, 400], static: true,
  init: (S) => { S.st.gone = {}; }, act: (S, a) => { S.st.gone ||= {}; S.st.gone[a] = !S.st.gone[a]; }, acts: Object.keys(SP),
  draw: (S) => {
    const gone = S.st.gone || {}; const eff = {};
    Object.keys(SP).forEach((k) => { if (gone[k]) return; const food = EATS[k] || [], lost = food.filter((f) => gone[f]).length; const predGone = Object.entries(EATS).some(([pk, fs]) => fs.includes(k) && gone[pk]); eff[k] = food.length && lost === food.length ? 'starves' : lost ? 'declines' : predGone ? 'increases' : ''; });
    let s = '';
    Object.entries(EATS).forEach(([pk, fs]) => fs.forEach((f) => { const [, x1, y1] = SP[f], [, x2, y2] = SP[pk], off = gone[f] || gone[pk]; s += arr(x1 + 50, y1 - 2, x2 + 50 + (x1 - x2) * 0.06, y2 + 34, off ? '#e6e1d5' : '#9aa1ad', 1.4); }));
    Object.entries(SP).forEach(([k, [n, x, y, lv]]) => { const g = gone[k], e = eff[k], c = g ? '#d0cbbd' : e === 'starves' ? BAD2 : e === 'declines' ? COL.orange : e === 'increases' ? COL.green : lv === 'p' ? COL.green : ACC; s += `<g data-act="${k}" style="cursor:pointer">` + box(x, y, 100, 34, g ? '#f4f1ea' : '#fff', c, 8, e || g ? 2.4 : 1.6) + txt(x + 50, y + 13, n, 11.5, g ? INK3 : INK, 'middle', 700) + txt(x + 50, y + 26, g ? 'removed' : e || (lv === 'p' ? 'producer' : 'consumer'), 9.5, g ? INK3 : e ? c : INK2, 'middle', 600) + '</g>'; });
    const n = Object.keys(gone).filter((k) => gone[k]).length;
    return s + panelCard(440, 296, 146, 'effects', n ? [`${n} removed`, `${Object.values(eff).filter((e) => e === 'starves').length} starve`, `${Object.values(eff).filter((e) => e === 'declines').length} decline`, `${Object.values(eff).filter((e) => e === 'increases').length} increase`] : ['click a species', 'to remove it'], { size: 11.5 }) + txt(20, 385, 'arrows: energy flows from food to feeder', 10.5, INK3, 'start');
  },
};

const LAYERS = [['Emergent', 'tallest trees up to about 50 m; buttress roots; strong sun and wind', 40], ['Canopy', 'continuous layer about 30 m up; most animals live here; drip-tip leaves', 100], ['Under-canopy', 'young trees and lianas climbing towards the light', 170], ['Shrub layer', 'shade-tolerant plants with large leaves to catch light', 230], ['Forest floor', 'dark; leaf litter decomposes in weeks; thin, infertile soil', 290]];
M['gg-rainforests'] = {
  title: 'Rainforest structure and nutrient cycle', view: [600, 400], static: true,
  choose: [{ k: 'v', label: 'View', opts: [['lay', 'Layers'], ['nut', 'Nutrient cycle']] }, { k: 'f', label: 'Forest', opts: [['in', 'Intact'], ['cut', 'Cleared for farming']] }],
  init: (S) => { S.st.l = 1; }, act: (S, a) => { S.st.l = +a; }, acts: ['0', '1', '2', '3', '4'],
  draw: (S) => {
    const cut = S.v.f === 'cut'; let s = '';
    if (S.v.v === 'lay') {
      if (cut) { s += fill(20, 300, 340, 70, '#b98d5a', 0) + [60, 140, 220, 300].map((x) => fill(x, 286, 16, 14, '#6b4f2a', 2)).join('') + [80, 180, 260].map((x, i) => path(`M${x} 300 q 10 30 ${20 + i * 5} 60`, '#3d6a99', 2)).join('') + txt(190, 200, 'canopy removed: rain hits bare soil', 12, INK, 'middle', 700) + txt(190, 220, 'soil erosion and leaching', 12, BAD2, 'middle', 700); return s + panelCard(380, 40, 206, 'after clearance', ['no interception', 'nutrient store removed', 'soil infertile in 2–3 years', 'less transpiration: less rain'], { size: 12 }); }
      const sel = S.st.l ?? 1;
      s += fill(20, 310, 340, 60, '#8a6a42', 0);
      const tree = (x, h, w, c) => fill(x - 3, 310 - h, 6, h, '#6b4f2a', 1) + `<ellipse cx="${x}" cy="${310 - h}" rx="${w}" ry="${w * 0.45}" fill="${c}"/>`;
      s += tree(80, 270, 34, '#2f6b3a') + tree(290, 255, 30, '#2f6b3a') + [130, 175, 220, 250].map((x) => tree(x, 200, 34, '#3e8a4b')).join('') + [110, 200, 270].map((x) => tree(x, 130, 22, '#5aa463')).join('') + [90, 160, 240, 320].map((x) => tree(x, 70, 16, '#7cc07f')).join('');
      LAYERS.forEach(([n, , y], i) => (s += `<g data-act="${i}" style="cursor:pointer">` + box(20, y, 340, 44, i === sel ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,0)', i === sel ? INK : 'rgba(0,0,0,0)', 4, 2) + txt(350, y + 22, n, 11, i === sel ? INK : INK2, 'end', 700) + '</g>'));
      const [n, d] = LAYERS[sel];
      return s + panelCard(380, 40, 206, n, wrap(d, 28), { size: 12 }) + txt(483, 300, 'click a layer', 11, INK3);
    }
    const st = cut ? [['Biomass', 10, 210, 110], ['Litter', 5, 110, 270], ['Soil', 25, 310, 270]] : [['Biomass', 80, 210, 110], ['Litter', 8, 110, 270], ['Soil', 15, 310, 270]];
    st.forEach(([n, val, x, y]) => (s += `<circle cx="${x}" cy="${y}" r="${(14 + Math.sqrt(val) * 8).toFixed(1)}" fill="${n === 'Biomass' ? '#3e8a4b' : n === 'Litter' ? '#b98d5a' : '#8a6a42'}" fill-opacity=".85"/>` + txt(x, y - 6, n, 12, '#fff', 'middle', 700) + txt(x, y + 10, val + ' units', 10.5, '#fff', 'middle')));
    const fl = cut ? [3, 2, 3] : [12, 10, 14];
    s += path(`M180 170 Q 120 200 116 230`, INK, fl[0] / 3 + 1) + txt(118, 180, 'leaf fall', 10.5, INK, 'end', 600) + path(`M150 280 L 260 280`, INK, fl[1] / 3 + 1) + txt(205, 300, 'decomposition', 10.5, INK) + path(`M300 230 Q 300 190 250 160`, INK, fl[2] / 3 + 1) + txt(310, 190, 'uptake', 10.5, INK, 'start', 600);
    s += path('M60 330 L 60 360', '#2f5bff', 3) + txt(70, 355, cut ? 'heavy rain: runoff and soil erosion' : 'leaching', 10.5, '#2f5bff', 'start', 600);
    return s + panelCard(380, 40, 206, cut ? 'cleared' : 'intact rainforest', cut ? ['biomass store removed', 'nutrients washed away', 'soil soon infertile'] : ['most nutrients in biomass', 'litter decays in weeks', 'soil store small'], { size: 12 }) + txt(483, 220, 'circle size ∝ store size', 10.5, INK3) + txt(483, 236, '(Gersmehl model)', 10.5, INK3);
  },
};

const CLIM = { desert: ['Hot desert (Riyadh)', [14, 17, 21, 26, 32, 35, 36, 36, 33, 27, 21, 16], [14, 8, 23, 25, 7, 0, 0, 0, 0, 1, 5, 15]], rain: ['Rainforest (Manaus)', [27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 27], [290, 290, 315, 300, 255, 115, 85, 60, 85, 125, 185, 245]], uk: ['UK (London)', [5, 6, 8, 10, 13, 17, 19, 18, 16, 12, 8, 6], [55, 41, 42, 44, 49, 45, 45, 50, 49, 69, 59, 55]], tundra: ['Tundra (Utqiaġvik, Alaska)', [-25, -27, -26, -18, -6, 2, 5, 3, -1, -9, -18, -23], [4, 4, 3, 4, 4, 9, 24, 26, 17, 11, 5, 4]] };
M['gg-deserts'] = {
  title: 'Climate graphs: compare biomes', view: [600, 400], dur: 6,
  choose: [{ k: 'p', label: 'Place', opts: Object.entries(CLIM).map(([k, v]) => [k, v[0].split(' (')[0]]) }],
  draw: ({ v }) => {
    const [n, T, R] = CLIM[v.p], X = (i) => 70 + i * 26, rY = (r) => 340 - (r / 350) * 290, tY = (t) => 340 - ((t + 30) / 70) * 290;
    let s = fill(60, 50, 320, 290, '#fbfaf6', 4) + box(60, 50, 320, 290, 'none', '#d8d3c6', 4, 1);
    for (let r = 0; r <= 350; r += 50) s += line(60, rY(r), 380, rY(r), '#ece8de', 1) + txt(54, rY(r), r, 10, '#2f5bff', 'end');
    for (let t = -30; t <= 40; t += 10) s += txt(386, tY(t), t, 10, BAD2, 'start');
    R.forEach((r, i) => (s += fill(X(i) - 9, rY(r), 18, 340 - rY(r), '#2f5bff', 2, 0.7)));
    s += path('M' + T.map((t, i) => `${X(i)} ${tY(t).toFixed(1)}`).join('L'), BAD2, 2.6) + T.map((t, i) => dot(X(i), tY(t), 3.5, BAD2)).join('');
    'JFMAMJJASOND'.split('').forEach((m, i) => (s += txt(X(i), 352, m, 10, INK2)));
    s += txt(30, 40, 'rain (mm)', 10.5, '#2f5bff', 'start', 700) + txt(412, 40, '°C', 10.5, BAD2, 'start', 700) + (Math.min(...T) < 0 ? line(60, tY(0), 380, tY(0), BAD2, 1, '3 3') : '');
    const tot = R.reduce((a, b) => a + b, 0), rng = Math.max(...T) - Math.min(...T);
    return s + txt(220, 30, n, 13, INK, 'middle', 700) + panelCard(430, 60, 156, 'summary', [`total rain ${tot} mm`, `max ${Math.max(...T)} °C`, `min ${Math.min(...T)} °C`, `range ${rng} °C`, tot < 250 ? 'a desert: under 250 mm' : ''], { hi: 0, size: 12 }) + txt(508, 260, 'approximate monthly', 10.5, INK3) + txt(508, 274, 'averages', 10.5, INK3);
  },
};

M['gg-cold'] = {
  title: 'Permafrost and the active layer', view: [600, 400], dur: 8,
  choose: [{ k: 'b', label: 'Building', opts: [['piles', 'Raised on piles'], ['ground', 'Built on the ground']] }],
  sliders: [{ k: 'w', label: 'Warming', min: 0, max: 6, step: 0.5, v: 0, unit: ' °C' }],
  draw: ({ v, u }) => {
    const surf = 160, act = 40 + v.w * 22, piles = v.b === 'piles', sink = piles ? 0 : Math.min(40, v.w * 7);
    let s = fill(20, 20, 560, surf - 20, '#eef3fa', 6) + fill(20, surf, 560, act, '#8a6a42', 0) + fill(20, surf + act, 560, 340 - surf - act + 40, '#cfd8e3', 0);
    for (let i = 0; i < 40; i++) s += dot(30 + rnd(i) * 540, surf + act + 10 + rnd(i + 50) * (190 - act), 2, '#9fb3c8');
    s += txt(570, surf + act / 2, 'active layer (thaws each summer)', 11, '#fff', 'end', 700) + txt(570, surf + act + 24, 'permafrost (frozen all year)', 11, '#3d5a7a', 'end', 700);
    const bx = 120, by = surf - 70;
    if (piles) s += [0, 1, 2, 3].map((i) => fill(bx + 10 + i * 40, by + 50, 8, 30 + act + 20, '#555', 1)).join('') + box(bx, by, 140, 50, '#e5d3b3', INK, 4) + txt(bx + 70, by + 25, 'house', 12, INK, 'middle', 700) + txt(bx + 70, by - 12, 'air gap keeps the ground frozen', 10.5, INK2);
    else s += `<g transform="rotate(${(sink * 0.25).toFixed(1)} ${bx + 70} ${by + 60})">` + box(bx, by + 20 + sink, 140, 50, '#e5d3b3', INK, 4) + txt(bx + 70, by + 45 + sink, 'house', 12, INK, 'middle', 700) + '</g>' + (v.w > 0 || true ? txt(bx + 70, by + 6, 'heat from the house thaws the ground', 10.5, INK2) : '');
    if (v.w > 1) for (let i = 0; i < Math.round(v.w * 2); i++) { const q = (u * 1.2 + i / 8) % 1; s += `<circle cx="${(350 + rnd(i) * 200).toFixed(1)}" cy="${(surf + act - q * (act + 60)).toFixed(1)}" r="4" fill="none" stroke="#6b7385" stroke-width="1.4"/>`; }
    return s + panelCard(330, 30, 256, `warming +${v.w} °C`, [`active layer about ${fx(0.5 + v.w * 0.25, 2)} m deep`, v.w > 1 ? 'thawing peat releases methane and CO₂' : 'permafrost stable', !piles && v.w > 0 ? 'house subsides and cracks' : piles ? 'piles reach into the permafrost' : ''], { hi: 0, size: 12 }) + txt(300, 385, 'a positive feedback: thawing releases greenhouse gases, which cause more warming (simplified)', 10.5, INK3);
  },
};

// ───────── Urban ─────────
const UY = [1950, 1970, 1990, 2010, 2018, 2030, 2050], UW = [29.6, 36.6, 43.0, 51.7, 55.3, 60.4, 68.4], UM = [54.6, 66.8, 72.4, 77.2, 78.7, 81.4, 86.6], UL = [17.7, 25.3, 34.9, 46.1, 50.6, 56.7, 65.6];
const MEGA = [[1950, 2], [1970, 3], [1990, 10], [2018, 33], [2030, 43]];
M['gg-urban'] = {
  title: 'Urbanisation, 1950–2050', view: [600, 400], dur: 6,
  sliders: [{ k: 'y', label: 'Year', min: 1950, max: 2050, step: 1, v: 2018 }],
  draw: ({ v }) => {
    const G = grid({ x0: 1950, x1: 2050, y0: 0, y1: 100, box: [50, 30, 380, 300] }, { step: 10, lab: 20, ystep: 10, laby: 20, xl: 'year', yl: '% urban' });
    let s = G.s + G.seg([2018, 0], [2018, 100], INK3, 1, '2 3') + txt(G.X(2018) + 4, 44, 'projection →', 10, INK3, 'start');
    [[UM, COL.purple, 'more developed'], [UW, ACC, 'world'], [UL, COL.orange, 'less developed']].forEach(([ys, c, n]) => { s += G.fn((x) => (x <= 2018 ? interp(UY, ys, x) : NaN), c, 3) + G.fn((x) => (x >= 2018 ? interp(UY, ys, x) : NaN), c, 2.2) + G.lbl([2050, ys[6]], n, -4, -10, c, 'end'); s += G.pt([v.y, interp(UY, ys, v.y)], c, 5); });
    s += G.seg([1950, 50], [2050, 50], INK2, 1, '5 4');
    const mc = Math.round(interp(MEGA.map((m) => m[0]), MEGA.map((m) => m[1]), Math.min(v.y, 2030)));
    return s + panelCard(444, 30, 146, String(v.y), [`world ${fx(interp(UY, UW, v.y), 1)}%`, `more dev. ${fx(interp(UY, UM, v.y), 1)}%`, `less dev. ${fx(interp(UY, UL, v.y), 1)}%`, '', `megacities: ${v.y > 2030 ? '43+' : '≈ ' + mc}`], { hi: 0, size: 12 }) + txt(517, 220, 'over half the world', 10.5, INK3) + txt(517, 234, 'urban since 2007', 10.5, INK3) + txt(240, 385, 'data: UN World Urbanization Prospects 2018 (values after 2018 are projections)', 10.5, INK3);
  },
};

const ZONES = [['CBD', 'offices, shops, entertainment; highest land values; tallest buildings', '#1c2333'], ['Inner city', 'Victorian terraces, old factories; regenerated flats', '#6b7385'], ['Suburbs', '1930s onwards: semi-detached and detached houses with gardens', '#9fb3c8'], ['Rural–urban fringe', 'retail parks, business parks, new estates; pressure on green belt', '#c8d6a8']];
M['gg-ukcities'] = {
  title: 'A transect from the CBD to the rural–urban fringe', view: [600, 400], dur: 6,
  sliders: [{ k: 'd', label: 'Distance from the centre', min: 0, max: 1, step: 0.01, v: 0.1, fmt: (x) => fx(x * 10, 1) + ' km' }],
  parts: Object.fromEntries(ZONES.map(([n, i], k) => [`z${k}`, { title: n, info: i }])),
  draw: ({ v }) => {
    const z = v.d < 0.12 ? 0 : v.d < 0.35 ? 1 : v.d < 0.75 ? 2 : 3, cx = 150, cy = 200, R = [30, 75, 125, 140];
    let s = '';
    [3, 2, 1, 0].forEach((k) => (s += part(`z${k}`, `<circle cx="${cx}" cy="${cy}" r="${R[k]}" fill="${ZONES[k][2]}" fill-opacity="${k === z ? 1 : 0.55}" stroke="${k === z ? INK : '#fff'}" stroke-width="${k === z ? 2.4 : 1}"/>`)));
    s += line(cx, cy, cx + 140, cy, '#fff', 1.4, '3 3') + dot(cx + v.d * 140, cy, 6, ACC, '#fff') + txt(cx, 350, 'concentric zones (simplified)', 10.5, INK3);
    const G = grid({ x0: 0, x1: 10, y0: 0, y1: 100, box: [320, 30, 260, 200] }, { step: 1, lab: 2, ystep: 20, laby: 20, xl: 'km', yl: '' });
    s += G.s + G.fn((x) => 95 * Math.exp(-x / 1.5) + 4, ACC, 2.6) + G.fn((x) => 85 * Math.exp(-x / 3) + 8, COL.orange, 2.6) + G.fn((x) => clamp(95 - x * 9 - 40 * Math.exp(-x / 0.6)), COL.purple, 2.2) + G.seg([v.d * 10, 0], [v.d * 10, 100], INK, 1.2, '4 3');
    s += txt(330, 248, '— land value', 10.5, ACC, 'start', 700) + txt(420, 248, '— building density', 10.5, COL.orange, 'start', 700) + txt(330, 264, '— building age (older is higher)', 10.5, COL.purple, 'start', 700);
    const [n, d] = ZONES[z];
    return s + panelCard(320, 280, 266, n, wrap(d, 40), { hi: -1, size: 11.5 });
  },
};

// ───────── Development & population ─────────
const DEV = { gni: ['GNI per head (US$, 2022)', [95510, 48890, 8140, 2380, 2140, 1020], (x) => '$' + x.toLocaleString('en-GB')], le: ['Life expectancy (years)', [83, 81, 73, 68, 53, 65], (x) => x], im: ['Infant mortality (per 1,000 births)', [2, 4, 13, 26, 71, 34], (x) => x], br: ['Birth rate (per 1,000 people)', [10, 10, 12, 16, 37, 32], (x) => x], hdi: ['Human Development Index', [0.966, 0.94, 0.76, 0.644, 0.548, 0.492], (x) => x.toFixed(3)] };
const CTRY = [['Norway', 'HIC'], ['UK', 'HIC'], ['Brazil', 'NEE'], ['India', 'NEE'], ['Nigeria', 'NEE'], ['Ethiopia', 'LIC']];
M['gg-development'] = {
  title: 'Measuring development', view: [600, 400], dur: 6,
  choose: [{ k: 'm', label: 'Indicator', opts: Object.entries(DEV).map(([k, v]) => [k, v[0].split(' (')[0]]) }],
  draw: ({ v }) => {
    const [n, vals, f] = DEV[v.m], mx = Math.max(...vals), good = !['im', 'br'].includes(v.m);
    let s = txt(20, 26, n, 13, INK, 'start', 700);
    CTRY.forEach(([c, t], i) => { const y = 50 + i * 46, w = (vals[i] / mx) * 360; s += txt(20, y + 15, c, 13, INK, 'start', 700) + txt(20, y + 31, t, 10, INK3, 'start', 600) + fill(110, y + 2, w, 28, good ? ACC : COL.orange, 4) + txt(118 + w, y + 16, f(vals[i]), 12, INK, 'start', 700); });
    const note = { gni: 'an average: hides inequality inside a country', le: 'reflects healthcare, diet, clean water', im: 'lower is better: a sensitive measure of healthcare', br: 'high birth rates are typical of stage 2 of the DTM', hdi: 'combines health, education and income (0–1)' }[v.m];
    return s + txt(20, 340, note, 12, INK2, 'start', 600) + txt(20, 362, 'approximate values, around 2021–22 (World Bank, UNDP); Nigeria’s life expectancy is low partly because of high infant mortality', 10.5, INK3, 'start');
  },
};

M['gg-population'] = {
  title: 'The demographic transition model', view: [600, 400], dur: 15,
  draw: ({ u }) => {
    const BR = (t) => (t < 0.35 ? 38 : t < 0.65 ? 38 - 26 * sm(0.35, 0.65, t) : t < 0.82 ? 12 : 12 - 3 * sm(0.82, 1, t));
    const DR = (t) => (t < 0.15 ? 36 + Math.sin(t * 60) * 2 : t < 0.15 ? 36 : t < 0.5 ? 36 - 24 * sm(0.15, 0.5, t) : t < 0.82 ? 12 - 2 * sm(0.5, 0.65, t) : 10 + 2 * sm(0.82, 1, t));
    const BRx = (t) => (t < 0.15 ? 38 + Math.sin(t * 45) * 2 : BR(t));
    const POP = (t) => { let p = 2; for (let k = 0; k < 60; k++) { const q = (k / 60) * t; p += Math.max(-0.2, (BRx(q) - DR(q)) * 0.06 * (t / 60) * 60 / 60 * 3); } return p; };
    const G = grid({ x0: 0, x1: 1, y0: 0, y1: 45, box: [40, 30, 360, 290] }, { step: 0.05, ystep: 5, laby: 10, noLabels: true });
    let s = G.s;
    const bd = [0, 0.15, 0.35, 0.65, 0.82, 1], st = bd.findIndex((b, i) => u >= b && u < (bd[i + 1] ?? 2)) + 1;
    for (let i = 1; i < 5; i++) s += line(G.X(bd[i]), 30, G.X(bd[i]), 320, '#cfc9ba', 1, '3 3');
    for (let i = 0; i < 5; i++) s += txt((G.X(bd[i]) + G.X(bd[i + 1])) / 2, 44, `stage ${i + 1}`, 10.5, i + 1 === st ? ACC : INK2, 'middle', 700);
    s += path(`M${G.X(0)} ${G.Y(0)}` + Array.from({ length: 81 }, (_, k) => { const t = (k / 80) * u; return `L${G.X(t).toFixed(1)} ${G.Y(Math.min(BRx(t), 45)).toFixed(1)}`; }).join('') + Array.from({ length: 81 }, (_, k) => { const t = u - (k / 80) * u; return `L${G.X(t).toFixed(1)} ${G.Y(DR(t)).toFixed(1)}`; }).join('') + 'Z', 'none', 0, 'rgba(15,157,116,.15)');
    s += G.fn(BRx, '#cfc9ba', 1.4) + G.fn(DR, '#cfc9ba', 1.4) + G.fn(BRx, '#2f5bff', 3, 0, u) + G.fn(DR, BAD2, 3, 0, u);
    s += G.fn((t) => Math.min(44, POP(t) * 1.15), COL.purple, 2.4, 0, u);
    s += txt(50, 282, '— birth rate', 11, '#2f5bff', 'start', 700) + txt(50, 298, '— death rate', 11, BAD2, 'start', 700) + txt(50, 314, '— total population', 11, COL.purple, 'start', 700) + txt(220, 338, 'shaded gap = natural increase', 10.5, '#0f9d74');
    const shapes = { 1: [1, 0.78, 0.6, 0.45, 0.32, 0.2, 0.1, 0.04], 2: [1, 0.85, 0.7, 0.55, 0.4, 0.26, 0.14, 0.06], 3: [0.8, 0.78, 0.72, 0.62, 0.5, 0.36, 0.22, 0.1], 4: [0.6, 0.62, 0.64, 0.64, 0.6, 0.52, 0.4, 0.22], 5: [0.45, 0.5, 0.56, 0.62, 0.64, 0.6, 0.5, 0.32] }[st];
    const px = 500, by = 300;
    shapes.forEach((w, i) => { const y = by - i * 26, ww = w * 80; s += fill(px - ww, y - 22, ww - 1, 22, '#2f5bff', 2, 0.75) + fill(px + 1, y - 22, ww - 1, 22, BAD2, 2, 0.75); });
    s += txt(px, by + 14, 'population pyramid', 10.5, INK2) + txt(px - 60, 62, 'male', 10, '#2f5bff', 'middle', 700) + txt(px + 60, 62, 'female', 10, BAD2, 'middle', 700) + txt(px, 80, `stage ${st}`, 12, ACC, 'middle', 700);
    const ex = ['', 'no countries today', 'e.g. Niger, Afghanistan', 'e.g. India, Brazil', 'e.g. UK, USA', 'e.g. Japan, Germany'][st];
    return s + txt(px, 96, ex, 10.5, INK2) + txt(300, 385, 'death rates fall first (healthcare, clean water); birth rates fall later (contraception, education)', 10.5, INK3);
  },
};

const CF = { d: [0, 15, 45, 70, 95, 100], p: [80, 65, 44, 15, 1.5, 1], s: [8, 12, 25, 32, 17, 15], q: [0, 0, 1, 4, 12, 14] };
M['gg-ukeconomy'] = {
  title: 'The Clark–Fisher model of employment', view: [600, 400], dur: 6,
  sliders: [{ k: 'd', label: 'Level of development', min: 0, max: 100, step: 1, v: 95 }],
  draw: ({ v }) => {
    const P = (x) => interp(CF.d, CF.p, x), Sx = (x) => interp(CF.d, CF.s, x), Qx = (x) => interp(CF.d, CF.q, x);
    const G = grid({ x0: 0, x1: 100, y0: 0, y1: 100, box: [50, 30, 360, 300] }, { step: 10, lab: 20, ystep: 10, laby: 20, xl: 'development', yl: '% of jobs' });
    const band = (lo, hi, c) => { let d = ''; for (let i = 0; i <= 50; i++) { const x = i * 2; d += (i ? 'L' : 'M') + G.X(x).toFixed(1) + ' ' + G.Y(hi(x)).toFixed(1); } for (let i = 50; i >= 0; i--) { const x = i * 2; d += 'L' + G.X(x).toFixed(1) + ' ' + G.Y(lo(x)).toFixed(1); } return path(d + 'Z', 'none', 0, c); };
    let s = G.s + band(() => 0, P, '#8fbf6a') + band(P, (x) => P(x) + Sx(x), '#9aa1ad') + band((x) => P(x) + Sx(x), (x) => 100 - Qx(x), '#7fb0d9') + band((x) => 100 - Qx(x), () => 100, COL.purple);
    s += G.seg([v.d, 0], [v.d, 100], INK, 2) + txt(G.X(8), G.Y(30), 'primary', 11, '#fff', 'start', 700) + txt(G.X(55), G.Y(58), 'secondary', 11, '#fff', 'middle', 700) + txt(G.X(80), G.Y(70), 'tertiary', 11, '#fff', 'middle', 700) + txt(G.X(97), G.Y(96), 'quaternary', 9.5, '#fff', 'end', 700);
    [[15, 'Ethiopia'], [45, 'India'], [95, 'UK']].forEach(([x, n]) => (s += txt(G.X(x), 344, n, 10, INK2, 'middle', 700)));
    const p = P(v.d), se = Sx(v.d), q = Qx(v.d), t = 100 - p - se - q;
    return s + panelCard(426, 30, 160, 'employment', [`primary ${fx(p, 0)}%`, `secondary ${fx(se, 0)}%`, `tertiary ${fx(t, 0)}%`, `quaternary ${fx(q, 0)}%`], { size: 12 }) + txt(506, 180, 'approximate model;', 10.5, INK3) + txt(506, 194, 'UK: about 80% services', 10.5, INK3) + txt(230, 385, 'deindustrialisation: the secondary sector shrinks as countries become post-industrial', 10.5, INK3);
  },
};

const EY = [2000, 2005, 2010, 2015, 2020, 2023], EMIX = { Coal: [32, 34, 28, 22, 2, 1], Gas: [39, 38, 46, 30, 36, 35], Nuclear: [23, 20, 16, 21, 16, 14], Renewables: [3, 4, 7, 25, 43, 46], Other: [3, 4, 3, 2, 3, 4] };
const ECOL = { Coal: '#3a3a3a', Gas: '#ff8a3d', Nuclear: '#6a4fc9', Renewables: '#0f9d74', Other: '#9aa1ad' };
M['gg-resources'] = {
  title: 'The UK electricity mix', view: [600, 400], dur: 6,
  sliders: [{ k: 'y', label: 'Year', min: 2000, max: 2023, step: 1, v: 2023 }],
  draw: ({ v }) => {
    let s = '';
    EY.forEach((y, i) => { let acc = 0; const x = 40 + i * 62; Object.entries(EMIX).forEach(([k, vals]) => { const h = vals[i] * 2.6; s += fill(x, 300 - acc - h, 44, h, ECOL[k], 0); acc += h; }); s += txt(x + 22, 314, y, 10.5, INK2); });
    const cur = Object.fromEntries(Object.entries(EMIX).map(([k, vals]) => [k, interp(EY, vals, v.y)]));
    const tot = Object.values(cur).reduce((a, b) => a + b, 0);
    let ang = -Math.PI / 2; const cx = 480, cy = 150, r = 80;
    Object.entries(cur).forEach(([k, val]) => { const a2 = ang + (val / tot) * Math.PI * 2, large = a2 - ang > Math.PI ? 1 : 0; if (val > 0.2) s += `<path d="M${cx} ${cy} L${(cx + r * Math.cos(ang)).toFixed(1)} ${(cy + r * Math.sin(ang)).toFixed(1)} A ${r} ${r} 0 ${large} 1 ${(cx + r * Math.cos(a2)).toFixed(1)} ${(cy + r * Math.sin(a2)).toFixed(1)} Z" fill="${ECOL[k]}" stroke="#fff" stroke-width="1.5"/>`; ang = a2; });
    s += txt(cx, 40, String(v.y), 14, INK, 'middle', 800);
    Object.entries(cur).forEach(([k, val], i) => (s += fill(400, 252 + i * 22, 14, 14, ECOL[k], 3) + txt(422, 259 + i * 22, `${k} ${fx((val / tot) * 100, 0)}%`, 12, INK, 'start', 600)));
    return s + txt(40, 30, 'share of electricity generated (%)', 12, INK2, 'start', 700) + txt(220, 340, 'coal: from about a third to almost nothing', 11, INK, 'middle', 600) + txt(220, 356, 'the last coal power station closed in 2024', 11, INK2) + txt(300, 385, 'approximate figures based on UK government energy statistics (DUKES)', 10.5, INK3);
  },
};

M['gg-watercycle'] = {
  title: 'The drainage basin system', view: [600, 400], dur: 6,
  choose: [{ k: 'l', label: 'Land use', opts: [['forest', 'Forest'], ['farm', 'Farmland'], ['urban', 'Urban']] }, { k: 'g', label: 'Soil', opts: [['dry', 'Dry'], ['sat', 'Saturated']] }],
  sliders: [{ k: 'r', label: 'Rainfall intensity', min: 1, max: 5, step: 1, v: 2 }],
  draw: ({ v, u }) => {
    const L = { forest: [0.3, 0.6], farm: [0.12, 0.45], urban: [0.03, 0.12] }[v.l];
    const inter = L[0] * (1 - (v.r - 1) * 0.08), infilCap = L[1] * (v.g === 'sat' ? 0.25 : 1) * (1 - (v.r - 1) * 0.1);
    const after = 1 - inter, infil = after * clamp(infilCap / Math.max(0.2, after)), run = after - infil;
    const tf = infil * 0.6, perc = infil * 0.4;
    let s = fill(20, 20, 560, 360, '#eef3fa', 8) + path('M20 210 L 300 250 L 420 262 L 580 262 L 580 380 L 20 380 Z', 'none', 0, '#d9cfb8') + path('M20 210 L 300 250 L 420 262', '#6b5a4a', 2) + fill(420, 258, 160, 24, '#9fc1ea', 3) + txt(500, 300, 'river channel', 11, '#3d6a99', 'middle', 700) + path('M20 300 L 580 320', '#a89878', 1.2, 'none', 'stroke-dasharray="6 4"') + txt(30, 340, 'rock (groundwater store)', 10.5, '#7a6a4a', 'start', 600);
    if (v.l === 'forest') for (let i = 0; i < 5; i++) s += `<ellipse cx="${60 + i * 48}" cy="${170 + i * 7}" rx="22" ry="26" fill="#3e8a4b"/>` + fill(58 + i * 48, 190 + i * 7, 4, 24, '#6b4f2a', 1);
    if (v.l === 'urban') for (let i = 0; i < 5; i++) s += fill(40 + i * 50, 160 + i * 7, 34, 50, '#9aa1ad', 2);
    if (v.l === 'farm') for (let i = 0; i < 10; i++) s += path(`M${40 + i * 25} ${214 + i * 3.5} l 4 -14 l 4 14`, '#5aa463', 2);
    for (let i = 0; i < v.r * 6; i++) { const x = 40 + rnd(i) * 360, q = (u * 3 + rnd(i + 9)) % 1; s += line(x, 30 + q * 120, x - 2, 38 + q * 120, '#2f5bff', 1.6); }
    const W = (f) => 1.5 + f * 14;
    s += path('M120 150 C 160 100, 200 80, 240 60', '#9aa1ad', W(inter * 0.9)) + txt(250, 56, `interception → evaporation ${Math.round(inter * 100)}%`, 11, INK2, 'start', 700);
    s += path('M200 236 L 410 258', '#2f5bff', W(run)) + flowDots([[200, 236], [410, 258]], u * 8, 30, 26, 3, '#2f5bff') + txt(260, 230, `surface runoff ${Math.round(run * 100)}%`, 11, '#2f5bff', 'start', 700);
    s += path('M150 232 L 150 262 L 410 272', '#8a5a2b', W(tf)) + txt(160, 280, `infiltration → throughflow ${Math.round(tf * 100)}%`, 11, '#8a5a2b', 'start', 700);
    s += path('M110 226 L 110 312 L 410 290', '#6a4fc9', W(perc)) + txt(120, 326, `percolation → groundwater flow ${Math.round(perc * 100)}%`, 11, COL.purple, 'start', 700);
    return s + panelCard(400, 306, 186, 'flood risk', [run > 0.5 ? 'high: water reaches the river fast' : run > 0.25 ? 'medium' : 'low: most water soaks in'], { hi: 0, size: 12 }) + txt(20, 392, 'input: precipitation · outputs: evapotranspiration, river discharge', 10.5, INK3, 'start');
  },
};

// ───────── Skills ─────────
const MPL = { x0: 44, x1: 50, y0: 25, y1: 31, box: [40, 30, 330, 330] };
M['gg-skills'] = {
  title: 'Grid references · drag the point', view: [600, 400], dur: 6, plane: MPL,
  pts: { p: [47.3, 28.4] },
  constrain: (S, k, q) => [clamp(q[0], 44.01, 49.99), clamp(q[1], 25.01, 30.99)],
  draw: (S) => {
    const P = MPL, [bx, by, bw, bh] = P.box, X = (x) => bx + ((x - P.x0) / (P.x1 - P.x0)) * bw, Y = (y) => by + ((P.y1 - y) / (P.y1 - P.y0)) * bh;
    let s = fill(bx, by, bw, bh, '#f4f6ea', 0);
    for (let i = 0; i < 4; i++) s += path(`M${bx} ${by + 60 + i * 40} C ${bx + 100} ${by + 30 + i * 40}, ${bx + 220} ${by + 120 + i * 30}, ${bx + bw} ${by + 80 + i * 36}`, '#c49a6c', 1.2) + txt(bx + 160, by + 66 + i * 38, 200 - i * 50, 9, '#a07850');
    s += path(`M${bx} ${by + 280} C ${bx + 120} ${by + 250}, ${bx + 180} ${by + 320}, ${bx + bw} ${by + 260}`, '#2f7fd6', 3) + `<rect x="${X(48.6)}" y="${Y(26.8)}" width="22" height="16" fill="#6b7385"/>` + txt(X(48.6) + 11, Y(26.8) - 8, 'farm', 9.5, INK2) + dot(X(45.6), Y(29.6), 5, INK) + txt(X(45.6) + 8, Y(29.6), '✝ church', 10, INK, 'start', 600);
    for (let e = 44; e <= 50; e++) s += line(X(e), by, X(e), by + bh, '#5a7fa8', 1.2) + txt(X(e), by + bh + 14, e, 11, '#3d6a99', 'middle', 700);
    for (let n = 25; n <= 31; n++) s += line(bx, Y(n), bx + bw, Y(n), '#5a7fa8', 1.2) + txt(bx - 8, Y(n), n, 11, '#3d6a99', 'end', 700);
    const [x, y] = S.pt.p, E = Math.floor(x), N = Math.floor(y), e10 = Math.floor((x - E) * 10), n10 = Math.floor((y - N) * 10);
    s += fill(X(E), Y(N + 1), X(E + 1) - X(E), Y(N) - Y(N + 1), 'rgba(47,91,255,.12)', 0) + line(X(E + e10 / 10), Y(N), X(E + e10 / 10), Y(N + 1), ACC, 1, '3 3') + line(X(E), Y(N + n10 / 10), X(E + 1), Y(N + n10 / 10), ACC, 1, '3 3');
    s += handle('p', X(x), Y(y));
    return s + panelCard(392, 30, 194, 'grid reference', [`four-figure: ${E}${N}`, `six-figure: ${E}${e10}${N}${n10}`, '', `eastings first (${E}${e10}),`, `then northings (${N}${n10})`], { hi: 1, size: 12.5 }) + panelCard(392, 200, 194, 'scale 1:50,000', ['each square = 1 km', '2 cm on the map = 1 km', 'contours every 50 m'], { size: 11.5 });
  },
};

export default M;
