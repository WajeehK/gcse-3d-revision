import * as K from './lib.js';
import { shellsOf, nucleus } from './physics.js';
const { L, R, C, T, P, pl, poly, arrow, beaker, flask, tube, bunsen, thermo, clamp, lerp, sm, fx, part, op, tr, card, fill, dot, txt, line, path, plot, flowDots, swarm, rnd, ACC, INK, INK2, INK3, SOFT, COL } = K;
const E = K.E;
const bar = (x, y, w, h, frac, color, label, val) => fill(x, y, w, h, '#ece6d8', 4) + fill(x, y, w * clamp(frac), h, color, 4) + T(x, y - 9, label, 'sm', 'start') + T(x + w, y - 9, val, 'mono', 'end');
const box = (x, y, w, h, title, lines) => card(x, y, w, h) + T(x + 14, y + 20, title, 'mono', 'start') + lines.map((l, i) => (Array.isArray(l) ? txt(x + 14, y + 46 + i * 24, l[0], 15, INK, 'start', 600) : T(x + 14, y + 46 + i * 24, l, 'sm', 'start'))).join('');
const bubbles = (x, y, w, h, n, t, rate, r = 3) => { let s = ''; for (let i = 0; i < n; i++) { const ph = (t * rate * (0.6 + rnd(i) * 0.8) + rnd(i + 5)) % 1; s += C(x + rnd(i + 11) * w, y + h - ph * h, r * (0.6 + rnd(i + 3) * 0.6), 'thin'); } return s; };
const atomC = (x, y, sym, r = 16, c = '#fff') => dot(x, y, r, c, 'var(--ink)') + txt(x, y + 1, sym, r > 13 ? 13 : 11, c === '#fff' ? INK : '#fff', 'middle', 600);
const M = {};

const EL20 = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
const MASS = [1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35.5, 40, 39, 40];
const NAMES = ['hydrogen', 'helium', 'lithium', 'beryllium', 'boron', 'carbon', 'nitrogen', 'oxygen', 'fluorine', 'neon', 'sodium', 'magnesium', 'aluminium', 'silicon', 'phosphorus', 'sulfur', 'chlorine', 'argon', 'potassium', 'calcium'];
const groupOf = (z) => (z === 1 ? 1 : z === 2 ? 0 : [1, 2, 3, 4, 5, 6, 7, 0][(z <= 10 ? z - 3 : z <= 18 ? z - 11 : z - 19)]);
const periodOf = (z) => (z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : 4);

M['c-atoms'] = {
  title: 'Atomic structure & electron configuration', dur: 10, live: true,
  sliders: [{ k: 'z', label: 'Atomic number', min: 1, max: 20, step: 1, v: 11, fmt: (z) => `${z} · ${EL20[z - 1]}` }],
  parts: { nucleus: { title: 'Nucleus', info: 'Protons (relative charge +1, mass 1) and neutrons (charge 0, mass 1).', terms: ['nucleus'] }, electron: { title: 'Electrons', info: 'Relative charge −1, almost no mass. Fill shells 2, 8, 8 …', terms: ['electrons', 'electron', 'shells'] } },
  draw: ({ v, t }) => {
    const z = v.z, A = Math.round(MASS[z - 1]), N = A - z, sh = shellsOf(z); let s = part('nucleus', nucleus(190, 190, z, N, z > 12 ? 3.3 : 4.2)), e = '';
    sh.forEach((n, i) => { const r = 52 + i * 36; s += C(190, 190, r, 'thin'); for (let k = 0; k < n; k++) { const a = t * (0.5 - i * 0.1) + (k * 2 * Math.PI) / n; e += dot(190 + r * Math.cos(a), 190 + r * Math.sin(a), 5, COL.blue); } });
    return s + part('electron', e) + box(380, 30, 200, 330, NAMES[z - 1], [[`${EL20[z - 1]}  (Z = ${z}, A = ${A})`], `protons: ${z}`, `neutrons: ${A} − ${z} = ${N}`, `electrons: ${z}`, [`${sh.join(', ')}`], `group ${groupOf(z)} · period ${periodOf(z)}`, `outer electrons: ${sh[sh.length - 1]}`, z === 17 ? 'Cl Ar is 35.5: isotopes' : 'isotopes: same Z, different A']);
  },
};

M['c-atom-history'] = {
  title: 'Development of the atomic model',
  steps: [{ label: 'Dalton', d: 3, info: '<b>Dalton (early 1800s)</b>: atoms are tiny solid spheres that cannot be divided.' }, { label: 'Plum pudding', short: 'Thomson', d: 3, info: '<b>Thomson (1897)</b> discovered the electron: a ball of positive charge with electrons embedded — the <b>plum pudding model</b>.' }, { label: 'Alpha scattering', short: 'Rutherford', d: 4.5, info: '<b>Rutherford, Geiger & Marsden</b>: most alpha particles passed straight through gold foil; a few were deflected — so mass and positive charge are concentrated in a tiny <b>nucleus</b>.' }, { label: 'Bohr', d: 3, info: '<b>Bohr</b>: electrons orbit the nucleus at specific distances — <b>shells</b> (energy levels).' }, { label: 'Chadwick', d: 3, info: '<b>Chadwick (1932)</b> proved the existence of the <b>neutron</b> in the nucleus.' }],
  draw: ({ step, p, t }) => {
    const cx = 300, cy = 190;
    if (step === 0) return dot(cx, cy, 80, '#c9cdd6', 'var(--ink)') + E(cx - 25, cy - 25, 25, 15, 'thin') + T(cx, cy + 120, 'solid, indivisible sphere', 'sm');
    if (step === 1) return dot(cx, cy, 90, 'var(--accent-soft)', 'var(--accent)') + Array.from({ length: 12 }, (_, i) => dot(cx + Math.cos(i * 2.4) * 60 * Math.sqrt(rnd(i)), cy + Math.sin(i * 2.4) * 60 * Math.sqrt(rnd(i)), 7, COL.blue) + txt(cx + Math.cos(i * 2.4) * 60 * Math.sqrt(rnd(i)), cy + Math.sin(i * 2.4) * 60 * Math.sqrt(rnd(i)), '−', 11, '#fff', 'middle', 700)).join('') + T(cx, cy + 120, 'positive “pudding” with negative electrons', 'sm');
    if (step === 2) { let s = R(300, 40, 8, 300, 'greyf') + T(304, 360, 'gold foil', 'mono'); for (let i = 0; i < 9; i++) { const y = 70 + i * 30, x = 30 + ((t * 220 + i * 37) % 560); const dev = i === 4 ? 1 : i === 2 || i === 6 ? 0.3 : 0; if (x < 304 || !dev) s += dot(x, y, 4, ACC); else { const k = x - 304; s += dot(i === 4 ? 304 - k : 304 + k, y + (i === 2 ? -1 : 1) * k * dev * (i === 4 ? 0 : 1), 4, ACC); } } return s + dot(304, 190, 3, INK); }
    if (step === 3) return C(cx, cy, 14, 'accf') + [60, 100, 140].map((r, i) => C(cx, cy, r, 'thin') + dot(cx + r * Math.cos(t * (1 - i * 0.2)), cy + r * Math.sin(t * (1 - i * 0.2)), 6, COL.blue)).join('') + T(cx, cy + 165, 'electrons in fixed shells', 'sm');
    return nucleus(cx, cy, 6, 6, 9) + T(cx, cy + 80, 'protons (red) + neutrons (grey)', 'sm');
  },
};

M['c-periodic-table'] = {
  title: 'The periodic table', dur: 8,
  sliders: [{ k: 'z', label: 'Element', min: 1, max: 20, step: 1, v: 12, fmt: (z) => `${z} ${EL20[z - 1]}` }],
  choose: [{ k: 'show', label: 'Highlight', opts: [['mn', 'Metals / non-metals'], ['g', 'Group'], ['p', 'Period']] }],
  draw: ({ v }) => {
    const col = (z) => { const g = groupOf(z); return g === 0 ? 7 : g - 1; }, metal = (z) => [3, 4, 11, 12, 13, 19, 20].includes(z);
    let s = '';
    for (let z = 1; z <= 20; z++) { const c = z === 1 ? 0 : col(z), r = periodOf(z) - 1, x = 40 + c * 66, y = 40 + r * 66, sel = z === v.z;
      const hl = v.show === 'mn' ? (metal(z) ? '#dbe8ff' : '#fde2d6') : v.show === 'g' ? (groupOf(z) === groupOf(v.z) ? SOFT : '#f4f0e7') : periodOf(z) === periodOf(v.z) ? SOFT : '#f4f0e7';
      s += fill(x, y, 60, 60, hl, 6) + R(x, y, 60, 60, sel ? 'acc' : 'thin', 6) + T(x + 8, y + 12, `${z}`, 'mono', 'start') + txt(x + 30, y + 34, EL20[z - 1], 18, INK, 'middle', 600); }
    ['1', '2', '3', '4', '5', '6', '7', '0'].forEach((g, i) => { s += T(70 + i * 66, 28, `group ${g}`, 'mono'); });
    const sh = shellsOf(v.z);
    return s + card(40, 320, 520, 60) + txt(56, 342, `${NAMES[v.z - 1]}: ${sh.join(',')} → group ${groupOf(v.z)} (outer electrons${groupOf(v.z) === 0 ? ': full shell' : ` = ${sh[sh.length - 1]}`}), period ${periodOf(v.z)} (${sh.length} shell${sh.length > 1 ? 's' : ''})`, 13, INK, 'start', 600) + T(56, 364, metal(v.z) ? 'metal: forms positive ions' : 'non-metal (left of the staircase = metals)', 'sm', 'start');
  },
};

const GRP = {
  g1: { n: ['Li', 'Na', 'K'], info: ['lithium fizzes steadily', 'sodium melts into a ball, fizzes rapidly', 'potassium burns with a lilac flame'], trend: 'Reactivity increases down group 1: the outer electron is further from the nucleus, so it is lost more easily.', eq: '2M + 2H₂O → 2MOH + H₂' },
  g7: { n: ['F', 'Cl', 'Br', 'I'], info: ['pale yellow gas', 'green gas', 'red-brown liquid', 'grey solid, purple vapour'], trend: 'Reactivity decreases down group 7: the outer shell is further from the nucleus, so an electron is gained less easily. Melting and boiling points increase.', eq: 'Cl₂ + 2KBr → 2KCl + Br₂' },
  g0: { n: ['He', 'Ne', 'Ar'], info: ['very low boiling point', 'used in signs', 'used in light bulbs'], trend: 'Noble gases are unreactive: they have a full outer shell. Boiling points increase down the group.', eq: '' },
};
M['c-groups'] = {
  title: 'Groups 1, 7 and 0', dur: 6, live: true,
  choose: [{ k: 'g', label: 'Group', opts: [['g1', 'Group 1'], ['g7', 'Group 7'], ['g0', 'Group 0']] }],
  sliders: [{ k: 'i', label: 'Down the group', min: 0, max: 2, step: 1, v: 1, fmt: (x) => ['1st', '2nd', '3rd'][x] }],
  caption: ({ v }) => GRP[v.g].trend,
  draw: ({ v, t }) => {
    const G = GRP[v.g], i = Math.min(v.i, G.n.length - 1), sym = G.n[i]; let s = G.n.map((n, j) => fill(40, 40 + j * 64, 60, 56, j === i ? ACC : '#ece6d8', 6) + txt(70, 68 + j * 64, n, 18, j === i ? '#fff' : INK, 'middle', 600)).join('') + arrow(116, 50, 116, 40 + G.n.length * 64 - 10, 'thin');
    if (v.g === 'g1') { const rate = [1, 2.2, 4][i]; s += beaker(200, 120, 220, 180, 0.7) + dot(310 + Math.sin(t * rate * 3) * 40 * rate / 4, 172, 10 + i * 2, '#c9cdd6', 'var(--ink)') + bubbles(220, 175, 180, 110, 8 + i * 10, t, rate) + (i === 2 ? path(`M300 160 q10 -30 0 -55 q-10 25 0 55z`, '#b06ad8', 2, 'rgba(176,106,216,.35)') : '') + T(310, 320, G.info[i], 'sm') + T(310, 345, G.eq, 'mono'); }
    else if (v.g === 'g7') { const cols = ['#f2e59a', '#a9d77a', '#a8452a', '#6a4fc9']; s += tube(280, 110, 40, 180, 0.6, 'water') + fill(282, 110, 36, 100, cols[i], 6, 0.55) + T(300, 320, `${sym}: ${G.info[i]}`, 'sm') + T(300, 345, 'a more reactive halogen displaces a less reactive one: ' + G.eq, 'mono'); }
    else s += dot(300, 200, 60, '#f4f0e7', 'var(--ink)') + Array.from({ length: 8 }, (_, k) => dot(300 + 60 * Math.cos(k * Math.PI / 4), 200 + 60 * Math.sin(k * Math.PI / 4), 6, COL.blue)).join('') + T(300, 290, `${sym}: full outer shell → stable; ${G.info[i]}`, 'sm');
    return s;
  },
};

