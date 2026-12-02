import * as K from './lib.js';
const { L, R, C, T, P, pl, poly, arrow, at, SYM, loop, beaker, thermo, bunsen, clamp, lerp, sm, fx, part, op, tr, card, fill, dot, txt, line, path, plot, flowDots, swarm, fieldLines, rnd, ACC, INK, INK2, INK3, SOFT, COL } = K;
const E = K.E;
const g = 9.8;
const ground = (y = 330, x0 = 20, x1 = 580) => L(x0, y, x1, y) + Array.from({ length: Math.floor((x1 - x0) / 16) }, (_, i) => L(x0 + 8 + i * 16, y, x0 + i * 16, y + 8, 'thin')).join('');
const fArrow = (x, y, dx, dy) => (Math.hypot(dx, dy) > 3 ? arrow(x, y, x + dx, y + dy, 'acc', 10) : '');
const bar = (x, y, w, h, frac, color, label, val) => fill(x, y, w, h, '#ece6d8', 4) + fill(x, y, w * clamp(frac), h, color, 4) + T(x, y - 9, label, 'sm', 'start') + T(x + w, y - 9, val, 'mono', 'end');
const meterBox = (x, y, label, val) => card(x, y, 120, 44) + T(x + 10, y + 14, label, 'mono', 'start') + txt(x + 10, y + 31, val, 15, INK, 'start', 600);
const M = {};

M['p-work-power'] = {
  title: 'Pushing a crate · W = Fs, P = W/t', dur: 6,
  sliders: [{ k: 'F', label: 'Force', min: 10, max: 200, step: 10, v: 80, unit: 'N' }, { k: 's', label: 'Distance', min: 1, max: 10, step: 0.5, v: 6, unit: 'm' }, { k: 'tt', label: 'Time taken', min: 1, max: 20, step: 1, v: 8, unit: 's' }],
  parts: { force: { title: 'Force', info: 'The push in the direction of movement, in newtons.', terms: ['force'] }, work: { title: 'Work done', info: 'Energy transferred when a force moves an object: W = F × s.', terms: ['work done'] } },
  draw: ({ u, v }) => {
    const k = sm(0, 1, u), px = 40 + (v.s / 10) * 200 * k, W = v.F * v.s;
    const pg = plot({ x: 320, y: 30, w: 260, h: 220, x1: 10, y1: 2000, xl: 's / m', yl: 'W / J', title: 'Work done vs distance', xt: [[5, '5'], [10, '10']], yt: [[1000, '1000'], [2000, '2000']], fns: [[(x) => v.F * x, 'acc']], pts: [[v.s * k, W * k]] });
    return ground(250, 20, 300) + part('work', fill(40, 262, px - 40, 10, ACC, 3, 0.35) + T(40, 288, `${fx(W * k, 0)} J transferred`, 'sm', 'start')) + R(px, 190, 60, 60, 'paper', 4) + R(px, 190, 60, 60, 'ink', 4) + L(px, 190, px + 60, 250, 'thin') + L(px + 60, 190, px, 250, 'thin') + part('force', fArrow(px - 26 - v.F / 5, 220, 20 + v.F / 5, 0)) + T(px + 30, 176, `${v.F} N →`, 'acct') + pg.s + card(20, 320, 280, 60) + T(36, 340, 'W = F × s', 'mono', 'start') + txt(36, 362, `${v.F} × ${v.s} = ${fx(W, 0)} J`, 15, INK, 'start', 600) + card(320, 320, 260, 60) + T(336, 340, 'P = W ÷ t', 'mono', 'start') + txt(336, 362, `${fx(W, 0)} ÷ ${v.tt} = ${fx(W / v.tt, 1)} W`, 15, INK, 'start', 600);
  },
};

M['p-efficiency'] = {
  title: 'Sankey diagram · efficiency', dur: 6, live: true,
  sliders: [{ k: 'P', label: 'Input', min: 100, max: 2000, step: 50, v: 1000, unit: 'J' }, { k: 'e', label: 'Efficiency', min: 5, max: 95, step: 1, v: 35, unit: '%' }],
  choose: [{ k: 'dev', label: 'Device', opts: [['motor', 'Motor'], ['bulb', 'Filament bulb'], ['kettle', 'Kettle']] }],
  parts: { useful: { title: 'Useful output', info: 'The energy transferred to the store you wanted.', terms: ['useful'] }, wasted: { title: 'Wasted energy', info: 'Dissipated to the surroundings, usually as thermal energy.', terms: ['wasted', 'dissipated'] } },
  draw: ({ v, t }) => {
    const names = { motor: ['kinetic', 'thermal + sound'], bulb: ['light', 'thermal'], kettle: ['thermal (water)', 'thermal (surroundings)'] }[v.dev];
    const W = 40 + (v.P / 2000) * 110, wu = (W * v.e) / 100, ww = W - wu, y0 = 170 - W / 2;
    return T(40, y0 - 14, `input ${v.P} J (electrical)`, 'sm', 'start') + fill(40, y0, 300, W, ACC, 0, 0.9) + part('useful', fill(340, y0, 140, wu, ACC, 0, 0.9) + T(486, y0 + wu / 2, names[0], 'sm', 'start') + T(486, y0 + wu / 2 + 15, `${fx((v.P * v.e) / 100, 0)} J`, 'mono', 'start')) +
      part('wasted', path(`M340 ${y0 + wu} L340 ${y0 + W} Q340 ${y0 + W + 110} ${340 + ww + 60} ${y0 + W + 110} L${340 + ww + 60} ${y0 + W + 110 - ww} Q${340 + ww} ${y0 + W + 110 - ww} ${340 + ww} ${y0 + wu} Z`, 'none', 0, '#c9cdd6') + T(340 + ww + 68, y0 + W + 110 - ww / 2, names[1], 'sm', 'start') + T(340 + ww + 68, y0 + W + 125 - ww / 2, `${fx(v.P * (1 - v.e / 100), 0)} J`, 'mono', 'start')) + op(0.6, flowDots([[50, 170], [330, 170]], t, 60, 30, 2.5, '#fff')) +
      card(30, 300, 300, 70) + T(46, 320, 'efficiency = useful output ÷ total input', 'mono', 'start') + txt(46, 346, `${fx((v.P * v.e) / 100, 0)} ÷ ${v.P} = ${(v.e / 100).toFixed(2)} (${v.e}%)`, 15, INK, 'start', 600);
  },
};

const SHC = { water: [4200, 'Water'], oil: [2000, 'Oil'], alu: [900, 'Aluminium'], copper: [385, 'Copper'] };
M['p-shc'] = {
  title: 'Heating a block · ΔE = mcΔθ', dur: 12,
  choose: [{ k: 'mat', label: 'Material', opts: Object.entries(SHC).map(([k, [, n]]) => [k, n]), v: 'alu' }],
  sliders: [{ k: 'm', label: 'Mass', min: 0.5, max: 2, step: 0.1, v: 1, unit: 'kg' }, { k: 'P', label: 'Heater power', min: 20, max: 100, step: 5, v: 50, unit: 'W' }],
  parts: { heater: { title: 'Immersion heater', info: 'Transfers electrical energy E = P × t to the block.', terms: ['immersion heater', 'heater'] }, thermo: { title: 'Thermometer', info: 'Measures the temperature rise Δθ.', terms: ['thermometer'] } },
  draw: ({ u, v }) => {
    const c = SHC[v.mat][0], ts = u * 600, th = 20 + (v.P * ts) / (v.m * c), hot = clamp((th - 20) / 60);
    const pg = plot({ x: 300, y: 30, w: 280, h: 240, x1: 600, x0: 0, y0: 20, y1: 80, origin: false, xl: 't / s', yl: 'θ / °C', title: 'Temperature vs time', xt: [[300, '300'], [600, '600']], yt: [[20, '20'], [50, '50'], [80, '80']], fns: [[(x) => 20 + (v.P * x) / (v.m * c)]], pts: [[ts, Math.min(th, 80)]] });
    return fill(70, 130, 140, 150, `color-mix(in srgb, var(--accent) ${Math.round(hot * 70)}%, #c9cdd6)`, 6) + R(70, 130, 140, 150, 'thin', 6) + T(140, 300, `${v.m} kg ${SHC[v.mat][1].toLowerCase()}`, 'sm') +
      part('heater', R(100, 70, 16, 150, 'paper', 4) + R(100, 70, 16, 150, 'ink', 4) + L(108, 40, 108, 70) + T(108, 30, `${v.P} W`, 'mono')) + part('thermo', thermo(170, 60, 150, clamp((th - 10) / 80))) +
      pg.s + card(20, 320, 560, 60) + T(36, 340, 'ΔE = m c Δθ  →  Δθ = P t ÷ m c', 'mono', 'start') + txt(36, 362, `${v.P} × ${ts.toFixed(0)} ÷ (${v.m} × ${c}) = ${(th - 20).toFixed(1)} °C rise · θ = ${th.toFixed(1)} °C`, 14, INK, 'start', 600);
  },
};

const RES = [['Fossil fuels', 'Non-renewable', 0.9, 0.95, 'Coal, oil and gas are burned to boil water; steam turns turbines. Reliable, but they release CO₂ and SO₂.'], ['Nuclear', 'Non-renewable', 0.95, 0.05, 'Fission heats water. No CO₂ in operation; radioactive waste and high decommissioning cost.'], ['Wind', 'Renewable', 0.35, 0.02, 'Moving air turns turbine blades. No fuel cost, but unreliable when the wind drops.'], ['Solar', 'Renewable', 0.25, 0.04, 'Solar cells transfer light to electricity. Only works in daylight.'], ['Hydroelectric', 'Renewable', 0.8, 0.03, 'Water from a dam turns turbines. Responds fast to demand; floods valleys.'], ['Tidal', 'Renewable', 0.6, 0.02, 'Tides are predictable; barrages affect habitats. Wave power is less reliable.'], ['Geothermal', 'Renewable', 0.9, 0.05, 'Hot rocks heat water. Reliable, but only in a few volcanic regions.'], ['Biofuel', 'Renewable', 0.8, 0.4, 'Burn plant or animal matter. Carbon neutral in theory; uses farmland.']];
M['p-energy-resources'] = {
  title: 'Comparing energy resources', steps: RES.map(([n, k, , , i]) => ({ label: n, short: n.split(' ')[0], d: 3, info: `<b>${n}</b> (${k.toLowerCase()}): ${i}` })),
  draw: ({ step, p }) => {
    const [n, kind, rel, co2] = RES[step], a = sm(0, 0.4, p);
    return RES.map(([nm], i) => fill(24 + i * 70, 30, 64, 30, i === step ? ACC : '#ece6d8', 6) + txt(56 + i * 70, 45, nm.split(' ')[0].slice(0, 10), 10.5, i === step ? '#fff' : INK2, 'middle', 600)).join('') + txt(300, 110, n, 28, INK, 'middle', 500) + txt(300, 142, kind, 13, kind === 'Renewable' ? COL.green : COL.red, 'middle', 600) + bar(150, 190, 300, 14, rel * a, COL.blue, 'Reliability', `${Math.round(rel * 100)}%`) + bar(150, 240, 300, 14, co2 * a, COL.red, 'CO₂ released (relative)', co2 > 0.5 ? 'high' : co2 > 0.1 ? 'medium' : 'very low');
  },
};

