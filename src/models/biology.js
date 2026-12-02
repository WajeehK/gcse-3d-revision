import * as K from './lib.js';
const { L, R, C, T, P, pl, poly, arrow, beaker, tube, clamp, lerp, sm, fx, part, op, tr, card, fill, dot, txt, line, path, plot, flowDots, swarm, rnd, ACC, INK, INK2, INK3, SOFT, COL } = K;
const E = K.E;
const bar = (x, y, w, h, frac, color, label, val) => fill(x, y, w, h, '#ece6d8', 4) + fill(x, y, w * clamp(frac), h, color, 4) + T(x, y - 9, label, 'sm', 'start') + T(x + w, y - 9, val, 'mono', 'end');
const box = (x, y, w, h, title, lines) => card(x, y, w, h) + (title ? T(x + 14, y + 20, title, 'mono', 'start') : '') + lines.map((l, i) => (Array.isArray(l) ? txt(x + 14, y + 46 + i * 24, l[0], 15, INK, 'start', 600) : T(x + 14, y + 46 + i * 24, l, 'sm', 'start'))).join('');
const blob = (cx, cy, rx, ry, seed = 1, n = 24) => { let d = ''; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, k = 1 + 0.06 * Math.sin(a * 3 + seed) + 0.04 * Math.sin(a * 5 + seed * 2); d += `${i ? 'L' : 'M'}${(cx + rx * k * Math.cos(a)).toFixed(1)} ${(cy + ry * k * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; };
const chrom = (x, y, s = 1, c = COL.purple, single = false) => tr(x, y, single ? line(0, -14, 0, 14, c, 5) : line(-5, -14, 5, 14, c, 5) + line(5, -14, -5, 14, c, 5), s);
const M = {};

M['b-cell-types'] = {
  title: 'Prokaryotic cell · exploded view',
  parts: { wall: { title: 'Cell wall', info: 'Supports the cell (not made of cellulose in bacteria).', terms: ['cell wall'] }, mem: { title: 'Cell membrane', info: 'Controls what enters and leaves.', terms: ['cell membrane'] }, dna: { title: 'Chromosomal DNA', info: 'A single loop of DNA, free in the cytoplasm — there is no nucleus.', terms: ['single loop', 'DNA'] }, plasmid: { title: 'Plasmids', info: 'Small rings of DNA, often carrying genes such as antibiotic resistance.', terms: ['plasmids', 'plasmid'] }, ribo: { title: 'Ribosomes', info: 'Make proteins.', terms: ['ribosomes'] }, flag: { title: 'Flagellum', info: 'A tail that rotates to move the cell (not all bacteria have one).', terms: ['flagellum', 'flagella'] } },
  layers: ({ t }) => [
    { part: 'wall', z: -2, body: path('M150 130 h260 a70 70 0 0 1 0 140 h-260 a70 70 0 0 1 0 -140z', INK, 2.5, '#efe3c8') },
    { part: 'mem', z: -1, body: path('M154 140 h252 a60 60 0 0 1 0 120 h-252 a60 60 0 0 1 0 -120z', COL.pink, 2.5, '#f7e7ee') },
    { part: 'ribo', z: 0, body: Array.from({ length: 30 }, (_, i) => dot(150 + rnd(i) * 260, 160 + rnd(i + 40) * 80, 2.8, INK)).join('') },
    { part: 'dna', z: 1, body: path(`M240 200 c20 -40 60 -40 80 -10 s50 40 30 -10 s-80 -40 -110 20z`, COL.purple, 3) },
    { part: 'plasmid', z: 2, body: C(380, 175, 12, 'acc') + C(190, 235, 9, 'acc') },
    { part: 'flag', z: 0, body: path(`M480 200 c30 ${-20 + 10 * Math.sin(t * 6)} 50 ${20 - 10 * Math.sin(t * 6)} 90 0`, INK, 2.5) },
  ],
  caption: () => 'Bacteria are prokaryotes: much smaller than eukaryotic cells, no nucleus. Drag to rotate · switch on <b>Exploded</b>',
};

const MIT = [['Interphase', 'The cell grows, copies its organelles and <b>replicates its DNA</b>, so each chromosome becomes two identical copies.'], ['Prophase', 'Chromosomes condense and the <b>nuclear membrane</b> breaks down.'], ['Metaphase', 'Chromosomes line up across the <b>middle</b> of the cell.'], ['Anaphase', 'The copies of each chromosome are <b>pulled apart</b> to opposite ends.'], ['Telophase', 'New nuclear membranes form around each set of chromosomes.'], ['Cytokinesis', 'The cytoplasm and membrane divide: <b>two genetically identical cells</b>.']];
M['b-mitosis'] = {
  title: 'The cell cycle & mitosis', steps: MIT.map(([l, i]) => ({ label: l, d: 3, info: i })),
  draw: ({ step, p }) => {
    const cx = 300, cy = 190, cols = [COL.purple, COL.blue, ACC, COL.green];
    if (step === 5) { const d = 70 * sm(0, 1, p) + 20; return path(blob(cx - d, cy, 110 - d * 0.3, 120), INK, 2, '#f7e7ee') + path(blob(cx + d, cy, 110 - d * 0.3, 120, 3), INK, 2, '#f7e7ee') + [-1, 1].map((sd) => C(cx + sd * d, cy, 40, 'dash') + cols.map((c, i) => chrom(cx + sd * d - 18 + i * 12, cy, 0.6, c, true)).join('')).join(''); }
    let s = path(blob(cx, cy, step >= 4 ? 200 : 150, 130), INK, 2, '#f7e7ee');
    if (step <= 1) s += step === 0 || p < 0.5 ? C(cx, cy, 70, 'ink') : op(1 - p, C(cx, cy, 70, 'ink'));
    cols.forEach((c, i) => {
      if (step === 0) s += chrom(cx - 40 + i * 26, cy + (i % 2) * 20, 0.7, c, p < 0.5);
      else if (step === 1) s += chrom(cx - 50 + i * 32 + Math.sin(i) * 10, cy - 20 + (i % 2) * 40, 1, c);
      else if (step === 2) s += chrom(cx, cy - 60 + i * 40, 1, c);
      else { const d = step === 3 ? 20 + 100 * sm(0, 1, p) : 120; s += chrom(cx - d, cy - 60 + i * 40, 1, c, true) + chrom(cx + d, cy - 60 + i * 40, 1, c, true); }
    });
    if (step === 2 || step === 3) s += [-1, 1].map((sd) => [0, 1, 2, 3].map((i) => line(cx + sd * 150, cy, cx + sd * (step === 3 ? 20 + 100 * sm(0, 1, p) : 8), cy - 60 + i * 40, INK3, 1)).join('')).join('');
    if (step === 4) s += C(cx - 120, cy, 60, 'ink') + C(cx + 120, cy, 60, 'ink');
    return s + T(cx, 360, 'mitosis → growth, repair and asexual reproduction', 'sm');
  },
};

M['b-transport'] = {
  title: 'Diffusion, osmosis & active transport', dur: 12, live: true,
  choose: [{ k: 'm', label: 'Process', opts: [['diff', 'Diffusion'], ['osm', 'Osmosis'], ['act', 'Active transport']] }],
  sliders: [{ k: 'n', label: 'Particles on left', min: 10, max: 40, step: 2, v: 30 }],
  init: (S) => { S.st = {}; },
  draw: ({ v, st, dt }) => {
    const key = v.m + v.n; if (!st[key]) { st.k = key; st[key] = Array.from({ length: v.n + 6 }, (_, i) => ({ x: i < v.n ? 40 + rnd(i) * 220 : 340 + rnd(i) * 220, y: 50 + rnd(i + 50) * 260, a: rnd(i + 9) * 6.28, big: v.m === 'osm' && i % 3 === 0 })); }
    const ps = st[key]; let L0 = 0;
    for (const q of ps) { q.a += (Math.random() - 0.5) * 1.5; const sp = 60 * dt; let nx = q.x + Math.cos(q.a) * sp, ny = q.y + Math.sin(q.a) * sp;
      const cross = (q.x < 300) !== (nx < 300);
      if (cross && (q.big || (v.m === 'act' && nx < 300))) { nx = q.x; q.a = Math.PI - q.a; }
      if (v.m === 'act' && q.x >= 300 && nx < 315 && nx > 285) { nx = 280; }
      if (v.m === 'act' && q.x > 300 && Math.random() < dt * 0.6) { nx = 270; }
      q.x = clamp(nx, 30, 570); q.y = clamp(ny, 40, 320); if (q.y <= 40 || q.y >= 320) q.a = -q.a; if (q.x <= 30 || q.x >= 570) q.a = Math.PI - q.a; if (q.x < 300) L0++; }
    let s = fill(20, 30, 560, 300, v.m === 'osm' ? '#dbe8ff' : '#f4f0e7', 6, 0.6) + R(20, 30, 560, 300, 'thin', 6) + Array.from({ length: 15 }, (_, i) => fill(296, 32 + i * 20, 8, 12, v.m === 'act' && i % 4 === 1 ? ACC : '#c9cdd6', 2)).join('');
    s += ps.map((q) => dot(q.x, q.y, q.big ? 9 : 5, q.big ? COL.orange : v.m === 'osm' ? COL.blue : ACC)).join('');
    const msg = { diff: 'net movement from high to low concentration · passive · no energy', osm: 'water (blue) crosses the partially permeable membrane from dilute to concentrated; solute (orange) is too big', act: 'carrier proteins pump particles from low to high concentration · needs energy from respiration' }[v.m];
    return s + T(160, 20, `left: ${L0}`, 'mono') + T(440, 20, `right: ${ps.length - L0}`, 'mono') + card(20, 340, 560, 44) + T(36, 362, msg, 'sm', 'start');
  },
};

const ENZ = { amylase: ['Amylase', 7, 'starch → maltose'], pepsin: ['Pepsin (protease)', 2, 'protein → amino acids'], lipase: ['Lipase', 8, 'lipids → fatty acids + glycerol'] };
M['b-enzymes'] = {
  title: 'Enzyme activity · temperature & pH', dur: 6,
  choose: [{ k: 'e', label: 'Enzyme', opts: Object.entries(ENZ).map(([k, [n]]) => [k, n.split(' ')[0]]) }],
  sliders: [{ k: 'T', label: 'Temperature', min: 0, max: 70, step: 1, v: 37, unit: '°C' }, { k: 'pH', label: 'pH', min: 1, max: 12, step: 0.5, v: 7 }],
  parts: { site: { title: 'Active site', info: 'Its shape is complementary to the substrate (lock and key). High temperature or wrong pH changes its shape → denatured.', terms: ['active site'] } },
  draw: ({ v, u }) => {
    const [n, opt, rx] = ENZ[v.e], fT = (x) => (x <= 37 ? Math.pow(2, (x - 37) / 10) : Math.max(0, 1 - ((x - 37) / 18) ** 2)), fP = (x) => Math.exp(-(((x - opt) / 1.6) ** 2)), rate = fT(v.T) * fP(v.pH), den = 1 - clamp(fT(v.T) / (v.T > 37 ? 1 : fT(v.T) || 1)) * fP(v.pH);
    const pg = plot({ x: 300, y: 20, w: 280, h: 230, x1: 70, y1: 1.1, xl: 'T / °C', yl: 'rate', title: `rate vs temperature at pH ${v.pH}`, xt: [[37, '37']], yt: [[1, 'max']], fns: [[(x) => fT(x) * fP(v.pH)]], pts: [[v.T, rate]] });
    const bad = clamp(1 - fP(v.pH) * (v.T > 40 ? fT(v.T) : 1)), k = sm(0, 0.5, u) * (rate > 0.3 ? 1 : 0);
    const site = `M80 200 h50 l20 ${-20 - bad * 18} l20 ${20 + bad * 30} h50 v70 h-140z`;
    return part('site', path(site, INK, 2, SOFT)) + path(`M${160 - 20} ${lerp(120, 180, k)} l20 20 l20 -20 v-30 h-40z`, INK, 2, ACC) + T(150, 300, `${n}: ${rx}`, 'sm') + T(150, 320, bad > 0.6 ? 'active site changed shape → denatured' : 'substrate fits the active site', 'mono') + pg.s + card(300, 268, 280, 100) + txt(314, 292, `relative rate ${(rate * 100).toFixed(0)}%`, 15, INK, 'start', 600) + T(314, 318, `optimum ≈ 37 °C, pH ${opt}`, 'sm', 'start') + T(314, 340, 'cold: fewer successful collisions', 'sm', 'start') + T(314, 358, 'hot: denatured (does not recover)', 'sm', 'start');
  },
};

const GUT = [['Mouth', [300, 40], 'Teeth chew; <b>amylase</b> in saliva starts breaking down starch.'], ['Oesophagus', [300, 110], 'Food is pushed down by muscle contractions (peristalsis).'], ['Stomach', [250, 170], '<b>Pepsin</b> (a protease) and <b>hydrochloric acid</b> (kills bacteria, optimum pH for pepsin).'], ['Small intestine', [310, 260], 'Bile (from the liver) neutralises acid and <b>emulsifies</b> fats. Enzymes from the pancreas finish digestion; <b>villi</b> absorb the products.'], ['Large intestine', [300, 330], 'Water is absorbed; faeces are stored then egested.']];
M['b-digestion'] = {
  title: 'Journey through the digestive system', steps: GUT.map(([l, , i]) => ({ label: l, short: l.split(' ')[0], d: 3, info: i })),
  parts: { liver: { title: 'Liver', info: 'Makes bile, stored in the gall bladder.', terms: ['liver'] }, pancreas: { title: 'Pancreas', info: 'Makes amylase, protease and lipase, released into the small intestine.', terms: ['pancreas'] } },
  draw: ({ step, p }) => {
    let s = path('M300 30 v90 C300 140 230 140 230 170 C230 210 290 215 300 200', INK, 14, 'none', 'stroke-opacity=".18"') + path('M300 200 C 360 210 380 240 330 250 C 270 260 260 280 320 285 C 380 290 360 310 300 310', INK, 12, 'none', 'stroke-opacity=".18"') + path('M300 310 C 200 320 200 360 300 360 C 400 360 400 320 330 315', INK, 18, 'none', 'stroke-opacity=".12"') + part('liver', path('M330 140 c40 -20 90 -10 100 20 c-20 20 -70 30 -100 10z', INK, 2, '#c47b5a')) + part('pancreas', path('M330 220 c20 -10 60 -10 70 0 c-10 10 -50 14 -70 0z', INK, 2, '#f2c57c'));
    const a = GUT[step][1], b = GUT[Math.min(step + 1, 4)][1], q = sm(0.5, 1, p);
    s += dot(lerp(a[0], b[0], step === 4 ? 0 : q), lerp(a[1], b[1], step === 4 ? 0 : q), 9, ACC, 'var(--ink)');
    GUT.forEach(([l, [x, y]], i) => { s += T(x < 300 ? x - 30 : 120, y, l, i === step ? 'acct' : 'sm', 'end'); });
    return s + box(430, 230, 150, 140, 'enzymes', ['carbohydrase: starch → sugars', 'protease: protein →', '  amino acids', 'lipase: lipids → fatty', '  acids + glycerol']);
  },
};

M['b-heart'] = {
  title: 'Blood flow through the heart', steps: [{ label: 'Body → right atrium', short: 'Vena cava', d: 2.5, info: 'Deoxygenated blood from the body enters the <b>right atrium</b> through the <b>vena cava</b>.' }, { label: 'Right ventricle → lungs', short: 'Pulmonary a.', d: 3, info: 'The <b>right ventricle</b> pumps it through the <b>pulmonary artery</b> to the lungs to pick up oxygen.' }, { label: 'Lungs → left atrium', short: 'Pulmonary v.', d: 2.5, info: 'Oxygenated blood returns in the <b>pulmonary vein</b> to the <b>left atrium</b>.' }, { label: 'Left ventricle → body', short: 'Aorta', d: 3, info: 'The thick-walled <b>left ventricle</b> pumps blood through the <b>aorta</b> to the body. <b>Valves</b> stop backflow.' }],
  parts: { ra: { title: 'Right atrium', info: 'Receives deoxygenated blood from the vena cava.', terms: ['right atrium'] }, rv: { title: 'Right ventricle', info: 'Pumps blood to the lungs.', terms: ['right ventricle'] }, la: { title: 'Left atrium', info: 'Receives oxygenated blood from the pulmonary vein.', terms: ['left atrium'] }, lv: { title: 'Left ventricle', info: 'Thickest wall: pumps blood all round the body.', terms: ['left ventricle'] }, valve: { title: 'Valves', info: 'Prevent blood flowing backwards.', terms: ['valves', 'valve'] } },
  draw: ({ step, p, t }) => {
    const beat = 1 + 0.03 * Math.sin(t * 8);
    let s = tr(300, 200, part('ra', path('M-120 -100 h100 v90 h-100 z', INK, 2, '#c9d8ff')) + part('la', path('M20 -100 h100 v90 h-100 z', INK, 2, '#ffd2cc')) + part('rv', path('M-120 0 h100 v110 c-40 30 -80 10 -100 -20z', INK, 2, '#c9d8ff')) + part('lv', path('M20 0 h100 v90 c-20 30 -60 50 -100 20z', INK, 4, '#ffd2cc')) + part('valve', poly([[-80, -6], [-60, 4], [-40, -6]], 'inkf') + poly([[60, -6], [80, 4], [100, -6]], 'inkf')), beat) + T(180, 100, 'RIGHT side (to lungs)', 'mono') + T(420, 100, 'LEFT side (to body)', 'mono');
    const paths = [[[60, 60], [130, 60], [130, 140]], [[180, 240], [180, 90], [240, 40], [240, 20]], [[380, 20], [380, 60], [370, 140]], [[380, 260], [460, 250], [460, 40], [560, 40]]];
    s += flowDots(paths[step], t, 60, 26, 5, step % 2 === 0 && step < 2 ? COL.blue : step === 1 ? COL.blue : COL.red);
    return s + T(70, 40, 'vena cava', 'sm') + T(240, 14, 'pulmonary artery', 'sm') + T(380, 14, 'pulmonary vein', 'sm') + T(540, 26, 'aorta', 'sm') + T(300, 375, 'double circulation: blood passes through the heart twice per circuit', 'sm');
  },
};

M['b-blood'] = {
  title: 'Components of blood · exploded view',
  parts: { rbc: { title: 'Red blood cells', info: 'Carry oxygen using haemoglobin; no nucleus and a biconcave shape give more room and a bigger surface area.', terms: ['red blood cells', 'haemoglobin'] }, wbc: { title: 'White blood cells', info: 'Defend against pathogens: phagocytosis, antibodies and antitoxins. Have a nucleus.', terms: ['white blood cells'] }, plt: { title: 'Platelets', info: 'Fragments of cells that help blood clot.', terms: ['platelets'] }, plasma: { title: 'Plasma', info: 'Pale yellow liquid carrying cells, glucose, CO₂, urea, hormones and antibodies.', terms: ['plasma'] } },
  layers: () => [
    { part: 'plasma', z: -2, body: fill(80, 60, 440, 280, '#f6e3a8', 30, 0.8) },
    { part: 'rbc', z: 0, body: Array.from({ length: 14 }, (_, i) => { const x = 120 + rnd(i) * 360, y = 100 + rnd(i + 20) * 200; return E(x, y, 22, 22, 'ink').replace('class="ink"', 'class="ink" style="fill:#e5484d"') + E(x, y, 9, 9, 'thin').replace('class="thin"', 'class="thin" style="fill:#f08a8d"'); }).join('') },
    { part: 'wbc', z: 1.5, body: [[210, 170], [400, 250]].map(([x, y], i) => path(blob(x, y, 32, 30, i + 2), INK, 2, '#eef0ff') + path(blob(x + 4, y, 16, 12, i + 5), COL.purple, 2, '#a99bea')).join('') },
    { part: 'plt', z: 2.5, body: Array.from({ length: 10 }, (_, i) => dot(110 + rnd(i + 70) * 380, 90 + rnd(i + 90) * 220, 4, '#c47bd8')).join('') },
  ],
  caption: () => 'Drag to rotate · switch on <b>Exploded</b> to separate plasma, cells and platelets',
};

M['b-cvd'] = {
  title: 'Coronary heart disease', dur: 6, live: true,
  sliders: [{ k: 'n', label: 'Artery narrowing', min: 0, max: 90, step: 5, v: 50, unit: '%' }],
  choose: [{ k: 'tx', label: 'Treatment', opts: [['none', 'None'], ['stent', 'Stent'], ['statin', 'Statins']] }],
  draw: ({ v, t }) => {
    const n = v.tx === 'stent' ? 5 : v.tx === 'statin' ? v.n * 0.8 : v.n, r = 1 - n / 100, flow = Math.pow(r, 4), h = 60 * r;
    let s = fill(20, 110, 560, 140, '#ffd2cc', 70, 0.5) + path('M20 110 h560 M20 250 h560', INK, 3) + path(`M180 110 C 260 ${110 + (60 - h)} 340 ${110 + (60 - h)} 420 110 Z`, INK, 2, '#f2c57c') + path(`M180 250 C 260 ${250 - (60 - h)} 340 ${250 - (60 - h)} 420 250 Z`, INK, 2, '#f2c57c');
    if (v.tx === 'stent') s += Array.from({ length: 8 }, (_, i) => path(`M${190 + i * 28} 118 l14 112 M${204 + i * 28} 118 l-14 112`, INK3, 1.5)).join('');
    for (let i = 0; i < 18; i++) { const y = 180 + (rnd(i) - 0.5) * 2 * (Math.min(60, 50) * (rnd(i) > 0.5 ? r : 1)), x = 20 + ((t * 120 * (0.4 + flow) + i * 31) % 560), yy = x > 180 && x < 420 ? 180 + (y - 180) * r : y; s += dot(x, yy, 6, '#e5484d'); }
    return s + T(300, 90, 'fatty deposits (plaque) in a coronary artery', 'sm') + card(20, 280, 560, 96) + txt(36, 304, `blood flow ≈ ${(flow * 100).toFixed(0)}% of normal → less oxygen reaches the heart muscle`, 14, INK, 'start', 600) + T(36, 330, v.tx === 'stent' ? 'stent: a mesh tube holds the artery open (surgery risk, can re-block)' : v.tx === 'statin' ? 'statins lower LDL cholesterol, slowing deposits (side effects; must be taken long-term)' : 'risk factors: smoking, high-fat diet, lack of exercise, high blood pressure', 'sm', 'start') + T(36, 352, 'other treatments: bypass surgery, artificial or donor valves, heart transplant', 'sm', 'start');
  },
};

M['b-lungs'] = {
  title: 'Breathing & gas exchange', dur: 8, live: true,
  parts: { alv: { title: 'Alveoli', info: 'Huge surface area, thin walls (one cell), moist, good blood supply → fast diffusion.', terms: ['alveoli', 'alveolus'] }, dia: { title: 'Diaphragm', info: 'Contracts and flattens when breathing in; relaxes and domes up when breathing out.', terms: ['diaphragm'] } },
  draw: ({ t }) => {
    const ph = (Math.sin(t * 1.4) + 1) / 2, inh = Math.cos(t * 1.4) > 0, lung = 1 + ph * 0.18;
    let s = path('M80 40 v40', INK, 6) + tr(150, 190, path(blob(-50, 0, 40 * lung, 80 * lung), INK, 2, '#ffd2cc') + path(blob(50, 0, 40 * lung, 80 * lung, 3), INK, 2, '#ffd2cc'), 1) + path(`M60 ${290 + 0} Q150 ${260 + ph * 24} 240 290`, INK, 4).replace('<path', '<g data-part="dia"><path') + '</g>' + path('M150 60 v50 M150 110 l-40 30 M150 110 l40 30', INK, 4);
    s += Array.from({ length: 5 }, (_, i) => path(`M${40 - ph * 8} ${120 + i * 34} q-10 15 0 30`, INK3, 2) + path(`M${260 + ph * 8} ${120 + i * 34} q10 15 0 30`, INK3, 2)).join('');
    s += part('alv', C(440, 170, 60, 'ink') + fill(380, 110, 120, 120, '#ffe9e2', 60, 0.7) + path('M380 250 C 420 240 460 240 500 250', COL.red, 8));
    for (let i = 0; i < 6; i++) { const q = (t * 0.5 + i / 6) % 1; s += dot(lerp(440, 440 + (i - 3) * 10, q), lerp(170, 250, q), 3.5, COL.blue) + dot(lerp(440 + (i - 3) * 10, 440, q), lerp(250, 170, q), 3.5, '#9aa1ad'); }
    return s + T(440, 90, 'one alveolus', 'mono') + T(520, 210, 'O₂ → blood', 'sm', 'start') + T(520, 230, 'CO₂ → air', 'sm', 'start') + card(20, 320, 560, 60) + txt(36, 340, inh ? 'BREATHING IN: intercostal muscles contract, ribs up & out, diaphragm flattens → volume ↑, pressure ↓, air rushes in' : 'BREATHING OUT: muscles relax, ribs down & in, diaphragm domes → volume ↓, pressure ↑, air pushed out', 12.5, INK, 'start', 600) + T(36, 362, 'trachea → bronchi → bronchioles → alveoli', 'sm', 'start');
  },
};

M['b-plant-transport'] = {
  title: 'Transpiration & the potometer', dur: 10, live: true,
  sliders: [{ k: 'L', label: 'Light', min: 0, max: 100, step: 5, v: 60, unit: '%' }, { k: 'T', label: 'Temperature', min: 5, max: 35, step: 1, v: 20, unit: '°C' }, { k: 'H', label: 'Humidity', min: 10, max: 95, step: 5, v: 50, unit: '%' }, { k: 'W', label: 'Wind', min: 0, max: 10, step: 1, v: 2, unit: '' }],
  parts: { stoma: { title: 'Stomata', info: 'Pores controlled by guard cells; open in light. Water vapour diffuses out.', terms: ['stomata', 'guard cells'] }, xylem: { title: 'Xylem', info: 'Dead cells strengthened with lignin; carry water and minerals up from the roots.', terms: ['xylem'] } },
  draw: ({ v, t, st, dt }) => {
    const open = 0.15 + 0.85 * (v.L / 100), rate = open * (0.5 + v.T / 30) * (1.2 - v.H / 100) * (1 + v.W / 8);
    st.x = ((st.x || 0) + rate * dt * 25) % 260;
    let s = path('M150 330 C150 250 150 160 150 80', '#5d8a3a', 6) + part('xylem', path('M150 330 C150 250 150 160 150 80', COL.blue, 2, 'none', 'stroke-dasharray="6 6"')) + [[150, 120, -1], [150, 170, 1], [150, 230, -1]].map(([x, y, sd]) => path(`M${x} ${y} q${sd * 60} -40 ${sd * 110} -10 q${-sd * 50} 40 ${-sd * 110} 10z`, INK, 2, '#a9d77a')).join('');
    for (let i = 0; i < Math.round(rate * 8); i++) { const q = (t * 0.6 + rnd(i)) % 1; s += dot(220 + q * 60 + rnd(i + 3) * 30, 120 - q * 60 + rnd(i + 5) * 60, 3, '#9fc0ff'); }
    s += part('stoma', tr(300, 70, E(0, 0, 26, 16, 'ink') + E(-12 * (1 - open * 0.3), 0, 12, 16, 'thin') + E(12 * (1 - open * 0.3), 0, 12, 16, 'thin') + E(0, 0, 3 + open * 8, 10, 'inkf'), 1.4) + T(300, 104, open > 0.5 ? 'stoma open' : 'stoma mostly closed', 'mono'));
    s += R(250, 300, 300, 10, 'paper', 5) + R(250, 300, 300, 10, 'ink', 5) + fill(252, 302, 296, 6, '#dbe8ff', 3) + dot(540 - st.x, 305, 5, ACC) + T(400, 330, 'bubble potometer: bubble moves as the shoot takes up water', 'sm');
    return s + card(360, 140, 220, 120) + txt(374, 166, `rate ≈ ${(rate * 10).toFixed(1)} (relative)`, 15, INK, 'start', 600) + T(374, 194, '↑ light, temperature, wind', 'sm', 'start') + T(374, 214, '↓ humidity → faster', 'sm', 'start') + T(374, 240, 'phloem: sugars both ways', 'sm', 'start');
  },
};

M['b-pathogens'] = {
  title: 'How a communicable disease spreads', dur: 15,
  sliders: [{ k: 'vac', label: 'Vaccinated', min: 0, max: 95, step: 5, v: 20, unit: '%' }, { k: 'R', label: 'Spread rate', min: 1, max: 6, step: 0.5, v: 3, unit: 'R₀' }],
  draw: ({ v, u }) => {
    const N = 120, days = Math.round(u * 60); const st = Array.from({ length: N }, (_, i) => (rnd(i + 3) * 100 < v.vac ? 'V' : 'S')); const first = st.findIndex((x) => x === 'S'); const inf = new Array(N).fill(-1); if (first >= 0) inf[first] = 0;
    const counts = [];
    for (let d = 1; d <= days; d++) { for (let i = 0; i < N; i++) if (inf[i] >= 0 && d - inf[i] < 7 && d - inf[i] > 0) { for (let k = 0; k < 3; k++) { const j = Math.floor(rnd(i * 97 + d * 13 + k) * N); if (st[j] === 'S' && inf[j] < 0 && rnd(i + j + d) < v.R / 21) inf[j] = d; } } counts.push([d, inf.filter((x) => x >= 0 && days - x < 7).length]); }
    let s = '', ill = 0, rec = 0;
    for (let i = 0; i < N; i++) { const x = 40 + (i % 12) * 22, y = 50 + Math.floor(i / 12) * 26; let c = '#d9d4c8'; if (st[i] === 'V') c = COL.blue; else if (inf[i] >= 0) { if (days - inf[i] < 7) { c = COL.red; ill++; } else { c = '#9aa1ad'; rec++; } } s += dot(x, y, 8, c); }
    const all = Array.from({ length: 60 }, (_, d) => d + 1);
    const pg = plot({ x: 320, y: 30, w: 260, h: 230, x1: 60, y1: 60, xl: 'days', yl: 'ill', title: 'people infected now', lines: [[[[0, first >= 0 ? 1 : 0], ...counts], 'acc']] });
    return s + pg.s + card(320, 276, 260, 100) + txt(334, 298, `day ${days}: ill ${ill}, recovered ${rec}`, 14, INK, 'start', 600) + T(334, 324, 'blue = vaccinated (immune)', 'sm', 'start') + T(334, 344, 'herd immunity: enough vaccinated', 'sm', 'start') + T(334, 362, 'stops the pathogen spreading', 'sm', 'start') + T(170, 380, 'spread by air, water, direct contact or vectors', 'sm');
  },
};

M['b-immunity'] = {
  title: 'The immune response & vaccination',
  steps: [{ label: 'Pathogen enters', short: 'Infection', d: 2.5, info: 'A pathogen with specific <b>antigens</b> gets past the skin and mucus.' }, { label: 'Phagocytosis', d: 3, info: 'White blood cells engulf and digest pathogens (<b>phagocytosis</b>).' }, { label: 'Antibodies', d: 3, info: 'Lymphocytes make <b>antibodies</b> complementary to the antigen, plus antitoxins; memory cells remain.' }, { label: 'Second infection', short: 'Memory', d: 3.5, info: 'Next time (or after a <b>vaccine</b>), memory cells make antibodies much faster and in larger amounts — you do not get ill.' }],
  draw: ({ step, p }) => {
    const pg = plot({ x: 300, y: 30, w: 280, h: 300, x1: 60, y1: 100, xl: 'days', yl: 'antibody', title: 'antibody concentration', xt: [[0, '1st'], [30, '2nd']], fns: [[(x) => (x < 30 ? 30 * Math.exp(-(((x - 12) / 5) ** 2)) : 30 * Math.exp(-(((x - 12) / 5) ** 2)) + 95 * Math.exp(-(((x - 37) / 6) ** 2)))]], pts: [[step < 3 ? 12 * Math.min(1, (step + p) / 3) : 30 + 7 * p, step < 3 ? 30 * Math.exp(-(((12 * Math.min(1, (step + p) / 3) - 12) / 5) ** 2)) : 95 * Math.exp(-(((30 + 7 * p - 37) / 6) ** 2))]] });
    let s = '';
    const pathogen = (x, y) => dot(x, y, 12, '#7fb069', 'var(--ink)') + [0, 1, 2, 3, 4, 5].map((k) => poly([[x + 12 * Math.cos(k), y + 12 * Math.sin(k)], [x + 18 * Math.cos(k + 0.15), y + 18 * Math.sin(k + 0.15)], [x + 18 * Math.cos(k - 0.15), y + 18 * Math.sin(k - 0.15)]], 'accf')).join('');
    if (step === 0) s += [0, 1, 2].map((i) => pathogen(lerp(40, 100 + i * 50, p), 120 + i * 50)).join('');
    if (step === 1) { const r = 50 - p * 10; s += path(blob(150, 190, r + 20, r), INK, 2, '#eef0ff') + (p < 0.7 ? pathogen(lerp(240, 150, p / 0.7), 190) : op(1 - p, pathogen(150, 190))); }
    if (step >= 2) { s += [0, 1].map((i) => pathogen(100 + i * 90, 180)).join(''); for (let i = 0; i < Math.round((step === 3 ? 14 : 8) * p) + 2; i++) { const x = 60 + rnd(i) * 200, y = 90 + rnd(i + 7) * 200; s += path(`M${x} ${y} v10 M${x} ${y} l-7 -7 M${x} ${y} l7 -7`, COL.blue, 2.5); } }
    return s + pg.s + T(150, 360, 'antibiotics kill bacteria, not viruses · overuse → resistant strains', 'sm');
  },
};

const PH = [['Discovery', 1000, 'Thousands of chemicals are screened, often from plants or microorganisms (digitalis, aspirin, penicillin).'], ['Preclinical', 250, 'Tested on <b>cells, tissues and live animals</b> for toxicity and efficacy.'], ['Phase 1', 10, 'Small doses given to <b>healthy volunteers</b> to check safety and side effects.'], ['Phase 2', 5, 'Given to a small number of <b>patients</b> to find the optimum dose.'], ['Phase 3', 2, '<b>Double-blind</b> trial with a <b>placebo</b>: neither patients nor doctors know who gets the drug, preventing bias.'], ['Approval', 1, 'Results are <b>peer reviewed</b> before the drug is licensed.']];
M['b-drugs'] = {
  title: 'Developing a new drug', steps: PH.map(([l, , i]) => ({ label: l, d: 2.8, info: i })),
  draw: ({ step, p }) => {
    let s = PH.map(([l], i) => fill(30 + i * 92, 40, 86, 34, i === step ? ACC : i < step ? '#d9d4c8' : '#ece6d8', 6) + txt(73 + i * 92, 57, l, 11.5, i === step ? '#fff' : INK2, 'middle', 600)).join('');
    const n = Math.round(lerp(PH[Math.max(0, step - 1)][1], PH[step][1], sm(0, 0.6, p))), shown = Math.min(n, 200);
    for (let i = 0; i < shown; i++) s += dot(60 + (i % 25) * 20, 110 + Math.floor(i / 25) * 20, 6, i === 0 ? ACC : '#c9cdd6');
    if (step === 4) s += [0, 1].map((g) => card(80 + g * 250, 290, 200, 70) + T(180 + g * 250, 312, g ? 'placebo group' : 'drug group', 'mono') + T(180 + g * 250, 336, '? hidden from doctor & patient', 'sm')).join('');
    return s + T(560, 100, `${n} candidate${n > 1 ? 's' : ''}`, 'acct', 'end');
  },
};

M['b-monoclonal'] = {
  title: 'Making monoclonal antibodies', steps: [{ label: 'Immunise mouse', short: 'Mouse', d: 3, info: 'A mouse is injected with the <b>antigen</b>; its lymphocytes start making the matching antibody.' }, { label: 'Fuse cells', short: 'Fuse', d: 3, info: 'A lymphocyte is fused with a <b>tumour cell</b> (divides rapidly) to make a <b>hybridoma</b>.' }, { label: 'Clone', d: 3, info: 'The hybridoma divides many times: lots of identical cells making one type of antibody.' }, { label: 'Use', d: 3.5, info: 'Antibodies are collected and purified. Uses: pregnancy tests (detect hCG), diagnosis, research, and carrying drugs to cancer cells.' }],
  draw: ({ step, p }) => {
    const cell = (x, y, c, r = 26) => path(blob(x, y, r, r * 0.9, x), INK, 2, c);
    if (step === 0) return path('M160 200 c0 -50 80 -60 120 -40 c40 20 60 60 20 70 c-50 14 -140 20 -140 -30z', INK, 2, '#e6e1d5') + C(290, 175, 3, 'inkf') + L(lerp(420, 300, p), 150, lerp(470, 350, p), 120, 'ink') + T(300, 300, 'antigen injected → lymphocytes activated', 'sm');
    if (step === 1) { const d = 70 * (1 - sm(0, 0.7, p)); return p < 0.7 ? cell(300 - d, 190, '#eef0ff') + cell(300 + d, 190, '#f2c57c') + T(300 - d, 240, 'lymphocyte', 'mono') + T(300 + d, 240, 'tumour cell', 'mono') : cell(300, 190, '#d9c8ff', 34) + T(300, 250, 'hybridoma', 'acct'); }
    if (step === 2) { const n = Math.pow(2, Math.floor(p * 5)); return Array.from({ length: n }, (_, i) => cell(120 + (i % 8) * 50, 120 + Math.floor(i / 8) * 60, '#d9c8ff', 18)).join('') + T(300, 340, `${n} identical cells`, 'mono'); }
    return R(170, 160, 260, 50, 'paper', 25) + R(170, 160, 260, 50, 'ink', 25) + fill(330, 175, 6, 20, ACC, 2) + fill(360, 175, 6, 20, ACC, 2, p > 0.5 ? 1 : 0.1) + T(333, 230, 'control', 'mono') + T(363, 230, 'result', 'mono') + T(300, 280, p > 0.5 ? 'two lines: hCG detected → pregnant' : 'urine on the wick…', 'sm');
  },
};

const PD = { ok: ['Healthy', '#7fb069', 'Green leaves, normal growth.'], n: ['Nitrate deficiency', '#9bbf6a', 'Stunted growth: nitrates are needed to make proteins.'], mg: ['Magnesium deficiency', '#d9cf6a', 'Chlorosis (yellow leaves): magnesium is needed to make chlorophyll.'], tmv: ['Tobacco mosaic virus', '#7fb069', 'Mosaic pattern of discoloured patches → less photosynthesis.'], spot: ['Rose black spot (fungus)', '#7fb069', 'Purple/black spots; leaves turn yellow and drop early. Spread by water and wind.'], aphid: ['Aphids (pests)', '#7fb069', 'Insects feed on phloem sap and can spread pathogens.'] };
M['b-plant-disease'] = {
  title: 'Plant diseases & deficiencies', dur: 6,
  choose: [{ k: 'd', label: 'Condition', opts: Object.entries(PD).map(([k, [n]]) => [k, n.split(' (')[0]]) }],
  draw: ({ v, u }) => {
    const [n, c, info] = PD[v.d], h = v.d === 'n' ? 0.55 : 1;
    let s = fill(80, 330, 260, 20, '#8a5a2b', 4) + path(`M210 330 V${330 - 230 * h}`, '#5d8a3a', 6);
    for (let i = 0; i < 4; i++) { const y = 320 - (i + 1) * 50 * h, sd = i % 2 ? 1 : -1; s += path(`M210 ${y} q${sd * 60} -40 ${sd * 120} -10 q${-sd * 60} 40 ${-sd * 120} 10z`, INK, 2, c); const lx = 210 + sd * 60; if (v.d === 'tmv') s += [0, 1, 2].map((k) => fill(lx + sd * (k * 14 - 20), y - 18 + (k % 2) * 6, 12, 8, '#e6e1a0', 4)).join(''); if (v.d === 'spot') s += [0, 1, 2].map((k) => dot(lx + sd * (k * 16 - 16), y - 14 + (k % 2) * 6, 4, '#2b1d2f')).join(''); if (v.d === 'aphid') s += [0, 1].map((k) => dot(210 + sd * 8, y - 10 - k * 14, 3.5, '#5d8a3a', 'var(--ink)')).join(''); }
    return s + box(370, 60, 210, 260, n, [info.slice(0, 32), info.slice(32, 64), info.slice(64, 96), info.slice(96), '', 'detect: stunted growth, spots,', 'decay, growths, pests,', 'discolouration']);
  },
};

M['b-photosynthesis'] = {
  title: 'Photosynthesis · limiting factors', dur: 6, live: true,
  sliders: [{ k: 'L', label: 'Light intensity', min: 0, max: 100, step: 5, v: 50, unit: '%' }, { k: 'C', label: 'CO₂', min: 0.01, max: 0.15, step: 0.01, v: 0.04, unit: '%' }, { k: 'T', label: 'Temperature', min: 5, max: 45, step: 1, v: 20, unit: '°C' }],
  draw: ({ v, t }) => {
    const fT = (x) => (x <= 30 ? Math.pow(2, (x - 30) / 10) : Math.max(0, 1 - ((x - 30) / 15) ** 2)), cap = (c, T) => Math.min(1, c / 0.1) * fT(T), rate = (L) => Math.min(L / 60, cap(v.C, v.T)), r = rate(v.L);
    const lim = v.L / 60 < cap(v.C, v.T) ? 'light intensity' : Math.min(1, v.C / 0.1) < fT(v.T) ? 'CO₂ concentration' : 'temperature';
    const pg = plot({ x: 300, y: 20, w: 280, h: 260, x1: 100, y1: 1.1, xl: 'light intensity', yl: 'rate', title: 'rate vs light', yt: [[1, 'max']], fns: [[(x) => Math.min(x / 60, cap(0.15, v.T)), 'dash'], [rate]], pts: [[v.L, r]] });
    let s = beaker(40, 120, 200, 220, 0.85) + path('M140 330 C130 260 150 220 140 170', '#5d8a3a', 5) + [0, 1, 2, 3].map((i) => path(`M140 ${300 - i * 34} q${i % 2 ? 30 : -30} -10 ${i % 2 ? 40 : -40} -30`, '#5d8a3a', 3)).join('');
    for (let i = 0; i < Math.round(r * 12); i++) { const q = (t * (0.5 + r) + rnd(i)) % 1; s += C(140 + Math.sin(i + t) * 6, 170 - q * 50, 3, 'thin'); }
    s += dot(20, 60, 10 + v.L / 8, '#f2b705') + T(140, 100, 'O₂ bubbles from pondweed', 'mono');
    return s + pg.s + card(300, 296, 280, 80) + txt(314, 318, `rate ${(r * 100).toFixed(0)}% · limiting: ${lim}`, 13.5, INK, 'start', 600) + T(314, 342, '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (endothermic)', 'sm', 'start') + T(314, 362, 'light intensity ∝ 1 / distance² [H]', 'sm', 'start');
  },
};

M['b-respiration'] = {
  title: 'Respiration during exercise', dur: 12,
  sliders: [{ k: 'x', label: 'Exercise intensity', min: 0, max: 100, step: 5, v: 40, unit: '%' }],
  draw: ({ v, u }) => {
    const hr = 65 + v.x * 1.25, br = 12 + v.x * 0.35, vol = 0.5 + v.x * 0.025, an = clamp((v.x - 60) / 40), lact = an * sm(0, 0.6, u) * 100;
    return bar(40, 70, 260, 16, (hr - 50) / 150, COL.red, 'heart rate', `${hr.toFixed(0)} bpm`) + bar(40, 120, 260, 16, br / 50, COL.blue, 'breathing rate', `${br.toFixed(0)} /min`) + bar(40, 170, 260, 16, vol / 3, COL.blue, 'breath volume', `${vol.toFixed(1)} dm³`) + bar(40, 220, 260, 16, lact / 100, ACC, 'lactic acid in muscles', an > 0 ? 'building up' : 'none') +
      box(330, 40, 250, 230, an > 0 ? 'aerobic + ANAEROBIC' : 'aerobic', ['glucose + oxygen →', 'carbon dioxide + water', '(mitochondria, lots of energy)', '', an > 0 ? 'not enough O₂ → anaerobic:' : 'enough oxygen reaches muscles', an > 0 ? 'glucose → lactic acid' : '', an > 0 ? 'less energy; oxygen debt' : '']) + card(20, 290, 560, 86) + T(36, 310, 'yeast & plants (anaerobic): glucose → ethanol + carbon dioxide (fermentation)', 'sm', 'start') + T(36, 334, 'after exercise the oxygen debt is repaid: lactic acid is taken to the liver and converted back to glucose', 'sm', 'start') + T(36, 358, 'metabolism: the sum of all the reactions in a cell or the body', 'sm', 'start');
  },
};

M['b-nervous'] = {
  title: 'The reflex arc', steps: [{ label: 'Stimulus', d: 2, info: 'A <b>stimulus</b> (a hot object) is detected by a <b>receptor</b> in the skin.' }, { label: 'Sensory neurone', short: 'Sensory', d: 2.5, info: 'An electrical impulse travels along a <b>sensory neurone</b> to the spinal cord.' }, { label: 'Synapse', d: 3, info: 'At a <b>synapse</b>, chemicals diffuse across the gap and trigger an impulse in the next neurone.' }, { label: 'Relay neurone', short: 'Relay', d: 2, info: 'The <b>relay neurone</b> in the spinal cord passes it on — the brain is bypassed, so the response is fast and automatic.' }, { label: 'Motor → effector', short: 'Motor', d: 3, info: 'The <b>motor neurone</b> carries the impulse to the <b>effector</b> (a muscle), which contracts: the hand moves away.' }],
  parts: { receptor: { title: 'Receptor', info: 'Detects the stimulus.', terms: ['receptor'] }, cns: { title: 'Spinal cord (CNS)', info: 'The coordinator.', terms: ['spinal cord', 'coordinator'] }, effector: { title: 'Effector', info: 'A muscle or gland that brings about the response.', terms: ['effector'] } },
  draw: ({ step, p }) => {
    const sens = [[80, 300], [200, 280], [330, 200], [380, 170]], relay = [[380, 170], [420, 170]], motor = [[420, 170], [400, 260], [260, 330], [160, 330]];
    const along = (pts, q) => { const n = pts.length - 1, k = Math.min(n - 1, Math.floor(q * n)), f = q * n - k; return [lerp(pts[k][0], pts[k + 1][0], f), lerp(pts[k][1], pts[k + 1][1], f)]; };
    let s = part('cns', path('M350 60 c40 0 80 0 100 0 v300 h-100z', INK, 2, '#eef0ff') + T(400, 50, 'spinal cord', 'mono')) + pl(sens, 'blue') + pl(relay, 'green') + pl(motor, 'acc') + part('receptor', dot(80, 300, 10, COL.blue)) + part('effector', path('M100 320 c20 -20 60 -20 70 10 c-10 20 -50 20 -70 -10z', INK, 2, '#ffd2cc')) + T(60, 330, 'receptor', 'mono') + T(140, 360, 'effector (muscle)', 'mono') + dot(40, 290, 14, '#ff8a3d') + T(40, 268, 'hot', 'mono');
    let pos = null;
    if (step === 1) pos = along(sens, p); if (step === 3) pos = along(relay, p); if (step === 4) pos = along(motor, p);
    if (pos) s += dot(pos[0], pos[1], 7, '#f2b705', 'var(--ink)');
    if (step === 2) { s += card(80, 40, 220, 150) + path('M100 110 h70 a10 10 0 0 1 0 30 h-70', INK, 2, '#dbe8ff') + path('M280 110 h-70 a10 10 0 0 0 0 30 h70', INK, 2, '#ffd2cc'); for (let i = 0; i < 6; i++) s += dot(lerp(180, 200, p) + rnd(i) * 6, 110 + rnd(i + 3) * 30, 3, ACC); s += T(190, 170, 'synapse: chemicals diffuse across the gap', 'sm'); }
    return s;
  },
};

M['b-brain-eye'] = {
  title: 'The eye · accommodation', dur: 6,
  sliders: [{ k: 'd', label: 'Object distance', min: 0.25, max: 10, step: 0.25, v: 6, unit: 'm' }, { k: 'L', label: 'Brightness', min: 0, max: 100, step: 5, v: 50, unit: '%' }],
  parts: { lens: { title: 'Lens', info: 'Focuses light on the retina; changes shape for near and far objects.', terms: ['lens'] }, retina: { title: 'Retina', info: 'Contains light receptor cells (rods and cones).', terms: ['retina'] }, iris: { title: 'Iris', info: 'Muscles control the pupil size: bright light → smaller pupil.', terms: ['iris', 'pupil'] }, ciliary: { title: 'Ciliary muscles', info: 'Near: contract, suspensory ligaments slacken, lens fatter. Far: relax, ligaments tighten, lens thinner.', terms: ['ciliary muscles', 'suspensory ligaments'] } },
  draw: ({ v }) => {
    const near = clamp((2 - Math.min(v.d, 2)) / 1.75), lw = 14 + near * 18, pupil = 24 - v.L / 6, cx = 380, cy = 190;
    let s = C(cx, cy, 140, 'ink') + part('retina', path(`M${cx + 40} ${cy - 130} A140 140 0 0 1 ${cx + 40} ${cy + 130}`, ACC, 6)) + part('iris', path(`M${cx - 120} ${cy - 60} v${60 - pupil}`, COL.blue, 8) + path(`M${cx - 120} ${cy + 60} v${-60 + pupil}`, COL.blue, 8)) + part('lens', E(cx - 100, cy, lw, 52, 'ink').replace('class="ink"', 'class="ink" style="fill:#dbe8ff"')) + part('ciliary', line(cx - 100, cy - 52, cx - 110, cy - 90, INK3, 2) + line(cx - 100, cy + 52, cx - 110, cy + 90, INK3, 2) + dot(cx - 110, cy - 96, 7, '#c47b5a') + dot(cx - 110, cy + 96, 7, '#c47b5a'));
    const ox = Math.max(20, 220 - v.d * 18); s += line(ox, cy - 30, ox, cy, INK, 3) + poly([[ox - 6, cy - 30], [ox + 6, cy - 30], [ox, cy - 40]], 'inkf');
    s += pl([[ox, cy - 36], [cx - 100, cy - 20], [cx + 138, cy + 6]], 'acc') + pl([[ox, cy - 36], [cx - 100, cy + 20], [cx + 138, cy + 6]], 'acc');
    return s + card(20, 300, 560, 80) + txt(36, 322, v.d < 2 ? 'NEAR object: ciliary muscles contract → ligaments slacken → lens thicker → more refraction' : 'FAR object: ciliary muscles relax → ligaments pulled tight → lens thinner', 13, INK, 'start', 600) + T(36, 348, `pupil ${v.L > 60 ? 'constricted (bright)' : v.L < 30 ? 'dilated (dim)' : 'medium'} · brain: cerebral cortex (thinking), cerebellum (coordination), medulla (heart rate, breathing)`, 'sm', 'start') + T(36, 368, 'short sight / long sight are corrected with concave / convex lenses', 'sm', 'start');
  },
};

const wrap = (str, n) => { const out = []; let cur = ''; str.split(' ').forEach((w) => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) out.push(cur); return out; };
const GL = { pit: ['Pituitary gland', [300, 52], 'The “master gland”: releases hormones (FSH, LH, ADH, TSH) that act on other glands.'], thy: ['Thyroid', [300, 100], 'Thyroxine controls the basal metabolic rate (negative feedback).'], adr: ['Adrenal glands', [270, 200], 'Adrenaline: fight or flight — heart rate up, more glucose and oxygen to muscles.'], pan: ['Pancreas', [320, 215], 'Insulin and glucagon control blood glucose.'], ova: ['Ovaries', [300, 270], 'Oestrogen and progesterone (menstrual cycle).'], tes: ['Testes', [300, 300], 'Testosterone: sperm production and male characteristics.'] };
M['b-hormones'] = {
  title: 'The endocrine system', dur: 6, live: true,
  choose: [{ k: 'g', label: 'Gland', opts: Object.entries(GL).map(([k, [n]]) => [k, n.split(' ')[0]]) }],
  draw: ({ v, t }) => {
    const [n, [gx, gy], info] = GL[v.g];
    let s = path('M300 20 a32 32 0 1 1 -0.1 0z M268 84 h64 l30 120 h-20 l-10 160 h-26 l-8 -110 l-8 110 h-26 l-10 -160 h-20z', INK, 2, '#f1ece1');
    Object.entries(GL).forEach(([k, [, [x, y]]]) => { s += dot(x, y, k === v.g ? 9 : 6, k === v.g ? ACC : '#c9cdd6', 'var(--ink)'); });
    for (let i = 0; i < 8; i++) { const q = (t * 0.4 + i / 8) % 1; s += dot(gx + Math.cos(i * 0.8) * q * 120, gy + Math.sin(i * 0.8) * q * 120, 3, ACC); }
    return s + box(400, 60, 180, 220, n, [...wrap(info, 24), '', 'carried in the blood;', 'slower than nerves,', 'effects last longer']);
  },
};

M['b-glucose'] = {
  title: 'Controlling blood glucose', dur: 12,
  choose: [{ k: 'p', label: 'Person', opts: [['ok', 'Healthy'], ['t1', 'Type 1 diabetes'], ['t2', 'Type 2 diabetes']] }, { k: 'ins', label: 'Insulin injection', opts: [[0, 'No'], [1, 'Yes']] }],
  draw: ({ v, u }) => {
    const meal = 1, f = (x) => { const rise = 5 * (1 - Math.exp(-Math.max(0, x - meal) / 0.6)); const clear = v.p === 'ok' || v.ins ? 1 : v.p === 't2' ? 0.35 : 0.05; return 5 + rise * Math.exp(-Math.max(0, x - meal - 0.5) * clear * 0.9) * (v.p === 'ok' ? 0.6 : 1); }, ins = (x) => (v.p === 't1' && !v.ins ? 0.3 : v.p === 't2' ? 3 : 2) * Math.exp(-(((x - 2) / 1) ** 2)) + (v.ins ? 2 * Math.exp(-(((x - 2.2) / 0.8) ** 2)) : 0);
    const tt = u * 8, g = f(tt);
    const pg = plot({ x: 20, y: 20, w: 360, h: 300, x1: 8, y1: 12, xl: 'hours', yl: 'mmol/L', title: 'blood glucose (orange) & insulin (blue, relative)', xt: [[1, 'meal']], yt: [[4, '4'], [8, '8']], fns: [[f], [ins, 'blue']], pts: [[tt, g]] });
    return pg.s + box(400, 20, 180, 300, v.p === 'ok' ? 'healthy' : v.p === 't1' ? 'type 1' : 'type 2', v.p === 'ok' ? ['glucose high →', 'pancreas releases insulin', '→ cells take up glucose;', 'liver stores glycogen', '', 'glucose low →', 'glucagon: glycogen', '→ glucose'] : v.p === 't1' ? ['pancreas makes too', 'little insulin', 'treat: insulin injections', '', 'try “Insulin injection: Yes”'] : ['cells no longer respond', 'to insulin', 'risk: obesity', 'treat: diet, exercise,', 'drugs']) + card(20, 334, 560, 44) + T(36, 356, `now: ${g.toFixed(1)} mmol/L · normal ≈ 4–8 · negative feedback keeps it in range`, 'sm', 'start');
  },
};

M['b-reproductive-hormones'] = {
  title: 'The menstrual cycle', dur: 14,
  parts: { fsh: { title: 'FSH', info: 'From the pituitary: causes an egg to mature in the ovary.', terms: ['FSH'] }, lh: { title: 'LH', info: 'From the pituitary: triggers ovulation (about day 14).', terms: ['LH'] }, oes: { title: 'Oestrogen', info: 'From the ovaries: thickens the uterus lining, inhibits FSH, stimulates LH.', terms: ['oestrogen'] }, prog: { title: 'Progesterone', info: 'Maintains the uterus lining; inhibits FSH and LH.', terms: ['progesterone'] } },
  draw: ({ u }) => {
    const day = u * 28, gs = (m, s2, x) => Math.exp(-(((x - m) / s2) ** 2));
    const F = (x) => 30 + 25 * gs(3, 4, x) + 25 * gs(13, 1.4, x), LH = (x) => 15 + 75 * gs(14, 1.2, x), O = (x) => 15 + 60 * gs(12, 3, x) + 25 * gs(21, 4, x), Pr = (x) => 10 + 70 * gs(21, 4, x);
    const pg = plot({ x: 20, y: 20, w: 560, h: 220, x1: 28, y1: 100, xl: 'day', yl: 'level', title: '', xt: [[1, '1'], [14, '14 ovulation'], [28, '28']], fns: [] });
    const cur = (f, c, k) => part(k, K.curve(f, 0, 28, pg.m, c, 120));
    const lining = (x) => (x < 5 ? 0.3 : x < 14 ? 0.3 + (x - 5) / 9 * 0.5 : x < 26 ? 0.8 + 0.2 * Math.sin((x - 14) / 12 * Math.PI / 2) : 0.6);
    return pg.s + cur(F, 'acc', 'fsh') + cur(LH, 'blue', 'lh') + cur(O, 'green', 'oes') + cur(Pr, 'thin', 'prog') + L(pg.m.X(day), 40, pg.m.X(day), 210, 'dash') + txt(560, 44, 'FSH', 12, ACC, 'end', 700) + txt(560, 60, 'LH', 12, COL.blue, 'end', 700) + txt(560, 76, 'oestrogen', 12, COL.green, 'end', 700) + txt(560, 92, 'progesterone', 12, INK2, 'end', 700) + card(20, 256, 560, 120) + T(36, 276, `day ${day.toFixed(0)}: ${day < 5 ? 'menstruation — lining breaks down' : day < 13 ? 'lining rebuilds; egg matures' : day < 15.5 ? 'OVULATION — egg released' : 'lining maintained, ready for an embryo'}`, 'mono', 'start') + fill(36, 300, 520 * lining(day), 20, '#e5848d', 6) + T(36, 336, 'uterus lining thickness', 'sm', 'start') + T(36, 358, 'the pill inhibits FSH → no egg matures · IVF uses FSH & LH', 'sm', 'start');
  },
};

M['b-thermoregulation'] = {
  title: 'Temperature & water control', dur: 6, live: true,
  choose: [{ k: 'm', label: 'System', opts: [['temp', 'Body temperature'], ['water', 'Water (kidneys)']] }],
  sliders: [{ k: 'T', label: 'Core temperature', min: 35, max: 40, step: 0.1, v: 37, unit: '°C', dp: 1 }, { k: 'w', label: 'Blood water', min: 0, max: 100, step: 5, v: 50, unit: '%' }],
  draw: ({ v, t }) => {
    if (v.m === 'water') { const adh = clamp(1 - v.w / 100), vol = 0.4 + (1 - adh) * 2; return path('M120 80 c-60 0 -80 80 -40 120 c30 30 30 80 0 120 c60 20 100 -40 80 -120 c-10 -60 20 -120 -40 -120z', INK, 2, '#c47b5a') + T(120, 340, 'kidney', 'mono') + bar(260, 80, 300, 16, adh, ACC, 'ADH from the pituitary', adh > 0.6 ? 'high' : adh < 0.3 ? 'low' : 'medium') + bar(260, 140, 300, 16, vol / 2.4, COL.blue, 'urine volume', `${vol.toFixed(1)} L/day`) + bar(260, 200, 300, 16, adh, '#f2b705', 'urine concentration', adh > 0.6 ? 'concentrated' : 'dilute') + T(260, 260, 'more ADH → kidney tubules reabsorb more water', 'sm', 'start') + T(260, 282, 'kidneys also remove urea and excess ions', 'sm', 'start') + T(260, 304, 'negative feedback control', 'sm', 'start'); }
    const hot = v.T > 37.2, cold = v.T < 36.8, dil = clamp((v.T - 35) / 5);
    let s = fill(20, 60, 300, 40, '#f4d6c8', 4) + T(170, 50, 'skin surface', 'mono') + path(`M40 ${150 - dil * 40} C 120 ${110 - dil * 40} 220 ${110 - dil * 40} 300 ${150 - dil * 40}`, COL.red, 4 + dil * 10) + T(170, 190, hot ? 'vasodilation: more blood near the surface' : cold ? 'vasoconstriction: less blood near the surface' : 'normal', 'sm');
    if (hot) for (let i = 0; i < 6; i++) { const q = (t * 0.6 + i / 6) % 1; s += dot(50 + i * 48, 100 - q * 50, 4, '#9fc0ff'); }
    if (cold) s += T(170, 230, 'shivering: muscles contract → respiration releases heat', 'acct');
    return s + box(340, 60, 240, 220, `${v.T.toFixed(1)} °C`, ['thermoregulatory centre', '(hypothalamus) monitors', 'blood temperature', '', hot ? 'too hot → sweat, vasodilate' : cold ? 'too cold → shiver, vasoconstrict,' : 'within normal range', cold ? 'hairs stand up' : '']);
  },
};

M['b-plant-hormones'] = {
  title: 'Phototropism & auxin', dur: 10,
  choose: [{ k: 'l', label: 'Light from', opts: [[-1, 'Left'], [0, 'Above'], [1, 'Right']] }],
  parts: { auxin: { title: 'Auxin', info: 'Moves to the shaded side of the shoot, where it causes cells to elongate — so the shoot bends towards the light.', terms: ['auxin'] } },
  draw: ({ v, u }) => {
    const bend = v.l * sm(0, 1, u) * 50, top = [300 + bend, 120];
    let s = fill(200, 300, 200, 50, '#8a5a2b', 4) + path(`M300 300 Q300 200 ${top[0]} ${top[1]}`, '#5d8a3a', 14) + dot(v.l === 0 ? 300 : v.l < 0 ? 60 : 540, 60, 22, '#f2b705');
    for (let i = 0; i < 4; i++) { const sx = v.l === 0 ? 300 : v.l < 0 ? 90 : 510; s += line(sx, 80, lerp(sx, 300, 0.5 + i * 0.05), lerp(80, 200, 0.5 + i * 0.05), '#f2b705', 2, '4 4'); }
    const side = v.l === 0 ? 0 : -v.l;
    s += part('auxin', Array.from({ length: 8 }, (_, i) => dot(300 + bend * (1 - i / 8) * 0.8 + side * 6 + (v.l === 0 ? (i % 2 ? 4 : -4) : 0), 140 + i * 18, 3.5, ACC)).join(''));
    return s + T(300, 370, v.l === 0 ? 'even light: auxin evenly spread, shoot grows straight up' : 'auxin collects on the shaded side → cells there elongate → bends towards light', 'sm') + T(300, 30, 'roots: auxin inhibits growth → roots grow down (gravitropism)', 'mono');
  },
};

M['b-reproduction'] = {
  title: 'Meiosis makes gametes', steps: [{ label: 'Parent cell', d: 2.5, info: 'A diploid cell with pairs of chromosomes (here 2 pairs).' }, { label: 'DNA copied', short: 'Copy', d: 2.5, info: 'Each chromosome is copied.' }, { label: 'First division', short: '1st div.', d: 3, info: 'Chromosome <b>pairs</b> separate into two cells — the combinations differ, causing variation.' }, { label: 'Second division', short: '2nd div.', d: 3, info: 'The copies separate: <b>four haploid gametes</b>, all genetically different.' }, { label: 'Fertilisation', d: 3, info: 'Two gametes fuse at <b>fertilisation</b>: the full number of chromosomes is restored (humans: 23 pairs).' }],
  draw: ({ step, p }) => {
    const cell = (x, y, r) => C(x, y, r, 'ink'), cs = [[COL.purple, -1], [COL.purple, 1], [ACC, -1], [ACC, 1]];
    if (step <= 1) return cell(300, 190, 110) + cs.map(([c, sd], i) => chrom(270 + i * 20, 190 + (i % 2) * 10, 1.2, c, step === 0 || p < 0.5)).join('') + T(300, 340, 'diploid (2n)', 'mono');
    if (step === 2) { const d = 30 + 120 * sm(0, 1, p); return cell(300 - d, 190, 80) + cell(300 + d, 190, 80) + chrom(300 - d - 10, 190, 1, COL.purple) + chrom(300 - d + 14, 190, 1, ACC) + chrom(300 + d - 10, 190, 1, COL.purple) + chrom(300 + d + 14, 190, 1, ACC); }
    if (step === 3) return [0, 1, 2, 3].map((i) => cell(90 + i * 140, 190, 50) + chrom(80 + i * 140, 190, 0.8, COL.purple, true) + chrom(100 + i * 140, 190, 0.8, ACC, true)).join('') + T(300, 300, '4 haploid gametes (n), all different', 'mono');
    const d = 120 * (1 - sm(0, 0.6, p));
    return (p < 0.6 ? cell(300 - d - 30, 190, 40) + cell(300 + d + 30, 190, 30) + chrom(300 - d - 30, 190, 0.8, COL.purple, true) + chrom(300 + d + 30, 190, 0.8, ACC, true) : cell(300, 190, 70) + chrom(285, 190, 1, COL.purple, true) + chrom(315, 190, 1, ACC, true)) + T(300, 320, 'egg + sperm → zygote (2n) → divides by mitosis', 'sm');
  },
};

M['b-dna'] = {
  title: 'Protein synthesis', steps: [{ label: 'DNA unzips', short: 'Unzip', d: 2.5, info: 'In the nucleus, the DNA double helix unzips at the gene for the protein.' }, { label: 'Transcription', d: 3, info: '<b>Transcription</b>: a complementary <b>mRNA</b> copy of the gene is made.' }, { label: 'mRNA leaves', short: 'Leave', d: 2.5, info: 'mRNA moves out of the nucleus to a <b>ribosome</b> in the cytoplasm.' }, { label: 'Translation', d: 4, info: '<b>Translation</b>: the ribosome reads the bases in threes (triplets); carrier molecules bring the matching <b>amino acids</b>, which join into a chain that folds into a protein.' }],
  parts: { mrna: { title: 'mRNA', info: 'Messenger RNA: a single-stranded copy of the gene.', terms: ['mRNA'] }, ribo: { title: 'Ribosome', info: 'Reads mRNA and joins amino acids together.', terms: ['ribosome'] } },
  draw: ({ step, p }) => {
    const B = 'ATGCCGTAA', comp = { A: 'T', T: 'A', C: 'G', G: 'C' }, col = { A: COL.red, T: COL.blue, C: COL.green, G: '#f2b705', U: COL.blue };
    let s = C(170, 190, 150, 'dash') + T(170, 30, 'nucleus', 'mono');
    const open = step === 0 ? p : 1;
    B.split('').forEach((b, i) => { const x = 60 + i * 26; s += fill(x, 150 - open * 30, 20, 14, col[b], 3) + T(x + 10, 143 - open * 30, b, 'mono') + fill(x, 214 + open * 30, 20, 14, col[comp[b]], 3) + T(x + 10, 252 + open * 30, comp[b], 'mono'); });
    if (step >= 1) { const n = step === 1 ? Math.round(p * 9) : 9, dx = step >= 2 ? (step === 2 ? p : 1) * 300 : 0, dy = step >= 2 ? (step === 2 ? p : 1) * -80 : 0; s += part('mrna', B.split('').slice(0, n).map((b, i) => fill(60 + i * 26 + dx, 182 + dy, 20, 14, col[b === 'T' ? 'U' : b], 3) + T(70 + i * 26 + dx, 175 + dy, b === 'T' ? 'U' : b, 'mono')).join('')); }
    if (step === 3) { const k = Math.min(3, Math.floor(p * 4)); s += part('ribo', E(360 + 78 * Math.min(k, 2) + 39, 110, 50, 30, 'ink').replace('class="ink"', 'class="ink" style="fill:rgba(194,65,127,.18)"')); ['Met', 'Pro', 'stop'].slice(0, k).forEach((a, i) => { if (a !== 'stop') s += dot(400 + i * 40, 50, 15, ['#c47bd8', '#7fb069'][i], 'var(--ink)') + T(400 + i * 40, 50, a, 'mono'); }); s += T(470, 160, 'triplets: AUG CCG UAA', 'mono'); }
    return s + T(300, 370, 'base pairs: A–T and C–G · three bases code for one amino acid', 'sm');
  },
};

const GT = ['AA', 'Aa', 'aa'];
M['b-genetics'] = {
  title: 'Punnett squares', dur: 6,
  choose: [{ k: 'a', label: 'Parent 1', opts: GT.map((g) => [g, g]), v: 'Aa' }, { k: 'b', label: 'Parent 2', opts: GT.map((g) => [g, g]), v: 'Aa' }],
  parts: { dom: { title: 'Dominant allele (A)', info: 'Shows in the phenotype with just one copy.', terms: ['dominant'] }, rec: { title: 'Recessive allele (a)', info: 'Only shows when two copies are present (homozygous recessive).', terms: ['recessive'] } },
  draw: ({ v, u }) => {
    const p1 = v.a.split(''), p2 = v.b.split(''), cells = []; p1.forEach((x) => p2.forEach((y) => cells.push([x, y].sort().join(''))));
    const cnt = (g) => cells.filter((c) => c === g).length, dom = cells.filter((c) => c.includes('A')).length, k = Math.ceil(sm(0, 0.6, u) * 4);
    const al = (x, y, a) => part(a === 'A' ? 'dom' : 'rec', txt(x, y, a, 22, a === 'A' ? ACC : COL.blue, 'middle', 700));
    let s = p1.map((a, i) => al(110, 180 + i * 90, a)).join('') + p2.map((a, i) => al(190 + i * 90, 110, a)).join('');
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const c = cells[i * 2 + j], on = i * 2 + j < k; s += R(145 + j * 90, 135 + i * 90, 90, 90, 'thin') + (on ? fill(147 + j * 90, 137 + i * 90, 86, 86, c.includes('A') ? SOFT : '#dbe8ff', 4) + al(180 + j * 90, 180 + i * 90, c[0]) + al(205 + j * 90, 180 + i * 90, c[1]) : ''); }
    return s + box(380, 100, 200, 220, 'offspring', [`AA: ${cnt('AA')}/4`, `Aa: ${cnt('Aa')}/4`, `aa: ${cnt('aa')}/4`, '', [`${dom}:${4 - dom} dominant : recessive`], `P(recessive) = ${(4 - dom) / 4 * 100}%`, '', 'e.g. cystic fibrosis is recessive']) + T(300, 370, 'genotype = alleles · phenotype = characteristic shown', 'sm');
  },
};

M['b-evolution'] = {
  title: 'Natural selection · peppered moths', dur: 12,
  choose: [{ k: 'bg', label: 'Tree bark', opts: [['soot', 'Sooty (polluted)'], ['clean', 'Clean, pale']] }],
  sliders: [{ k: 'p0', label: 'Dark moths at start', min: 1, max: 99, step: 1, v: 5, unit: '%' }],
  draw: ({ v, u }) => {
    const wD = v.bg === 'soot' ? 1 : 0.7, wL = v.bg === 'soot' ? 0.7 : 1, gens = Math.round(u * 30), hist = [[0, v.p0]]; let q = v.p0 / 100;
    for (let g = 1; g <= 30; g++) { q = (q * wD) / (q * wD + (1 - q) * wL); hist.push([g, q * 100]); }
    const now = hist[gens][1];
    let s = fill(20, 30, 260, 300, v.bg === 'soot' ? '#4a4a4a' : '#e6e1d5', 8);
    for (let i = 0; i < 30; i++) { const dark = i < Math.round(now * 0.3); s += tr(40 + (i % 6) * 40, 60 + Math.floor(i / 6) * 55, path('M0 0 l-11 -6 l-3 10z M0 0 l11 -6 l3 10z', INK, 1, dark ? '#222' : '#f4f0e7')); }
    const pg = plot({ x: 300, y: 30, w: 280, h: 240, x1: 30, y1: 100, xl: 'generations', yl: '% dark', title: '', yt: [[50, '50'], [100, '100']], lines: [[hist, 'acc']], pts: [[gens, now]] });
    return s + pg.s + card(300, 286, 280, 90) + txt(314, 308, `generation ${gens}: ${now.toFixed(0)}% dark`, 14, INK, 'start', 600) + T(314, 332, 'camouflaged moths are eaten less,', 'sm', 'start') + T(314, 352, 'survive, breed and pass on alleles', 'sm', 'start');
  },
};

M['b-breeding-gm'] = {
  title: 'Genetic engineering · human insulin', steps: [{ label: 'Cut out gene', short: 'Cut gene', d: 3, info: 'The human insulin gene is cut out with <b>restriction enzymes</b>, leaving “sticky ends”.' }, { label: 'Cut plasmid', short: 'Plasmid', d: 2.5, info: 'A bacterial <b>plasmid</b> (the vector) is cut with the same enzyme.' }, { label: 'Insert gene', short: 'Insert', d: 3, info: '<b>Ligase</b> joins the gene into the plasmid.' }, { label: 'Bacteria multiply', short: 'Multiply', d: 3.5, info: 'The plasmid goes into a bacterium, which multiplies and makes human insulin. Selective breeding instead chooses parents with desired traits over many generations.' }],
  draw: ({ step, p }) => {
    let s = '';
    const dna = (x, y, w, c = INK2) => line(x, y, x + w, y, c, 6);
    if (step === 0) s += dna(60, 120, 480) + fill(250, 114, 100, 12, ACC, 3) + T(300, 100, 'insulin gene', 'acct') + (p > 0.5 ? T(250, 150, '✂', 'mono') + T(350, 150, '✂', 'mono') : '');
    if (step >= 1) { const gap = step === 1 ? p * 30 : step === 2 ? 30 * (1 - p) : 0; s += path(`M${300 - gap} 230 A90 90 0 1 1 ${300 + gap} 230`, COL.blue, 6) + (step >= 2 ? fill(lerp(260, 290, step === 2 ? p : 1), lerp(100, 222, step === 2 ? p : 1), 40, 14, ACC, 3) : fill(250, 114, 100, 12, ACC, 3)) + T(300, 340, step === 2 ? 'ligase joins the sticky ends' : 'plasmid (vector)', 'mono'); }
    if (step === 3) { s = ''; const n = Math.pow(2, Math.floor(p * 4) + 1); for (let i = 0; i < n; i++) { const x = 80 + (i % 8) * 60, y = 120 + Math.floor(i / 8) * 80; s += path(`M${x} ${y} h30 a12 12 0 0 1 0 24 h-30 a12 12 0 0 1 0 -24z`, INK, 2, '#eaf4e0') + C(x + 15, y + 12, 5, 'acc'); } s += T(300, 330, 'bacteria make insulin for people with type 1 diabetes', 'sm'); }
    return s;
  },
};

const TAX = ['Kingdom', 'Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'];
const ORG = { human: ['Animalia', 'Chordata', 'Mammalia', 'Primates', 'Hominidae', 'Homo', 'sapiens'], lion: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'leo'], oak: ['Plantae', 'Tracheophyta', 'Magnoliopsida', 'Fagales', 'Fagaceae', 'Quercus', 'robur'] };
M['b-classification'] = {
  title: 'Classification', dur: 6,
  choose: [{ k: 'o', label: 'Organism', opts: [['human', 'Human'], ['lion', 'Lion'], ['oak', 'English oak']] }],
  sliders: [{ k: 'lv', label: 'Level', min: 0, max: 6, step: 1, v: 6, fmt: (x) => TAX[x] }],
  draw: ({ v }) => {
    const o = ORG[v.o]; let s = '';
    for (let i = 0; i <= v.lv; i++) { const pad = i * 18; s += fill(30 + pad, 30 + pad * 0.9, 330 - pad * 2, 300 - pad * 1.8, i === v.lv ? SOFT : i % 2 ? '#f4f0e7' : '#ece6d8', 10) + T(42 + pad, 44 + pad * 0.9, `${TAX[i]}: ${o[i]}`, i === v.lv ? 'acct' : 'sm', 'start'); }
    return s + box(380, 40, 200, 280, 'binomial name', [[`${o[5]} ${o[6]}`], 'genus + species', '', 'three-domain system:', 'Archaea, Bacteria,', 'Eukaryota', '(based on chemical', 'analysis, e.g. RNA)']);
  },
};

M['b-ecosystems'] = {
  title: 'Predator–prey cycles', dur: 15,
  sliders: [{ k: 'h', label: 'Starting prey', min: 20, max: 80, step: 5, v: 40 }],
  draw: ({ v, u }) => {
    let H = v.h, P = 10; const pts1 = [], pts2 = [], dt = 0.02;
    for (let x = 0; x <= 40; x += dt) { pts1.push([x, H]); pts2.push([x, P]); const dH = 0.6 * H - 0.025 * H * P, dP = 0.01 * H * P - 0.4 * P; H += dH * dt; P += dP * dt; }
    const tt = u * 40, idx = Math.min(pts1.length - 1, Math.round(tt / dt));
    const pg = plot({ x: 20, y: 20, w: 560, h: 270, x1: 40, y1: Math.max(...pts1.map((q) => q[1])) * 1.1, xl: 'time', yl: 'population', title: 'hares (prey) and lynx (predator)', fns: [], lines: [[pts1, 'acc'], [pts2, 'blue']], pts: [[pts1[idx][0], pts1[idx][1]], [pts2[idx][0], pts2[idx][1], 'bluef']] });
    return pg.s + card(20, 304, 560, 72) + txt(36, 326, `prey ${pts1[idx][1].toFixed(0)} · predators ${pts2[idx][1].toFixed(0)}`, 14, INK, 'start', 600) + T(36, 350, 'more prey → predators increase → prey fall → predators fall (predator peaks lag behind)', 'sm', 'start') + T(36, 368, 'abiotic factors: light, temperature, water, pH, CO₂ · biotic: food, predators, competition, disease', 'sm', 'start');
  },
};

M['b-cycles'] = {
  title: 'The carbon cycle', steps: [{ label: 'Photosynthesis', d: 3, info: 'Plants and algae remove <b>CO₂</b> from the air by photosynthesis.' }, { label: 'Feeding', d: 2.5, info: 'Carbon passes along food chains when animals eat plants.' }, { label: 'Respiration', d: 3, info: 'Plants, animals and microbes <b>respire</b>, returning CO₂ to the air.' }, { label: 'Decomposition', short: 'Decay', d: 3, info: '<b>Decomposers</b> (bacteria and fungi) break down dead matter, releasing CO₂ and recycling minerals. Faster when warm, moist, with oxygen.' }, { label: 'Combustion', d: 3, info: 'Burning <b>fossil fuels</b> and wood releases CO₂.' }],
  draw: ({ step, t }) => {
    const nodes = { air: [300, 50, 'CO₂ in air'], plant: [120, 220, 'plants'], animal: [300, 260, 'animals'], dead: [460, 300, 'dead matter / waste'], fossil: [520, 170, 'fossil fuels'] };
    let s = Object.values(nodes).map(([x, y, l]) => card(x - 60, y - 20, 120, 40) + T(x, y, l, 'sm')).join('');
    const arrows = [[[300, 70], [130, 200]], [[180, 225], [240, 255]], [[290, 240], [290, 70]], [[460, 280], [330, 70]], [[510, 150], [350, 60]]];
    arrows.forEach(([a, b], i) => { s += arrow(a[0], a[1], b[0], b[1], i === step ? 'acc' : 'thin', 8); });
    const [a, b] = arrows[step]; s += flowDots([a, b], t, 60, 30, 4);
    return s + T(300, 370, 'water cycle: evaporation, transpiration, condensation, precipitation', 'sm');
  },
};

M['b-biodiversity'] = {
  title: 'Deforestation & biodiversity', dur: 6,
  sliders: [{ k: 'f', label: 'Forest remaining', min: 5, max: 100, step: 5, v: 70, unit: '%' }],
  draw: ({ v }) => {
    const sp = 100 * Math.pow(v.f / 100, 0.25); let s = fill(20, 300, 300, 20, '#8a5a2b', 3);
    for (let i = 0; i < 40; i++) { const on = rnd(i) * 100 < v.f, x = 30 + (i % 10) * 29, y = 140 + Math.floor(i / 10) * 40; s += on ? line(x, y + 30, x, y + 10, '#8a5a2b', 3) + dot(x, y + 4, 12, '#5d8a3a') : line(x - 4, y + 30, x + 4, y + 30, '#8a5a2b', 3); }
    const pg = plot({ x: 340, y: 30, w: 240, h: 230, x1: 100, y1: 100, xl: 'forest %', yl: 'species %', title: 'species–area (approx.)', fns: [[(x) => 100 * Math.pow(Math.max(0.01, x) / 100, 0.25)]], pts: [[v.f, sp]] });
    return s + pg.s + card(20, 330, 560, 50) + T(36, 346, `≈ ${sp.toFixed(0)}% of species remain · less CO₂ absorbed; burning/decay releases CO₂`, 'sm', 'start') + T(36, 366, 'conservation: protected areas, breeding programmes, hedgerows, reforestation, recycling', 'sm', 'start');
  },
};

M['b-food-chains'] = {
  title: 'Pyramid of biomass', dur: 6,
  sliders: [{ k: 'e', label: 'Transfer efficiency', min: 5, max: 20, step: 1, v: 10, unit: '%' }, { k: 'p', label: 'Producer biomass', min: 1000, max: 10000, step: 500, v: 10000, unit: 'kg' }],
  draw: ({ v, u }) => {
    const lv = ['producers', 'primary consumers', 'secondary consumers', 'tertiary consumers'], m = lv.map((_, i) => v.p * Math.pow(v.e / 100, i));
    return lv.map((n, i) => { const w = Math.max(6, 500 * Math.sqrt(m[i] / 10000)) * sm(0, 0.6, u) + 6, y = 300 - i * 66; return fill(300 - w / 2, y, w, 52, ['#7fb069', '#f2b705', '#ff8a3d', '#e5484d'][i], 4) + T(40, y + 26, n, 'sm', 'start') + T(560, y + 26, `${fx(m[i], 1)} kg`, 'mono', 'end'); }).join('') + T(300, 30, `about ${100 - v.e}% is lost at each level: respiration, waste (faeces, urine), uneaten parts`, 'sm') + T(300, 375, 'efficiency = biomass transferred ÷ biomass at previous level × 100', 'mono');
  },
};

M['b-plant-reproduction'] = {
  title: 'Parts of a flower · exploded view',
  parts: { petal: { title: 'Petals', info: 'Brightly coloured and scented in insect-pollinated flowers to attract insects.', terms: ['petals', 'petal'] }, anther: { title: 'Anther (stamen)', info: 'Produces pollen (male gametes). The stamen = anther + filament.', terms: ['anthers', 'anther', 'stamen'] }, stigma: { title: 'Stigma', info: 'Sticky top of the carpel that receives pollen. Wind-pollinated flowers have large feathery stigmas.', terms: ['stigma'] }, ovary: { title: 'Ovary & ovules', info: 'Ovules contain the female gametes; after fertilisation they become seeds and the ovary becomes the fruit.', terms: ['ovary', 'ovules', 'ovule'] }, sepal: { title: 'Sepals', info: 'Protect the flower bud.', terms: ['sepals'] } },
  layers: () => [
    { part: 'sepal', z: -2, body: path('M300 300 q-80 -10 -110 -60 q60 0 110 50 q50 -50 110 -50 q-30 50 -110 60z', INK, 2, '#7fb069') },
    { part: 'petal', z: -1, body: [0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i - 2) * 0.55; return path(`M300 260 Q${300 + 160 * Math.cos(a - 0.3)} ${260 + 160 * Math.sin(a - 0.3)} ${300 + 170 * Math.cos(a)} ${260 + 170 * Math.sin(a)} Q${300 + 160 * Math.cos(a + 0.3)} ${260 + 160 * Math.sin(a + 0.3)} 300 260z`, INK, 2, '#f7c6dc'); }).join('') },
    { part: 'ovary', z: 0, body: path('M280 250 q20 30 40 0 q0 -30 -20 -30 q-20 0 -20 30z', INK, 2, '#a9d77a') + dot(296, 240, 4, '#fff', 'var(--ink)') + dot(306, 246, 4, '#fff', 'var(--ink)') + line(300, 220, 300, 130, INK, 3) },
    { part: 'stigma', z: 1, body: E(300, 124, 14, 8, 'ink').replace('class="ink"', 'class="ink" style="fill:#f2b705"') },
    { part: 'anther', z: 1.5, body: [-1, 1].map((sd) => line(300 + sd * 20, 250, 300 + sd * 60, 150, INK2, 2) + E(300 + sd * 60, 144, 14, 8, 'ink').replace('class="ink"', 'class="ink" style="fill:#d9a441"')).join('') },
  ],
  caption: () => 'Drag to rotate · <b>Exploded</b> separates sepals, petals, carpel and stamens · germination needs water, oxygen and warmth',
};

export default M;