const IONS = [['Cu²⁺', '#2f7fd8', 'blue'], ['Fe²⁺', '#7fb069', 'pale green'], ['Fe³⁺', '#c26a2e', 'orange-brown'], ['Ni²⁺', '#58b368', 'green'], ['Mn²⁺', '#f3c6d3', 'pale pink']];
M['c-transition-metals'] = {
  title: 'Transition metals vs group 1', dur: 6,
  sliders: [{ k: 'i', label: 'Ion in solution', min: 0, max: 4, step: 1, v: 0, fmt: (x) => IONS[x][0] }],
  draw: ({ v }) => {
    const [ion, c, name] = IONS[v.i];
    return beaker(40, 100, 180, 200, 0.7) + fill(44, 162, 172, 134, c, 4, 0.75) + T(130, 320, `${ion} compounds are ${name}`, 'sm') + card(250, 40, 330, 300) + T(266, 62, 'transition metals compared with group 1', 'mono', 'start') + bar(266, 100, 290, 10, 0.85, ACC, 'melting point', 'much higher') + bar(266, 140, 290, 10, 0.8, ACC, 'density', 'higher') + bar(266, 180, 290, 10, 0.8, ACC, 'strength & hardness', 'higher') + bar(266, 220, 290, 10, 0.25, COL.blue, 'reactivity with water / O₂', 'much lower') + T(266, 262, '• form ions with different charges (Fe²⁺, Fe³⁺)', 'sm', 'start') + T(266, 284, '• form coloured compounds', 'sm', 'start') + T(266, 306, '• useful catalysts (Fe in the Haber process)', 'sm', 'start');
  },
};

const MOL = {
  H2: { c: 'H', o: ['H'], b: [1], a: [0], cl: [], ol: 0, f: 'H₂' }, Cl2: { c: 'Cl', o: ['Cl'], b: [1], a: [0], cl: [90, 180, 270], ol: 3, f: 'Cl₂' }, HCl: { c: 'Cl', o: ['H'], b: [1], a: [0], cl: [90, 180, 270], ol: 0, f: 'HCl' }, H2O: { c: 'O', o: ['H', 'H'], b: [1, 1], a: [210, 330], cl: [60, 120], ol: 0, f: 'H₂O' }, NH3: { c: 'N', o: ['H', 'H', 'H'], b: [1, 1, 1], a: [270, 30, 150], cl: [90], ol: 0, f: 'NH₃' }, CH4: { c: 'C', o: ['H', 'H', 'H', 'H'], b: [1, 1, 1, 1], a: [0, 90, 180, 270], cl: [], ol: 0, f: 'CH₄' }, O2: { c: 'O', o: ['O'], b: [2], a: [0], cl: [130, 230], ol: 2, f: 'O₂' }, N2: { c: 'N', o: ['N'], b: [3], a: [0], cl: [180], ol: 1, f: 'N₂' }, CO2: { c: 'C', o: ['O', 'O'], b: [2, 2], a: [0, 180], cl: [], ol: 2, f: 'CO₂' },
};
M['c-covalent'] = {
  title: 'Covalent bonding · dot-and-cross', dur: 6,
  choose: [{ k: 'm', label: 'Molecule', opts: Object.entries(MOL).map(([k, m]) => [k, m.f]), v: 'H2O' }],
  parts: { pair: { title: 'Shared pair', info: 'A covalent bond is a shared pair of electrons between two non-metal atoms.', terms: ['shared pair', 'shared pairs', 'shared pair of electrons'] } },
  draw: ({ v }) => {
    const m = MOL[v.m], cx = 300, cy = 175, rad = (e) => (e === 'H' ? 38 : 54), rc = rad(m.c), deg = Math.PI / 180;
    const X = (x, y, a, r) => [x + r * Math.cos(a * deg), y - r * Math.sin(a * deg)];
    const pairAt = (x, y, a, r, k1, k2) => { const [px, py] = X(x, y, a, r), qx = -Math.sin(a * deg) * 5, qy = -Math.cos(a * deg) * 5; return mark(px - qx, py - qy, k1) + mark(px + qx, py + qy, k2); };
    const mark = (x, y, k) => (k === 'd' ? dot(x, y, 4.2, COL.blue) : txt(x, y + 0.5, '×', 13, ACC, 'middle', 700));
    let s = C(cx, cy, rc, 'ink') + txt(cx, cy, m.c, 22, INK, 'middle', 600), pairs = '';
    m.o.forEach((o, i) => {
      const a = m.a[i], ro = rad(o), d = rc + ro - 22, [ox, oy] = X(cx, cy, a, d), mid = rc - 11;
      s += C(ox, oy, ro, 'ink') + txt(ox, oy, o, 20, INK, 'middle', 600);
      for (let b = 0; b < m.b[i]; b++) { const off = (b - (m.b[i] - 1) / 2) * 15, [bx, by] = X(cx, cy, a, mid), px = -Math.sin(a * deg) * off, py = -Math.cos(a * deg) * off; pairs += mark(bx + px - Math.cos(a * deg) * 5, by + py + Math.sin(a * deg) * 5, 'd') + mark(bx + px + Math.cos(a * deg) * 6, by + py - Math.sin(a * deg) * 6, 'x'); }
      const outs = m.ol === 1 ? [0] : m.ol === 2 ? [-55, 55] : m.ol === 3 ? [-90, 0, 90] : [];
      outs.forEach((da) => { s += pairAt(ox, oy, a + da, ro - 13, 'x', 'x'); });
    });
    m.cl.forEach((a) => { s += pairAt(cx, cy, a, rc - 13, 'd', 'd'); });
    const nb = m.b.reduce((x, y) => x + y, 0);
    return s + part('pair', pairs) + T(130, 330, '● electrons from the central atom   × electrons from the other atom(s)', 'sm', 'start') + card(20, 345, 560, 42) + txt(36, 366, `${m.f}: ${nb} shared pair${nb > 1 ? 's' : ''}${m.b.includes(2) ? ' (double bonds)' : m.b.includes(3) ? ' (a triple bond)' : ''} · every atom has a full outer shell · small molecule → low boiling point`, 12.5, INK, 'start', 500);
  },
};

const hexSheet = (ox, oy, rows, cols, r, cls = 'ink') => { let s = ''; const w = r * Math.sqrt(3); for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = ox + i * w + (j % 2) * w / 2, y = oy + j * r * 1.5; s += poly(Array.from({ length: 6 }, (_, k) => [x + r * Math.cos(Math.PI / 6 + k * Math.PI / 3), y + r * Math.sin(Math.PI / 6 + k * Math.PI / 3)]), cls); } return s; };
M['c-giant-covalent'] = {
  title: 'Giant covalent structures · 2.5D',
  choose: [{ k: 's', label: 'Structure', opts: [['graphite', 'Graphite'], ['diamond', 'Diamond'], ['graphene', 'Graphene']] }],
  parts: { layer: { title: 'Layers of hexagons', info: 'In graphite each carbon bonds to 3 others in hexagonal layers. Weak forces between layers let them slide (soft, slippery).', terms: ['layers'] }, deloc: { title: 'Delocalised electrons', info: 'One electron per carbon is free to move — so graphite and graphene conduct electricity.', terms: ['delocalised electrons', 'delocalised'] }, bond: { title: 'Covalent bonds', info: 'Strong covalent bonds: lots of energy is needed to break them → very high melting points.', terms: ['covalent bonds', 'strong covalent'] } },
  layers: ({ v, t }) => {
    if (v.s === 'diamond') return [-1.5, -0.5, 0.5, 1.5].map((z, i) => ({ part: 'bond', z: z * 2, body: Array.from({ length: 16 }, (_, k) => { const x = 160 + (k % 4) * 90 + (i % 2) * 45, y = 90 + Math.floor(k / 4) * 70 + (i % 2) * 35; return L(x, y, x + 45, y + 35, 'thin') + L(x, y, x - 45, y + 35, 'thin') + dot(x, y, 7, '#444b5c'); }).join('') }));
    const n = v.s === 'graphene' ? 1 : 4;
    return Array.from({ length: n }, (_, i) => ({ part: i === 0 ? 'layer' : 'layer', z: (i - (n - 1) / 2) * 3, body: hexSheet(150 + (i % 2) * 15, 90, 7, 8, 24, 'ink') + (i === 0 || n === 1 ? op(0.9, Array.from({ length: 14 }, (_, k) => dot(160 + ((k * 61 + t * 60 * (1 + (k % 3))) % 330), 100 + (k % 7) * 36, 3.2, COL.blue)).join('')) : '') }));
  },
  caption: ({ v }) => ({ graphite: 'Graphite: layers of hexagons, each C bonded to 3 others; free electrons → conducts; layers slide → soft. Drag to rotate.', diamond: 'Diamond: each C bonded to 4 others in a rigid lattice → very hard, very high melting point, does not conduct.', graphene: 'Graphene: a single layer of graphite — strong, light, conducts electricity.' })[v.s],
};

M['c-metallic'] = {
  title: 'Metallic bonding & alloys', dur: 8, live: true,
  choose: [{ k: 'm', label: 'Metal', opts: [['pure', 'Pure metal'], ['alloy', 'Alloy']] }, { k: 'p', label: 'Action', opts: [['none', 'At rest'], ['v', 'Apply p.d.'], ['f', 'Apply force']] }],
  parts: { ion: { title: 'Positive metal ions', info: 'Arranged in regular layers (a giant lattice).', terms: ['positive ions', 'metal ions'] }, sea: { title: 'Delocalised electrons', info: 'A “sea” of free electrons; strong electrostatic attraction to the ions = metallic bond. They carry charge and thermal energy.', terms: ['delocalised electrons', 'sea of'] } },
  draw: ({ v, t }) => {
    let ions = '', e = ''; const slide = v.p === 'f' && v.m === 'pure' ? (t % 4) * 15 : 0;
    for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) { const big = v.m === 'alloy' && (i * 7 + j * 3) % 11 === 0; const x = 80 + i * 52 + (j < 2 ? slide : 0) + (v.m === 'alloy' && !big ? Math.sin(i + j) * 4 : 0), y = 80 + j * 52; ions += dot(x, y, big ? 24 : 18, big ? '#9aa1ad' : 'var(--accent-soft)', 'var(--ink)') + txt(x, y + 1, '+', 14, INK, 'middle', 700); }
    for (let k = 0; k < 40; k++) { const drift = v.p === 'v' ? t * 70 : 0, x = 60 + ((rnd(k) * 480 + drift + Math.sin(t * 2 + k) * 14) % 480), y = 64 + ((rnd(k + 9) * 240 + Math.cos(t * 1.7 + k) * 12) % 240); e += dot(x, y, 3.5, COL.blue); }
    const msg = v.p === 'v' ? 'electrons drift → metals conduct electricity' : v.p === 'f' ? (v.m === 'pure' ? 'layers slide over each other → metals are malleable' : 'different-sized atoms distort the layers → harder to slide → alloys are harder') : 'strong attraction between positive ions and delocalised electrons → high melting points';
    return part('ion', ions) + part('sea', e) + card(20, 340, 560, 40) + txt(36, 360, msg, 13.5, INK, 'start', 600);
  },
};