M['p-thermal-transfer'] = {
  title: 'Conduction · convection · radiation', dur: 10, live: true,
  choose: [{ k: 'mode', label: 'Process', opts: [['cond', 'Conduction'], ['conv', 'Convection'], ['rad', 'Radiation']] }, { k: 'surf', label: 'Surface', opts: [['matt', 'Matt black'], ['shiny', 'Shiny']] }],
  draw: ({ v, t }) => {
    if (v.mode === 'cond') {
      let s = bunsen(76, 262, 70) + T(300, 360, 'vibrating particles pass energy along; free electrons make metals good conductors', 'sm');
      for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { const heat = clamp((t * 1.2 - i * 0.7) / 3) * (1 - i / 14), a = 1 + heat * 4; s += dot(76 + i * 40 + Math.sin(t * 30 + i * 3 + j) * a, 200 + j * 22 + Math.cos(t * 27 + i + j * 2) * a, 9, `color-mix(in srgb, var(--accent) ${Math.round(heat * 90)}%, #e6e1d5)`, 'var(--ink-2)'); }
      return s + R(60, 184, 490, 76, 'thin', 6);
    }
    if (v.mode === 'conv') {
      let s = beaker(170, 90, 260, 210, 0.85) + bunsen(300, 310, 60);
      for (let i = 0; i < 24; i++) { const a = (t * 0.5 + i / 24) * Math.PI * 2, side = i % 2 ? 1 : -1; s += dot(300 + side * (20 + 60 * Math.cos(a)), 210 - 70 * Math.sin(a), 5, Math.sin(a) * side > 0 ? ACC : COL.blue); }
      return s + T(300, 70, 'heated water expands, becomes less dense and rises; cooler, denser water sinks', 'sm');
    }
    const k = v.surf === 'matt' ? 1 : 0.25; let s = R(110, 130, 120, 140, v.surf === 'matt' ? 'inkf' : 'greyf', 10) + T(170, 292, v.surf === 'matt' ? 'matt black: best emitter & absorber' : 'shiny: poor emitter, good reflector', 'sm');
    for (let i = 0; i < 5; i++) s += op(k, K.wave(250, 150 + i * 25, 290, 6, 28, 'acc', -t * 6));
    return s + T(400, 110, 'infrared radiation', 'acct') + T(400, 320, 'needs no particles — travels through a vacuum', 'sm');
  },
};

M['p-circuits'] = {
  title: 'Current, p.d. & resistance · V = IR', dur: 8, live: true,
  sliders: [{ k: 'V', label: 'p.d.', min: 0, max: 12, step: 0.5, v: 6, unit: 'V' }, { k: 'R', label: 'Resistance', min: 1, max: 30, step: 1, v: 10, unit: 'Ω' }],
  parts: { cell: { title: 'Battery', info: 'Provides the potential difference that pushes charge round the circuit.', terms: ['battery', 'cell'] }, res: { title: 'Resistor', info: 'Opposes the current. Bigger R → smaller I for the same V.', terms: ['resistance', 'resistor'] }, amm: { title: 'Ammeter', info: 'Measures current. Connected in series.', terms: ['ammeter'] }, volt: { title: 'Voltmeter', info: 'Measures potential difference. Connected in parallel.', terms: ['voltmeter'] } },
  draw: ({ v, t }) => {
    const I = v.V / v.R;
    const pg = plot({ x: 330, y: 30, w: 250, h: 240, x1: 12, y1: 3, xl: 'V / V', yl: 'I / A', title: 'I–V graph (ohmic)', xt: [[6, '6'], [12, '12']], yt: [[1, '1'], [2, '2'], [3, '3']], fns: [[(x) => x / v.R]], pts: [[v.V, I]] });
    return R(40, 60, 250, 180, 'ink', 4) + flowDots([[40, 60], [290, 60], [290, 240], [40, 240], [40, 60]], t, I * 60, 30, 3.2) + part('cell', at(165, 240, 0, SYM.battery()) + T(165, 268, `${v.V} V`, 'mono')) + part('res', at(165, 60, 0, SYM.resistor()) + T(165, 38, `${v.R} Ω`, 'mono')) + part('amm', at(290, 150, 90, SYM.meter('A'))) +
      part('volt', L(120, 60, 120, 110, 'thin') + L(210, 60, 210, 110, 'thin') + L(120, 110, 150, 110, 'thin') + L(180, 110, 210, 110, 'thin') + at(165, 110, 0, SYM.meter('V'))) + pg.s +
      card(20, 300, 560, 70) + T(36, 320, 'I = V ÷ R', 'mono', 'start') + txt(36, 345, `${v.V} ÷ ${v.R} = ${I.toFixed(2)} A`, 17, INK, 'start', 600) + T(330, 320, 'charge in 10 s:  Q = I t', 'mono', 'start') + txt(330, 345, `${(I * 10).toFixed(1)} C`, 17, INK, 'start', 600);
  },
  out: ({ v }) => [['Current', `${(v.V / v.R).toFixed(2)} A`], ['Power P = IV', `${((v.V * v.V) / v.R).toFixed(1)} W`]],
};

M['p-series-parallel'] = {
  title: 'Series and parallel circuits', dur: 8, live: true,
  choose: [{ k: 'mode', label: 'Circuit', opts: [['s', 'Series'], ['p', 'Parallel']] }],
  sliders: [{ k: 'V', label: 'Supply', min: 1, max: 12, step: 1, v: 6, unit: 'V' }, { k: 'R1', label: 'R₁', min: 1, max: 20, step: 1, v: 4, unit: 'Ω' }, { k: 'R2', label: 'R₂', min: 1, max: 20, step: 1, v: 8, unit: 'Ω' }],
  draw: ({ v, t }) => {
    let s, lines;
    if (v.mode === 's') {
      const I = v.V / (v.R1 + v.R2);
      s = R(40, 70, 300, 200, 'ink', 4) + flowDots([[40, 70], [340, 70], [340, 270], [40, 270], [40, 70]], t, I * 70, 30) + at(190, 270, 0, SYM.battery()) + at(120, 70, 0, SYM.resistor()) + T(120, 46, `R₁ = ${v.R1} Ω: ${(I * v.R1).toFixed(2)} V`, 'mono') + at(260, 70, 0, SYM.resistor()) + T(260, 98, `R₂ = ${v.R2} Ω: ${(I * v.R2).toFixed(2)} V`, 'mono');
      lines = ['Total R = R₁ + R₂', `= ${v.R1 + v.R2} Ω`, 'Same current everywhere', `I = ${I.toFixed(2)} A`, 'p.d. is shared', `${(I * v.R1).toFixed(2)} + ${(I * v.R2).toFixed(2)} = ${v.V} V`];
    } else {
      const I1 = v.V / v.R1, I2 = v.V / v.R2, Rt = 1 / (1 / v.R1 + 1 / v.R2);
      s = R(40, 70, 300, 200, 'ink', 4) + L(110, 70, 110, 150) + L(270, 70, 270, 150) + L(110, 150, 270, 150) + flowDots([[40, 270], [40, 70], [340, 70], [340, 270], [40, 270]], t, (I1 + I2) * 25, 30) + flowDots([[110, 70], [110, 150], [270, 150], [270, 70]], t, I2 * 25, 30, 3, COL.blue) + at(190, 270, 0, SYM.battery()) + at(190, 70, 0, SYM.resistor()) + T(190, 46, `R₁: ${I1.toFixed(2)} A`, 'mono') + at(190, 150, 0, SYM.resistor()) + T(190, 178, `R₂: ${I2.toFixed(2)} A`, 'mono');
      lines = ['Each branch gets', `the full ${v.V} V`, 'Branch currents add', `${I1.toFixed(2)} + ${I2.toFixed(2)} = ${(I1 + I2).toFixed(2)} A`, 'Total R is less than', `the smallest: ${Rt.toFixed(2)} Ω`];
    }
    return s + T(190, 300, `${v.V} V supply`, 'mono') + card(370, 60, 210, 220) + lines.map((x, i) => (i % 2 ? txt(386, 92 + i * 30, x, 14, INK, 'start', 600) : T(386, 92 + i * 30, x, 'sm', 'start'))).join('');
  },
};

const IV = { r: [(V) => V / 10, 'Fixed resistor: straight line through the origin — current is directly proportional to p.d. (ohmic).'], lamp: [(V) => Math.sign(V) * 0.6 * Math.sqrt(Math.abs(V) / 6), 'Filament lamp: as the filament gets hotter its resistance increases, so the graph curves and flattens.'], diode: [(V) => (V > 0.6 ? Math.min(0.9, (V - 0.6) * 1.2) : 0), 'Diode: current flows in one direction only — very high resistance in reverse.'] };
M['p-iv'] = {
  title: 'I–V characteristics', dur: 8,
  choose: [{ k: 'c', label: 'Component', opts: [['r', 'Resistor'], ['lamp', 'Filament lamp'], ['diode', 'Diode']] }],
  sliders: [{ k: 'V', label: 'p.d.', min: -6, max: 6, step: 0.2, v: 3, unit: 'V', dp: 1 }],
  caption: ({ v }) => IV[v.c][1],
  draw: ({ v }) => {
    const f = IV[v.c][0], I = f(v.V);
    const pg = plot({ x: 250, y: 20, w: 330, h: 300, x0: -6, x1: 6, y0: -0.9, y1: 0.9, xl: 'V', yl: 'I / A', title: 'current vs potential difference', xt: [[-6, '−6'], [6, '6']], yt: [[-0.6, '−0.6'], [0.6, '0.6']], fns: [[f]], origin: false });
    const sym = { r: SYM.resistor(), lamp: SYM.lamp(), diode: SYM.diode() }[v.c];
    return pg.s + C(pg.m.X(v.V), pg.m.Y(I), 6, 'accf') + R(30, 50, 190, 130, 'ink', 4) + at(125, 50, 0, sym) + at(125, 180, 0, SYM.battery()) + at(220, 115, 90, SYM.meter('A')) + meterBox(30, 210, 'current', `${I.toFixed(3)} A`) + meterBox(30, 262, 'resistance R = V/I', Math.abs(I) > 1e-4 ? `${(v.V / I).toFixed(1)} Ω` : 'very high');
  },
};

