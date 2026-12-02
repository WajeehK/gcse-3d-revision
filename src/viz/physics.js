import { svg, L, P, R, C, E, T, poly, pl, g, arrow, lab, axes, curve, dataLine, wave, at, SYM, loop, particles, beaker, flask, tube, bunsen, thermo, stand, atom } from './kit.js';
const bar = (x, y, w, h, frac, c = 'accf') => R(x, y, w, h, 'thin', 3) + R(x, y + h * (1 - frac), w, h * frac, c, 3);
const box = (x, y, w, h, s, c = 'paper') => R(x, y, w, h, c, 8) + R(x, y, w, h, 'ink', 8) + T(x + w / 2, y + h / 2, s, s.length * 7.2 > w - 8 ? 'sm' : '');
const flow = (items, y, x0 = 20, w = 96, gap = 26) => items.map((s, i) => box(x0 + i * (w + gap), y, w, 46, s) + (i < items.length - 1 ? arrow(x0 + i * (w + gap) + w + 3, y + 23, x0 + (i + 1) * (w + gap) - 3, y + 23, 'acc', 8) : '')).join('');
const wire = (pts, color) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" style="fill:none;stroke:${color};stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>`;

export default {
  'energy-drop': () => svg(640, 300, (() => {
    let s = L(40, 270, 600, 270) + T(320, 288, 'ground', 'mono');
    [[90, 50, 1, 0, 'top: all GPE'], [290, 160, .5, .5, 'halfway'], [490, 258, 0, 1, 'bottom: all KE']].forEach(([x, y, gp, ke, t]) => {
      s += C(x, y, 12, 'soft') + C(x, y, 12, 'acc') + bar(x + 34, 60, 20, 120, gp, 'bluef') + bar(x + 62, 60, 20, 120, ke) + T(x + 44, 194, 'GPE', 'mono') + T(x + 72, 194, 'KE', 'mono') + T(x + 58, 40, t, 'sm');
    });
    return s + arrow(108, 62, 274, 150, 'dash') + arrow(306, 172, 474, 250, 'dash');
  })(), 'A ball falling: gravitational potential energy is transferred to kinetic energy'),

  work: () => svg(640, 220, L(30, 170, 610, 170) + R(90, 110, 80, 60, 'soft', 6) + R(90, 110, 80, 60, 'ink', 6) + R(400, 110, 80, 60, 'soft', 6) + R(400, 110, 80, 60, 'dash', 6) + arrow(20, 140, 86, 140, 'acc', 10) + T(40, 124, 'F', 'acct') + arrow(130, 195, 440, 195, 'ink', 8) + L(130, 188, 130, 202) + T(285, 210, 'distance moved in the direction of the force, s', 'sm') + T(285, 70, 'work done W = F × s  (energy transferred, J)', '') + arrow(176, 162, 220, 162, 'thin', 6) + T(250, 150, 'friction opposes motion', 'sm', 'start')),

  sankey: () => svg(640, 280, P('M30 40H380V100H30Z', 'soft') + P('M380 40H560V100H380Z', 'soft') + poly([[560, 30], [600, 70], [560, 110]], 'soft') + P('M30 40H560M30 140H380Q440 140 440 200V240M380 100H560M560 30L600 70L560 110M30 40V140', 'ink') + P('M380 140Q440 140 440 200V240H400V200Q400 140 380 140Z', 'greyf') + P('M380 100Q480 100 480 200V240', 'ink') + P('M440 240L460 268L480 240', 'ink') + P('M440 240H480', 'ink') +
    T(140, 90, '100 J electrical', '') + T(140, 112, 'energy in', 'mono') + T(470, 70, '60 J light (useful)', 'acct') + T(500, 220, '40 J thermal', 'sm', 'start') + T(500, 238, 'wasted to surroundings', 'sm', 'start') + T(200, 220, 'efficiency = 60 ÷ 100 = 0.6 = 60%', ''), 'Sankey diagram for a lamp: arrow widths are proportional to energy'),

  shc: () => svg(640, 300, R(70, 120, 140, 130, 'greyf', 6) + R(70, 120, 140, 130, 'ink', 6) + R(56, 106, 168, 158, 'dash', 10) + T(140, 278, 'insulation', 'mono') + R(100, 70, 16, 110, 'paper', 3) + R(100, 70, 16, 110, 'ink', 3) + T(108, 60, 'heater', 'sm') + thermo(170, 40, 120, .45) + T(196, 50, 'thermometer', 'sm', 'start') + T(140, 225, '1 kg metal block', 'sm') +
    L(108, 70, 108, 30) + L(108, 30, 300, 30) + L(300, 30, 300, 60) + at(300, 80, 90, SYM.meter('J')) + T(330, 80, 'joulemeter (or V and A)', 'sm', 'start') +
    (() => { const m = axes({ x: 400, y: 110, w: 200, h: 140, x0: 0, x1: 10, y0: 0, y1: 10, xl: 'time', yl: 'temperature', origin: false }); return m.s + curve((t) => 2 + 0.7 * t, 0.4, 10, m) + T(500, 268, 'temperature rises steadily', 'sm'); })(),
    'Measuring specific heat capacity of a metal block'),

  'power-station': () => svg(640, 200, flow(['fuel burns', 'water → steam', 'turbine spins', 'generator', 'National Grid'], 60, 12, 104, 24) + T(320, 140, 'chemical → thermal → kinetic → electrical', 'mono') + T(320, 166, 'Nuclear, coal, gas and oil stations all boil water; wind, hydro and tidal turn the turbine directly.', 'sm'), 'How a thermal power station generates electricity'),

  thermal: () => svg(660, 260, (() => {
    let s = T(110, 22, 'Conduction', '') + T(330, 22, 'Convection', '') + T(550, 22, 'Radiation', '');
    s += R(20, 110, 180, 30, 'greyf', 4) + R(20, 110, 180, 30, 'ink', 4);
    for (let i = 0; i < 8; i++) s += C(34 + i * 22, 125, 6, i < 3 ? 'accf' : 'soft') + C(34 + i * 22, 125, 6, 'thin');
    s += bunsen(36, 150, 70) + arrow(60, 175, 190, 175, 'acc', 8) + T(110, 192, 'vibrations passed on', 'sm');
    s += beaker(260, 60, 140, 150, .9) + P('M300 190c-20-40-20-80 30-100c50 20 50 60 30 100', 'acc') + arrow(300, 190, 330, 200, 'acc', 0) + arrow(340, 98, 346, 90, 'acc', 9) + arrow(360, 160, 352, 186, 'acc', 9) + T(290, 46, 'hot fluid rises', 'sm') + T(380, 46, 'cool fluid sinks', 'sm') + T(330, 236, 'heat source', 'mono') + R(285, 214, 90, 8, 'accf', 2);
    s += C(490, 130, 30, 'soft') + C(490, 130, 30, 'acc') + T(490, 131, 'hot', 'acct');
    for (let k = 0; k < 3; k++) s += wave(528, 100 + k * 30, 90, 6, 22, 'acc') + arrow(616, 100 + k * 30, 630, 100 + k * 30, 'acc', 8);
    return s + T(560, 206, 'infrared waves: no medium needed', 'sm');
  })(), 'Three ways thermal energy is transferred'),

  'basic-circuit': () => svg(600, 300, loop(80, 60, 400, 220, [[240, 60, 0, SYM.cell()], [400, 140, 90, SYM.meter('A')], [240, 220, 0, SYM.lamp()]]) + L(200, 220, 200, 270) + L(200, 270, 280, 270) + L(280, 270, 280, 220) + at(240, 270, 0, SYM.meter('V')) +
    arrow(110, 50, 170, 50, 'acc', 8) + T(140, 34, 'conventional current: + → −', 'sm') + T(228, 34, '+', 'acct') + T(254, 34, '−', 'acct') + lab(415, 140, 450, 110, 'ammeter in series') + lab(255, 280, 330, 290, 'voltmeter in parallel'), 'A cell, lamp, ammeter in series and a voltmeter across the lamp'),

  'series-parallel': () => svg(680, 300, T(150, 20, 'Series', '') + loop(40, 50, 260, 230, [[150, 50, 0, SYM.cell()], [90, 230, 0, SYM.resistor('R₁')], [210, 230, 0, SYM.resistor('R₂')]]) + T(150, 262, 'same current everywhere', 'sm') + T(150, 282, 'V = V₁ + V₂ · R = R₁ + R₂', 'mono') +
    T(500, 20, 'Parallel', '') + loop(380, 50, 620, 250, [[500, 50, 0, SYM.cell()], [500, 250, 0, SYM.resistor('R₂')]]) + L(380, 170, 620, 170) + at(500, 170, 0, SYM.resistor('R₁')) + C(380, 170, 3.5, 'inkf') + C(620, 170, 3.5, 'inkf') +
    arrow(400, 40, 440, 40, 'acc', 7) + T(420, 26, 'I', 'acct') + arrow(430, 160, 460, 160, 'acc', 7) + T(445, 148, 'I₁', 'acct') + arrow(430, 240, 460, 240, 'acc', 7) + T(445, 228, 'I₂', 'acct') + T(500, 282, 'I = I₁ + I₂ · same p.d. across each branch', 'mono'), 'Series and parallel circuits'),

  iv: () => svg(690, 240, [['Resistor (ohmic)', (v) => 0.8 * v], ['Filament lamp', (v) => Math.tanh(v * 1.1) * 0.85], ['Diode', (v) => (v < 0.6 ? 0 : Math.min(1, (v - 0.6) * 3.2))]].map(([t, fn], i) => {
    const m = axes({ x: 20 + i * 230, y: 40, w: 180, h: 160, x0: -1.1, x1: 1.1, y0: -1.1, y1: 1.1, xl: 'V', yl: 'I' });
    return m.s + curve(fn, i === 2 ? -1 : -1.1, i === 2 ? 0.9 : 1.1, m) + (i === 2 ? curve(fn, -1, -0.99, m) : '') + T(110 + i * 230, 22, t, '');
  }).join(''), 'Current–potential difference (I–V) graphs'),

  plug: () => svg(640, 330, g('translate(70 0)', R(120, 30, 260, 270, 'paper', 26) + R(120, 30, 260, 270, 'ink', 26) + R(150, 40, 30, 60, 'greyf', 3) + R(320, 40, 30, 60, 'greyf', 3) + R(235, 40, 30, 70, 'greyf', 3) + T(165, 116, 'N', 'mono') + T(335, 116, 'L', 'mono') + T(250, 124, 'E', 'mono') +
    R(298, 120, 18, 60, 'paper', 4) + R(298, 120, 18, 60, 'ink', 4) + T(307, 150, 'fuse', 'sm') + R(205, 270, 90, 40, 'greyf', 6) + R(205, 270, 90, 40, 'ink', 6) + T(250, 318, 'cable grip', 'mono') +
    wire([[230, 270], [230, 200], [165, 150], [165, 100]], '#2f6bff') + wire([[270, 270], [270, 210], [307, 186]], '#8b5a2b') + wire([[250, 270], [250, 112]], '#3aa64a') + `<polyline points="250,270 250,112" style="fill:none;stroke:#e5c100;stroke-width:5;stroke-dasharray:6 6"/>` +
    lab(165, 160, 20, 200, 'neutral (blue)') + lab(307, 196, 420, 220, 'live (brown), 230 V') + lab(250, 160, 420, 160, 'earth (green & yellow)') + lab(320, 60, 420, 60, 'brass pins')), 'Inside a three-pin plug'),

  grid: () => svg(680, 230, flow(['power station', 'step-up', 'pylons & cables', 'step-down', 'homes'], 70, 10, 112, 24) + T(66, 140, '~25 kV', 'mono') + T(202, 140, 'transformer → 400 kV', 'mono') + T(338, 140, 'high V, low I', 'mono') + T(474, 140, 'transformer → 230 V', 'mono') + T(610, 140, '230 V a.c.', 'mono') + T(340, 186, 'High voltage means a low current, so less energy is wasted heating the cables (P = I²R).', 'sm'), 'The National Grid'),

  field: () => svg(620, 260, (() => {
    let s = '';
    const radial = (cx, cy, out, sign) => { let t = C(cx, cy, 22, 'soft') + C(cx, cy, 22, 'acc') + T(cx, cy + 1, sign, 'acct'); for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6, r1 = 28, r2 = 100; const p = [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)], q = [cx + r2 * Math.cos(a), cy + r2 * Math.sin(a)]; t += out ? arrow(...p, ...q, 'ink', 8) : arrow(...q, ...p, 'ink', 8); } return t; };
    s += radial(160, 130, true, '+') + radial(460, 130, false, '−');
    return s + T(160, 248, 'positive charge: lines point outwards', 'sm') + T(460, 248, 'negative charge: lines point inwards', 'sm');
  })(), 'Electric field lines around isolated charges'),

  states: () => svg(660, 220, ['solid', 'liquid', 'gas'].map((st, i) => R(20 + i * 220, 40, 180, 140, 'paper', 8) + R(20 + i * 220, 40, 180, 140, 'ink', 8) + particles(26 + i * 220, 46, 168, 128, st, 8) + T(110 + i * 220, 22, st[0].toUpperCase() + st.slice(1), '') + T(110 + i * 220, 200, ['fixed pattern, vibrate in place', 'touching, move past each other', 'far apart, fast and random'][i], 'sm')).join(''), 'Particle arrangement in solids, liquids and gases'),

  eureka: () => svg(560, 260, R(60, 60, 120, 170, 'paper', 4) + R(64, 100, 112, 128, 'water', 2) + P('M60 60v170h120v-170') + P('M180 100h50v8', 'ink') + P('M228 108v4', 'acc') + P('M120 60 l0 40', 'thin') + poly([[95, 140], [140, 128], [152, 170], [110, 184]], 'greyf') + poly([[95, 140], [140, 128], [152, 170], [110, 184]]) + T(110, 248, 'eureka can', 'mono') +
    R(220, 120, 40, 110, 'paper', 3) + R(222, 190, 36, 38, 'water', 2) + P('M220 120v110h40v-110') + [0, 1, 2, 3, 4].map((k) => L(250, 130 + k * 20, 260, 130 + k * 20, 'thin')).join('') + T(250, 248, 'cylinder', 'mono') +
    T(300, 80, 'volume of water displaced', '', 'start') + T(300, 102, '= volume of the object', '', 'start') + T(300, 150, 'density = mass ÷ volume', 'acct', 'start') + T(300, 174, 'mass from a balance, volume from the cylinder', 'sm', 'start'), 'Finding the volume of an irregular object'),

  heating: () => svg(640, 280, (() => { const m = axes({ x: 70, y: 30, w: 520, h: 200, x0: 0, x1: 10, y0: -30, y1: 130, xl: 'time / energy supplied', yl: 'temperature (°C)', yt: [[0, '0'], [100, '100']], origin: false }); return m.s + dataLine([[0, -20], [1.2, 0], [3.2, 0], [5, 100], [8.4, 100], [9.6, 125]], m) + T(m.X(2.2), m.Y(0) - 14, 'melting', 'sm') + T(m.X(6.7), m.Y(100) - 14, 'boiling', 'sm') + T(m.X(2.2), m.Y(0) + 18, 'solid + liquid', 'mono') + T(m.X(6.7), m.Y(100) + 18, 'liquid + gas', 'mono') + T(m.X(4.3), m.Y(50), 'liquid warms', 'sm', 'start') + L(m.X(0), m.Y(0), m.X(10), m.Y(0), 'dash') + T(m.X(0.3), m.Y(122), 'flat sections: energy breaks bonds (latent heat),', 'sm', 'start') + T(m.X(0.3), m.Y(108), 'so the temperature stays constant', 'sm', 'start'); })(), 'Heating curve for water'),

  gas: () => svg(640, 260, R(40, 50, 220, 170, 'paper', 4) + P('M40 50v170h220v-170') + R(36, 34, 228, 16, 'greyf', 2) + R(36, 34, 228, 16, 'ink', 2) + L(150, 34, 150, 8) + particles(46, 56, 208, 158, 'gas', 7) + T(150, 244, 'particles collide with the walls → force → pressure', 'sm') + T(176, 22, 'piston', 'mono', 'start') +
    (() => { const m = axes({ x: 360, y: 40, w: 220, h: 170, x0: 0, x1: 10, y0: 0, y1: 10, xl: 'volume', yl: 'pressure' }); return m.s + curve((v) => 8 / v, 0.85, 10, m) + T(480, 246, 'pV = constant (fixed mass, constant T)', 'mono'); })(), 'Gas pressure from particle collisions, and the pressure–volume curve'),

  atom: () => svg(660, 290, (() => {
    let s = C(150, 140, 110, 'thin') + C(150, 140, 62, 'thin');
    [[-6, -6, 'p'], [6, -4, 'n'], [-4, 7, 'n'], [7, 7, 'p']].forEach(([dx, dy, k]) => { s += C(150 + dx, 140 + dy, 7, k === 'p' ? 'accf' : 'greyf') + C(150 + dx, 140 + dy, 7, 'thin'); });
    s += C(150, 78, 5, 'inkf') + C(150, 202, 5, 'inkf') + C(260, 140, 5, 'inkf') + C(40, 140, 5, 'inkf');
    s += lab(156, 134, 300, 60, 'nucleus: protons (+) & neutrons') + lab(260, 140, 300, 140, 'electron (−) in a shell') + T(150, 270, 'nucleus radius ≈ 1/10 000 of the atom', 'mono');
    s += T(510, 30, 'Alpha scattering', '') + R(500, 60, 8, 180, 'greyf') + T(504, 252, 'gold foil', 'mono');
    [[100, 'straight'], [130, 'straight'], [160, 'deflect'], [190, 'straight']].forEach(([y, k]) => { s += k === 'straight' ? arrow(400, y, 620, y, 'thin', 6) : pl([[400, y], [498, y], [470, y - 40], [430, y - 70]], 'acc'); });
    return s + T(510, 270, 'most pass straight through: mostly empty space', 'sm');
  })(), 'The nuclear model of the atom'),

  penetration: () => svg(660, 250, R(230, 40, 10, 170, 'paper') + R(230, 40, 10, 170, 'thin') + R(370, 40, 22, 170, 'greyf') + R(520, 40, 50, 170, 'inkf') + T(235, 226, 'paper', 'mono') + T(381, 226, 'aluminium (few mm)', 'mono') + T(545, 226, 'lead (several cm)', 'mono') +
    T(60, 70, 'α', 'acct') + arrow(80, 70, 226, 70, 'acc', 9) + T(60, 125, 'β', 'acct') + arrow(80, 125, 366, 125, 'acc', 9) + T(60, 180, 'γ', 'acct') + wave(80, 180, 430, 6, 22, 'acc') + `<polyline points="574,180 640,180" class="dash"/>` + T(140, 50, 'helium nucleus, highly ionising', 'sm') + T(150, 106, 'fast electron', 'sm') + T(160, 160, 'EM wave, weakly ionising', 'sm'), 'Penetrating power of alpha, beta and gamma radiation'),

  halflife: () => svg(640, 280, (() => { const m = axes({ x: 70, y: 30, w: 520, h: 200, x0: 0, x1: 10, y0: 0, y1: 850, xl: 'time (days)', yl: 'activity (Bq)', xt: [[2, '2'], [4, '4'], [6, '6'], [8, '8']], yt: [[800, '800'], [400, '400'], [200, '200'], [100, '100']] }); let s = m.s + curve((t) => 800 * Math.pow(0.5, t / 2), 0, 10, m); [[2, 400], [4, 200], [6, 100]].forEach(([t, a]) => { s += L(m.X(0), m.Y(a), m.X(t), m.Y(a), 'dash') + L(m.X(t), m.Y(a), m.X(t), m.Y(0), 'dash') + C(m.X(t), m.Y(a), 4, 'accf'); }); return s + T(m.X(6.5), m.Y(560), 'half-life = 2 days:', '', 'start') + T(m.X(6.5), m.Y(480), 'activity halves every 2 days', 'sm', 'start'); })(), 'Radioactive decay curve'),

  fission: () => svg(660, 250, C(40, 110, 7, 'greyf') + C(40, 110, 7, 'thin') + arrow(52, 110, 120, 110, 'ink', 8) + T(46, 90, 'neutron', 'sm') + C(160, 110, 34, 'soft') + C(160, 110, 34, 'acc') + T(160, 111, 'U-235', 'acct') + arrow(200, 110, 260, 110, 'acc', 9) + C(300, 70, 24, 'soft') + C(300, 70, 24, 'acc') + C(300, 160, 22, 'soft') + C(300, 160, 22, 'acc') + T(300, 71, 'Ba', 'acct') + T(300, 161, 'Kr', 'acct') +
    [60, 110, 150].map((y, i) => C(380, y, 7, 'greyf') + C(380, y, 7, 'thin') + arrow(390, y, 440, y + (i - 1) * 24, 'ink', 7)).join('') + T(400, 30, '2–3 neutrons + energy', 'sm') + T(470, 104, 'each neutron can split another', 'sm', 'start') + T(470, 124, 'U-235 nucleus → chain reaction', 'sm', 'start') + T(470, 144, '(controlled in a reactor)', 'sm', 'start') + T(330, 228, 'Fusion: two light nuclei (e.g. hydrogen) join to make a heavier nucleus (helium), releasing energy.', 'sm'), 'Nuclear fission of uranium-235'),

  forces: () => svg(660, 290, R(90, 100, 100, 70, 'soft', 6) + R(90, 100, 100, 70, 'ink', 6) + L(30, 170, 260, 170) + arrow(140, 170, 140, 250, 'ink', 9) + T(160, 240, 'weight 50 N', 'sm', 'start') + arrow(140, 100, 140, 30, 'ink', 9) + T(160, 40, 'normal contact 50 N', 'sm', 'start') + arrow(190, 135, 270, 135, 'acc', 9) + T(250, 118, 'push 30 N', 'acct') + arrow(90, 135, 30, 135, 'ink', 9) + T(40, 118, 'friction 10 N', 'sm') + T(150, 282, 'resultant = 30 − 10 = 20 N to the right', 'mono') +
    T(500, 22, 'Adding vectors tip-to-tail', '') + arrow(380, 220, 540, 220, 'ink', 9) + T(460, 238, '4 N', 'sm') + arrow(540, 220, 540, 100, 'ink', 9) + T(560, 160, '3 N', 'sm', 'start') + arrow(380, 220, 540, 100, 'acc', 10) + T(440, 146, 'resultant 5 N', 'acct', 'end'), 'Free body diagram and the resultant of two forces'),

  motion: () => svg(680, 280, (() => {
    const a = axes({ x: 50, y: 40, w: 240, h: 170, x0: 0, x1: 10, y0: 0, y1: 10, xl: 'time', yl: 'distance' }), b = axes({ x: 390, y: 40, w: 240, h: 170, x0: 0, x1: 10, y0: 0, y1: 10, xl: 'time', yl: 'velocity' });
    return a.s + dataLine([[0, 0], [4, 6], [7, 6], [10, 9]], a) + T(a.X(1.5), a.Y(4.5), 'steady speed', 'sm', 'end') + T(a.X(5.5), a.Y(6) - 12, 'stationary', 'sm') + T(170, 262, 'gradient = speed', 'mono') +
      b.s + dataLine([[0, 0], [4, 8], [7, 8], [10, 0]], b) + `<path class="soft" d="M${b.X(0)} ${b.Y(0)}L${b.X(4)} ${b.Y(8)}L${b.X(7)} ${b.Y(8)}L${b.X(10)} ${b.Y(0)}z" opacity=".7"/>` + dataLine([[0, 0], [4, 8], [7, 8], [10, 0]], b) + T(b.X(1.4), b.Y(5.5), 'accelerating', 'sm', 'end') + T(b.X(8.6), b.Y(5.5), 'decelerating', 'sm', 'start') + T(510, 262, 'gradient = acceleration · area = distance', 'mono');
  })(), 'Distance–time and velocity–time graphs'),

  newton: () => svg(640, 230, P('M120 140h260l-30-40h-150z', 'soft') + P('M120 140h260l-30-40h-150z') + R(100, 140, 300, 40, 'paper', 10) + R(100, 140, 300, 40, 'ink', 10) + C(160, 186, 18, 'paper') + C(160, 186, 18) + C(340, 186, 18, 'paper') + C(340, 186, 18) + L(40, 204, 620, 204) +
    arrow(400, 150, 520, 150, 'acc', 10) + T(460, 134, 'driving force 3000 N', 'acct') + arrow(100, 130, 30, 130, 'ink', 10) + T(66, 114, 'drag + friction 1000 N', 'sm') + T(320, 24, 'resultant force = 2000 N forwards', '') + T(320, 48, 'a = F ÷ m = 2000 ÷ 1000 kg = 2 m/s²', 'mono'), 'Resultant force and acceleration (Newton’s second law)'),

  terminal: () => svg(640, 280, (() => { const m = axes({ x: 70, y: 30, w: 520, h: 200, x0: 0, x1: 10, y0: 0, y1: 10, xl: 'time', yl: 'velocity' }); return m.s + curve((t) => (t < 5 ? 8 * (1 - Math.exp(-t / 1.2)) : 3 + (8 * (1 - Math.exp(-5 / 1.2)) - 3) * Math.exp(-(t - 5) / 0.5)), 0, 10, m, 'acc', 160) + T(m.X(0.6), m.Y(5), 'A', 'acct') + T(m.X(3.4), m.Y(8.6), 'B: terminal velocity', 'sm') + T(m.X(5.3), m.Y(6), 'C: parachute opens', 'sm', 'start') + T(m.X(8.2), m.Y(3.6), 'D: lower terminal velocity', 'sm') + L(m.X(5), m.Y(0), m.X(5), m.Y(10), 'dash'); })(), 'Velocity–time graph for a skydiver'),

  momentum: () => svg(640, 250, T(320, 22, 'Before', '') + R(80, 50, 90, 46, 'soft', 6) + R(80, 50, 90, 46, 'ink', 6) + T(125, 73, '2 kg') + arrow(175, 73, 245, 73, 'acc', 9) + T(210, 58, '3 m/s', 'acct') + R(380, 50, 90, 46, 'greyf', 6) + R(380, 50, 90, 46, 'ink', 6) + T(425, 73, '1 kg') + T(425, 110, 'at rest', 'sm') +
    L(40, 140, 600, 140, 'dash') + T(320, 160, 'After (they stick together)', '') + R(220, 180, 90, 46, 'soft', 6) + R(220, 180, 90, 46, 'ink', 6) + R(310, 180, 90, 46, 'greyf', 6) + R(310, 180, 90, 46, 'ink', 6) + T(310, 238, 'combined mass 3 kg', 'sm') + arrow(405, 203, 475, 203, 'acc', 9) + T(530, 203, 'v = 6 ÷ 3 = 2 m/s', 'acct', 'start') + T(560, 73, 'p = 2 × 3 = 6 kg m/s', 'mono', 'middle'), 'Conservation of momentum in a collision'),

  stopping: () => svg(640, 230, [[30, 9, 14], [50, 15, 38], [70, 21, 75]].map(([v, th, br], i) => { const k = 5.2, y = 50 + i * 56; return T(60, y + 14, v + ' mph', '', 'end') + R(76, y, th * k, 28, 'bluef', 4) + R(76 + th * k, y, br * k, 28, 'accf', 4) + T(86 + (th + br) * k, y + 14, (th + br) + ' m', '', 'start'); }).join('') + R(76, 22, 12, 12, 'bluef', 2) + T(94, 28, 'thinking distance', 'sm', 'start') + R(230, 22, 12, 12, 'accf', 2) + T(248, 28, 'braking distance', 'sm', 'start') + T(320, 222, 'Highway Code typical stopping distances (dry road, alert driver)', 'mono'), 'Thinking + braking = stopping distance'),

  hooke: () => svg(640, 280, L(60, 30, 180, 30) + P('M120 30v20' + Array.from({ length: 10 }, (_, i) => `l${i % 2 ? -14 : 14} 7`).join('') + 'v10') + R(100, 130, 40, 40, 'greyf', 4) + R(100, 130, 40, 40, 'ink', 4) + T(120, 151, 'm') + arrow(120, 172, 120, 230, 'acc', 9) + T(140, 220, 'weight = force', 'sm', 'start') + L(60, 50, 90, 50, 'dash') + L(60, 120, 90, 120, 'dash') + arrow(70, 52, 70, 118, 'thin', 6) + T(56, 86, 'e', 'acct', 'end') +
    (() => { const m = axes({ x: 290, y: 30, w: 300, h: 200, x0: 0, x1: 10, y0: 0, y1: 10, xl: 'extension', yl: 'force' }); return m.s + dataLine([[0, 0], [6, 7.2]], m) + curve((x) => 7.2 + 1.6 * Math.log(1 + (x - 6)), 6, 9.5, m) + C(m.X(6), m.Y(7.2), 4, 'accf') + T(m.X(6) - 8, m.Y(7.2) - 14, 'limit of proportionality', 'sm', 'end') + T(m.X(3), m.Y(1.6), 'F = ke (gradient = k)', 'mono', 'start'); })(), 'Hooke’s law: force against extension for a spring'),

  moments: () => svg(640, 230, poly([[320, 140], [300, 190], [340, 190]], 'soft') + poly([[320, 140], [300, 190], [340, 190]]) + R(60, 130, 520, 10, 'paper', 3) + R(60, 130, 520, 10, 'ink', 3) + T(320, 206, 'pivot', 'mono') + arrow(150, 130, 150, 60, 'none', 0) + arrow(160, 60, 160, 126, 'acc', 10) + T(160, 46, '300 N', 'acct') + arrow(500, 60, 500, 126, 'acc', 10) + T(500, 46, '200 N', 'acct') +
    arrow(170, 160, 316, 160, 'thin', 6) + arrow(316, 160, 170, 160, 'thin', 6) + T(243, 174, '2 m', 'sm') + arrow(324, 160, 490, 160, 'thin', 6) + arrow(490, 160, 324, 160, 'thin', 6) + T(407, 174, '3 m', 'sm') + T(320, 224, 'anticlockwise 300 × 2 = 600 N m · clockwise 200 × 3 = 600 N m → balanced', 'mono'), 'The principle of moments'),

  'fluid-pressure': () => svg(600, 280, R(80, 40, 140, 210, 'paper', 4) + R(82, 60, 136, 188, 'water', 2) + P('M80 40v210h140v-210') + [100, 160, 220].map((y, i) => P(`M220 ${y}q${30 + i * 30} 0 ${50 + i * 50} ${70 - i * 6}`, 'blue')).join('') + T(150, 272, 'water jets go further from deeper holes', 'sm') +
    T(470, 90, 'p = hρg', 'acct') + T(470, 120, 'pressure increases with depth', 'sm') + T(470, 142, 'and with the density of the liquid', 'sm') + arrow(390, 60, 390, 240, 'acc', 9) + T(380, 150, 'depth', 'sm', 'end'), 'Pressure in a liquid increases with depth'),

  waves: () => svg(660, 300, (() => {
    let s = L(30, 90, 630, 90, 'dash') + wave(30, 90, 600, 50, 200) + arrow(80, 30, 280, 30, 'thin', 6) + arrow(280, 30, 80, 30, 'thin', 6) + T(180, 18, 'wavelength λ', 'sm') + arrow(80, 90, 80, 42, 'ink', 7) + T(90, 70, 'amplitude', 'sm', 'start') + T(630, 160, 'Transverse: vibrations ⟂ direction of travel', 'sm', 'end');
    for (let i = 0; i < 60; i++) { const x = 30 + i * 10 + 6 * Math.sin((i * 2 * Math.PI) / 12); s += L(x, 200, x, 260, 'thin'); }
    return s + T(108, 186, 'compression', 'sm') + T(168, 276, 'rarefaction', 'sm') + T(630, 286, 'Longitudinal: vibrations ∥ direction of travel', 'sm', 'end');
  })(), 'Transverse and longitudinal waves'),

  em: () => svg(680, 200, (() => { const n = ['Radio', 'Micro-', 'Infrared', 'Visible', 'UV', 'X-rays', 'Gamma']; let s = ''; n.forEach((t, i) => { s += R(20 + i * 92, 60, 88, 50, i === 3 ? 'soft' : 'paper', 6) + R(20 + i * 92, 60, 88, 50, 'ink', 6) + T(64 + i * 92, 85, t === 'Micro-' ? 'Microwave' : t, 'sm'); }); return s + wave(20, 30, 640, 10, 0, 'thin').replace(/.*/, '') + `<polyline class="acc" points="${Array.from({ length: 321 }, (_, k) => { const x = 20 + k * 2; const ph = (k * 2) * (0.02 + (k / 320) * 0.25); return `${x},${30 - 10 * Math.sin(ph)}`; }).join(' ')}"/>` + arrow(40, 140, 640, 140, 'acc', 10) + T(340, 158, 'frequency and energy increase →', 'sm') + arrow(640, 180, 40, 180, 'ink', 10) + T(340, 196, '← wavelength increases', 'sm'); })(), 'The electromagnetic spectrum'),

  refraction: () => svg(680, 280, R(80, 90, 200, 110, 'water', 4) + R(80, 90, 200, 110, 'ink', 4) + T(180, 220, 'glass block', 'mono') + L(140, 40, 140, 250, 'dash') + arrow(60, 30, 140, 90, 'acc', 0) + L(60, 30, 140, 90, 'acc') + L(140, 90, 180, 200, 'acc') + arrow(180, 200, 260, 260, 'acc', 9) + T(124, 60, 'i', 'acct') + T(150, 122, 'r', 'acct') + T(150, 30, 'normal', 'sm', 'start') + T(180, 244, 'enters glass, slows, bends towards the normal', 'sm') +
    E(520, 140, 12, 80, 'soft') + E(520, 140, 12, 80) + L(380, 140, 660, 140, 'dash') + [100, 140, 180].map((y) => L(380, y, 520, y, 'acc') + arrow(520, y, 600 + (600 - 520) * 0 , y + (140 - y) * 1, 'acc', 8) + L(600, 140, 650, 140 + (140 - y) * 0.6, 'acc')).join('') + C(600, 140, 4, 'inkf') + T(600, 160, 'F', 'acct') + T(520, 238, 'convex lens: parallel rays meet at the principal focus', 'sm'), 'Refraction in a glass block and a converging lens'),

  scope: () => svg(660, 250, [['quiet', 14, 40], ['loud', 34, 40], ['low pitch', 26, 60], ['high pitch', 26, 22]].map(([t, A, wl], i) => { const x = 20 + (i % 2) * 330, y = 20 + Math.floor(i / 2) * 115; return R(x, y, 300, 95, 'paper', 8) + R(x, y, 300, 95, 'thin', 8) + L(x, y + 50, x + 300, y + 50, 'dash') + wave(x + 10, y + 50, 280, A, wl) + T(x + 12, y + 14, t, 'mono', 'start'); }).join(''), 'Oscilloscope traces: amplitude ↔ loudness, frequency ↔ pitch'),

  magnet: () => svg(640, 260, (() => { let s = ''; for (let k = 1; k <= 4; k++) { const h = 22 * k; s += P(`M200 130 C200 ${130 - h * 1.8} 440 ${130 - h * 1.8} 440 130`, 'thin') + P(`M200 130 C200 ${130 + h * 1.8} 440 ${130 + h * 1.8} 440 130`, 'thin'); s += arrow(318, 130 - h * 1.35, 326, 130 - h * 1.35, 'ink', 8) + arrow(318, 130 + h * 1.35, 326, 130 + h * 1.35, 'ink', 8); } return s + R(220, 110, 100, 40, 'accf', 4) + R(320, 110, 100, 40, 'bluef', 4) + T(270, 131, 'N', 'w') + T(370, 131, 'S', 'w') + L(120, 130, 220, 130, 'thin') + L(420, 130, 520, 130, 'thin') + arrow(140, 130, 150, 130, 'ink', 0) + T(320, 252, 'field lines go from north to south; closer lines = stronger field', 'sm'); })(), 'Magnetic field around a bar magnet'),

  motor: () => svg(640, 260, R(60, 60, 110, 140, 'accf', 6) + T(115, 131, 'N', 'w') + R(330, 60, 110, 140, 'bluef', 6) + T(385, 131, 'S', 'w') + [90, 130, 170].map((y) => arrow(176, y, 324, y, 'thin', 7)).join('') + C(250, 130, 14, 'paper') + C(250, 130, 14) + C(250, 130, 3, 'inkf') + T(250, 160, 'current out of page', 'mono') + arrow(250, 112, 250, 36, 'acc', 10) + T(266, 46, 'force (motion)', 'acct', 'start') + T(250, 220, 'field N → S', 'sm') +
    T(540, 70, 'Fleming’s left-hand rule', '') + T(540, 104, 'First finger: Field', 'sm') + T(540, 126, 'seCond finger: Current', 'sm') + T(540, 148, 'thuMb: Motion (force)', 'sm') + T(540, 184, 'F = BIl', 'acct'), 'The motor effect'),

  transformer: () => svg(640, 260, R(160, 40, 320, 180, 'greyf', 6) + R(200, 80, 240, 100, 'paper', 4) + R(160, 40, 320, 180, 'ink', 6) + R(200, 80, 240, 100, 'ink', 4) + Array.from({ length: 5 }, (_, i) => E(180, 90 + i * 20, 28, 6, 'acc')).join('') + Array.from({ length: 9 }, (_, i) => E(460, 82 + i * 12, 28, 5, 'blue')).join('') + L(152, 90, 80, 90, 'acc') + L(152, 170, 80, 170, 'acc') + L(488, 82, 560, 82, 'blue') + L(488, 178, 560, 178, 'blue') + T(60, 130, 'Vp, Np', 'acct', 'end') + T(580, 130, 'Vs, Ns', '', 'start') + T(320, 130, 'iron core', 'mono') + T(320, 244, 'step-up: more turns on the secondary coil', 'sm'), 'A step-up transformer'),

  orbits: () => svg(640, 280, [40, 70, 100, 140].map((r) => E(220, 140, r * 1.6, r * 0.62, 'thin')).join('') + C(220, 140, 22, 'accf') + T(220, 141, 'Sun', 'w') + C(220 + 64, 140, 5, 'inkf') + C(220 - 112 * 0.98, 140 + 18, 6, 'bluef') + C(220 + 160, 140 - 34, 6, 'accf') + C(220 - 224 * 0.9, 140 - 30, 9, 'greyf') +
    C(530, 150, 26, 'bluef') + C(530, 150, 66, 'dash') + C(530, 84, 6, 'inkf') + arrow(536, 84, 596, 84, 'acc', 9) + arrow(530, 90, 530, 120, 'ink', 8) + T(600, 70, 'velocity', 'acct', 'end') + T(556, 108, 'gravity', 'sm', 'start') + T(530, 240, 'speed constant, direction', 'sm') + T(530, 258, 'changes → it accelerates', 'sm'), 'Orbits in the solar system'),

  stars: () => svg(680, 280, box(10, 115, 90, 46, 'nebula') + arrow(102, 138, 128, 138, 'acc', 8) + box(130, 115, 96, 46, 'protostar') + arrow(228, 138, 254, 138, 'acc', 8) + box(256, 115, 110, 46, 'main sequence') + arrow(368, 128, 400, 70, 'acc', 8) + arrow(368, 148, 400, 206, 'acc', 8) +
    box(402, 46, 90, 46, 'red giant') + arrow(494, 69, 510, 69, 'acc', 8) + box(512, 46, 80, 46, 'white dwarf') + arrow(594, 69, 606, 69, 'acc', 6) + T(636, 69, 'black', 'sm') + T(636, 85, 'dwarf', 'sm') + T(456, 30, 'stars about the size of the Sun', 'mono') +
    box(402, 184, 110, 46, 'red supergiant') + arrow(514, 207, 530, 207, 'acc', 8) + box(532, 184, 90, 46, 'supernova') + arrow(600, 232, 600, 250, 'acc', 6) + T(560, 266, 'neutron star or black hole', 'sm') + T(456, 250, 'much more massive stars', 'mono'), 'The life cycle of a star'),

  redshift: () => svg(640, 220, (() => { const sp = (y, shift, t) => { let s = `<defs><linearGradient id="spec${y}" x1="0" x2="1"><stop offset="0" stop-color="#6a3cff"/><stop offset=".25" stop-color="#2f6bff"/><stop offset=".45" stop-color="#18b46b"/><stop offset=".62" stop-color="#ffd21f"/><stop offset=".8" stop-color="#ff8a1f"/><stop offset="1" stop-color="#e5281e"/></linearGradient></defs><rect x="130" y="${y}" width="480" height="44" rx="6" fill="url(#spec${y})"/>`; [180, 260, 380, 450].forEach((x) => { s += `<rect x="${x + shift}" y="${y}" width="4" height="44" fill="#111"/>`; }); return s + T(120, y + 22, t, 'sm', 'end'); }; return sp(40, 0, 'Sun / lab') + sp(130, 46, 'distant galaxy') + arrow(420, 108, 480, 108, 'acc', 8) + T(370, 196, 'lines shift towards the red end → galaxy moving away', 'sm'); })(), 'Red-shift in the spectrum of a distant galaxy'),
};