M['c-states'] = {
  title: 'States of matter', dur: 10, live: true,
  sliders: [{ k: 'T', label: 'Temperature', min: -100, max: 200, step: 5, v: 20, unit: '°C' }],
  choose: [{ k: 'sub', label: 'Substance', opts: [['w', 'Water (0 / 100 °C)'], ['e', 'Ethanol (−114 / 78 °C)']] }],
  draw: ({ v, st, dt }) => {
    const [mp, bp] = v.sub === 'w' ? [0, 100] : [-114, 78], state = v.T < mp ? 'solid' : v.T < bp ? 'liquid' : 'gas', sym = { solid: '(s)', liquid: '(l)', gas: '(g)' }[state];
    const desc = { solid: 'regular arrangement, vibrate about fixed positions; strong forces', liquid: 'random arrangement, close together, move around each other', gas: 'random, far apart, move quickly in all directions; very weak forces' }[state];
    let s = R(40, 40, 300, 280, 'ink', 6) + swarm(st, 'p' + state, 36, [42, 42, 296, 276], state, 0.6 + (v.T + 100) / 200, dt, { r: 10 });
    const sc = (x) => 380 + ((x + 150) / 360) * 190;
    s += card(360, 40, 220, 280) + T(374, 62, 'temperature scale', 'mono', 'start') + L(sc(-150), 120, sc(210), 120) + fill(sc(-150), 112, sc(mp) - sc(-150), 16, '#dbe8ff', 0) + fill(sc(mp), 112, sc(bp) - sc(mp), 16, '#bcd2ff', 0) + fill(sc(bp), 112, sc(210) - sc(bp), 16, '#fde2d6', 0) + T(sc(mp), 142, `mp ${mp}`, 'mono') + T(sc(bp), 158, `bp ${bp}`, 'mono') + C(sc(v.T), 120, 6, 'accf') + txt(374, 200, `${state} ${sym}`, 22, INK, 'start', 600) + T(374, 236, desc.split(';')[0], 'sm', 'start') + T(374, 256, (desc.split(';')[1] || '').trim(), 'sm', 'start');
    return s + T(190, 345, 'melting/boiling: energy overcomes the forces between particles', 'sm');
  },
};

M['c-nanoparticles'] = {
  title: 'Surface area to volume ratio', dur: 6,
  sliders: [{ k: 'L', label: 'Cube side', min: 1, max: 100, step: 1, v: 10, unit: 'nm' }],
  draw: ({ v }) => {
    const sa = 6 * v.L * v.L, vol = v.L ** 3, ratio = sa / vol, cls = v.L <= 100 ? 'nanoparticle (1–100 nm)' : 'fine';
    const pg = plot({ x: 300, y: 30, w: 280, h: 260, x0: 1, x1: 100, y1: 6, origin: false, xl: 'side / nm', yl: 'SA : V', title: 'SA:V = 6 ÷ side', xt: [[10, '10'], [50, '50'], [100, '100']], yt: [[1, '1'], [3, '3'], [6, '6']], fns: [[(x) => 6 / x]], pts: [[v.L, ratio]] });
    const s0 = 40 + v.L * 1.4, x = 150 - s0 / 2, y = 150 - s0 / 2;
    return poly([[x, y], [x + s0, y], [x + s0 + s0 * 0.35, y - s0 * 0.35], [x + s0 * 0.35, y - s0 * 0.35]], 'soft') + poly([[x, y], [x + s0, y], [x + s0 + s0 * 0.35, y - s0 * 0.35], [x + s0 * 0.35, y - s0 * 0.35]]) + R(x, y, s0, s0, 'paper') + R(x, y, s0, s0, 'ink') + poly([[x + s0, y], [x + s0 + s0 * 0.35, y - s0 * 0.35], [x + s0 + s0 * 0.35, y + s0 * 0.65], [x + s0, y + s0]]) + pg.s + box(20, 300, 560, 80, cls, [`surface area ${fx(sa, 0)} nm² · volume ${fx(vol, 0)} nm³ · ratio ${ratio.toFixed(2)} : 1`, 'side ÷10 → SA:V ×10 → nanoparticles are very reactive / good catalysts']);
  },
};

const REACT = { mg: ['Magnesium burns in oxygen', '2Mg + O₂ → 2MgO', 1, 'mass increases: oxygen from the air is added'], caco3: ['Heating calcium carbonate', 'CaCO₃ → CaO + CO₂', -1, 'mass decreases: CO₂ gas escapes'], ppt: ['Precipitation (sealed)', 'CuSO₄ + 2NaOH → Cu(OH)₂ + Na₂SO₄', 0, 'mass stays the same: nothing enters or leaves']};
M['c-conservation-mass'] = {
  title: 'Conservation of mass', dur: 8,
  choose: [{ k: 'r', label: 'Reaction', opts: [['ppt', 'Closed system'], ['mg', 'Mg + O₂ (open)'], ['caco3', 'CaCO₃ (open)']] }],
  draw: ({ v, u }) => {
    const [name, eq, dir, why] = REACT[v.r], p = sm(0, 0.8, u), m0 = v.r === 'mg' ? 2.4 : v.r === 'caco3' ? 10 : 50, m = v.r === 'mg' ? m0 + 1.6 * p : v.r === 'caco3' ? m0 - 4.4 * p : m0;
    let s = R(100, 300, 220, 14, 'inkf', 3) + R(110, 314, 200, 40, 'paper', 6) + R(110, 314, 200, 40, 'ink', 6) + txt(210, 335, `${m.toFixed(2)} g`, 18, INK, 'middle', 600);
    if (v.r === 'ppt') s += flask(160, 150, 100, 150, 0.4, 'water') + fill(180, 265, 60, 30, '#2f7fd8', 4, p * 0.8) + R(196, 140, 28, 14, 'inkf', 3);
    else if (v.r === 'mg') s += R(150, 250, 120, 50, 'paper', 6) + R(150, 250, 120, 50, 'ink', 6) + dot(210, 270, 12 + p * 4, p > 0.1 ? '#f4f0e7' : '#c9cdd6', 'var(--ink)') + (p > 0 && p < 1 ? dot(210, 262, 22, 'rgba(255,255,255,.9)') : '');
    else s += tube(190, 170, 40, 130, 0.35, 'greyf') + bubbles(196, 110, 30, 60, 6, u * 8, 1) + T(260, 120, 'CO₂ ↑', 'mono');
    return s + box(360, 40, 220, 240, name, [eq, '', why, '', 'in a balanced equation the', 'atoms on each side are equal']) + T(210, 380, 'mass of reactants = mass of products (closed system)', 'sm');
  },
};

const SUBST = { H2O: [18, 'water', 'H₂O'], CO2: [44, 'carbon dioxide', 'CO₂'], NaCl: [58.5, 'sodium chloride', 'NaCl'], Mg: [24, 'magnesium', 'Mg'], CaCO3: [100, 'calcium carbonate', 'CaCO₃'], C: [12, 'carbon', 'C'] };
M['c-moles'] = {
  title: 'Moles · n = m / Mr', dur: 6,
  choose: [{ k: 's', label: 'Substance', opts: Object.entries(SUBST).map(([k, [, , f]]) => [k, f]) }],
  sliders: [{ k: 'm', label: 'Mass', min: 1, max: 200, step: 1, v: 36, unit: 'g' }],
  draw: ({ v }) => {
    const [Mr, name, f] = SUBST[v.s], n = v.m / Mr, N = n * 6.02e23; let pile = '';
    for (let i = 0; i < Math.min(60, Math.round(n * 6)); i++) pile += dot(60 + (i % 10) * 22, 290 - Math.floor(i / 10) * 22, 9, ACC, 'var(--ink-2)');
    return pile + T(160, 320, `each dot ≈ 1/6 mol`, 'mono') + box(300, 40, 280, 300, `${name} ${f}`, [`Mr = ${Mr}`, `n = m ÷ Mr`, [`${v.m} ÷ ${Mr} = ${n.toFixed(3)} mol`], '', 'particles = n × 6.02 × 10²³', [`${N.toExponential(2).replace('e+', ' × 10^')}`], '', '1 mole = Avogadro constant of particles', 'mass of 1 mol = Mr in grams']);
  },
};

M['c-concentration'] = {
  title: 'Concentration of a solution', dur: 6,
  sliders: [{ k: 'm', label: 'Mass of NaOH', min: 1, max: 40, step: 1, v: 8, unit: 'g' }, { k: 'V', label: 'Volume', min: 50, max: 1000, step: 50, v: 250, unit: 'cm³' }],
  draw: ({ v }) => {
    const dm3 = v.V / 1000, c = v.m / dm3, mol = v.m / 40 / dm3, lvl = 0.25 + (v.V / 1000) * 0.65;
    return beaker(50, 60, 220, 270, lvl) + fill(54, 60 + 270 * (1 - lvl), 212, 270 * lvl - 2, ACC, 4, clamp(c / 200) * 0.8) + T(160, 350, `${v.V} cm³ = ${dm3.toFixed(2)} dm³`, 'mono') + box(300, 40, 280, 300, 'concentration', ['g/dm³ = mass ÷ volume', [`${v.m} ÷ ${dm3.toFixed(2)} = ${fx(c, 1)} g/dm³`], '', 'mol/dm³ = moles ÷ volume [H]', [`${(v.m / 40).toFixed(3)} ÷ ${dm3.toFixed(2)} = ${mol.toFixed(3)}`], '', 'divide cm³ by 1000 to get dm³', 'more solute or less water → more concentrated']);
  },
};

const RXN = { ferm: ['Fermentation', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 92, 180], hyd: ['Hydration of ethene', 'C₂H₄ + H₂O → C₂H₅OH', 46, 46], lime: ['Making quicklime', 'CaCO₃ → CaO + CO₂', 56, 100] };
M['c-yield'] = {
  title: 'Percentage yield & atom economy', dur: 6,
  choose: [{ k: 'r', label: 'Reaction', opts: Object.entries(RXN).map(([k, [n]]) => [k, n]) }],
  sliders: [{ k: 'y', label: 'Actual yield', min: 10, max: 100, step: 1, v: 70, unit: '%' }],
  draw: ({ v }) => {
    const [n, eq, useful, total] = RXN[v.r], ae = (useful / total) * 100;
    return box(20, 30, 560, 70, n, [eq]) + T(40, 140, 'atom economy = Mr of useful product ÷ Mr of all reactants × 100', 'mono', 'start') + bar(40, 170, 520, 18, ae / 100, COL.green, `${useful} ÷ ${total} × 100`, `${ae.toFixed(1)}%`) + T(40, 240, 'percentage yield = actual mass ÷ theoretical mass × 100', 'mono', 'start') + bar(40, 270, 520, 18, v.y / 100, ACC, 'product actually collected', `${v.y}%`) + T(40, 320, 'yield < 100%: incomplete reaction, side reactions, product lost when separating', 'sm', 'start') + T(40, 345, 'high atom economy = less waste, more sustainable', 'sm', 'start');
  },
};