M['p-mains'] = {
  title: 'Three-pin plug · exploded view',
  parts: { live: { title: 'Live wire (brown)', info: 'Carries the alternating p.d. (about 230 V) from the supply.', terms: ['live wire', 'live'] }, neutral: { title: 'Neutral wire (blue)', info: 'Completes the circuit; at or close to 0 V.', terms: ['neutral wire', 'neutral'] }, earth: { title: 'Earth wire (green & yellow)', info: 'Safety wire at 0 V; carries current away if the case becomes live, so the fuse melts.', terms: ['earth wire', 'earth'] }, fuse: { title: 'Fuse', info: 'Melts if the current is too big, breaking the live connection.', terms: ['fuse'] }, case: { title: 'Plastic casing', info: 'Plastic is an insulator, so the case cannot become live.', terms: ['casing', 'insulator'] }, grip: { title: 'Cable grip', info: 'Holds the cable firmly so the wires are not pulled out.', terms: ['cable grip'] } },
  layers: () => [
    { part: 'case', z: -2, body: path('M150 50 h300 a30 30 0 0 1 30 30 v230 a30 30 0 0 1 -30 30 h-300 a30 30 0 0 1 -30 -30 v-230 a30 30 0 0 1 30 -30z', 'var(--ink)', 2, '#efeae0') },
    { part: 'earth', z: 0, body: path('M300 330 C300 250 300 200 300 120', '#f2b705', 8) + path('M300 330 C300 250 300 200 300 120', '#0f9d74', 8, 'none', 'stroke-dasharray="10 10"') + R(286, 70, 28, 54, 'greyf', 4) + R(286, 70, 28, 54, 'ink', 4) + T(300, 60, 'E', 'mono') },
    { part: 'live', z: 1, body: path('M312 330 C 380 300 400 260 400 236', '#8a5a2b', 8) + R(386, 110, 28, 54, 'greyf', 4) + R(386, 110, 28, 54, 'ink', 4) + T(400, 100, 'L', 'mono') },
    { part: 'neutral', z: 1, body: path('M288 330 C 220 300 200 260 200 166', '#2f5bff', 8) + R(186, 110, 28, 54, 'greyf', 4) + R(186, 110, 28, 54, 'ink', 4) + T(200, 100, 'N', 'mono') },
    { part: 'fuse', z: 2, body: R(388, 168, 24, 66, 'paper', 8) + R(388, 168, 24, 66, 'ink', 8) + T(400, 201, '13A', 'mono') },
    { part: 'grip', z: 2, body: R(250, 320, 100, 18, 'inkf', 4) + C(262, 329, 4, 'paper') + C(338, 329, 4, 'paper') },
  ],
  caption: () => 'Drag to rotate · switch on <b>Exploded</b> · hover a part',
};

M['p-elec-power'] = {
  title: 'Power, energy and cost', dur: 8,
  sliders: [{ k: 'P', label: 'Power', min: 100, max: 3000, step: 50, v: 2000, unit: 'W' }, { k: 'h', label: 'Time on', min: 0.25, max: 5, step: 0.25, v: 1, unit: 'h' }],
  choose: [{ k: 'V', label: 'Supply', opts: [[230, 'UK mains 230 V'], [12, '12 V']] }],
  draw: ({ v, u }) => {
    const I = v.P / v.V, kwh = (v.P / 1000) * v.h, tt = u * v.h;
    const pg = plot({ x: 300, y: 30, w: 280, h: 240, x1: 5, y1: 15, xl: 't / h', yl: 'E / kWh', title: 'energy transferred', xt: [[1, '1'], [5, '5']], yt: [[5, '5'], [10, '10'], [15, '15']], fns: [[(x) => (v.P / 1000) * x]], pts: [[tt, (v.P / 1000) * tt]] });
    return pg.s + meterBox(30, 40, 'current I = P ÷ V', `${I.toFixed(I < 10 ? 2 : 1)} A`) + meterBox(160, 40, 'fuse (3/5/13 A)', I <= 3 ? '3 A' : I <= 5 ? '5 A' : I <= 13 ? '13 A' : 'none fits') + meterBox(30, 100, 'energy E = P t', `${fx((v.P * v.h * 3600) / 1e6, 2)} MJ`) + meterBox(160, 100, 'in kWh', `${kwh.toFixed(2)}`) + meterBox(30, 160, 'cost at 28p/kWh', `£${(kwh * 0.28).toFixed(2)}`) + T(30, 240, 'P = I V = I² R', 'mono', 'start') + T(30, 262, 'E = P t = Q V', 'mono', 'start');
  },
};

M['p-static'] = {
  title: 'Electric fields between charges', dur: 8,
  choose: [{ k: 'pair', label: 'Charges', opts: [['pn', '+ and −'], ['pp', '+ and +'], ['p', 'Single +']] }],
  sliders: [{ k: 'd', label: 'Separation', min: 100, max: 320, step: 10, v: 220, unit: '' }],
  draw: ({ v }) => {
    const c = 300, y = 180, a = c - v.d / 2, b = c + v.d / 2;
    const poles = v.pair === 'p' ? [{ x: c, y, q: 1 }] : [{ x: a, y, q: 1 }, { x: b, y, q: v.pair === 'pn' ? -1 : 1 }];
    const force = v.pair === 'p' ? 'field lines point away from a positive charge' : v.pair === 'pn' ? 'opposite charges attract' : 'like charges repel';
    return fieldLines(poles, [10, 10, 580, 340], { n: 14, r0: 16 }) + poles.map((p) => C(p.x, p.y, 15, p.q > 0 ? 'accf' : 'bluef') + T(p.x, p.y + 1, p.q > 0 ? '+' : '−', 'w')).join('') + T(300, 375, `${force} · lines go from + to −; closer lines = stronger field`, 'sm');
  },
};

M['p-density'] = {
  title: 'Density · ρ = m / V', dur: 6,
  sliders: [{ k: 'm', label: 'Mass', min: 50, max: 2000, step: 50, v: 600, unit: 'g' }, { k: 'V', label: 'Volume', min: 100, max: 1500, step: 50, v: 800, unit: 'cm³' }],
  draw: ({ v, u }) => {
    const rho = v.m / v.V, side = 30 + Math.cbrt(v.V) * 6, floats = rho < 1;
    const surf = 175, rest = floats ? surf - side * (1 - rho) : 328 - side, yy = lerp(40, rest, sm(0, 0.5, u));
    return beaker(40, 120, 240, 210, 0.74) + fill(160 - side / 2, yy, side, side, `color-mix(in srgb, var(--accent) ${Math.round(clamp(rho / 3) * 90)}%, #f4f0e7)`, 3) + R(160 - side / 2, yy, side, side, 'ink', 3) + T(160, 360, floats ? 'less dense than water → floats' : 'denser than water → sinks', 'sm') +
      card(310, 40, 270, 110) + T(326, 62, 'ρ = m ÷ V', 'mono', 'start') + txt(326, 90, `${v.m} ÷ ${v.V} = ${rho.toFixed(2)} g/cm³`, 16, INK, 'start', 600) + txt(326, 120, `= ${fx(rho * 1000, 0)} kg/m³ (water: 1000)`, 13, INK2, 'start') +
      card(310, 170, 270, 170) + T(326, 190, 'compare (g/cm³)', 'mono', 'start') + [['cork', 0.24], ['water', 1], ['aluminium', 2.7], ['iron', 7.9]].map(([n, d], i) => bar(326, 222 + i * 30, 238, 8, d / 8, d < 1 ? COL.green : COL.blue, n, `${d}`)).join('');
  },
};

M['p-latent-heat'] = {
  title: 'Heating curve of water', dur: 16, live: true,
  draw: ({ u, st, dt }) => {
    const m = 0.2, E1 = m * 2100 * 20, E2 = E1 + m * 334000, E3 = E2 + m * 4200 * 100, E4 = E3 + m * 2260000 * 0.3, E = u * E4;
    const th = E < E1 ? -20 + E / (m * 2100) : E < E2 ? 0 : E < E3 ? (E - E2) / (m * 4200) : 100;
    const state = E < (E1 + E2) / 2 ? 'solid' : E < E3 ? 'liquid' : 'gas';
    const curve = [[0, -20], [E1, 0], [E2, 0], [E3, 100], [E4, 100]].map(([a, b]) => [(a / E4) * 10, b]);
    const pg = plot({ x: 290, y: 20, w: 290, h: 270, x0: 0, x1: 10, y0: -20, y1: 120, origin: false, xl: 'energy in', yl: 'θ / °C', title: '0.2 kg of ice heated steadily', yt: [[0, '0'], [100, '100']], lines: [[curve, 'acc']], pts: [[u * 10, th]] });
    const phase = E < E1 ? 'heating the ice' : E < E2 ? 'MELTING — temperature stays at 0 °C' : E < E3 ? 'heating the water' : 'BOILING — temperature stays at 100 °C';
    return beaker(40, 80, 220, 220, 0.9) + swarm(st, 'w', 30, [46, 106, 208, 190], state, 0.5 + (th + 20) / 120, dt, { r: 8 }) + pg.s + card(20, 312, 560, 64) + T(36, 330, phase, 'mono', 'start') + txt(36, 354, `θ = ${th.toFixed(1)} °C · during a change of state E = mL (L_f = 334 kJ/kg, L_v = 2.26 MJ/kg)`, 13, INK, 'start', 500);
  },
};

M['p-gas-pressure'] = {
  title: 'Gas pressure in a container', dur: 10, live: true,
  sliders: [{ k: 'T', label: 'Temperature', min: 100, max: 600, step: 10, v: 300, unit: 'K' }, { k: 'V', label: 'Volume', min: 40, max: 100, step: 5, v: 100, unit: '%' }],
  draw: ({ v, st, dt }) => {
    const w = (260 * v.V) / 100, p = (v.T / 300) * (100 / v.V);
    const pg = plot({ x: 330, y: 20, w: 250, h: 250, x0: 40, x1: 100, y0: 0, y1: 6, origin: false, xl: 'V / %', yl: 'p (rel.)', title: 'p–V at this temperature', xt: [[50, '50'], [100, '100']], yt: [[2, '2'], [4, '4']], fns: [[(x) => (v.T / 300) * (100 / x)]], pts: [[v.V, p]] });
    return R(30, 50, w, 230, 'ink', 4) + fill(30 + w, 40, 14, 250, '#c9cdd6', 3) + swarm(st, 'g', 26, [32, 52, w - 4, 226], 'gas', Math.sqrt(v.T / 300) * 1.3, dt, { r: 6, fill: ACC }) + pg.s + card(20, 300, 560, 74) + T(36, 320, 'faster particles hit the walls harder and more often → more pressure', 'mono', 'start') + txt(36, 346, `p = ${p.toFixed(2)} × starting value · at constant T, pV = constant`, 15, INK, 'start', 600);
  },
};