M['c-gas-volumes'] = {
  title: 'Gas volumes · 24 dm³ per mole at RTP', dur: 6,
  sliders: [{ k: 'n', label: 'Moles of gas', min: 0.05, max: 1, step: 0.05, v: 0.25, unit: 'mol' }],
  choose: [{ k: 'g', label: 'Gas', opts: [[2, 'H₂'], [32, 'O₂'], [44, 'CO₂']] }],
  draw: ({ v, u }) => {
    const V = v.n * 24, k = sm(0, 0.7, u), px = 130 + (V * k / 24) * 300;
    return R(120, 150, 330, 60, 'paper', 6) + R(120, 150, 330, 60, 'ink', 6) + fill(122, 152, px - 122, 56, 'var(--accent-soft)', 4) + R(px, 146, 10, 68, 'inkf', 2) + L(px + 10, 180, px + 110, 180) + Array.from({ length: 11 }, (_, i) => L(130 + i * 30, 150, 130 + i * 30, 160, 'thin')).join('') + T(130, 130, '0', 'mono') + T(430, 130, '24 dm³', 'mono') + T(285, 240, 'gas syringe', 'mono') + box(40, 270, 520, 110, 'volume = moles × 24 (dm³, room temperature and pressure)', [[`${v.n.toFixed(2)} × 24 = ${(V).toFixed(2)} dm³ = ${fx(V * 1000, 0)} cm³`], `mass of this gas = ${v.n.toFixed(2)} × ${v.g} = ${(v.n * v.g).toFixed(2)} g — the same number of moles of ANY gas fills the same volume`]);
  },
};

const METALS = [['K', 'potassium', 1, 'violent, lilac flame'], ['Na', 'sodium', 0.85, 'fizzes rapidly, melts'], ['Li', 'lithium', 0.7, 'fizzes steadily'], ['Ca', 'calcium', 0.6, 'fizzes'], ['Mg', 'magnesium', 0.45, 'very slow with water; fast with acid'], ['Zn', 'zinc', 0.3, 'slow with acid'], ['Fe', 'iron', 0.2, 'very slow with acid'], ['Cu', 'copper', 0, 'no reaction with dilute acid']];
M['c-reactivity'] = {
  title: 'The reactivity series', dur: 6, live: true,
  sliders: [{ k: 'i', label: 'Metal', min: 0, max: 7, step: 1, v: 4, fmt: (x) => METALS[x][1] }],
  choose: [{ k: 'w', label: 'Added to', opts: [['acid', 'Dilute acid'], ['water', 'Water']] }],
  draw: ({ v, t }) => {
    const [sym, name, r, obs] = METALS[v.i], rate = v.w === 'water' ? (v.i <= 3 ? r : v.i === 4 ? 0.05 : 0) : r;
    return METALS.map(([s], i) => fill(30, 30 + i * 40, 70, 34, i === v.i ? ACC : '#ece6d8', 6) + txt(65, 47 + i * 40, s, 15, i === v.i ? '#fff' : INK, 'middle', 600)).join('') + T(115, 40, 'most reactive', 'sm', 'start') + T(115, 334, 'least reactive', 'sm', 'start') + tube(260, 90, 60, 220, 0.7, 'water') + R(275, 270, 30, 26, 'greyf', 3) + bubbles(266, 160, 48, 110, Math.round(rate * 26), t, 0.4 + rate * 2) + box(360, 60, 220, 220, name, [v.w === 'acid' ? 'metal + acid → salt + H₂' : 'metal + water → hydroxide + H₂', '', v.w === 'water' && v.i > 3 ? (v.i === 4 ? 'barely reacts with cold water' : 'no reaction with water') : obs, '', 'more reactive metals lose', 'electrons more easily (form', 'positive ions)']);
  },
};

M['c-redox'] = {
  title: 'Displacement as redox · OIL RIG',
  steps: [{ label: 'Setup', d: 2.5, info: 'Magnesium is placed in blue copper(II) sulfate solution. Magnesium is <b>more reactive</b> than copper.' }, { label: 'Oxidation', d: 3, info: '<b>Oxidation is loss</b> of electrons: Mg → Mg²⁺ + 2e⁻' }, { label: 'Reduction', d: 3, info: '<b>Reduction is gain</b> of electrons: Cu²⁺ + 2e⁻ → Cu' }, { label: 'Result', d: 3, info: 'Copper coats the magnesium and the blue colour fades. Sulfate is a <b>spectator ion</b>. Ionic equation: Mg + Cu²⁺ → Mg²⁺ + Cu' }],
  draw: ({ step, p }) => {
    const fade = step === 3 ? p : step > 0 ? 0.2 * step : 0;
    let s = beaker(150, 80, 300, 250, 0.8) + fill(154, 132, 292, 196, '#2f7fd8', 4, 0.6 * (1 - fade * 0.8)) + fill(270, 120, 60, 200, '#c9cdd6', 3) + R(270, 120, 60, 200, 'ink', 3) + (step >= 2 ? fill(266, 180 + (1 - (step === 3 ? 1 : p)) * 140, 68, 140 * (step === 3 ? 1 : p), '#b8733f', 3) : '') + T(300, 100, 'Mg', 'mono');
    if (step === 1) s += atomC(300, 240, 'Mg', 16) + [0, 1].map((i) => dot(lerp(300, 400 + i * 20, p), lerp(240, 200 - i * 20, p), 5, COL.blue)).join('') + T(470, 190, '2e⁻', 'acct');
    if (step === 2) s += atomC(lerp(400, 340, p), 260, 'Cu²⁺', 18, '#2f7fd8') + [0, 1].map((i) => dot(lerp(320, 360, p), 250 + i * 18, 5, COL.blue)).join('');
    return s + T(300, 360, step === 1 ? 'Mg → Mg²⁺ + 2e⁻ (oxidised)' : step === 2 ? 'Cu²⁺ + 2e⁻ → Cu (reduced)' : 'Mg + CuSO₄ → MgSO₄ + Cu', 'mono');
  },
};

M['c-acids-salts'] = {
  title: 'Making a soluble salt (copper sulfate)',
  steps: [{ label: 'Warm the acid', short: 'Warm', d: 2.5, info: 'Warm dilute <b>sulfuric acid</b> gently in a beaker.' }, { label: 'Add excess base', short: 'Excess', d: 3, info: 'Add <b>copper(II) oxide</b> a little at a time until no more dissolves (excess), so all the acid reacts.' }, { label: 'Filter', d: 3, info: '<b>Filter</b> to remove the unreacted copper oxide. The filtrate is copper sulfate solution.' }, { label: 'Crystallise', d: 3.5, info: 'Heat to evaporate some water, then leave to cool so <b>crystals</b> form. Dry them on filter paper.' }],
  draw: ({ step, p, t }) => {
    if (step === 0) return beaker(200, 120, 200, 180, 0.6) + bunsen(300, 330, 50) + T(300, 100, 'H₂SO₄ (aq)', 'mono');
    if (step === 1) return beaker(200, 120, 200, 180, 0.6) + fill(204, 194, 192, 102, '#2f7fd8', 4, p * 0.7) + Array.from({ length: Math.round(p * 12) }, (_, i) => dot(230 + rnd(i) * 140, 280 - rnd(i + 3) * 10, 4, '#222')).join('') + dot(300, lerp(60, 200, (t * 0.8) % 1), 4, '#222') + T(300, 330, 'CuO + H₂SO₄ → CuSO₄ + H₂O', 'mono');
    if (step === 2) return poly([[240, 110], [360, 110], [310, 190], [290, 190]], 'paper') + poly([[240, 110], [360, 110], [310, 190], [290, 190]]) + fill(270, 120, 60, 20, '#222', 3, 0.7) + L(290, 190, 290, 230) + L(310, 190, 310, 230) + flask(240, 230, 120, 120, 0.2 + p * 0.3, 'water') + dot(300, 200 + ((t * 2) % 1) * 30, 3, '#2f7fd8') + T(420, 140, 'excess CuO left behind', 'sm', 'start');
    return beaker(220, 180, 160, 100, 0.4) + fill(224, 240, 152, 36, '#2f7fd8', 4, 0.7) + (p > 0.5 ? Array.from({ length: 8 }, (_, i) => poly([[250 + i * 15, 270], [256 + i * 15, 258], [262 + i * 15, 270]], 'bluef')).join('') : bubbles(230, 200, 140, 40, 6, t, 1)) + T(300, 310, p > 0.5 ? 'blue copper sulfate crystals' : 'evaporating', 'sm');
  },
};

const UI = (pH) => `hsl(${clamp(pH / 14) * 270} 75% ${pH > 12 ? 45 : 55}%)`;
M['c-ph'] = {
  title: 'Neutralisation & pH', dur: 8,
  sliders: [{ k: 'V', label: 'NaOH added', min: 0, max: 50, step: 0.5, v: 15, unit: 'cm³' }],
  draw: ({ v }) => {
    const pHf = (x) => { const nA = 25 * 0.1, nB = x * 0.1, Vt = (25 + x) / 1000; if (Math.abs(nA - nB) < 1e-6) return 7; return nA > nB ? -Math.log10((nA - nB) / 1000 / Vt) : 14 + Math.log10((nB - nA) / 1000 / Vt); }, pH = pHf(v.V);
    const pg = plot({ x: 300, y: 20, w: 280, h: 280, x1: 50, y1: 14, xl: 'NaOH / cm³', yl: 'pH', title: '25 cm³ 0.1 M HCl + 0.1 M NaOH', xt: [[25, '25']], yt: [[7, '7'], [14, '14']], fns: [[pHf]], pts: [[v.V, pH]] });
    return beaker(60, 120, 180, 190, 0.5 + v.V / 140) + fill(64, 310 - 190 * (0.5 + v.V / 140), 172, 190 * (0.5 + v.V / 140) - 4, UI(pH), 4, 0.75) + pg.s + Array.from({ length: 15 }, (_, i) => fill(30 + i * 16, 40, 16, 20, UI(i), 0)).join('') + T(30, 74, '0 acid', 'mono', 'start') + T(270, 74, 'alkali 14', 'mono', 'end') + C(38 + pH * 16, 50, 6, 'paper') + C(38 + pH * 16, 50, 6, 'ink') + card(20, 320, 560, 56) + txt(36, 340, `pH ${pH.toFixed(2)} — ${pH < 6.5 ? 'acidic: excess H⁺ ions' : pH > 7.5 ? 'alkaline: excess OH⁻ ions' : 'neutral'}`, 14, INK, 'start', 600) + T(36, 362, 'H⁺ + OH⁻ → H₂O · each pH unit lower = 10× more H⁺ ions', 'sm', 'start');
  },
};

const ELYTE = { pbbr: ['Molten lead bromide', 'Pb²⁺', 'Br⁻', 'lead', 'bromine', 'Pb²⁺ + 2e⁻ → Pb', '2Br⁻ → Br₂ + 2e⁻', '#9aa1ad', '#a8452a'], nacl: ['Sodium chloride solution', 'Na⁺ / H⁺', 'Cl⁻ / OH⁻', 'hydrogen', 'chlorine', '2H⁺ + 2e⁻ → H₂', '2Cl⁻ → Cl₂ + 2e⁻', null, '#a9d77a'], cuso4: ['Copper sulfate solution', 'Cu²⁺ / H⁺', 'SO₄²⁻ / OH⁻', 'copper', 'oxygen', 'Cu²⁺ + 2e⁻ → Cu', '4OH⁻ → O₂ + 2H₂O + 4e⁻', '#b8733f', null], h2so4: ['Dilute sulfuric acid', 'H⁺', 'SO₄²⁻ / OH⁻', 'hydrogen', 'oxygen', '2H⁺ + 2e⁻ → H₂', '4OH⁻ → O₂ + 2H₂O + 4e⁻', null, null] };
M['c-electrolysis'] = {
  title: 'Electrolysis · ions to the electrodes', dur: 10, live: true,
  choose: [{ k: 'e', label: 'Electrolyte', opts: Object.entries(ELYTE).map(([k, x]) => [k, x[0].split(' ')[0] === 'Molten' ? 'Molten PbBr₂' : x[0].replace(' solution', '').replace('Dilute sulfuric acid', 'H₂SO₄ (aq)')]) }],
  parts: { cathode: { title: 'Cathode (−)', info: 'Positive ions are attracted and gain electrons (reduction).', terms: ['cathode'] }, anode: { title: 'Anode (+)', info: 'Negative ions are attracted and lose electrons (oxidation).', terms: ['anode'] } },
  draw: ({ v, t }) => {
    const [name, cat, an, pc, pa, hc, ha, cDep, aCol] = ELYTE[v.e];
    let s = beaker(110, 110, 380, 220, 0.82) + (v.e === 'pbbr' ? fill(114, 150, 372, 176, '#f6e3a8', 4, 0.8) + bunsen(300, 334, 40).slice(0, 0) : '') + (v.e === 'cuso4' ? fill(114, 150, 372, 176, '#2f7fd8', 4, 0.35) : '') + L(195, 70, 195, 40) + L(405, 70, 405, 40) + L(195, 40, 280, 40) + L(320, 40, 405, 40) + K.at(300, 40, 0, K.SYM.battery());
    s += part('cathode', fill(180, 70, 30, 220, '#555c6b', 3) + T(195, 304, 'cathode −', 'mono') + (cDep ? fill(176, 190, 38, 100, cDep, 3, clamp(t / 10) ) : bubbles(180, 120, 30, 160, 10, t, 0.9))) + part('anode', fill(390, 70, 30, 220, '#555c6b', 3) + T(405, 304, 'anode +', 'mono') + (aCol ? fill(422, 150, 60, 140, aCol, 4, 0.12 + 0.3 * clamp(t / 10)) + bubbles(390, 120, 30, 160, 8, t, 0.7) : bubbles(390, 120, 30, 160, 10, t, 0.6)));
    for (let i = 0; i < 8; i++) { const ph = (t * 0.25 + rnd(i)) % 1, y = 170 + rnd(i + 4) * 130; s += dot(lerp(300, 222, ph), y, 9, ACC) + txt(lerp(300, 222, ph), y + 1, '+', 11, '#fff', 'middle', 700) + dot(lerp(300, 378, (ph + 0.5) % 1), 320 - (y - 170), 9, COL.blue) + txt(lerp(300, 378, (ph + 0.5) % 1), 321 - (y - 170), '−', 12, '#fff', 'middle', 700); }
    return s + card(20, 340, 560, 50) + T(36, 356, `${name}: cathode → ${pc} · anode → ${pa}`, 'mono', 'start') + T(36, 376, `${hc}    ${ha}`, 'sm', 'start');
  },
};

M['c-exo-endo'] = {
  title: 'Reaction profiles · exo & endothermic', dur: 6,
  choose: [{ k: 'k', label: 'Reaction', opts: [['exo', 'Exothermic'], ['endo', 'Endothermic']] }, { k: 'cat', label: 'Catalyst', opts: [[0, 'No'], [1, 'Yes']] }],
  sliders: [{ k: 'Ea', label: 'Activation energy', min: 20, max: 120, step: 5, v: 70, unit: 'kJ' }],
  parts: { ea: { title: 'Activation energy', info: 'The minimum energy particles need to react when they collide.', terms: ['activation energy'] }, dh: { title: 'Overall energy change', info: 'Exothermic: products lower than reactants (energy released). Endothermic: products higher.', terms: ['energy change'] } },
  draw: ({ v, u }) => {
    const r = 80, p = v.k === 'exo' ? 30 : 130, Ea = v.Ea * (v.cat ? 0.55 : 1), peak = r + Ea, f = (x) => (x < 3 ? r : x > 7 ? p : x <= 5 ? r + (peak - r) * Math.sin(((x - 3) / 2) * Math.PI / 2) ** 2 : p + (peak - p) * Math.cos(((x - 5) / 2) * Math.PI / 2) ** 2);
    const pg = plot({ x: 20, y: 20, w: 420, h: 340, x1: 10, y1: 260, xl: 'progress of reaction', yl: 'energy', title: '', fns: [[f]].concat(v.cat ? [[(x) => (x < 3 ? r : x > 7 ? p : x <= 5 ? r + v.Ea * Math.sin(((x - 3) / 2) * Math.PI / 2) ** 2 : p + (r + v.Ea - p) * Math.cos(((x - 5) / 2) * Math.PI / 2) ** 2), 'dash']] : []), pts: [[u * 10, f(u * 10)]] });
    const X = pg.m.X, Y = pg.m.Y;
    return pg.s + part('ea', arrow(X(3.2), Y(r), X(3.2), Y(peak), 'blue', 8) + T(X(3.2) - 6, Y((r + peak) / 2), 'Ea', 'sm', 'end')) + part('dh', arrow(X(8.5), Y(r), X(8.5), Y(p), 'acc', 8) + L(X(1), Y(r), X(9), Y(r), 'dash') + T(X(8.5) + 8, Y((r + p) / 2), 'ΔH', 'sm', 'start')) + T(X(1.5), Y(r) - 12, 'reactants', 'sm') + T(X(8.5), Y(p) + (v.k === 'exo' ? 16 : -12), 'products', 'sm') + box(450, 40, 130, 220, v.k === 'exo' ? 'exothermic' : 'endothermic', [v.k === 'exo' ? 'gives out energy' : 'takes in energy', v.k === 'exo' ? 'temp. rises' : 'temp. falls', v.k === 'exo' ? 'ΔH negative' : 'ΔH positive', '', v.k === 'exo' ? 'e.g. combustion,' : 'e.g. thermal', v.k === 'exo' ? 'neutralisation' : 'decomposition', v.cat ? 'catalyst lowers Ea' : '']);
  },
};

const BE = { hcl: ['H₂ + Cl₂ → 2HCl', [['H–H', 436, 1], ['Cl–Cl', 243, 1]], [['H–Cl', 432, 2]]], ch4: ['CH₄ + 2O₂ → CO₂ + 2H₂O', [['C–H', 413, 4], ['O=O', 498, 2]], [['C=O', 805, 2], ['O–H', 464, 4]]], nh3: ['N₂ + 3H₂ → 2NH₃', [['N≡N', 945, 1], ['H–H', 436, 3]], [['N–H', 391, 6]]] };
M['c-bond-energies'] = {
  title: 'Bond energies · ΔH = broken − made',
  choose: [{ k: 'r', label: 'Reaction', opts: [['hcl', 'H₂ + Cl₂'], ['ch4', 'Methane burning'], ['nh3', 'Haber']] }],
  steps: [{ label: 'Break bonds', short: 'Break', d: 3.5, info: 'Breaking bonds <b>takes in</b> energy (endothermic).' }, { label: 'Make bonds', short: 'Make', d: 3.5, info: 'Making bonds <b>releases</b> energy (exothermic).' }, { label: 'Overall', d: 3, info: 'ΔH = energy to break bonds − energy released making bonds. Negative → exothermic.' }],
  draw: ({ v, step, p }) => {
    const [eq, br, mk] = BE[v.r], B = br.reduce((a, [, e, n]) => a + e * n, 0), Mk = mk.reduce((a, [, e, n]) => a + e * n, 0), dH = B - Mk, sc = 160 / 3500, base = 300;
    const hB = B * sc * (step === 0 ? p : 1), hM = Mk * sc * (step === 0 ? 0 : step === 1 ? p : 1);
    let s = L(60, base, 330, base, 'dash') + T(60, base + 16, 'reactants', 'mono', 'start') + fill(100, base - hB, 70, hB, COL.blue, 4, 0.8) + T(135, base - hB - 12, `+${B}`, 'mono') + fill(210, base - B * sc, 70, hM, ACC, 4, 0.8) + T(245, base - B * sc + hM + 14, step ? `−${Mk}` : '', 'mono') + T(135, base + 34, 'break', 'sm') + T(245, base + 34, 'make', 'sm');
    return s + box(360, 30, 220, 330, eq, ['bonds broken:', ...br.map(([b, e, n]) => `${n} × ${b} (${e}) = ${n * e}`), 'bonds made:', ...mk.map(([b, e, n]) => `${n} × ${b} (${e}) = ${n * e}`), '', step === 2 ? [`ΔH = ${B} − ${Mk}`] : '', step === 2 ? [`= ${dH} kJ/mol`] : '', step === 2 ? (dH < 0 ? 'exothermic' : 'endothermic') : '']);
  },
};

const POT = { Mg: -2.37, Zn: -0.76, Fe: -0.44, Cu: 0.34, Ag: 0.8 };
M['c-cells'] = {
  title: 'Chemical cells', dur: 6, live: true,
  choose: [{ k: 'a', label: 'Electrode 1', opts: Object.keys(POT).map((k) => [k, k]), v: 'Zn' }, { k: 'b', label: 'Electrode 2', opts: Object.keys(POT).map((k) => [k, k]), v: 'Cu' }],
  draw: ({ v, t }) => {
    const V = Math.abs(POT[v.a] - POT[v.b]), neg = POT[v.a] < POT[v.b] ? v.a : v.b;
    let s = beaker(140, 150, 320, 180, 0.7) + fill(210, 100, 30, 200, '#9aa1ad', 3) + T(225, 90, v.a, 'acct') + fill(360, 100, 30, 200, v.b === 'Cu' ? '#b8733f' : '#9aa1ad', 3) + T(375, 90, v.b, 'acct') + L(225, 100, 225, 50) + L(375, 100, 375, 50) + L(225, 50, 270, 50) + L(330, 50, 375, 50) + K.at(300, 50, 0, K.SYM.meter('V'));
    if (V > 0.01) s += flowDots(neg === v.a ? [[225, 60], [225, 50], [375, 50], [375, 60]] : [[375, 60], [375, 50], [225, 50], [225, 60]], t, 50, 24, 3, COL.blue);
    return s + T(300, 22, `${V.toFixed(2)} V`, 'acct') + box(20, 340 - 0, 560, 50, '', []).slice(0) + T(36, 356, V < 0.01 ? 'same metals → no voltage' : `electrons flow from ${neg} (more reactive) to the other metal · bigger difference in reactivity → bigger voltage`, 'sm', 'start') + T(36, 376, 'the reaction stops when a reactant is used up; a fuel cell is supplied continuously (2H₂ + O₂ → 2H₂O)', 'sm', 'start');
  },
};