const ELS = [['H', 1, 0, 1], ['He', 2, 2, 4], ['Li', 3, 4, 7], ['C', 6, 6, 12], ['N', 7, 7, 14], ['O', 8, 8, 16], ['Na', 11, 12, 23], ['Mg', 12, 12, 24], ['Cl', 17, 18, 35]];
export const shellsOf = (z) => { const s = []; let r = z; for (const cap of [2, 8, 8, 18]) { if (r <= 0) break; s.push(Math.min(cap, r)); r -= cap; } return s; };
export function nucleus(cx, cy, Z, N, r = 4.5) {
  let s = ''; const n = Z + N, idx = Array.from({ length: n }, (_, i) => i < Z).sort((a, b) => rnd(+a + 3) - rnd(+b + 9));
  for (let i = 0; i < n; i++) { const a = i * 2.39996, rr = r * 1.1 * Math.sqrt(i); s += dot(cx + rr * Math.cos(a), cy + rr * Math.sin(a), r, (i * 7919) % n < Z ? COL.red : '#9aa1ad', 'rgba(0,0,0,.25)'); }
  return s;
}
M['p-atom'] = {
  title: 'Structure of the atom', dur: 10, live: true,
  choose: [{ k: 'el', label: 'Element', opts: ELS.map((e, i) => [i, e[0]]), v: 3 }],
  parts: { nucleus: { title: 'Nucleus', info: 'Protons (+1) and neutrons (0). About 1/10 000 of the atom’s radius, but nearly all the mass.', terms: ['nucleus'] }, electron: { title: 'Electrons', info: 'Charge −1, tiny mass. Arranged in shells (energy levels).', terms: ['electrons', 'electron'] } },
  draw: ({ v, t }) => {
    const [sym, Z, N, A] = ELS[v.el], sh = shellsOf(Z); let s = part('nucleus', nucleus(200, 190, Z, N, Z > 10 ? 3.6 : 4.6)), e = '';
    sh.forEach((n, i) => { const r = 55 + i * 40; s += C(200, 190, r, 'thin'); for (let k = 0; k < n; k++) { const a = t * (0.6 - i * 0.15) + (k * 2 * Math.PI) / n; e += dot(200 + r * Math.cos(a), 190 + r * Math.sin(a), 5, COL.blue); } });
    return s + part('electron', e) + card(390, 40, 190, 300) + txt(440, 92, `${A}`, 14, INK2) + txt(440, 150, `${Z}`, 14, INK2) + txt(480, 122, sym, 46, INK, 'middle', 500) + T(405, 200, `protons: ${Z}`, 'sm', 'start') + T(405, 225, `neutrons: ${A} − ${Z} = ${N}`, 'sm', 'start') + T(405, 250, `electrons: ${Z}`, 'sm', 'start') + T(405, 275, `shells: ${sh.join(', ')}`, 'sm', 'start') + T(405, 312, 'neutral: protons = electrons', 'mono', 'start') + T(200, 375, 'not to scale — the nucleus is far smaller than drawn', 'sm');
  },
};

const RAD = { a: ['Alpha (α)', 'a helium nucleus: 2 protons + 2 neutrons', 'stopped by paper or a few cm of air', 'strongly ionising', 0], b: ['Beta (β)', 'a fast electron from the nucleus', 'stopped by a few mm of aluminium', 'moderately ionising', 1], g: ['Gamma (γ)', 'an electromagnetic wave', 'reduced by thick lead or concrete', 'weakly ionising', 2] };
M['p-radioactivity'] = {
  title: 'Penetrating power of radiation', dur: 6, live: true,
  choose: [{ k: 'r', label: 'Radiation', opts: [['a', 'Alpha'], ['b', 'Beta'], ['g', 'Gamma']] }],
  parts: { paper: { title: 'Paper', info: 'Stops alpha particles.', terms: ['paper'] }, al: { title: 'Aluminium', info: 'A few mm stops beta particles.', terms: ['aluminium'] }, lead: { title: 'Lead', info: 'Thick lead greatly reduces gamma rays.', terms: ['lead'] } },
  draw: ({ v, t }) => {
    const [name, what, stop, ion, k] = RAD[v.r], wall = [165, 310, 460][k];
    let s = R(30, 150, 50, 80, 'inkf', 6) + T(55, 250, 'source', 'mono') + part('paper', R(165, 110, 6, 160, 'greyf')) + part('al', R(310, 110, 18, 160, 'bluef')) + part('lead', R(460, 110, 40, 160, 'inkf')) + T(168, 290, 'paper', 'mono') + T(319, 290, 'aluminium', 'mono') + T(480, 290, 'lead', 'mono');
    for (let i = 0; i < 8; i++) { const x = 85 + ((t * 160 + i * 60) % 520), y = 160 + (i % 4) * 18; if (k === 2) s += op(x > 500 ? 0.35 : 1, K.wave(x - 18, y, 18, 4, 9, 'acc', t * 20)); else if (x < wall) s += dot(x, y, k === 0 ? 6 : 3, ACC); }
    return s + card(30, 310, 550, 70) + txt(46, 332, name, 16, INK, 'start', 600) + T(46, 358, `${what} · ${stop} · ${ion}`, 'sm', 'start');
  },
};

M['p-half-life'] = {
  title: 'Radioactive decay & half-life', dur: 12,
  sliders: [{ k: 'h', label: 'Half-life', min: 1, max: 6, step: 0.5, v: 3, unit: 'units' }],
  draw: ({ u, v }) => {
    const tt = u * 12; let alive = 0, s = '';
    for (let i = 0; i < 100; i++) { const life = -v.h * Math.log2(1 - rnd(i + 1) * 0.999), on = life > tt; alive += on; s += dot(40 + (i % 10) * 24, 50 + Math.floor(i / 10) * 24, 8, on ? ACC : '#d9d4c8'); }
    const pg = plot({ x: 300, y: 30, w: 280, h: 270, x1: 12, y1: 100, xl: 'time', yl: 'N', title: 'undecayed nuclei', xt: [[v.h, 't½'], [2 * v.h, '2t½']].filter(([a]) => a <= 12), yt: [[50, '50'], [25, '25'], [100, '100']], fns: [[(x) => 100 * Math.pow(0.5, x / v.h)]], pts: [[tt, 100 * Math.pow(0.5, tt / v.h)]] });
    return s + pg.s + card(20, 318, 560, 58) + T(36, 336, `t = ${tt.toFixed(1)} · undecayed ${alive} of 100 (expected ${(100 * Math.pow(0.5, tt / v.h)).toFixed(0)})`, 'mono', 'start') + T(36, 358, 'decay is random, but half of the unstable nuclei decay every half-life', 'sm', 'start');
  },
};

M['p-fission-fusion'] = {
  title: 'Nuclear fission & fusion',
  steps: [{ label: 'Neutron absorbed', short: 'Absorb', d: 2.5, info: 'A slow <b>neutron</b> is absorbed by a uranium-235 nucleus.' }, { label: 'Nucleus splits', short: 'Split', d: 3, info: 'The unstable nucleus splits into two smaller <b>daughter nuclei</b>, releasing 2 or 3 neutrons and energy.' }, { label: 'Chain reaction', short: 'Chain', d: 3.5, info: 'Released neutrons split more nuclei: a <b>chain reaction</b>. Control rods absorb neutrons to control it.' }, { label: 'Fusion', short: 'Fusion', d: 3.5, info: 'In <b>fusion</b>, two light nuclei join to form a heavier nucleus, releasing energy. It needs very high temperature and pressure.' }],
  draw: ({ step, p }) => {
    const U = (x, y, r = 34, w = 0) => C(x, y, r + Math.sin(w * 60) * w * 6, 'soft') + C(x, y, r, 'acc') + T(x, y, 'U-235', 'acct');
    if (step === 0) return U(330, 200) + dot(lerp(40, 290, p), 200, 6, COL.blue) + T(lerp(40, 290, p), 182, 'n', 'mono');
    if (step === 1) { const d = sm(0.2, 1, p) * 120; return p < 0.2 ? U(330, 200, 36, p) : C(330 - d, 200 - d * 0.3, 26, 'soft') + C(330 - d, 200 - d * 0.3, 26, 'acc') + T(330 - d, 200 - d * 0.3, 'Ba', 'acct') + C(330 + d, 200 + d * 0.3, 24, 'soft') + C(330 + d, 200 + d * 0.3, 24, 'acc') + T(330 + d, 200 + d * 0.3, 'Kr', 'acct') + [0, 1, 2].map((i) => dot(330 + Math.cos(i * 2.1 + 0.5) * d * 1.8, 200 + Math.sin(i * 2.1 + 0.5) * d * 1.3, 6, COL.blue)).join('') + op(1 - p, C(330, 200, d * 1.2, 'acc')) + T(330, 370, 'energy released as kinetic energy of the products + gamma', 'sm'); }
    if (step === 2) { const lvl = Math.floor(p * 3); let s = ''; [[110, 200], [260, 110], [260, 290], [430, 70], [430, 160], [430, 240], [430, 330]].forEach(([x, y], i) => { const on = i === 0 || (i < 3 ? lvl >= 1 : lvl >= 2); s += on ? C(x, y, 18, 'greyf') + T(x, y, '✕', 'mono') : C(x, y, 18, 'soft') + C(x, y, 18, 'acc'); }); return s + arrow(130, 195, 240, 120, 'blue') + arrow(130, 205, 240, 280, 'blue') + (lvl >= 1 ? arrow(280, 105, 410, 75, 'blue') + arrow(280, 115, 410, 155, 'blue') + arrow(280, 285, 410, 245, 'blue') + arrow(280, 295, 410, 325, 'blue') : ''); }
    const d = 110 * (1 - sm(0, 0.6, p));
    return (p < 0.6 ? C(290 - d, 200, 14, 'bluef') + T(290 - d, 200, 'H', 'w') + C(310 + d, 200, 14, 'bluef') + T(310 + d, 200, 'H', 'w') : C(300, 200, 22, 'accf') + T(300, 200, 'He', 'w') + op(1 - sm(0.6, 1, p), C(300, 200, 22 + (p - 0.6) * 300, 'acc'))) + T(300, 330, 'fusion of hydrogen powers stars like the Sun', 'sm');
  },
};

M['p-forces'] = {
  title: 'Resultant force · adding vectors', dur: 6,
  sliders: [{ k: 'a', label: 'Force A', min: 0, max: 100, step: 5, v: 60, unit: 'N' }, { k: 'b', label: 'Force B', min: 0, max: 100, step: 5, v: 40, unit: 'N' }, { k: 'th', label: 'Angle between', min: 0, max: 180, step: 5, v: 90, unit: '°' }],
  parts: { res: { title: 'Resultant force', info: 'The single force with the same effect as all the forces acting together.', terms: ['resultant force', 'resultant'] } },
  draw: ({ v }) => {
    const o = [200, 260], k = 1.8, th = (v.th * Math.PI) / 180, A = [v.a * k, 0], B = [v.b * k * Math.cos(th), -v.b * k * Math.sin(th)], Rv = [A[0] + B[0], A[1] + B[1]];
    const mag = Math.hypot(Rv[0], Rv[1]) / k, ang = (Math.atan2(-Rv[1], Rv[0]) * 180) / Math.PI;
    return R(o[0] - 18, o[1] - 18, 36, 36, 'paper', 4) + R(o[0] - 18, o[1] - 18, 36, 36, 'ink', 4) + L(o[0] + A[0], o[1] + A[1], o[0] + Rv[0], o[1] + Rv[1], 'dash') + L(o[0] + B[0], o[1] + B[1], o[0] + Rv[0], o[1] + Rv[1], 'dash') + (v.a ? arrow(o[0], o[1], o[0] + A[0], o[1] + A[1], 'blue') + T(o[0] + A[0] + 4, o[1] + 18, `A ${v.a} N`, 'sm', 'start') : '') + (v.b ? arrow(o[0], o[1], o[0] + B[0], o[1] + B[1], 'green') + T(o[0] + B[0] - 8, o[1] + B[1] - 12, `B ${v.b} N`, 'sm') : '') + part('res', mag > 0.5 ? arrow(o[0], o[1], o[0] + Rv[0], o[1] + Rv[1], 'acc', 12) : '') +
      card(420, 40, 160, 130) + T(434, 60, 'resultant', 'mono', 'start') + txt(434, 90, `${mag.toFixed(1)} N`, 20, INK, 'start', 600) + T(434, 120, `at ${ang.toFixed(0)}° to A`, 'sm', 'start') + T(434, 145, mag < 0.5 ? 'balanced forces' : 'unbalanced forces', 'sm', 'start') + T(300, 375, 'parallelogram of forces — use a scale drawing in the exam', 'sm');
  },
};

M['p-motion'] = {
  title: 'Distance–time and velocity–time', dur: 10,
  sliders: [{ k: 'u0', label: 'Start velocity', min: 0, max: 20, step: 1, v: 4, unit: 'm/s' }, { k: 'a', label: 'Acceleration', min: -2, max: 3, step: 0.5, v: 1.5, unit: 'm/s²' }],
  draw: ({ u, v }) => {
    const T0 = 10, tt = u * T0, stopT = v.a < 0 ? v.u0 / -v.a : Infinity, vt = (x) => Math.max(0, v.u0 + v.a * x), st = (x) => { const q = Math.min(x, stopT); return v.u0 * q + 0.5 * v.a * q * q; };
    const smax = Math.max(10, st(T0)), vmax = Math.max(10, vt(0), vt(T0));
    const g1 = plot({ x: 20, y: 140, w: 280, h: 230, x1: T0, y1: smax * 1.05, xl: 't / s', yl: 's / m', title: 'distance–time: gradient = speed', fns: [[st]], pts: [[tt, st(tt)]] });
    const g2 = plot({ x: 310, y: 140, w: 270, h: 230, x1: T0, y1: vmax * 1.1, xl: 't / s', yl: 'v / m/s', title: 'velocity–time: area = distance', fns: [[vt]], pts: [[tt, vt(tt)]] });
    const area = poly([[g2.m.X(0), g2.m.Y(0)], ...Array.from({ length: 21 }, (_, i) => [g2.m.X((tt * i) / 20), g2.m.Y(vt((tt * i) / 20))]), [g2.m.X(tt), g2.m.Y(0)]], 'soft');
    const cx = 30 + (st(tt) / smax) * 480;
    return L(20, 100, 580, 100) + R(cx, 72, 54, 22, 'accf', 6) + C(cx + 12, 98, 6, 'inkf') + C(cx + 42, 98, 6, 'inkf') + T(300, 30, `t = ${tt.toFixed(1)} s · v = ${vt(tt).toFixed(1)} m/s · s = ${st(tt).toFixed(1)} m · a = gradient of v–t`, 'mono') + g1.s + g2.s + op(0.55, area);
  },
};

M['p-newton'] = {
  title: "Newton's second law · F = ma", dur: 6,
  sliders: [{ k: 'F', label: 'Resultant force', min: 0, max: 20, step: 1, v: 10, unit: 'N' }, { k: 'm', label: 'Mass', min: 0.5, max: 5, step: 0.5, v: 2, unit: 'kg' }],
  draw: ({ u, v }) => {
    const a = v.F / v.m, tt = u * 6, x = 60 + Math.min(440, 0.5 * a * tt * tt * 3);
    const pg = plot({ x: 300, y: 150, w: 280, h: 220, x1: 6, y1: 60, xl: 't / s', yl: 'v / m/s', title: 'v–t: gradient = acceleration', fns: [[(x2) => a * x2]], pts: [[tt, a * tt]] });
    return ground(110, 20, 580) + R(x, 66, 70, 34, 'paper', 6) + R(x, 66, 70, 34, 'ink', 6) + T(x + 35, 83, `${v.m} kg`, 'mono') + C(x + 14, 104, 6, 'inkf') + C(x + 56, 104, 6, 'inkf') + (v.F ? arrow(x - 6 - v.F * 3, 83, x - 4, 83, 'acc') : '') + card(20, 150, 260, 220) + T(36, 172, 'a = F ÷ m', 'mono', 'start') + txt(36, 200, `${v.F} ÷ ${v.m} = ${a.toFixed(2)} m/s²`, 16, INK, 'start', 600) + T(36, 236, 'more force → bigger acceleration', 'sm', 'start') + T(36, 258, 'more mass (inertia) → smaller a', 'sm', 'start') + T(36, 290, '1st law: zero resultant force →', 'sm', 'start') + T(36, 308, 'constant velocity', 'sm', 'start') + T(36, 340, '3rd law: forces come in pairs', 'sm', 'start') + pg.s;
  },
};

M['p-terminal-velocity'] = {
  title: 'Skydiver · terminal velocity', dur: 30,
  sliders: [{ k: 'm', label: 'Mass', min: 50, max: 110, step: 5, v: 80, unit: 'kg' }, { k: 'open', label: 'Parachute at', min: 10, max: 25, step: 1, v: 15, unit: 's' }],
  parts: { weight: { title: 'Weight', info: 'W = mg, constant, acts downwards.', terms: ['weight'] }, drag: { title: 'Air resistance', info: 'Increases with speed. When it equals the weight, the resultant force is zero: terminal velocity.', terms: ['air resistance', 'drag'] } },
  draw: ({ u, v }) => {
    const T1 = 30, h = 0.05, k1 = 0.25, k2 = 12, pts = [], ttt = u * T1; let vel = 0, cur = 0, drag = 0;
    for (let x = 0; x <= T1 + 1e-9; x += h) { const k = x < v.open ? k1 : k1 + (k2 - k1) * sm(v.open, v.open + 1.5, x), d = k * vel * vel; if (x <= ttt) { cur = vel; drag = d; } pts.push([x, vel]); vel += ((v.m * g - d) / v.m) * h; }
    const W = v.m * g, chute = ttt >= v.open, cx = 130, cy = 200;
    const pg = plot({ x: 270, y: 20, w: 310, h: 300, x1: 30, y1: 80, xl: 't / s', yl: 'v / m/s', title: 'velocity–time', xt: [[v.open, 'opens']], yt: [[20, '20'], [40, '40'], [60, '60']], lines: [[pts.filter(([x]) => x <= ttt + 1e-6), 'acc'], [pts, 'dash']], pts: [[ttt, cur]] });
    const dl = Math.min(drag, 2.4 * W) / 12;
    return (chute ? path(`M${cx - 60} ${cy - 90} Q${cx} ${cy - 150} ${cx + 60} ${cy - 90} Z`, INK, 2, SOFT) + L(cx - 60, cy - 90, cx, cy - 14, 'thin') + L(cx + 60, cy - 90, cx, cy - 14, 'thin') : '') + C(cx, cy - 22, 8, 'inkf') + L(cx, cy - 14, cx, cy + 14) + L(cx - 18, cy - 4, cx + 18, cy - 4) + L(cx, cy + 14, cx - 10, cy + 30) + L(cx, cy + 14, cx + 10, cy + 30) +
      part('weight', arrow(cx + 40, cy, cx + 40, cy + 20 + W / 12, 'blue') + T(cx + 48, cy + 26 + W / 12, `W ${W.toFixed(0)} N`, 'sm', 'start')) + part('drag', dl > 2 ? arrow(cx - 40, cy, cx - 40, cy - 20 - dl, 'acc') + T(cx - 48, cy - 26 - dl, `drag ${drag.toFixed(0)} N`, 'sm', 'end') : '') +
      card(20, 330, 560, 50) + txt(36, 355, Math.abs(drag - W) < W * 0.04 ? 'drag = weight → resultant force 0 → constant (terminal) velocity' : drag < W ? 'weight > drag → accelerating downwards' : 'drag > weight → decelerating', 14, INK, 'start', 600) + pg.s;
  },
};

M['p-momentum'] = {
  title: 'Conservation of momentum', dur: 6,
  sliders: [{ k: 'm1', label: 'Mass A', min: 1, max: 5, step: 0.5, v: 2, unit: 'kg' }, { k: 'u1', label: 'Speed A', min: 1, max: 6, step: 0.5, v: 4, unit: 'm/s' }, { k: 'm2', label: 'Mass B (at rest)', min: 1, max: 5, step: 0.5, v: 2, unit: 'kg' }],
  choose: [{ k: 'type', label: 'Collision', opts: [['stick', 'Stick together'], ['el', 'Elastic']] }],
  draw: ({ u, v }) => {
    const p = v.m1 * v.u1, tc = 0.4; let v1, v2;
    if (v.type === 'stick') v1 = v2 = p / (v.m1 + v.m2); else { v1 = ((v.m1 - v.m2) / (v.m1 + v.m2)) * v.u1; v2 = ((2 * v.m1) / (v.m1 + v.m2)) * v.u1; }
    const wA = 30 + v.m1 * 10, wB = 30 + v.m2 * 10, x0 = 250 - wA, sc = 35;
    const xa = u < tc ? 40 + (x0 - 40) * (u / tc) : x0 + v1 * sc * (u - tc) * 6, xb = u < tc ? 250 : 250 + v2 * sc * (u - tc) * 6;
    return ground(200, 20, 580) + R(xa, 150, wA, 50, 'accf', 6) + T(xa + wA / 2, 175, `A ${v.m1} kg`, 'w') + R(xb, 150, wB, 50, 'bluef', 6) + T(xb + wB / 2, 175, `B ${v.m2} kg`, 'w') +
      card(20, 230, 270, 140) + T(36, 250, 'before', 'mono', 'start') + T(36, 278, `p = ${v.m1} × ${v.u1} + ${v.m2} × 0`, 'sm', 'start') + txt(36, 304, `= ${p.toFixed(1)} kg m/s`, 15, INK, 'start', 600) + T(36, 345, 'momentum p = m v (a vector)', 'sm', 'start') + card(310, 230, 270, 140) + T(326, 250, 'after', 'mono', 'start') + (u >= tc ? T(326, 278, `A: ${v1.toFixed(2)} m/s · B: ${v2.toFixed(2)} m/s`, 'sm', 'start') + txt(326, 304, `p = ${(v.m1 * v1 + v.m2 * v2).toFixed(1)} kg m/s ✓`, 15, INK, 'start', 600) + T(326, 345, 'total momentum is conserved', 'sm', 'start') : T(326, 278, 'collision coming…', 'sm', 'start'));
  },
};