M['c-rates'] = {
  title: 'Rates of reaction · collision theory', dur: 10, live: true,
  sliders: [{ k: 'T', label: 'Temperature', min: 10, max: 60, step: 5, v: 25, unit: '°C' }, { k: 'c', label: 'Acid concentration', min: 0.5, max: 2, step: 0.25, v: 1, unit: 'mol/dm³' }],
  choose: [{ k: 'sa', label: 'Marble', opts: [[1, 'Large chips'], [3, 'Powder']] }, { k: 'cat', label: 'Catalyst', opts: [[0, 'No'], [1, 'Yes']] }],
  draw: ({ v, u, st, dt }) => {
    const k = 0.08 * Math.pow(2, (v.T - 25) / 10) * v.c * v.sa * (v.cat ? 2 : 1), Vmax = 80, f = (x) => Vmax * (1 - Math.exp(-k * x)), tt = u * 60;
    const pg = plot({ x: 300, y: 20, w: 280, h: 280, x1: 60, y1: 90, xl: 't / s', yl: 'CO₂ / cm³', title: 'gas collected (marble is limiting)', xt: [[30, '30'], [60, '60']], yt: [[40, '40'], [80, '80']], fns: [[(x) => Vmax * (1 - Math.exp(-0.08 * x)), 'dash'], [f]], pts: [[tt, f(tt)]] });
    const n = Math.round(10 + v.c * 10);
    return R(30, 40, 250, 250, 'ink', 6) + swarm(st, 'r' + n, n, [32, 42, 246, 246], 'gas', 0.6 * Math.sqrt((v.T + 273) / 298), dt, { r: 6, fill: ACC }) + (v.sa === 3 ? Array.from({ length: 30 }, (_, i) => dot(60 + rnd(i) * 190, 270 - rnd(i + 2) * 14, 3.5, '#9aa1ad')).join('') : fill(110, 250, 90, 36, '#9aa1ad', 8)) + card(20, 310, 560, 66) + T(36, 330, `initial rate ∝ k = ${k.toFixed(3)} (dashed: 25 °C, 1 M, chips)`, 'mono', 'start') + T(36, 354, 'higher T: faster + more energetic collisions · higher conc./surface area: more frequent collisions · catalyst: lower Ea', 'sm', 'start');
  },
};

function nh3Yield(Tc, Pbar) { const T = Tc + 273, dG = -92000 + T * 198, K = Math.exp(-dG / (8.314 * T)); let lo = 0, hi = 0.999; for (let i = 0; i < 60; i++) { const x = (lo + hi) / 2, n = 4 - 2 * x, Q = ((2 * x / n) ** 2) / (((1 - x) / n) * ((3 - 3 * x) / n) ** 3 * Pbar * Pbar); if (Q < K) lo = x; else hi = x; } const x = (lo + hi) / 2; return (2 * x / (4 - 2 * x)) * 100; }
M['c-equilibrium'] = {
  title: "Equilibrium & Le Chatelier's principle", dur: 8, live: true,
  sliders: [{ k: 'T', label: 'Temperature', min: 200, max: 700, step: 10, v: 450, unit: '°C' }, { k: 'P', label: 'Pressure', min: 50, max: 400, step: 10, v: 200, unit: 'atm' }],
  caption: () => 'N₂ + 3H₂ ⇌ 2NH₃ (forward reaction exothermic). The model is ideal-gas, so values are approximate.',
  draw: ({ v, t }) => {
    const y = nh3Yield(v.T, v.P);
    const pg = plot({ x: 300, y: 20, w: 280, h: 300, x0: 200, x1: 700, y1: 100, origin: false, xl: 'T / °C', yl: '% NH₃', title: 'equilibrium yield', xt: [[300, '300'], [500, '500'], [700, '700']], yt: [[50, '50'], [100, '100']], fns: [[(x) => nh3Yield(x, 100), 'dash'], [(x) => nh3Yield(x, 400), 'dash'], [(x) => nh3Yield(x, v.P)]], pts: [[v.T, y]] });
    let s = R(30, 40, 250, 220, 'ink', 6); const nN = Math.round(y / 5);
    for (let i = 0; i < 20; i++) { const x = 50 + ((rnd(i) * 210 + t * 30 * (rnd(i + 1) - 0.5)) % 210 + 210) % 210, yy = 60 + ((rnd(i + 2) * 180 + t * 20 * (rnd(i + 3) - 0.5)) % 180 + 180) % 180; s += i < nN ? dot(x, yy, 7, COL.blue) + txt(x, yy, 'N', 7, '#fff', 'middle', 700) : dot(x, yy, 5, i % 4 === 0 ? '#9aa1ad' : '#f4f0e7', 'var(--ink-2)'); }
    return s + T(155, 276, 'blue = NH₃ molecules', 'mono') + pg.s + card(20, 300, 270, 76) + txt(36, 322, `yield ≈ ${y.toFixed(0)}% NH₃`, 16, INK, 'start', 600) + T(36, 346, 'higher T → less NH₃ (exothermic)', 'sm', 'start') + T(36, 364, 'higher P → more NH₃ (fewer moles)', 'sm', 'start');
  },
};

const ALK = [[1, -162], [2, -89], [3, -42], [4, -1], [5, 36], [6, 69], [7, 98], [8, 126], [10, 174], [12, 216], [16, 287], [20, 343], [30, 450], [40, 520]];
const bpC = (n) => { for (let i = 1; i < ALK.length; i++) if (n <= ALK[i][0]) { const [a, x] = ALK[i - 1], [b, y] = ALK[i]; return x + ((n - a) / (b - a)) * (y - x); } return 520; };
const FRAC = [['Refinery gases', 1, 4, 'bottled gas'], ['Petrol', 5, 10, 'cars'], ['Kerosene', 10, 16, 'aircraft fuel'], ['Diesel', 14, 20, 'cars, lorries, trains'], ['Fuel oil', 20, 40, 'ships, power stations'], ['Bitumen', 40, 60, 'roads, roofing']];
M['c-crude-oil'] = {
  title: 'Fractional distillation of crude oil', dur: 8, live: true,
  sliders: [{ k: 'n', label: 'Carbon atoms', min: 1, max: 50, step: 1, v: 8 }],
  parts: { column: { title: 'Fractionating column', info: 'Hot at the bottom, cooler at the top. Each fraction condenses at the level matching its boiling point.', terms: ['fractionating column', 'column'] } },
  draw: ({ v, t }) => {
    const fi = FRAC.findIndex(([, a, b]) => v.n >= a && v.n <= b), f = FRAC[fi < 0 ? 5 : fi], idx = FRAC.indexOf(f), bp = bpC(v.n);
    let s = part('column', path('M150 40 h80 v300 h-80 z', INK, 2, 'url(#grad)') + `<defs><linearGradient id="grad" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd9c9"/><stop offset="1" stop-color="#dbe8ff"/></linearGradient></defs>`);
    FRAC.forEach(([n], i) => { const y = 320 - i * 50; s += L(150, y, 230, y, 'thin') + L(230, y - 10, 270, y - 10, i === idx ? 'acc' : 'ink') + T(278, y - 10, n, i === idx ? 'acct' : 'sm', 'start'); });
    s += bunsen(120, 330, 40) + L(60, 336, 150, 336) + T(60, 326, 'crude oil vapour', 'mono', 'start') + Array.from({ length: 10 }, (_, i) => dot(170 + rnd(i) * 40, 330 - ((t * 60 + rnd(i + 5) * 300) % (300 - idx * 50 + 10)), 3, ACC)).join('');
    return s + box(410, 40, 170, 300, f[0], [`C${v.n}H${2 * v.n + 2}`, `bp ≈ ${Math.round(bp)} °C`, `C${f[1]}–C${f[2]}`, `used for ${f[3]}`, '', 'longer chains:', '↑ boiling point', '↑ viscosity', '↓ flammability']);
  },
};

const chainStr = (n, x, y, gap = 34, dbl = -1) => { let s = ''; for (let i = 0; i < n; i++) { const cx = x + i * gap; if (i) s += line(cx - gap + 11, y, cx - 11, y, INK, 2) + (i - 1 === dbl ? line(cx - gap + 11, y - 5, cx - 11, y - 5, INK, 2) : ''); s += txt(cx, y, 'C', 15, INK, 'middle', 600); } return s; };
M['c-cracking'] = {
  title: 'Cracking a long alkane',
  steps: [{ label: 'Long alkane', short: 'Alkane', d: 2.5, info: 'Decane, C₁₀H₂₂: a long-chain alkane with too little demand.' }, { label: 'Heat + catalyst', short: 'Heat', d: 3, info: '<b>Catalytic cracking</b>: vaporise and pass over a hot catalyst (or mix with steam at a very high temperature).' }, { label: 'Products', d: 3, info: 'C₁₀H₂₂ → C₈H₁₈ + C₂H₄: a shorter, more useful alkane (petrol) and an <b>alkene</b> (ethene) for making polymers.' }, { label: 'Bromine water', short: 'Test', d: 3, info: 'Test for alkenes: <b>bromine water</b> turns from orange to colourless.' }],
  draw: ({ step, p }) => {
    if (step === 0) return chainStr(10, 150, 180) + T(300, 240, 'C₁₀H₂₂ (decane)', 'mono');
    if (step === 1) return chainStr(10, 150, 180 + Math.sin(p * 40) * 3) + bunsen(300, 270, 60) + T(300, 120, '≈ 550 °C + catalyst', 'acct');
    if (step === 2) { const d = sm(0, 0.6, p) * 60; return chainStr(8, 120 - d, 180) + chainStr(2, 120 + 8 * 34 + d, 180, 34, 0) + T(120 - d + 120, 230, 'C₈H₁₈ octane (alkane)', 'mono') + T(120 + 8 * 34 + d + 17, 230, 'C₂H₄ ethene', 'mono'); }
    return tube(200, 100, 50, 200, 0.6, 'water') + fill(203, 182, 44, 112, '#e88a2e', 6, 0.75) + tube(350, 100, 50, 200, 0.6, 'water') + fill(353, 182, 44, 112, '#e88a2e', 6, 0.75 * (1 - p)) + T(225, 330, 'alkane: stays orange', 'sm') + T(375, 330, 'alkene: decolourises', 'sm');
  },
};