const ROAD = { dry: [7, 'Dry'], wet: [4.5, 'Wet'], icy: [1.5, 'Icy'] };
M['p-stopping'] = {
  title: 'Stopping distance = thinking + braking', dur: 6,
  sliders: [{ k: 'v', label: 'Speed', min: 5, max: 35, step: 1, v: 20, unit: 'm/s' }, { k: 'rt', label: 'Reaction time', min: 0.4, max: 2, step: 0.1, v: 0.7, unit: 's' }],
  choose: [{ k: 'road', label: 'Road', opts: Object.entries(ROAD).map(([k, [, n]]) => [k, n]) }],
  parts: { think: { title: 'Thinking distance', info: 'Distance travelled during the reaction time. Increased by tiredness, alcohol, drugs and distractions.', terms: ['thinking distance'] }, brake: { title: 'Braking distance', info: 'Distance travelled while braking. Increased by wet or icy roads, worn tyres or brakes, and more mass.', terms: ['braking distance'] } },
  draw: ({ u, v }) => {
    const a = ROAD[v.road][0], th = v.v * v.rt, br = (v.v * v.v) / (2 * a), tot = th + br, sc = 520 / Math.max(120, tot), d = Math.min(1, u / 0.5) * tot, cx = 40 + d * sc;
    const pg = plot({ x: 300, y: 170, w: 280, h: 205, x1: 35, y1: 450, xl: 'v / m/s', yl: 'd / m', title: 'stopping distance vs speed', xt: [[20, '20']], yt: [[200, '200'], [400, '400']], fns: [[(x) => x * v.rt + (x * x) / (2 * a)], [(x) => x * v.rt, 'dash']], pts: [[v.v, tot]] });
    return L(20, 120, 580, 120) + part('think', fill(40, 128, th * sc, 14, COL.blue, 3) + T(40, 156, `thinking ${th.toFixed(1)} m`, 'sm', 'start')) + part('brake', fill(40 + th * sc, 128, br * sc, 14, ACC, 3) + T(40 + tot * sc, 156, `braking ${br.toFixed(1)} m`, 'sm', 'end')) + R(cx - 40, 96, 40, 22, 'inkf', 6) + T(300, 60, `stopping distance ${tot.toFixed(1)} m (${ROAD[v.road][1].toLowerCase()} road, braking deceleration ${a} m/s²)`, 'mono') + card(20, 170, 260, 205) + T(36, 192, 'thinking = speed × reaction time', 'mono', 'start') + T(36, 214, `${v.v} × ${v.rt} = ${th.toFixed(1)} m`, 'sm', 'start') + T(36, 248, 'braking: v² = 2as → s = v² ÷ 2a', 'mono', 'start') + T(36, 270, `${v.v}² ÷ (2 × ${a}) = ${br.toFixed(1)} m`, 'sm', 'start') + T(36, 310, 'double the speed → braking ×4', 'sm', 'start') + pg.s;
  },
};

M['p-springs'] = {
  title: "Hooke's law · F = ke", dur: 6,
  sliders: [{ k: 'F', label: 'Load', min: 0, max: 12, step: 0.5, v: 4, unit: 'N' }, { k: 'k', label: 'Spring constant', min: 20, max: 80, step: 5, v: 40, unit: 'N/m' }],
  parts: { lop: { title: 'Limit of proportionality', info: 'Beyond this point the extension is no longer proportional to the force.', terms: ['limit of proportionality'] } },
  draw: ({ v }) => {
    const Fl = 8, ext = (F) => (F <= Fl ? F / v.k : Fl / v.k + ((F - Fl) / v.k) * 2.2), e = ext(v.F), len = 60 + e * 550;
    let coil = 'M120 40'; for (let i = 1; i <= 14; i++) coil += ` L${i === 14 ? 120 : i % 2 ? 100 : 140} ${40 + (len * i) / 14}`;
    const pg = plot({ x: 280, y: 20, w: 300, h: 300, x1: 12, y1: Math.max(0.3, ext(12) * 1.05), xl: 'F / N', yl: 'e / m', title: 'extension vs force', xt: [[Fl, 'LoP']], fns: [[ext]], pts: [[v.F, e]] });
    return L(60, 40, 180, 40) + path(coil) + R(100, 40 + len, 40, 30, 'inkf', 3) + T(120, 55 + len, `${v.F} N`, 'w') + L(200, 100, 230, 100, 'dash') + L(200, 40 + len, 230, 40 + len, 'dash') + (len > 64 ? arrow(215, 100, 215, 40 + len, 'acc', 7) : '') + T(236, 70 + len / 2, `e = ${(e * 100).toFixed(1)} cm`, 'sm', 'start') + pg.s + part('lop', C(pg.m.X(Fl), pg.m.Y(ext(Fl)), 6, 'bluef')) + card(20, 340, 560, 40) + txt(36, 360, v.F <= Fl ? `elastic: E_e = ½ k e² = ${(0.5 * v.k * e * e).toFixed(3)} J` : 'past the limit of proportionality — F = ke no longer applies', 13, INK, 'start', 500);
  },
};

M['p-moments'] = {
  title: 'Moments · balancing a beam', dur: 6,
  sliders: [{ k: 'F1', label: 'Left weight', min: 0, max: 20, step: 1, v: 10, unit: 'N' }, { k: 'd1', label: 'Left distance', min: 0.2, max: 2, step: 0.1, v: 1.2, unit: 'm' }, { k: 'F2', label: 'Right weight', min: 0, max: 20, step: 1, v: 6, unit: 'N' }, { k: 'd2', label: 'Right distance', min: 0.2, max: 2, step: 0.1, v: 2, unit: 'm' }],
  parts: { pivot: { title: 'Pivot', info: 'The point the beam turns about.', terms: ['pivot'] } },
  draw: ({ v }) => {
    const M1 = v.F1 * v.d1, M2 = v.F2 * v.d2, diff = M2 - M1, ang = (clamp(diff / 15, -1, 1) * 12 * Math.PI) / 180, cx = 300, cy = 190, s = 120;
    const rot = (x) => [cx + x * s * Math.cos(ang), cy + x * s * Math.sin(ang)], [ax, ay] = rot(-v.d1), [bx, by] = rot(v.d2), [lx, ly] = rot(-2.3), [rx, ry] = rot(2.3);
    return line(lx, ly, rx, ry, INK, 8) + part('pivot', poly([[cx, cy + 4], [cx - 20, cy + 40], [cx + 20, cy + 40]], 'soft') + poly([[cx, cy + 4], [cx - 20, cy + 40], [cx + 20, cy + 40]])) + (v.F1 ? R(ax - 14, ay + 4, 28, 10 + v.F1 * 2, 'bluef', 3) + T(ax, ay + 24 + v.F1 * 2, `${v.F1} N`, 'mono') : '') + (v.F2 ? R(bx - 14, by + 4, 28, 10 + v.F2 * 2, 'accf', 3) + T(bx, by + 24 + v.F2 * 2, `${v.F2} N`, 'mono') : '') +
      card(20, 290, 270, 90) + T(36, 310, 'anticlockwise moment = F × d', 'mono', 'start') + txt(36, 336, `${v.F1} × ${v.d1} = ${M1.toFixed(1)} N m`, 15, INK, 'start', 600) + card(310, 290, 270, 90) + T(326, 310, 'clockwise moment = F × d', 'mono', 'start') + txt(326, 336, `${v.F2} × ${v.d2} = ${M2.toFixed(1)} N m`, 15, INK, 'start', 600) + T(300, 50, Math.abs(diff) < 0.05 ? 'balanced: clockwise = anticlockwise moments' : diff > 0 ? 'clockwise moment is bigger → turns clockwise' : 'anticlockwise moment is bigger → turns anticlockwise', 'acct');
  },
};

const LIQ = { water: [1000, 'Water'], sea: [1030, 'Sea water'], oil: [800, 'Oil'], merc: [13600, 'Mercury'] };
M['p-pressure'] = {
  title: 'Pressure in a liquid · p = hρg', dur: 6,
  choose: [{ k: 'liq', label: 'Liquid', opts: Object.entries(LIQ).map(([k, [, n]]) => [k, n]) }],
  sliders: [{ k: 'h', label: 'Depth', min: 0, max: 10, step: 0.5, v: 4, unit: 'm' }],
  draw: ({ v }) => {
    const rho = LIQ[v.liq][0], p = v.h * rho * g, y = 60 + v.h * 26, a = 6 + v.h * 2.4;
    return fill(40, 60, 260, 270, v.liq === 'merc' ? '#c9cdd6' : v.liq === 'oil' ? '#f6e3a8' : '#dbe8ff', 4) + R(40, 50, 260, 280, 'thin', 4) + Array.from({ length: 6 }, (_, i) => T(32, 60 + i * 52, `${i * 2} m`, 'mono', 'end')).join('') + C(170, y, 12, 'paper') + C(170, y, 12, 'ink') + [0, 90, 180, 270].map((d) => { const r = (d * Math.PI) / 180; return arrow(170 + Math.cos(r) * (20 + a), y + Math.sin(r) * (20 + a), 170 + Math.cos(r) * 14, y + Math.sin(r) * 14, 'acc', 7); }).join('') + card(320, 60, 260, 150) + T(336, 82, 'p = h ρ g', 'mono', 'start') + txt(336, 110, `${v.h} × ${rho} × 9.8`, 15, INK, 'start', 600) + txt(336, 140, `= ${fx(p, 0)} Pa`, 18, ACC, 'start', 600) + T(336, 175, 'acts in all directions', 'sm', 'start') + T(336, 194, 'and increases with depth', 'sm', 'start') + card(320, 230, 260, 100) + T(336, 252, 'upthrust', 'mono', 'start') + T(336, 276, 'pressure is bigger on the bottom', 'sm', 'start') + T(336, 296, 'of an object than on the top', 'sm', 'start');
  },
};

M['p-waves'] = {
  title: 'Wave speed · v = fλ', dur: 10, live: true,
  choose: [{ k: 'type', label: 'Wave', opts: [['tr', 'Transverse'], ['lo', 'Longitudinal']] }],
  sliders: [{ k: 'f', label: 'Frequency', min: 0.5, max: 3, step: 0.1, v: 1, unit: 'Hz' }, { k: 'lam', label: 'Wavelength', min: 0.5, max: 3, step: 0.1, v: 1.5, unit: 'm' }, { k: 'A', label: 'Amplitude', min: 10, max: 60, step: 5, v: 40, unit: 'cm' }],
  parts: { wl: { title: 'Wavelength λ', info: 'Distance from a point on one wave to the same point on the next wave.', terms: ['wavelength'] }, amp: { title: 'Amplitude', info: 'Maximum displacement of a point from its rest position.', terms: ['amplitude'] } },
  draw: ({ v, t }) => {
    const lam = v.lam * 120, ph = 2 * Math.PI * v.f * t, y0 = 160; let s = L(20, y0, 580, y0, 'dash');
    if (v.type === 'tr') {
      s += pl(Array.from({ length: 281 }, (_, i) => [20 + i * 2, y0 - v.A * Math.sin((2 * Math.PI * i * 2) / lam - ph)]), 'acc');
      const x1 = 20 + lam * (((ph / (2 * Math.PI)) % 1) + 0.25); s += part('wl', x1 + lam < 580 ? arrow(x1, y0 - v.A - 18, x1 + lam, y0 - v.A - 18, 'blue', 7) + T(x1 + lam / 2, y0 - v.A - 32, 'λ', 'sm') : '') + part('amp', arrow(36, y0, 36, y0 - v.A, 'green', 7) + T(46, y0 - v.A / 2, 'A', 'sm', 'start'));
      s += dot(300, y0 - v.A * Math.sin((2 * Math.PI * 280) / lam - ph), 7, COL.blue) + T(300, y0 + 82, 'particles oscillate up and down, at 90° to the energy transfer', 'sm');
    } else {
      for (let i = 0; i < 70; i++) { const x = 30 + i * 8, d = (v.A / 4) * Math.sin((2 * Math.PI * x) / lam - ph); for (let j = 0; j < 5; j++) s += dot(x + d, y0 - 40 + j * 20, 2.6, i === 34 ? COL.blue : INK2); }
      s += T(300, y0 + 82, 'compressions and rarefactions · oscillations parallel to the energy transfer', 'sm');
    }
    return s + card(20, 280, 560, 90) + T(36, 302, 'v = f λ', 'mono', 'start') + txt(36, 330, `${v.f} × ${v.lam} = ${(v.f * v.lam).toFixed(2)} m/s`, 17, INK, 'start', 600) + T(330, 302, 'period T = 1 ÷ f', 'mono', 'start') + txt(330, 330, `${(1 / v.f).toFixed(2)} s`, 17, INK, 'start', 600);
  },
};

const EM = [['Radio', 1e3, 'broadcasting and communications', 'low risk'], ['Microwaves', 1e-2, 'cooking, satellite communications', 'internal heating of body cells'], ['Infrared', 1e-5, 'thermal imaging, heaters, remote controls', 'skin burns'], ['Visible', 5e-7, 'seeing, fibre optics, photography', 'very bright light can damage eyes'], ['Ultraviolet', 1e-8, 'energy-efficient lamps, sun tanning, security marking', 'skin ageing, skin cancer, eye damage'], ['X-rays', 1e-10, 'medical imaging, airport security', 'ionising: mutations, cancer'], ['Gamma', 1e-12, 'sterilising, cancer treatment, medical tracers', 'ionising: mutations, cancer']];
M['p-em-spectrum'] = {
  title: 'The electromagnetic spectrum', dur: 10, live: true,
  sliders: [{ k: 'b', label: 'Band', min: 0, max: 6, step: 1, v: 3, fmt: (x) => EM[x][0] }],
  draw: ({ v, t }) => {
    const [n, lam, use, risk] = EM[v.b], wl = [150, 115, 85, 62, 42, 26, 15][v.b];
    let s = EM.map(([nm], i) => fill(20 + i * 80, 30, 76, 34, i === v.b ? ACC : '#ece6d8', 6) + txt(58 + i * 80, 47, nm, 11.5, i === v.b ? '#fff' : INK2, 'middle', 600)).join('') + arrow(20, 82, 576, 82, 'thin') + T(20, 98, 'longer wavelength, lower frequency', 'sm', 'start') + T(576, 98, 'higher frequency, more energy', 'sm', 'end');
    if (v.b === 3) ['#e5484d', '#ff8a3d', '#f2b705', '#0f9d74', '#2f5bff', '#6a4fc9'].forEach((c, i) => { s += fill(20 + i * 93, 196, 93, 8, c, 0); });
    s += K.wave(20, 160, 560, 30, wl, 'acc', -t * 4);
    return s + card(20, 220, 560, 156) + txt(36, 248, n, 20, INK, 'start', 600) + T(36, 278, `typical λ ≈ ${lam.toExponential(0)} m · f = c ÷ λ ≈ ${(3e8 / lam).toExponential(1)} Hz`, 'sm', 'start') + T(36, 304, `uses: ${use}`, 'sm', 'start') + T(36, 330, `hazards: ${risk}`, 'sm', 'start') + T(36, 358, 'all EM waves are transverse and travel at 3 × 10⁸ m/s in a vacuum', 'mono', 'start');
  },
};

const NM = { glass: [1.5, 'Glass'], water: [1.33, 'Water'], perspex: [1.49, 'Perspex'] };
M['p-light'] = {
  title: 'Refraction at a boundary', dur: 6,
  choose: [{ k: 'm', label: 'Material', opts: Object.entries(NM).map(([k, [, n]]) => [k, n]) }, { k: 'dir', label: 'Ray', opts: [['in', 'Air → material'], ['out', 'Material → air']] }],
  sliders: [{ k: 'i', label: 'Angle of incidence', min: 0, max: 85, step: 1, v: 40, unit: '°' }],
  parts: { normal: { title: 'Normal', info: 'A line at 90° to the boundary. Angles are measured from the normal.', terms: ['normal'] } },
  draw: ({ v }) => {
    const n = NM[v.m][0], cx = 300, cy = 190, Lr = 160, i = (v.i * Math.PI) / 180, n1 = v.dir === 'in' ? 1 : n, n2 = v.dir === 'in' ? n : 1, sr = (n1 * Math.sin(i)) / n2, tir = sr > 1, r = tir ? 0 : Math.asin(sr), crit = (Math.asin(1 / n) * 180) / Math.PI, up = -1;
    const inc = [cx - Lr * Math.sin(i), cy + up * Lr * Math.cos(i)];
    let s = fill(20, v.dir === 'in' ? cy : 20, 560, v.dir === 'in' ? 190 : cy - 20, '#dbe8ff', 0, 0.8) + L(20, cy, 580, cy) + part('normal', L(cx, 30, cx, 370, 'dash')) + T(570, v.dir === 'in' ? cy + 20 : cy - 14, NM[v.m][1].toLowerCase(), 'mono', 'end') + T(570, v.dir === 'in' ? cy - 14 : cy + 20, 'air', 'mono', 'end');
    s += L(inc[0], inc[1], cx, cy, 'acc') + arrow(inc[0], inc[1], lerp(inc[0], cx, 0.55), lerp(inc[1], cy, 0.55), 'acc');
    s += tir ? arrow(cx, cy, cx + Lr * Math.sin(i), cy + up * Lr * Math.cos(i), 'acc') : arrow(cx, cy, cx + Lr * Math.sin(r), cy - up * Lr * Math.cos(r), 'acc') + op(0.25, L(cx, cy, cx + Lr * Math.sin(i), cy + up * Lr * Math.cos(i), 'acc'));
    return s + card(20, 20, 270, 80) + T(34, 40, `n = ${n} · n = sin i ÷ sin r`, 'mono', 'start') + txt(34, 64, tir ? `total internal reflection (i > c = ${crit.toFixed(1)}°)` : `angle of refraction r = ${((r * 180) / Math.PI).toFixed(1)}°`, 13.5, INK, 'start', 600) + T(34, 86, v.dir === 'in' ? 'slows down → bends towards the normal' : `speeds up → bends away (c = ${crit.toFixed(1)}°)`, 'sm', 'start');
  },
};

M['p-sound'] = {
  title: 'Sound waves & the oscilloscope', dur: 10, live: true,
  sliders: [{ k: 'f', label: 'Frequency', min: 100, max: 1000, step: 50, v: 400, unit: 'Hz' }, { k: 'A', label: 'Loudness', min: 10, max: 60, step: 5, v: 35, unit: '' }],
  draw: ({ v, t }) => {
    const lam = 340 / v.f; let s = R(20, 70, 30, 80, 'inkf', 4) + P('M50 80 L80 60 L80 160 L50 140');
    for (let i = 0; i < 60; i++) { const x = 90 + i * 8, d = (v.A / 10) * Math.sin((2 * Math.PI * (x - 90)) / (lam * 160) - t * 8); for (let j = 0; j < 5; j++) s += dot(x + d, 70 + j * 20, 2.5, INK2); }
    s += card(20, 200, 360, 176) + T(34, 218, 'oscilloscope trace', 'mono', 'start'); for (let i = 0; i <= 8; i++) s += L(30 + i * 42, 230, 30 + i * 42, 366, 'thin');
    s += pl(Array.from({ length: 168 }, (_, i) => [30 + i * 2, 298 - v.A * Math.sin(((i * 2 * v.f) / 2600) * Math.PI)]), 'acc');
    return s + card(400, 200, 180, 176) + T(414, 222, 'v = f λ (air: 340 m/s)', 'mono', 'start') + txt(414, 250, `λ = ${lam.toFixed(2)} m`, 16, INK, 'start', 600) + T(414, 282, `pitch ← frequency (${v.f < 300 ? 'low' : v.f < 700 ? 'medium' : 'high'})`, 'sm', 'start') + T(414, 306, 'loudness ← amplitude', 'sm', 'start') + T(414, 340, 'human hearing: 20 Hz–20 kHz', 'sm', 'start') + T(414, 360, 'sound needs a medium', 'sm', 'start');
  },
};

M['p-magnets'] = {
  title: 'Magnetic fields', dur: 10,
  choose: [{ k: 'm', label: 'Magnets', opts: [['one', 'Bar magnet'], ['ns', 'N facing S'], ['nn', 'N facing N']] }],
  parts: { north: { title: 'North pole', info: 'Field lines leave the north pole.', terms: ['north pole'] }, south: { title: 'South pole', info: 'Field lines enter the south pole.', terms: ['south pole'] } },
  draw: ({ v, u }) => {
    const half = (x, y, w, N) => part(N ? 'north' : 'south', fill(x, y, w, 34, N ? COL.red : COL.blue, 3) + txt(x + w / 2, y + 17, N ? 'N' : 'S', 15, '#fff', 'middle', 700));
    let poles, body;
    if (v.m === 'one') { poles = [{ x: 220, y: 190, q: 1 }, { x: 380, y: 190, q: -1 }]; body = half(210, 173, 90, true) + half(300, 173, 90, false); }
    else if (v.m === 'ns') { poles = [{ x: 60, y: 190, q: -1 }, { x: 200, y: 190, q: 1 }, { x: 400, y: 190, q: -1 }, { x: 540, y: 190, q: 1 }]; body = half(40, 173, 85, false) + half(125, 173, 85, true) + half(390, 173, 85, false) + half(475, 173, 85, true); }
    else { poles = [{ x: 60, y: 190, q: -1 }, { x: 200, y: 190, q: 1 }, { x: 400, y: 190, q: 1 }, { x: 540, y: 190, q: -1 }]; body = half(40, 173, 85, false) + half(125, 173, 85, true) + half(390, 173, 85, true) + half(475, 173, 85, false); }
    const a = u * Math.PI * 2 + 0.4, px = 300 + 240 * Math.cos(a), py = 190 + 150 * Math.sin(a); let bx = 0, by = 0;
    for (const p of poles) { const dx = px - p.x, dy = py - p.y, d = Math.hypot(dx, dy) ** 3; bx += (p.q * dx) / d; by += (p.q * dy) / d; }
    return fieldLines(poles, [5, 5, 590, 370], { n: 12, r0: 10 }) + body + tr(px, py, C(0, 0, 15, 'paper') + C(0, 0, 15, 'ink') + `<g transform="rotate(${((Math.atan2(by, bx) * 180) / Math.PI).toFixed(1)})">${poly([[12, 0], [0, -4], [0, 4]], 'accf')}${poly([[-12, 0], [0, -4], [0, 4]], 'greyf')}</g>`) + T(300, 388, 'a plotting compass lines up with the field; field lines go from N to S', 'sm');
  },
};