const SER = { alkane: ['ane', 'CₙH₂ₙ₊₂', 1], alkene: ['ene', 'CₙH₂ₙ', 2], alcohol: ['anol', 'CₙH₂ₙ₊₁OH', 1], acid: ['anoic acid', 'CₙH₂ₙ₊₁COOH*', 1] };
const PRE = ['meth', 'eth', 'prop', 'but'];
M['c-alcohols-acids'] = {
  title: 'Homologous series', dur: 6,
  choose: [{ k: 's', label: 'Series', opts: [['alkane', 'Alkanes'], ['alkene', 'Alkenes'], ['alcohol', 'Alcohols'], ['acid', 'Carboxylic acids']] }],
  sliders: [{ k: 'n', label: 'Carbons', min: 1, max: 4, step: 1, v: 2 }],
  parts: { fg: { title: 'Functional group', info: 'The group of atoms that determines how the compound reacts: C=C, –OH or –COOH.', terms: ['functional group'] } },
  draw: ({ v }) => {
    const n = v.s === 'alkene' ? Math.max(2, v.n) : v.n, x0 = 300 - (n - 1) * 35, y = 170; let s = '', fg = '';
    for (let i = 0; i < n; i++) { const x = x0 + i * 70; s += txt(x, y, 'C', 18, INK, 'middle', 600); if (i) s += line(x - 58, y, x - 12, y, INK, 2) + (v.s === 'alkene' && i === 1 ? '' : ''); }
    if (v.s === 'alkene') fg += line(x0 + 12, y - 6, x0 + 58, y - 6, ACC, 2.5) + line(x0 + 12, y + 1, x0 + 58, y + 1, ACC, 2.5);
    const Hs = (x, up, down) => (up ? line(x, y - 12, x, y - 42, INK, 2) + txt(x, y - 54, 'H', 16, INK2, 'middle', 600) : '') + (down ? line(x, y + 12, x, y + 42, INK, 2) + txt(x, y + 54, 'H', 16, INK2, 'middle', 600) : '');
    for (let i = 0; i < n; i++) { const x = x0 + i * 70, dblC = v.s === 'alkene' && i < 2; const last = i === n - 1; s += Hs(x, !(v.s === 'acid' && last), !(dblC) && !(v.s === 'acid' && last) || (dblC && false)); if (dblC) s += Hs(x, false, true); }
    const xl = x0 + (n - 1) * 70, xf = x0 - 70;
    s += v.s === 'alcohol' ? '' : txt(xf, y, 'H', 16, INK2, 'middle', 600) + line(xf + 12, y, x0 - 12, y, INK, 2);
    if (v.s === 'alcohol') fg += line(xl + 12, y, xl + 50, y, ACC, 2) + txt(xl + 70, y, 'OH', 16, ACC, 'middle', 700) + txt(xf, y, 'H', 16, INK2, 'middle', 600) + line(xf + 12, y, x0 - 12, y, INK, 2);
    else if (v.s === 'acid') fg += line(xl, y - 12, xl, y - 42, ACC, 2) + line(xl + 6, y - 12, xl + 6, y - 42, ACC, 2) + txt(xl + 3, y - 54, 'O', 16, ACC, 'middle', 700) + line(xl + 12, y, xl + 50, y, ACC, 2) + txt(xl + 70, y, 'OH', 16, ACC, 'middle', 700);
    else s += txt(xl + 70, y, 'H', 16, INK2, 'middle', 600) + line(xl + 12, y, xl + 58, y, INK, 2);
    const nC = n, name = PRE[nC - 1] + SER[v.s][0];
    const formula = v.s === 'alkane' ? `C${nC}H${2 * nC + 2}` : v.s === 'alkene' ? `C${nC}H${2 * nC}` : v.s === 'alcohol' ? `C${nC}H${2 * nC + 1}OH` : nC === 1 ? 'HCOOH' : `C${nC - 1}H${2 * nC - 1}COOH`;
    const note = { alkane: 'saturated; burn in oxygen → CO₂ + H₂O', alkene: 'unsaturated C=C; decolourise bromine water; addition reactions', alcohol: '–OH: burn, react with Na → H₂, oxidise to carboxylic acids; ethanol made by fermentation', acid: '–COOH: weak acids; react with carbonates → CO₂; + alcohol → ester' }[v.s];
    return s + part('fg', fg) + card(20, 290, 560, 86) + txt(36, 314, `${name} · ${formula}`, 17, INK, 'start', 600) + T(36, 340, `general formula ${SER[v.s][1]} · ${note}`, 'sm', 'start') + T(36, 362, v.s === 'acid' ? '* carbon count includes the COOH carbon' : 'each member differs by CH₂', 'mono', 'start');
  },
};

M['c-polymers'] = {
  title: 'Addition polymerisation',
  steps: [{ label: 'Monomers', d: 2.5, info: 'Many small <b>ethene</b> monomers, each with a C=C double bond.' }, { label: 'Double bond opens', short: 'Open', d: 3, info: 'Under heat, pressure and a catalyst, the double bond <b>opens</b>, leaving each carbon free to bond to a neighbour.' }, { label: 'Chain grows', short: 'Chain', d: 3.5, info: 'Monomers join into a long chain: <b>poly(ethene)</b>. Nothing else is produced, so this is <b>addition</b> polymerisation.' }, { label: 'Condensation [Separate]', short: 'Condens.', d: 3, info: 'In <b>condensation</b> polymerisation, two different monomers join and a small molecule (usually water) is lost each time — e.g. polyesters.' }],
  draw: ({ step, p }) => {
    const unit = (x, y, open, k = 1) => txt(x, y, 'C', 15, INK, 'middle', 600) + txt(x + 40, y, 'C', 15, INK, 'middle', 600) + line(x + 10, y - (open ? 0 : 4), x + 30, y - (open ? 0 : 4), INK, 2) + (open ? '' : line(x + 10, y + 4, x + 30, y + 4, ACC, 2.5)) + [x, x + 40].map((cx) => line(cx, y - 10, cx, y - 26, INK, 1.5) + txt(cx, y - 34, 'H', 12, INK2) + line(cx, y + 10, cx, y + 26, INK, 1.5) + txt(cx, y + 34, 'H', 12, INK2)).join('');
    if (step === 0) return [0, 1, 2, 3].map((i) => unit(90 + i * 120, 180 + Math.sin(i * 2) * 30, false)).join('') + T(300, 330, 'n × ethene, C₂H₄', 'mono');
    if (step === 1) return [0, 1, 2, 3].map((i) => unit(90 + i * 120, 180, p > 0.4)).join('') + T(300, 330, 'C=C breaks open', 'mono');
    if (step === 2) { const k = Math.min(4, 1 + Math.floor(p * 4)); let s = ''; for (let i = 0; i < 4; i++) { const x = 90 + i * (i < k ? 80 : 120); s += unit(x, 180, true) + (i && i < k ? line(x - 30, 180, x - 10, 180, ACC, 2.5) : ''); } return s + T(300, 330, '–(CH₂–CH₂)ₙ–  poly(ethene)', 'mono'); }
    return R(80, 150, 90, 50, 'bluef', 10) + T(125, 175, 'HO–□–OH', 'w') + R(260, 150, 110, 50, 'accf', 10) + T(315, 175, 'HOOC–◇–COOH', 'w') + arrow(180, 175, 250, 175, 'ink') + (p > 0.5 ? T(450, 175, '→ ester link + H₂O', 'acct') : '') + T(300, 260, 'diol + dicarboxylic acid → polyester + water', 'mono');
  },
};

const CHROM = { pure: [['A', 0.62]], mix: [['A', 0.62], ['B', 0.35], ['C', 0.15]], ink: [['A', 0.62], ['C', 0.15]] };
M['c-purity'] = {
  title: 'Paper chromatography · Rf values', dur: 10,
  choose: [{ k: 's', label: 'Sample', opts: [['pure', 'Pure substance'], ['mix', 'Mixture (3)'], ['ink', 'Unknown ink']] }],
  parts: { front: { title: 'Solvent front', info: 'How far the solvent has moved up the paper.', terms: ['solvent front'] }, base: { title: 'Pencil start line', info: 'Drawn in pencil so it does not dissolve; above the solvent level.', terms: ['start line', 'pencil'] } },
  draw: ({ v, u }) => {
    const top = 50, bot = 300, rise = sm(0, 0.9, u), front = bot - (bot - top - 10) * rise;
    let s = fill(200, 300, 200, 50, '#dbe8ff', 0) + R(220, 40, 160, 290, 'paper') + R(220, 40, 160, 290, 'thin') + part('base', L(225, bot, 375, bot, 'dash') + T(400, bot, 'pencil line', 'mono', 'start')) + part('front', op(rise > 0.02 ? 1 : 0, L(222, front, 378, front, 'acc') + T(400, front, 'solvent front', 'mono', 'start')));
    const cols = { A: COL.pink, B: COL.blue, C: COL.orange };
    CHROM[v.s].forEach(([k, rf], i) => { const y = bot - (bot - front) * rf; s += dot(300 + (CHROM[v.s].length > 1 ? (i - 1) * 0 : 0), y, 8, cols[k]); });
    return s + box(20, 40, 180, 230, 'Rf = spot ÷ solvent', CHROM[v.s].map(([k, rf]) => `spot ${k}: Rf = ${rf}`).concat(['', CHROM[v.s].length === 1 ? 'one spot → pure' : `${CHROM[v.s].length} spots → mixture`, '(in this solvent)'])) + T(300, 375, 'a pure substance has a sharp melting point and gives a single spot', 'sm');
  },
};

M['c-gas-tests'] = {
  title: 'Tests for gases',
  steps: [{ label: 'Hydrogen', d: 3, info: '<b>Hydrogen</b>: a lit splint gives a squeaky pop.' }, { label: 'Oxygen', d: 3, info: '<b>Oxygen</b>: relights a glowing splint.' }, { label: 'Carbon dioxide', short: 'CO₂', d: 3, info: '<b>Carbon dioxide</b>: bubbled through limewater, it turns milky (cloudy).' }, { label: 'Chlorine', d: 3, info: '<b>Chlorine</b>: bleaches damp litmus paper white.' }],
  draw: ({ step, p, t }) => {
    let s = tube(250, 140, 60, 200, 0.2, 'water');
    if (step === 0) s += L(280, 130, 330, 40, 'ink') + (p > 0.5 ? T(320, 110, 'POP!', 'acct') + C(280, 132, 14 * (p - 0.5) * 4, 'acc') : path('M330 40 q-8 -14 0 -26 q8 12 0 26z', ACC, 2, SOFT));
    if (step === 1) s += L(280, 130, 330, 40, 'ink') + (p > 0.5 ? path('M280 130 q-10 -18 0 -34 q10 16 0 34z', ACC, 2, SOFT) : dot(280, 128, 4, ACC));
    if (step === 2) s = tube(250, 140, 60, 200, 0.6, 'water') + fill(253, 220, 54, 116, '#ffffff', 6, p * 0.9) + bubbles(258, 220, 44, 110, 10, t, 1) + L(280, 60, 280, 300, 'ink');
    if (step === 3) s += fill(268, 70, 24, 60, p > 0.4 ? '#f4f0e7' : '#2f7fd8', 2) + R(268, 70, 24, 60, 'thin', 2) + fill(253, 160, 54, 120, '#a9d77a', 6, 0.35);
    return s + T(300, 370, ['H₂: squeaky pop', 'O₂: relights glowing splint', 'CO₂: limewater turns milky', 'Cl₂: bleaches damp litmus'][step], 'mono');
  },
};

const ITEST = { flame: [['Li⁺', '#d4173a', 'crimson'], ['Na⁺', '#ffb000', 'yellow'], ['K⁺', '#b48cff', 'lilac'], ['Ca²⁺', '#ff6a2b', 'orange-red'], ['Cu²⁺', '#2fbf71', 'green']], oh: [['Cu²⁺', '#2f7fd8', 'blue precipitate'], ['Fe²⁺', '#6e8f4c', 'green precipitate'], ['Fe³⁺', '#a0522d', 'brown precipitate'], ['Mg²⁺ / Ca²⁺ / Al³⁺', '#ffffff', 'white precipitate (Al³⁺ redissolves in excess)']], hal: [['Cl⁻', '#ffffff', 'white precipitate (AgCl)'], ['Br⁻', '#f3eccb', 'cream precipitate (AgBr)'], ['I⁻', '#f2e05c', 'yellow precipitate (AgI)']] };
M['c-ion-tests'] = {
  title: 'Identifying ions', dur: 5,
  choose: [{ k: 't', label: 'Test', opts: [['flame', 'Flame test'], ['oh', 'Add NaOH'], ['hal', 'Acidified AgNO₃']] }],
  sliders: [{ k: 'i', label: 'Ion', min: 0, max: 4, step: 1, v: 0, fmt: (x) => x }],
  draw: ({ v, u }) => {
    const list = ITEST[v.t], [ion, c, desc] = list[Math.min(v.i, list.length - 1)];
    let s = list.map(([n], j) => fill(30, 40 + j * 46, 130, 38, j === Math.min(v.i, list.length - 1) ? ACC : '#ece6d8', 6) + txt(95, 59 + j * 46, n, 13, j === Math.min(v.i, list.length - 1) ? '#fff' : INK, 'middle', 600)).join('');
    if (v.t === 'flame') s += bunsen(360, 250, 80) + path(`M360 260 q-34 -60 0 -150 q34 90 0 150z`, c, 2, c) + L(300, 150, 352, 200, 'ink') + T(360, 360, `${ion}: ${desc} flame`, 'mono');
    else s += tube(330, 90, 60, 230, 0.6, 'water') + fill(333, 250, 54, 66, c, 8, sm(0, 0.6, u) * 0.95) + (c === '#ffffff' ? R(333, 250, 54, 66, 'thin', 8) : '') + T(360, 360, `${ion}: ${desc}`, 'mono');
    return s + T(490, 60, v.t === 'flame' ? 'dip a clean nichrome wire' : v.t === 'oh' ? 'add a few drops of NaOH(aq)' : 'add dilute HNO₃, then AgNO₃(aq)', 'sm') + T(490, 80, v.t === 'hal' ? 'carbonates: + acid → CO₂' : v.t === 'oh' ? 'sulfates: + HCl then BaCl₂ → white' : '', 'sm');
  },
};
M['c-ion-tests'].sliders[0].fmt = (x) => `${x + 1}`;

M['c-atmosphere'] = {
  title: "Evolution of Earth's atmosphere", dur: 12,
  draw: ({ u }) => {
    const ga = 4.6 * (1 - u), age = (x) => 4.6 - x;
    const co2 = (x) => { const a = age(x); return a > 4 ? 90 : a > 2.4 ? lerp(90, 30, (4 - a) / 1.6) : a > 0.5 ? lerp(30, 1, (2.4 - a) / 1.9) : lerp(1, 0.04, (0.5 - a) / 0.5); };
    const o2 = (x) => { const a = age(x); return a > 2.7 ? 0 : a > 0.5 ? lerp(0, 15, (2.7 - a) / 2.2) : lerp(15, 21, (0.5 - a) / 0.5); };
    const n2 = (x) => { const a = age(x); return a > 4 ? 5 : a > 0.5 ? lerp(5, 70, (4 - a) / 3.5) : lerp(70, 78, (0.5 - a) / 0.5); };
    const pg = plot({ x: 20, y: 20, w: 560, h: 270, x1: 4.6, y1: 100, xl: 'time (billion years from formation)', yl: '%', title: 'approximate composition', xt: [[1, '1'], [2, '2'], [3, '3'], [4.6, 'now']], yt: [[50, '50'], [100, '100']], fns: [[co2, 'acc'], [o2, 'blue'], [n2, 'green']], pts: [[u * 4.6, co2(u * 4.6)], [u * 4.6, o2(u * 4.6), 'bluef'], [u * 4.6, n2(u * 4.6), 'greenf']] });
    const a = 4.6 - u * 4.6, msg = a > 4 ? 'volcanoes release CO₂, water vapour, N₂ — little or no O₂' : a > 2.7 ? 'water vapour condenses → oceans; CO₂ dissolves' : a > 0.5 ? 'algae and plants photosynthesise → O₂ rises; CO₂ locked in sedimentary rocks & fossil fuels' : 'today: ~78% N₂, 21% O₂, 0.9% Ar, 0.04% CO₂';
    return pg.s + T(440, 60, 'CO₂', 'acct') + T(440, 78, 'O₂', 'sm') + T(440, 96, 'N₂', 'sm') + fill(420, 74, 14, 4, '#2f5bff', 0) + fill(420, 92, 14, 4, '#0f9d74', 0) + card(20, 306, 560, 70) + txt(36, 328, `${ga.toFixed(1)} billion years ago`, 15, INK, 'start', 600) + T(36, 354, msg, 'sm', 'start');
  },
};

M['c-pollutants'] = {
  title: 'Greenhouse effect & climate change', dur: 8, live: true,
  sliders: [{ k: 'c', label: 'CO₂', min: 280, max: 800, step: 10, v: 420, unit: 'ppm' }],
  parts: { ir: { title: 'Infrared radiation', info: 'Earth emits longer-wavelength infrared; greenhouse gases absorb and re-emit it, warming the lower atmosphere.', terms: ['infrared'] } },
  draw: ({ v, t }) => {
    const dT = 3 * Math.log2(v.c / 280), trap = clamp((v.c - 200) / 700);
    let s = fill(0, 300, 600, 100, '#cfe3c5', 0) + path('M0 300 Q300 280 600 300', INK, 2) + path('M0 120 Q300 90 600 120', INK3, 1.5, 'none', 'stroke-dasharray="5 5"') + T(560, 108, 'greenhouse gases', 'mono', 'end') + dot(60, 50, 26, '#f2b705');
    for (let i = 0; i < 4; i++) { const ph = (t * 0.5 + i / 4) % 1; s += arrow(80 + i * 30, 70, 80 + i * 30 + ph * 140, 70 + ph * 220, 'thin', 6); }
    let ir = ''; for (let i = 0; i < 6; i++) { const ph = (t * 0.4 + i / 6) % 1, x = 220 + i * 60, esc = rnd(i) > trap; ir += ph < 0.5 ? K.wave(x, 290 - ph * 340, 1, 0, 1).slice(0, 0) + dot(x, 290 - ph * 340, 4, ACC) : esc ? dot(x, 120 - (ph - 0.5) * 200, 4, ACC) : dot(x + (ph - 0.5) * 40, 120 + (ph - 0.5) * 340, 4, ACC); }
    return s + part('ir', ir) + card(20, 320, 560, 62) + txt(36, 340, `${v.c} ppm CO₂ → about +${dT.toFixed(1)} °C compared with pre-industrial (280 ppm)`, 14, INK, 'start', 600) + T(36, 364, 'other pollutants: CO (toxic), SO₂ & NOₓ (acid rain), particulates (global dimming, lung damage)', 'sm', 'start');
  },
};

M['c-water'] = {
  title: 'Potable water & waste water',
  steps: [{ label: 'Source', d: 2.5, info: 'Choose a source of fresh water: groundwater (aquifers) or surface water (lakes, rivers, reservoirs).' }, { label: 'Filtration', d: 3, info: 'Pass through <b>filter beds</b> (sand and gravel) to remove solids.' }, { label: 'Sterilisation', d: 3, info: '<b>Sterilise</b> with chlorine, ozone or ultraviolet light to kill microbes.' }, { label: 'Desalination', d: 3.5, info: 'If fresh water is scarce: <b>desalinate</b> sea water by distillation or reverse osmosis — needs lots of energy.' }, { label: 'Waste water', d: 4, info: 'Sewage: screening → sedimentation → <b>anaerobic digestion</b> of sludge and <b>aerobic</b> treatment of the effluent.' }],
  draw: ({ step, p, t }) => {
    const stage = (x, label, on) => fill(x, 140, 90, 120, on ? '#dbe8ff' : '#ece6d8', 8) + R(x, 140, 90, 120, on ? 'acc' : 'thin', 8) + txt(x + 45, 280, label, 12, on ? INK : INK2, 'middle', 600);
    const names = ['source', 'filter beds', 'sterilise', 'desalinate', 'sewage works'];
    let s = names.map((n, i) => stage(20 + i * 116, n, i === step)).join('') + Array.from({ length: 4 }, (_, i) => arrow(112 + i * 116, 200, 134 + i * 116, 200, 'thin', 6)).join('');
    const x = 20 + step * 116 + 45; s += dot(x + Math.sin(t * 3) * 20, 200 + Math.cos(t * 2) * 30, 7, COL.blue);
    if (step === 1) s += Array.from({ length: 12 }, (_, i) => dot(146 + (i % 4) * 20, 220 + Math.floor(i / 4) * 12, 5, '#c9b38a')).join('');
    if (step === 2) s += T(x, 160, 'Cl₂ / O₃ / UV', 'mono');
    if (step === 3) s += T(x, 160, 'distil / RO', 'mono');
    return s + T(300, 80, step < 3 ? 'UK drinking water: filter, then sterilise' : step === 3 ? 'used in dry countries with sea water' : 'waste water must be treated before release', 'sm');
  },
};

const LCA = { plastic: ['Plastic bag', [0.6, 0.5, 0.1, 0.5], 'from crude oil; reusable; not biodegradable'], paper: ['Paper bag', [0.5, 0.8, 0.05, 0.2], 'from trees; more energy and water to make; biodegradable']};
M['c-sustainability'] = {
  title: 'Life cycle assessment (illustrative)', dur: 6,
  choose: [{ k: 'p', label: 'Product', opts: [['plastic', 'Plastic bag'], ['paper', 'Paper bag']] }],
  draw: ({ v, u }) => {
    const [n, vals, note] = LCA[v.p], st = ['raw materials', 'manufacture', 'use', 'disposal'];
    return st.map((x, i) => bar(60, 70 + i * 60, 480, 16, vals[i] * sm(0, 0.6, u), [COL.brown, ACC, COL.blue, COL.grey][i], x, '')).join('') + card(20, 310, 560, 70) + txt(36, 332, `${n}: ${note}`, 14, INK, 'start', 600) + T(36, 356, 'LCAs compare energy, water, resources and waste at each stage; some values are judgements', 'sm', 'start') + T(60, 40, 'relative environmental impact', 'mono', 'start');
  },
};

M['c-haber'] = {
  title: 'The Haber process', dur: 10, live: true,
  parts: { reactor: { title: 'Reactor', info: 'Iron catalyst, about 450 °C and 200 atm.', terms: ['reactor', 'iron catalyst'] }, cond: { title: 'Condenser', info: 'Cooling liquefies the ammonia, which is removed.', terms: ['condenser', 'cooled'] }, recycle: { title: 'Recycling', info: 'Unreacted nitrogen and hydrogen are recycled back to the reactor.', terms: ['recycled'] } },
  sliders: [{ k: 'T', label: 'Temperature', min: 350, max: 550, step: 10, v: 450, unit: '°C' }, { k: 'P', label: 'Pressure', min: 100, max: 300, step: 10, v: 200, unit: 'atm' }],
  draw: ({ v, t }) => {
    const y = nh3Yield(v.T, v.P), rate = Math.pow(2, (v.T - 450) / 40);
    let s = R(30, 150, 90, 50, 'paper', 6) + R(30, 150, 90, 50, 'ink', 6) + T(75, 168, 'N₂ (air)', 'sm') + T(75, 186, '+ 3H₂ (gas)', 'sm') + L(120, 175, 180, 175) + R(180, 140, 80, 70, 'paper', 6) + R(180, 140, 80, 70, 'ink', 6) + T(220, 175, 'compressor', 'sm') + L(260, 175, 300, 175);
    s += part('reactor', R(300, 110, 110, 130, 'soft', 10) + R(300, 110, 110, 130, 'acc', 10) + T(355, 150, 'reactor', 'acct') + T(355, 172, `${v.T} °C · ${v.P} atm`, 'mono') + T(355, 194, 'iron catalyst', 'sm')) + L(410, 175, 450, 175);
    s += part('cond', R(450, 130, 110, 90, '#fff', 8).replace('class="#fff"', 'class="paper"') + R(450, 130, 110, 90, 'ink', 8) + T(505, 160, 'condenser', 'sm') + T(505, 180, 'NH₃ liquefies', 'sm')) + L(505, 220, 505, 270) + arrow(505, 270, 505, 300, 'blue') + T(505, 318, 'liquid ammonia', 'mono');
    s += part('recycle', path('M560 150 h20 v-110 h-360 v100', INK2, 2, 'none', 'stroke-dasharray="6 5"') + T(400, 30, 'unreacted N₂ + H₂ recycled', 'mono'));
    s += flowDots([[120, 175], [300, 175]], t, 50, 26, 3.5, COL.grey) + flowDots([[410, 175], [450, 175]], t, 40, 20, 3.5, COL.blue) + flowDots([[560, 150], [580, 150], [580, 40], [220, 40], [220, 140]], t, 50, 30, 3, COL.grey);
    return s + card(20, 330, 560, 50) + txt(36, 355, `equilibrium yield ≈ ${y.toFixed(0)}% · relative rate × ${rate.toFixed(2)} — 450 °C and 200 atm are a compromise of yield, rate and cost`, 13, INK, 'start', 600);
  },
};

export default M;