M['p-motor-effect'] = {
  title: 'The motor effect · F = BIl', dur: 6,
  sliders: [{ k: 'B', label: 'Flux density', min: 0.05, max: 1, step: 0.05, v: 0.4, unit: 'T' }, { k: 'I', label: 'Current', min: 0, max: 5, step: 0.5, v: 3, unit: 'A' }, { k: 'l', label: 'Length in field', min: 0.05, max: 0.5, step: 0.05, v: 0.2, unit: 'm' }],
  choose: [{ k: 'dir', label: 'Current', opts: [[1, 'Into page ⊗'], [-1, 'Out of page ⊙']] }],
  parts: { field: { title: 'Magnetic field', info: 'Goes from N to S between the poles.', terms: ['magnetic field'] }, force: { title: 'Force on the wire', info: "Fleming's left-hand rule: First finger = Field, seCond finger = Current, thuMb = Motion.", terms: ["Fleming's left-hand rule", 'left-hand rule'] } },
  draw: ({ v, u }) => {
    const F = v.B * v.I * v.l, up = v.dir === 1 ? -1 : 1, dy = up * Math.min(60, F * 120) * sm(0, 1, u);
    return fill(30, 110, 110, 160, COL.red, 6) + txt(85, 190, 'N', 28, '#fff', 'middle', 700) + fill(460, 110, 110, 160, COL.blue, 6) + txt(515, 190, 'S', 28, '#fff', 'middle', 700) + part('field', [130, 160, 220, 250].map((y) => arrow(150, y, 450, y, 'thin', 7)).join('')) + C(300, 190 + dy, 18, 'paper') + C(300, 190 + dy, 18, 'ink') + (v.dir === 1 ? L(288, 178 + dy, 312, 202 + dy) + L(312, 178 + dy, 288, 202 + dy) : C(300, 190 + dy, 4, 'inkf')) + part('force', v.I ? arrow(340, 190 + dy, 340, 190 + dy + up * (30 + F * 60), 'acc') : '') + card(20, 300, 560, 76) + T(36, 320, 'F = B I l', 'mono', 'start') + txt(36, 346, `${v.B} × ${v.I} × ${v.l} = ${F.toFixed(3)} N ${v.I ? (up < 0 ? 'upwards' : 'downwards') : ''}`, 16, INK, 'start', 600) + T(330, 320, 'reverse the current or the field', 'sm', 'start') + T(330, 340, '→ the force reverses', 'sm', 'start');
  },
};

M['p-induction'] = {
  title: 'Electromagnetic induction', dur: 8, live: true,
  sliders: [{ k: 'sp', label: 'Magnet speed', min: 0.2, max: 2, step: 0.1, v: 1, unit: '×' }, { k: 'N', label: 'Turns on coil', min: 5, max: 40, step: 5, v: 20, unit: '' }],
  draw: ({ v, t }) => {
    const w = v.sp * 1.6, x = 230 + 110 * Math.sin(t * w), emf = (110 * w * Math.cos(t * w) * v.N) / 2000, nT = Math.round(Math.min(18, v.N / 2 + 4));
    let coil = ''; for (let i = 0; i < nT; i++) coil += E(330 + (i * 120) / nT, 140, 8, 40, 'ink');
    const hist = Array.from({ length: 120 }, (_, i) => { const tt = t - (119 - i) * 0.04; return [(i / 119) * 8, (110 * w * Math.cos(tt * w) * v.N) / 2000]; });
    const pg = plot({ x: 20, y: 210, w: 560, h: 170, x0: 0, x1: 8, y0: -4, y1: 4, origin: false, xl: 'time', yl: 'induced p.d.', yt: [[0, '0']], lines: [[hist, 'acc']] });
    return fill(x - 90, 125, 45, 30, COL.blue, 3) + fill(x - 45, 125, 45, 30, COL.red, 3) + txt(x - 22, 140, 'N', 13, '#fff', 'middle', 700) + txt(x - 68, 140, 'S', 13, '#fff', 'middle', 700) + coil + L(330, 180, 330, 196) + L(450, 180, 450, 196) + L(330, 196, 520, 196) + L(520, 196, 520, 154) + tr(520, 120, C(0, 0, 34, 'paper') + C(0, 0, 34, 'ink') + `<g transform="rotate(${clamp(emf * 18, -70, 70).toFixed(1)})">${L(0, 8, 0, -26, 'acc')}</g>` + T(0, 22, 'mV', 'mono')) + L(450, 100, 486, 110, 'thin') + pg.s + T(300, 30, 'moving magnet → changing field in the coil → induced p.d.; faster or more turns → bigger', 'sm');
  },
};

M['p-solar-system'] = {
  title: 'Orbits · speed and radius', dur: 12, live: true,
  sliders: [{ k: 'r', label: 'Orbit radius', min: 1, max: 3.5, step: 0.1, v: 2, unit: '× r₀' }],
  parts: { grav: { title: 'Gravitational force', info: 'Always towards the centre. It changes the direction of the velocity, not the speed (circular orbit).', terms: ['gravitational force', 'gravity'] } },
  draw: ({ v, t }) => {
    const rr = 45 * v.r, a = t * 1.6 * Math.pow(v.r, -1.5), x = 210 + rr * Math.cos(a), y = 190 + rr * Math.sin(a), vs = 45 / Math.sqrt(v.r);
    return C(210, 190, 24, 'accf') + C(210, 190, rr, 'dash') + C(x, y, 8, 'bluef') + part('grav', arrow(x, y, x + (210 - x) * 0.35, y + (190 - y) * 0.35, 'acc', 8)) + arrow(x, y, x - Math.sin(a) * vs, y + Math.cos(a) * vs, 'blue', 8) + card(420, 60, 160, 210) + T(434, 82, 'smaller orbit:', 'mono', 'start') + T(434, 106, 'stronger gravity', 'sm', 'start') + T(434, 126, 'must move faster', 'sm', 'start') + T(434, 162, 'relative speed', 'mono', 'start') + txt(434, 190, `${(1 / Math.sqrt(v.r)).toFixed(2)} × (r₀)`, 14, INK, 'start', 600) + T(434, 222, 'relative period', 'mono', 'start') + txt(434, 248, `${Math.pow(v.r, 1.5).toFixed(2)} ×`, 14, INK, 'start', 600) + T(210, 380, 'velocity (blue) is a tangent; gravity (orange) points to the centre', 'sm');
  },
};

M['p-stars'] = {
  title: 'Life cycle of a star', choose: [{ k: 'm', label: 'Star mass', opts: [['sun', 'Like the Sun'], ['big', 'Much more massive']] }],
  steps: [{ label: 'Nebula', d: 2.5, info: 'A <b>nebula</b>: a cloud of dust and gas (mainly hydrogen) pulled together by gravity.' }, { label: 'Protostar', d: 2.5, info: '<b>Protostar</b>: as it collapses it gets hotter, until hydrogen nuclei fuse into helium.' }, { label: 'Main sequence', short: 'Main seq.', d: 3, info: '<b>Main sequence</b>: stable for billions of years — outward pressure from fusion balances gravity.' }, { label: 'Red giant / supergiant', short: 'Giant', d: 3, info: 'Hydrogen runs out. The star swells into a <b>red giant</b> (a red supergiant if massive) and fuses heavier elements.' }, { label: 'End', short: 'End', d: 3.5, info: 'Sun-sized: sheds its outer layers → <b>white dwarf</b> → black dwarf. Massive: <b>supernova</b> → neutron star or black hole.' }],
  draw: ({ step, p, v }) => {
    const big = v.m === 'big', cx = 300, cy = 180;
    if (step === 0) return Array.from({ length: 80 }, (_, i) => dot(cx + (rnd(i) - 0.5) * 360 * (1 - p * 0.4), cy + (rnd(i + 99) - 0.5) * 220 * (1 - p * 0.4), 2 + rnd(i + 7) * 3, '#c9cdd6')).join('');
    if (step === 1) return dot(cx, cy, 30 + 10 * (1 - p), `color-mix(in srgb, #ff8a3d ${Math.round(40 + p * 50)}%, #c9cdd6)`) + T(cx, cy + 70, 'collapsing and heating up', 'sm');
    if (step === 2) return dot(cx, cy, big ? 52 : 36, big ? '#9fc0ff' : '#f2b705') + arrow(cx + 70, cy - 10, cx + 110, cy - 10, 'acc') + arrow(cx + 150, cy + 20, cx + 110, cy + 20, 'blue') + T(cx + 120, cy + 50, 'fusion pressure ↔ gravity', 'sm', 'start');
    if (step === 3) return dot(cx, cy, (big ? 80 : 60) + p * (big ? 60 : 40), '#e5484d') + T(cx, cy + 170, big ? 'red supergiant' : 'red giant', 'sm');
    if (!big) return op(1 - p * 0.6, C(cx, cy, 60 + p * 90, 'acc')) + dot(cx, cy, 14, '#fff', 'var(--ink)') + T(cx, cy + 40, p < 0.7 ? 'white dwarf (+ planetary nebula)' : 'cools → black dwarf', 'sm');
    return p < 0.4 ? dot(cx, cy, 60 + p * 300, '#fff4c2', 'var(--accent)') + T(cx, cy, 'SUPERNOVA', 'acct') : dot(cx, cy, 10, 'var(--ink)') + C(cx, cy, 24 + (p - 0.4) * 60, 'dash') + T(cx, cy + 60, 'neutron star — or a black hole if massive enough', 'sm');
  },
};

M['p-redshift'] = {
  title: 'Red-shift & the expanding universe', dur: 10, live: true,
  sliders: [{ k: 'd', label: 'Galaxy distance', min: 10, max: 1000, step: 10, v: 300, unit: 'Mpc' }],
  draw: ({ v, t }) => {
    const vel = 70 * v.d, z = vel / 3e5, lines = [434, 486, 656];
    const spec = (y, shift, label) => { let s = ''; for (let i = 0; i < 56; i++) s += fill(40 + i * 9, y, 9.4, 30, `hsl(${270 - i * 4.8} 80% 62%)`, 0); lines.forEach((l) => { const x = 40 + ((l * (1 + shift) - 400) / 300) * 504; if (x < 544) s += fill(x, y, 3, 30, '#111', 0); }); return s + T(40, y - 10, label, 'mono', 'start'); };
    let gal = ''; const sc = 1 + ((t * 0.08) % 0.6); for (let i = 0; i < 18; i++) gal += E(300 + (rnd(i) - 0.5) * 260 * sc, 290 + (rnd(i + 30) - 0.5) * 70 * sc, 7, 3, 'ink');
    return spec(40, 0, 'absorption lines: lab / the Sun') + spec(110, z, `galaxy at ${v.d} Mpc — lines shifted towards red`) + gal + C(300, 290, 4, 'accf') + card(440, 210, 140, 160) + T(452, 230, 'speed ∝ distance', 'mono', 'start') + txt(452, 258, `≈ ${fx(vel, 0)} km/s`, 14, INK, 'start', 600) + T(452, 284, `Δλ/λ ≈ ${z.toFixed(3)}`, 'sm', 'start') + T(452, 310, 'further away →', 'sm', 'start') + T(452, 330, 'more red-shift', 'sm', 'start') + T(160, 385, 'galaxies moving apart → evidence for the Big Bang', 'sm');
  },
};

export default M;
