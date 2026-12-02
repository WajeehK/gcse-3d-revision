// Business interactive models
import { clamp, lerp, sm, fx, part, fill, dot, txt, line, path, ACC, INK, INK2, INK3, SOFT, COL, panelCard, grid, rnd } from './lib.js';
const M = {};
const box = (x, y, w, h, fillc = '#fff', stroke = 'var(--ink)', rx = 6, sw = 1.6) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" rx="${rx}" fill="${fillc}" stroke="${stroke}" stroke-width="${sw}"/>`;
const comma = (n) => Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const gbp = (n, d = 0) => (n < -1e-9 ? '−' : '') + '£' + (d ? Math.abs(n).toFixed(d) : comma(n));
const chip = (act, x, y, w, label, on, h = 30) => `<g data-act="${act}" style="cursor:pointer">` + box(x, y, w, h, on ? ACC : '#fff', on ? ACC : '#c9c4b6', h / 2, 1.6) + txt(x + w / 2, y + h / 2, label, 12, on ? '#fff' : INK, 'middle', 600) + '</g>';
const GOOD = COL.green, BAD = COL.red;

// ───────── Enterprise ─────────
const ADDS = [['brand', 'Branding', 0.6, 0], ['qual', 'Quality flour', 0.9, 0.35], ['conv', 'Sliced and delivered', 0.5, 0.12], ['design', 'Smart packaging', 0.3, 0.08], ['usp', 'USP: gluten-free', 0.8, 0.3]];
M['bs-enterprise'] = {
  title: 'Adding value to a loaf · click the ideas', view: [600, 400], static: true,
  sliders: [{ k: 'c', label: 'Ingredients per loaf', min: 0.2, max: 1, step: 0.05, v: 0.4, fmt: (x) => gbp(x, 2) }],
  init: (S) => { S.st.on = { brand: 1 }; },
  act: (S, a) => { S.st.on ||= {}; S.st.on[a] = !S.st.on[a]; }, acts: ADDS.map((a) => a[0]),
  draw: (S) => {
    const on = S.st.on || {}, sel = ADDS.filter((a) => on[a[0]]);
    const price = 1 + sel.reduce((t, a) => t + a[2], 0), cost = S.v.c + sel.reduce((t, a) => t + a[3], 0), av = price - cost;
    let s = txt(20, 26, 'ways to add value', 12, INK2, 'start', 700);
    ADDS.forEach(([k, l, p, c], i) => (s += chip(k, 20, 40 + i * 40, 210, `${l}  (+${gbp(p, 2)})`, !!on[k], 32)));
    const sc = 230 / 4.5, X0 = 300, base = 330;
    const bar = (x, h, col, lab, val) => fill(x, base - h * sc, 90, h * sc, col, 4) + txt(x + 45, base - h * sc - 12, val, 13, INK, 'middle', 700) + txt(x + 45, base + 16, lab, 11, INK2);
    s += line(X0 - 10, base, 590, base, INK2, 1.5) + bar(X0, cost, '#c9c4b6', 'bought-in inputs', gbp(cost, 2)) + bar(X0 + 100, av, ACC, 'added value', gbp(av, 2)) + bar(X0 + 200, price, '#1c2333', 'selling price', gbp(price, 2));
    return s + panelCard(20, 248, 250, 'added value', [`${gbp(price, 2)} − ${gbp(cost, 2)} = ${gbp(av, 2)}`, `${sel.length} idea${sel.length === 1 ? '' : 's'} used`, 'wages, rent and energy are', 'still paid out of this'], { hi: 0, size: 12 });
  },
};

const OWN = { sole: ['Sole trader', 'one owner', 'unlimited', 'savings, bank loans', 'owner has full control'], part: ['Partnership', '2 or more partners', 'unlimited (usually)', 'partners\u2019 capital, loans', 'shared between partners'], ltd: ['Private limited (Ltd)', 'private shareholders', 'limited', 'shares sold privately', 'directors; shares not public'], plc: ['Public limited (PLC)', 'public shareholders', 'limited', 'shares on a stock exchange', 'directors; takeover risk'], fran: ['Franchise', 'franchisee (often Ltd)', 'depends on legal form', 'franchisee\u2019s own capital', 'franchisor sets the rules'] };
M['bs-ownership'] = {
  title: 'Who pays if the business fails?', view: [600, 400], dur: 6,
  choose: [{ k: 'o', label: 'Ownership', opts: Object.entries(OWN).map(([k, v]) => [k, v[0].split(' (')[0]]) }],
  sliders: [{ k: 'd', label: 'Business debts', min: 0, max: 200000, step: 5000, v: 120000, fmt: (x) => gbp(x) }],
  draw: ({ v }) => {
    const [nm, own, lia, fin, ctl] = OWN[v.o], unl = lia.startsWith('unlimited'), assets = 60000, home = 150000, gap = Math.max(0, v.d - assets), fromOwner = unl ? Math.min(gap, home) : 0, unpaid = gap - fromOwner;
    const sc = 360 / 200000;
    let s = txt(20, 24, 'business debts are paid from…', 12, INK2, 'start', 700);
    const rowb = (y, w, col, lab) => txt(20, y - 8, lab, 11.5, INK, 'start', 700) + box(20, y, 360, 20, '#fff', '#d8d3c6', 5, 1) + fill(20, y, w, 20, col, 5);
    s += rowb(54, Math.min(v.d, assets) * sc, ACC, `1. business assets: ${gbp(Math.min(v.d, assets))} of ${gbp(assets)}`);
    s += rowb(104, fromOwner * sc, BAD, unl ? `2. owner\u2019s house and savings: ${gbp(fromOwner)}` : '2. owner\u2019s personal assets: protected');
    s += rowb(154, unpaid * sc, '#9aa1ad', `3. left unpaid (creditors lose): ${gbp(unpaid)}`);
    s += txt(400, 64, v.d <= assets ? 'assets cover the debts' : 'debts exceed assets', 12, v.d <= assets ? GOOD : BAD, 'start', 700) + txt(400, 114, unl ? 'unlimited liability' : 'limited liability', 12, unl ? BAD : GOOD, 'start', 700);
    return s + panelCard(20, 196, 560, nm, [`owners: ${own}`, `liability: ${lia}`, `raising finance: ${fin}`, `control: ${ctl}`], { hi: 1 }) + txt(300, 340, unl ? 'unincorporated: the owner and the business are legally the same' : 'incorporated: the company is a separate legal entity', 12, INK3);
  },
};

const DEC = [
  ['Replace checkout staff with self-service tills', [1, -1, 0, 0, -1, 0, 1, 0], ['lower wage costs, more profit', 'fewer hours or jobs', 'faster, but less personal', 'little change', 'fewer local jobs', 'less income tax collected', 'loan repaid more easily', 'more machine orders']],
  ['Pay all staff the real living wage', [-1, 1, 0, 0, 1, 1, 0, 0], ['higher costs, less profit', 'higher pay, better morale', 'prices may rise slightly', 'little change', 'more local spending', 'more tax revenue', 'small effect', 'little change']],
  ['Switch to cheaper overseas suppliers', [1, 0, -1, -1, 0, 0, 1, -1], ['lower costs, more profit', 'little change', 'price may fall; quality risk', 'UK suppliers lose orders', 'little change', 'little change', 'stronger cash flow', 'old suppliers lose income']],
  ['Open a large new factory in a small town', [1, 1, 1, 1, -1, 1, 1, 1], ['growth, long-term profit', 'new jobs, promotion', 'more products available', 'more orders', 'jobs, but noise and traffic', 'jobs and tax revenue', 'new loan with interest', 'more orders']],
];
const SH = ['Owners', 'Employees', 'Customers', 'Suppliers', 'Local community', 'Government', 'Lenders (banks)', 'Supply chain'];
M['bs-aims'] = {
  title: 'Stakeholders: who gains, who loses?', view: [600, 400], dur: 6,
  choose: [{ k: 'd', label: 'Decision', opts: DEC.map((d, i) => [i, `Decision ${i + 1}`]) }],
  parts: Object.fromEntries(SH.slice(0, 7).map((n, i) => [`s${i}`, { title: n, info: ['want profit, dividends and a rising share price', 'want good pay, job security and safe conditions', 'want quality, low prices and good service', 'want regular orders and prompt payment', 'want jobs and little pollution or traffic', 'wants taxes paid, jobs and laws followed', 'want loans repaid on time with interest'][i] }])),
  draw: ({ v }) => {
    const [d, eff, why] = DEC[v.d];
    let s = box(20, 14, 560, 44, '#1c2333', '#1c2333', 10) + txt(300, 28, 'decision', 10, '#9aa6bf') + txt(300, 45, d, 13, '#fff', 'middle', 700);
    SH.slice(0, 7).forEach((n, i) => {
      const x = i < 4 ? 20 : 310, y = 72 + (i < 4 ? i : i - 4) * 58, e = eff[i], c = e > 0 ? GOOD : e < 0 ? BAD : INK3;
      s += part(`s${i}`, box(x, y, 270, 50, '#fff', c, 8, 1.6) + txt(x + 12, y + 17, (e > 0 ? '+ ' : e < 0 ? '− ' : '○ ') + n, 12.5, c, 'start', 700) + txt(x + 12, y + 35, why[i], 11, INK2, 'start'));
    });
    const gain = eff.slice(0, 7).filter((e) => e > 0).length, lose = eff.slice(0, 7).filter((e) => e < 0).length;
    return s + panelCard(310, 246, 270, 'stakeholder conflict', [`${gain} gain · ${lose} lose`, lose ? 'objectives conflict: weigh them up' : 'little conflict for this decision', lose ? 'and reduce the harm where possible' : 'but check the long-term effects'], { hi: 0, size: 12 }) + txt(150, 330, 'hover a stakeholder to see what they want', 11, INK3);
  },
};

const SITES = ['City centre', 'Retail park', 'Industrial estate'];
const FACT = ['Low rent', 'Footfall/customers', 'Skilled labour', 'Transport links'];
const SCORE = [[1, 5, 4, 3], [3, 4, 3, 4], [5, 1, 3, 5]];
const BIZ = { cafe: ['Coffee shop', [2, 5, 1, 1]], fact: ['Furniture factory', [4, 0, 3, 5]], call: ['Call centre', [4, 0, 4, 2]] };
M['bs-location'] = {
  title: 'Weighted scoring: choose a location', view: [600, 400], dur: 6,
  choose: [{ k: 'b', label: 'Business', opts: Object.entries(BIZ).map(([k, v]) => [k, v[0]]) }],
  sliders: [{ k: 'r', label: 'City-centre rent rise', min: 0, max: 100, step: 10, v: 0, unit: '%' }],
  draw: ({ v }) => {
    const w = BIZ[v.b][1], sc = SCORE.map((r, i) => r.map((x, j) => (i === 0 && j === 0 ? Math.max(0, x - Math.round(v.r / 50)) : x)));
    const tot = sc.map((r) => r.reduce((t, x, j) => t + x * w[j], 0)), best = tot.indexOf(Math.max(...tot));
    let s = box(20, 20, 560, 30, '#efeadf', '#d8d3c6', 4) + txt(32, 35, 'factor', 11, INK2, 'start', 700) + txt(200, 35, 'weight', 11, INK2, 'middle', 700) + SITES.map((n, i) => txt(310 + i * 110, 35, n, 11, i === best ? ACC : INK2, 'middle', 700)).join('');
    FACT.forEach((f, j) => { const y = 58 + j * 40; s += box(20, y, 560, 34, '#fff', '#e6e1d5', 4, 1) + txt(32, y + 17, f, 13, INK, 'start', 600) + txt(200, y + 17, '×' + w[j], 13, w[j] ? INK : INK3, 'middle', 700) + sc.map((r, i) => txt(310 + i * 110, y + 17, `${r[j]} → ${r[j] * w[j]}`, 12, w[j] ? INK : INK3, 'middle')).join(''); });
    s += box(20, 222, 560, 36, SOFT, ACC, 4) + txt(32, 240, 'weighted total', 13, INK, 'start', 700) + tot.map((t, i) => txt(310 + i * 110, 240, t, 16, i === best ? ACC : INK, 'middle', 800)).join('');
    s += path(`M${310 + best * 110 - 50} 18 h100 v242 h-100 Z`, ACC, 2.4);
    return s + panelCard(20, 280, 560, `best site for a ${BIZ[v.b][0].toLowerCase()}: ${SITES[best]}`, [v.b === 'cafe' ? 'a café relies on passing trade, so footfall carries the biggest weight' : v.b === 'fact' ? 'bulky goods: cheap land and transport links matter; footfall does not' : 'needs many workers and low rent; customers never visit'], { hi: -1, size: 12.5 }) + txt(300, 380, 'scores 1–5 for each site · weights reflect what this business needs', 11, INK3);
  },
};

const PLAN = [['Business idea', 'Mobile phone repairs while you wait, with a 90-day warranty', 'USP: 30-minute screen repairs'], ['Aims and objectives', 'Survive year 1; reach 15 repairs a day by month 6', 'SMART objectives'], ['Market research', 'Survey of 200 students: 64% have a cracked screen', 'size of market, competitors'], ['Marketing mix', '£59 screen repair; kiosk in the shopping centre; Instagram ads', 'the 4Ps for the target market'], ['Operations', 'Kiosk lease, 2 technicians, parts from a UK wholesaler', 'premises, staff, suppliers'], ['Finance', 'Start-up costs £18,000: £8,000 savings, £10,000 bank loan', 'cash-flow forecast, break-even, profit forecast'], ['Risks', 'A rival opening nearby; parts prices rising', 'what could go wrong, and the response']];
M['bs-plan'] = {
  title: 'Building a business plan', view: [600, 400],
  steps: PLAN.map(([l]) => ({ label: l, short: l.split(' ')[0], d: 3 })),
  draw: ({ step, p }) => {
    let s = box(20, 20, 220, 360, '#fff', '#d8d3c6', 8, 1.4) + txt(130, 42, 'BUSINESS PLAN', 12, INK2, 'middle', 800);
    PLAN.forEach(([l], i) => { const y = 60 + i * 44, done = i < step, cur = i === step; s += box(34, y, 192, 36, cur ? SOFT : '#fbfaf6', cur ? ACC : '#e6e1d5', 6, cur ? 2 : 1) + txt(46, y + 18, `${i + 1}. ${l}`, 12, cur ? ACC : done ? INK : INK3, 'start', cur ? 700 : 500) + (done ? txt(214, y + 18, '✓', 13, GOOD, 'middle', 700) : ''); });
    const [l, ex, k] = PLAN[step];
    s += panelCard(260, 40, 320, l, [k, '', 'example: phone repair kiosk'], { hi: 0, size: 12.5 }) + box(270, 150, 300, 70, '#fbfaf6', '#e6e1d5', 8, 1);
    const words = ex.split(' '), lines = []; let cur = '';
    words.forEach((w) => { if ((cur + ' ' + w).length > 40) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }); lines.push(cur);
    lines.forEach((ln, i) => (s += txt(282, 170 + i * 18, ln, 12, INK, 'start')));
    return s + txt(420, 260, 'who reads it?', 12, INK2, 'middle', 700) + txt(420, 282, step === 5 ? 'the bank checks the loan can be repaid' : 'the owner, the bank and investors', 12, INK) + txt(420, 330, 'a plan reduces risk but cannot remove it', 12, INK3) + fill(260, 360, 320 * ((step + p) / PLAN.length), 6, ACC, 3);
  },
};

// ───────── Marketing ─────────
M['bs-research'] = {
  title: 'Sample size and bias', view: [600, 400], dur: 6,
  choose: [{ k: 'm', label: 'Sampling', opts: [['rand', 'Random sample'], ['friends', 'Friends only']] }],
  sliders: [{ k: 'n', label: 'Sample size', min: 10, max: 400, step: 10, v: 50 }],
  draw: ({ v }) => {
    const pTrue = 0.38, p = v.m === 'rand' ? pTrue : 0.66, n = v.n;
    let yes = 0; const cells = [];
    for (let i = 0; i < n; i++) { const y = rnd(i * 3.7 + 11) < p; yes += y; cells.push(y); }
    const est = yes / n, moe = 1.96 * Math.sqrt(Math.max(est * (1 - est), 0.01) / n);
    let s = txt(20, 24, `${n} people asked: “Would you buy a £3 smoothie?”`, 12, INK2, 'start', 700);
    const cols = 20, r = n > 200 ? 4 : 5, gap = n > 200 ? 11.5 : 14;
    cells.forEach((y, i) => (s += dot(28 + (i % cols) * gap, 44 + Math.floor(i / cols) * gap, r, y ? ACC : '#d6d1c4')));
    const X = (q) => 330 + q * 250;
    s += txt(330, 40, 'estimate of the whole market', 12, INK2, 'start', 700) + line(X(0), 120, X(1), 120, INK3, 1.5);
    [0, 0.25, 0.5, 0.75, 1].forEach((q) => (s += line(X(q), 116, X(q), 124, INK3, 1.2) + txt(X(q), 136, Math.round(q * 100) + '%', 10, INK3)));
    s += fill(X(clamp(est - moe)), 108, X(clamp(est + moe)) - X(clamp(est - moe)), 24, SOFT, 4) + dot(X(est), 120, 7, ACC, '#fff') + line(X(pTrue), 92, X(pTrue), 148, INK, 2, '4 3') + txt(X(pTrue), 84, 'true 38%', 10.5, INK, 'middle', 700);
    const ok = Math.abs(est - pTrue) <= moe;
    return s + panelCard(330, 170, 250, 'result', [`${yes} of ${n} said yes = ${fx(est * 100, 1)}%`, `margin of error ±${fx(moe * 100, 1)}%`, v.m === 'rand' ? (ok ? 'close to the true value' : 'small samples vary a lot') : 'biased: friends are not typical', v.m === 'rand' ? 'bigger sample: smaller error' : 'a bigger sample does not fix bias'], { hi: 0, size: 12 });
  },
};

const PLC_STAGE = (t, ext) => (t < 0.1 ? 'Development' : t < 0.25 ? 'Introduction' : t < 0.5 ? 'Growth' : t < (ext ? 0.86 : 0.7) ? 'Maturity' : 'Decline');
const PLC_TIP = { Development: 'research, testing;costs, no sales', Introduction: 'heavy promotion;skimming or;penetration price', Growth: 'more outlets;rivals enter;profits rise', Maturity: 'competitive price;reminder adverts;extension strategy?', Decline: 'cut promotion;discount;or withdraw' };
M['bs-mix'] = {
  title: 'The product life cycle', view: [600, 400], dur: 14,
  choose: [{ k: 'e', label: 'Extension strategy', opts: [['none', 'None'], ['ext', 'New version at maturity']] }],
  draw: ({ v, u }) => {
    const ext = v.e === 'ext';
    const sales = (t) => { if (t < 0.1) return 0; let y = sm(0.1, 0.55, t); y += ext ? 0.28 * sm(0.66, 0.8, t) : 0; y *= 1 - 0.8 * sm(ext ? 0.86 : 0.7, 1.05, t); return y; };
    const profit = (t) => (t < 0.1 ? -0.12 * t / 0.1 : 0.85 * sales(t) - 0.12 - (ext ? 0.12 * sm(0.62, 0.7, t) * (1 - sm(0.7, 0.78, t)) : 0));
    const G = grid({ x0: 0, x1: 1, y0: -0.3, y1: 1.4, box: [40, 30, 380, 300] }, { step: 0.1, ystep: 0.1, noLabels: true });
    let s = G.s;
    const bounds = [0, 0.1, 0.25, 0.5, ext ? 0.86 : 0.7, 1], names = ['Dev', 'Intro', 'Growth', 'Maturity', 'Decline'];
    for (let i = 0; i < 5; i++) s += line(G.X(bounds[i + 1]), 30, G.X(bounds[i + 1]), 330, '#cfc9ba', 1, '3 3') + txt((G.X(bounds[i]) + G.X(bounds[i + 1])) / 2, 44, names[i], 10.5, INK2, 'middle', 700);
    s += G.fn(sales, ACC, 3, 0, u) + G.fn(sales, '#cfc9ba', 1.5, u, 1) + G.fn(profit, COL.orange, 2.4, 0, u) + txt(50, G.Y(0) - 8, '0', 10, INK3, 'start') + txt(410, 345, 'time', 11, INK2, 'end', 600);
    s += dot(G.X(u), G.Y(sales(u)), 6, ACC, '#fff') + txt(56, 66, 'sales', 11, ACC, 'start', 700) + txt(56, 82, 'profit', 11, COL.orange, 'start', 700);
    if (ext) s += txt(G.X(0.72), G.Y(1.32), 'new version', 10.5, INK, 'middle', 700) + path(`M${G.X(0.72)} ${G.Y(1.27)} L${G.X(0.73)} ${G.Y(1.1)}`, INK, 1.2);
    const st = PLC_STAGE(u, ext);
    return s + panelCard(436, 30, 150, 'stage', [st, '', ...PLC_TIP[st].split(';')], { hi: 0, size: 11.5 }) + txt(300, 372, 'profit is negative in development and introduction: launch costs exceed revenue', 11, INK3);
  },
};

M['bs-demand'] = {
  title: 'Demand, supply and the market price', view: [600, 400], dur: 6,
  choose: [{ k: 'e', label: 'Demand', opts: [['el', 'Price elastic'], ['in', 'Price inelastic']] }],
  sliders: [{ k: 'd', label: 'Demand shift (income, tastes)', min: -4, max: 4, step: 0.5, v: 0 }, { k: 's', label: 'Costs of production', min: -4, max: 4, step: 0.5, v: 0 }],
  draw: ({ v }) => {
    const b = v.e === 'el' ? 0.08 : 0.3, a = 10 + 50 * b, c = 4, dd = 0.12;
    const aD = a + v.d, cS = c + v.s, Q = Math.max(0, (aD - cS) / (b + dd)), P = cS + dd * Q, Q0 = (a - c) / (b + dd), P0 = c + dd * Q0;
    const G = grid({ x0: 0, x1: 100, y0: 0, y1: 26, box: [50, 20, 340, 320] }, { step: 10, ystep: 2, lab: 20, laby: 4, xl: 'quantity', yl: 'price £' });
    let s = G.s + G.fn((q) => a - b * q, '#cfc9ba', 1.6) + G.fn((q) => c + dd * q, '#cfc9ba', 1.6);
    s += G.fn((q) => aD - b * q, ACC, 3) + G.fn((q) => cS + dd * q, COL.orange, 3);
    s += G.seg([Q, 0], [Q, P], INK2, 1.4, '4 3') + G.seg([0, P], [Q, P], INK2, 1.4, '4 3') + G.pt([Q, P], INK, 6);
    const qD = Math.min(96, (aD - 1.5) / b), qS = Math.min(96, (24 - cS) / dd);
    s += G.lbl([clamp(qD, 4, 96), aD - b * clamp(qD, 4, 96)], 'D', 6, -10, ACC) + G.lbl([qS, cS + dd * qS], 'S', 6, -4, COL.orange);
    const dP = P - P0, dQ = Q - Q0;
    const trend = Math.abs(dP) < 0.05 && Math.abs(dQ) < 0.3 ? 'original equilibrium' : `price ${dP > 0 ? 'rises' : dP < 0 ? 'falls' : 'unchanged'}, quantity ${dQ > 0.3 ? 'rises' : dQ < -0.3 ? 'falls' : 'unchanged'}`;
    return s + panelCard(410, 30, 176, 'equilibrium', [`price £${fx(P, 2)}`, `quantity ${fx(Q, 1)}k`, `revenue £${fx(P * Q, 1)}k`, '', trend], { hi: 4, size: 12 }) + panelCard(410, 220, 176, v.e === 'el' ? 'elastic demand' : 'inelastic demand', v.e === 'el' ? ['flat curve: quantity', 'reacts strongly to price'] : ['steep curve: quantity', 'barely reacts to price'], { size: 11.5 });
  },
};

// ───────── Finance ─────────
M['bs-revenue'] = {
  title: 'Revenue, costs and profit', view: [600, 400], dur: 6,
  sliders: [{ k: 'p', label: 'Selling price', min: 5, max: 30, step: 1, v: 12, fmt: (x) => gbp(x) }, { k: 'q', label: 'Units sold', min: 0, max: 3000, step: 100, v: 2000 }, { k: 'vc', label: 'Variable cost per unit', min: 1, max: 20, step: 0.5, v: 5, fmt: (x) => gbp(x, 2) }, { k: 'fc', label: 'Fixed costs', min: 0, max: 30000, step: 1000, v: 8000, fmt: (x) => gbp(x) }],
  draw: ({ v }) => {
    const R = v.p * v.q, TVC = v.vc * v.q, TC = v.fc + TVC, pr = R - TC, mx = 90000, sc = 270 / mx, base = 320;
    const bar = (x, y0, h, col, lab) => fill(x, base - (y0 + h) * sc, 100, h * sc, col, 3) + (h * sc > 16 ? txt(x + 50, base - (y0 + h / 2) * sc, lab, 11, '#fff', 'middle', 700) : '');
    let s = line(30, base, 330, base, INK2, 1.5) + bar(50, 0, R, ACC, gbp(R)) + bar(190, 0, v.fc, '#6b7385', 'fixed ' + gbp(v.fc)) + bar(190, v.fc, TVC, '#a9b0bf', 'variable ' + gbp(TVC));
    s += txt(100, base + 16, 'revenue', 12, INK2) + txt(240, base + 16, 'total costs', 12, INK2) + txt(100, base - R * sc - 12, gbp(R), 13, INK, 'middle', 700) + txt(240, base - TC * sc - 12, gbp(TC), 13, INK, 'middle', 700);
    return s + panelCard(350, 30, 236, pr >= 0 ? 'profit' : 'loss', [`revenue = ${gbp(v.p)} × ${comma(v.q)} = ${gbp(R)}`, `variable = ${gbp(v.vc, 2)} × ${comma(v.q)} = ${gbp(TVC)}`, `total costs = ${gbp(v.fc)} + ${gbp(TVC)}`, `= ${gbp(TC)}`, `profit = ${gbp(pr)}`], { hi: 4, size: 11.5 }) + txt(468, 190, pr >= 0 ? 'profit' : 'loss', 26, pr >= 0 ? GOOD : BAD, 'middle', 800) + txt(468, 220, gbp(pr), 18, pr >= 0 ? GOOD : BAD, 'middle', 700) + txt(468, 260, v.q ? `fixed cost per unit ${gbp(v.fc / v.q, 2)}` : 'no units sold', 11.5, INK3);
  },
};

M['bs-breakeven'] = {
  title: 'Break-even chart', view: [600, 400], dur: 6,
  sliders: [{ k: 'p', label: 'Selling price', min: 4, max: 20, step: 0.5, v: 10, fmt: (x) => gbp(x, 2) }, { k: 'vc', label: 'Variable cost per unit', min: 1, max: 12, step: 0.5, v: 4, fmt: (x) => gbp(x, 2) }, { k: 'fc', label: 'Fixed costs', min: 1000, max: 12000, step: 500, v: 6000, fmt: (x) => gbp(x) }, { k: 'q', label: 'Planned output', min: 0, max: 2000, step: 50, v: 1500 }],
  draw: ({ v }) => {
    const qm = 2000, ym = Math.max(10, Math.ceil(Math.max(v.p * qm, v.fc + v.vc * qm) / 5000) * 5), cpu = v.p - v.vc, be = cpu > 0 ? v.fc / cpu : Infinity;
    const TR = (q) => (v.p * q) / 1000, TC = (q) => (v.fc + v.vc * q) / 1000;
    const G = grid({ x0: 0, x1: qm, y0: 0, y1: ym, box: [50, 20, 360, 320] }, { step: 250, lab: 500, ystep: ym > 20 ? 5 : 2.5, laby: ym > 20 ? 10 : 5, xl: 'output (units)', yl: '£000' });
    let s = G.s;
    if (be < qm) {
      s += G.polyg([[0, TC(0)], [be, TC(be)], [0, 0]], 'none', 'rgba(229,72,77,.16)', 0);
      const qe = Math.min(qm, (ym * 1000) / v.p);
      s += G.polyg([[be, TR(be)], [qe, TR(qe)], [qe, Math.min(ym, TC(qe))]], 'none', 'rgba(15,157,116,.18)', 0);
    } else s += G.polyg([[0, TC(0)], [qm, Math.min(ym, TC(qm))], [qm, Math.min(ym, TR(qm))], [0, 0]], 'none', 'rgba(229,72,77,.16)', 0);
    s += G.fn(() => v.fc / 1000, '#6b7385', 2, 0, qm) + G.fn(TC, COL.orange, 3) + G.fn(TR, ACC, 3);
    s += G.lbl([1900, v.fc / 1000], 'FC', -4, -10, '#6b7385', 'end');
    if (be < qm) s += G.seg([be, 0], [be, TR(be)], INK, 1.4, '4 3') + G.pt([be, TR(be)], INK, 6) + G.lbl([be, TR(be)], 'break-even', -10, -12, INK, 'end');
    s += G.seg([v.q, 0], [v.q, ym], COL.purple, 1.6, '2 3');
    if (be < v.q) s += path(`M${G.X(be)} ${G.Y(ym * 0.05)} H${G.X(v.q)}`, COL.purple, 2) + txt((G.X(be) + G.X(v.q)) / 2, G.Y(ym * 0.09), 'margin of safety', 10, COL.purple, 'middle', 700);
    const prof = v.p * v.q - (v.fc + v.vc * v.q);
    s += txt(430, 30, '— total revenue', 11, ACC, 'start', 700) + txt(430, 46, '— total costs', 11, COL.orange, 'start', 700) + txt(430, 62, '— fixed costs', 11, '#6b7385', 'start', 700);
    return s + panelCard(424, 84, 166, 'break-even', cpu > 0 ? [`contribution ${gbp(cpu, 2)}`, `${gbp(v.fc)} ÷ ${gbp(cpu, 2)}`, `= ${comma(Math.ceil(be - 1e-9))} units`, `margin of safety`, `${v.q - Math.ceil(be - 1e-9) >= 0 ? comma(v.q - Math.ceil(be - 1e-9)) : '−' + comma(Math.ceil(be - 1e-9) - v.q)} units`, `${prof >= 0 ? 'profit' : 'loss'} ${gbp(prof)}`] : ['price ≤ variable cost:', 'never breaks even'], { hi: 2, size: 11.5 });
  },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
M['bs-cashflow'] = {
  title: 'Cash-flow forecast', view: [600, 400], dur: 6,
  choose: [{ k: 'e', label: 'Event', opts: [['none', 'Steady trading'], ['van', 'Buy a £9,000 van in March'], ['late', 'Big customer pays 2 months late'], ['season', 'Summer peak']] }],
  sliders: [{ k: 'o', label: 'Opening balance (Jan)', min: -2000, max: 8000, step: 500, v: 1500, fmt: (x) => gbp(x) }, { k: 's', label: 'Monthly sales', min: 4000, max: 12000, step: 500, v: 7000, fmt: (x) => gbp(x) }],
  draw: ({ v }) => {
    const sales = MONTHS.map((m, i) => v.s * (v.e === 'season' ? [0.6, 0.6, 0.8, 1.1, 1.5, 1.8][i] : 1));
    const inflow = sales.map((x, i) => (v.e === 'late' ? (i === 1 ? x - 3000 : i === 3 ? x + 3000 : x) : x));
    const out = sales.map((x, i) => 4000 + 0.4 * x + (v.e === 'van' && i === 2 ? 9000 : 0));
    let bal = v.o; const rows = MONTHS.map((m, i) => { const op = bal, net = inflow[i] - out[i]; bal = op + net; return { op, net, cl: bal }; });
    const k = (n) => (n < 0 ? `(${comma(n)})` : comma(n));
    let s = box(20, 16, 560, 24, '#efeadf', '#d8d3c6', 4) + txt(30, 28, '£', 11, INK2, 'start', 700) + MONTHS.map((m, i) => txt(196 + i * 66, 28, m, 11, INK2, 'end', 700)).join('');
    const R = [['Cash inflows', inflow], ['Cash outflows', out], ['Net cash flow', rows.map((r) => r.net)], ['Opening balance', rows.map((r) => r.op)], ['Closing balance', rows.map((r) => r.cl)]];
    R.forEach(([l, vals], j) => { const y = 46 + j * 24, last = j === 4; s += (last ? fill(20, y - 2, 560, 24, SOFT, 4) : '') + txt(30, y + 10, l, 11.5, INK, 'start', last ? 700 : 500) + vals.map((x, i) => txt(196 + i * 66, y + 10, k(x), 11.5, x < 0 ? BAD : INK, 'end', last ? 700 : 500)).join(''); });
    const mx = Math.max(12000, ...rows.map((r) => Math.abs(r.cl))), zero = 270, sc = 90 / mx;
    s += line(20, zero, 580, zero, INK2, 1.2) + txt(26, 178, 'closing balance', 11, INK2, 'start', 700);
    rows.forEach((r, i) => { const h = r.cl * sc, x = 160 + i * 66; s += fill(x, h >= 0 ? zero - h : zero, 40, Math.abs(h), r.cl < 0 ? BAD : ACC, 3) + txt(x + 20, h >= 0 ? zero - h - 9 : zero - h + 11, k(r.cl), 10, r.cl < 0 ? BAD : INK, 'middle', 700); });
    const neg = rows.filter((r) => r.cl < 0).length, low = Math.min(...rows.map((r) => r.cl));
    return s + txt(300, 380, neg ? `overdrawn in ${neg} month${neg > 1 ? 's' : ''}: arrange an overdraft of at least ${gbp(-low)}` : 'the balance stays positive every month', 12, neg ? BAD : GOOD, 'middle', 700);
  },
};

const SRC = [['Owner\u2019s savings', 'internal · long', 'no interest; owner risks own money'], ['Retained profit', 'internal · long', 'free, but new firms have none'], ['Selling assets', 'internal · long', 'quick cash, but the asset is gone'], ['Overdraft', 'external · short', 'flexible; high interest; can be withdrawn'], ['Trade credit', 'external · short', 'pay suppliers in 30–90 days; free'], ['Bank loan', 'external · long', 'fixed repayments plus interest; keep control'], ['Share capital', 'external · long', 'never repaid; companies only; lose some control'], ['Venture capital', 'external · long', 'for risky growth firms; gives up a stake'], ['Crowdfunding', 'external · long', 'many small investors online; tests the market'], ['Government grant', 'external · long', 'no repayment; strict conditions']];
const SCN = [['Sole trader opening a café (£15,000)', [2, 0, 0, 1, 1, 2, 0, 0, 1, 1]], ['Shop short of cash for 2 winter months', [1, 1, 0, 2, 2, 0, 0, 0, 0, 0]], ['PLC building a £50m factory', [0, 2, 1, 0, 0, 2, 2, 0, 0, 1]], ['Tech start-up (Ltd), high risk, £500,000', [1, 0, 0, 0, 0, 1, 1, 2, 2, 1]]];
M['bs-finance'] = {
  title: 'Choosing a source of finance · click a source', view: [600, 400], dur: 6,
  choose: [{ k: 'c', label: 'Situation', opts: SCN.map((x, i) => [i, `Situation ${i + 1}`]) }],
  init: (S) => { S.st.sel = 5; }, act: (S, a) => { S.st.sel = +a; }, acts: SRC.map((x, i) => String(i)),
  draw: (S) => {
    const [d, fit] = SCN[S.v.c], sel = S.st.sel ?? 5;
    let s = box(20, 14, 560, 34, '#1c2333', '#1c2333', 8) + txt(300, 31, d, 13, '#fff', 'middle', 700);
    SRC.forEach(([n], i) => { const x = 20 + (i % 5) * 113, y = 62 + Math.floor(i / 5) * 62, f = fit[i], on = i === sel; s += `<g data-act="${i}" style="cursor:pointer">` + box(x, y, 105, 52, f === 2 ? SOFT : '#fff', on ? INK : f === 2 ? ACC : f === 1 ? '#c9c4b6' : '#e6e1d5', 8, on ? 2.6 : 1.4) + txt(x + 52, y + 19, n.length > 15 ? n.split(' ')[0] : n, 11, f ? INK : INK3, 'middle', 700) + (n.length > 15 ? txt(x + 52, y + 19, '', 1) : '') + txt(x + 52, y + 37, f === 2 ? 'good fit' : f === 1 ? 'possible' : 'unsuitable', 10, f === 2 ? ACC : f === 1 ? INK2 : INK3, 'middle', 600) + '</g>'; });
    const [n, t, why] = SRC[sel], f = fit[sel];
    return s + panelCard(20, 200, 560, n, [t, why, `for this situation: ${['unsuitable', 'possible', 'a good fit'][f]}`], { hi: 2, size: 13 }) + txt(300, 330, 'match the source to the amount, the time needed, the cost and who keeps control', 11.5, INK3);
  },
};

M['bs-accounts'] = {
  title: 'Income statement waterfall', view: [600, 400], dur: 6,
  sliders: [{ k: 'r', label: 'Revenue', min: 100, max: 1000, step: 20, v: 400, fmt: (x) => '£' + x + 'k' }, { k: 'c', label: 'Cost of sales', min: 20, max: 85, step: 1, v: 60, unit: '% of revenue' }, { k: 'e', label: 'Other operating expenses', min: 0, max: 400, step: 10, v: 100, fmt: (x) => '£' + x + 'k' }, { k: 'i', label: 'Interest', min: 0, max: 60, step: 5, v: 10, fmt: (x) => '£' + x + 'k' }],
  draw: ({ v }) => {
    const R = v.r, CoS = (R * v.c) / 100, GP = R - CoS, OP = GP - v.e, NP = OP - v.i, sc = 250 / 1000, base = 300;
    const Y = (x) => base - x * sc, W = 62;
    const col = (i, a, b, c, lab, val) => { const top = Math.max(a, b), bot = Math.min(a, b); return fill(40 + i * 90, Y(top), W, Math.max(1, (top - bot) * sc), c, 3) + txt(71 + i * 90, Y(top) - 10, val, 11.5, INK, 'middle', 700) + txt(71 + i * 90, base + 30, lab, 10.5, INK2); };
    let s = line(30, Y(0), 580, Y(0), INK2, 1.5);
    s += col(0, 0, R, ACC, 'revenue', `£${fx(R, 0)}k`) + col(1, R, GP, '#c9c4b6', '− cost of sales', `−£${fx(CoS, 0)}k`) + col(2, 0, GP, '#1c2333', 'gross profit', `£${fx(GP, 0)}k`) + col(3, GP, OP, '#c9c4b6', '− expenses', `−£${fx(v.e, 0)}k`) + col(4, 0, OP, OP >= 0 ? '#1c2333' : BAD, 'operating profit', `£${fx(OP, 0)}k`) + col(5, OP, NP, '#c9c4b6', '− interest', `−£${fx(v.i, 0)}k`);
    s += txt(530, base - 20, '', 1);
    const gpm = (GP / R) * 100, npm = (NP / R) * 100;
    return s + panelCard(300, 20, 286, 'margins', [`net profit £${fx(NP, 0)}k`, `GPM = ${fx(GP, 0)} ÷ ${fx(R, 0)} × 100 = ${fx(gpm, 1)}%`, `NPM = ${fx(NP, 0)} ÷ ${fx(R, 0)} × 100 = ${fx(npm, 1)}%`], { hi: 0, size: 12 }) + txt(300, 380, NP < 0 ? 'a net loss: expenses and interest exceed gross profit' : 'each £1 of sales leaves ' + fx(npm, 1) + 'p of net profit', 12, NP < 0 ? BAD : INK2, 'middle', 600);
  },
};

// ───────── People ─────────
M['bs-structure'] = {
  title: 'Span of control and levels of hierarchy', view: [600, 420], dur: 6,
  sliders: [{ k: 'n', label: 'Operatives (staff at the bottom)', min: 8, max: 400, step: 4, v: 64 }, { k: 'w', label: 'Span of control', min: 2, max: 12, step: 1, v: 4 }],
  draw: ({ v }) => {
    const lv = [v.n]; while (lv[lv.length - 1] > 1) lv.push(Math.ceil(lv[lv.length - 1] / v.w));
    lv.reverse();
    const H = Math.min(40, 300 / lv.length);
    let s = '';
    lv.forEach((c, i) => { const y = 24 + i * H, shown = Math.min(c, 24), bw = Math.min(18, 380 / shown - 3), tot = shown * (bw + 3), x0 = 220 - tot / 2; for (let j = 0; j < shown; j++) s += fill(x0 + j * (bw + 3), y, bw, H * 0.6, i === lv.length - 1 ? '#c9c4b6' : i === 0 ? '#1c2333' : ACC, 2); s += txt(430, y + H * 0.3, `${c} ${i === 0 ? 'director' : i === lv.length - 1 ? 'operatives' : 'managers'}${c > 24 ? ' (24 shown)' : ''}`, 11, INK2, 'start'); });
    const mg = lv.slice(0, -1).reduce((a, b) => a + b, 0), L = lv.length - 1;
    return s + panelCard(20, 24 + lv.length * H + 10, 560, L >= 5 ? 'tall structure' : L <= 2 ? 'flat structure' : 'medium structure', [`${L} level${L > 1 ? 's' : ''} above the operatives · ${mg} manager${mg > 1 ? 's' : ''} in total`, L >= 5 ? 'slow communication and high management costs, but close supervision' : L <= 2 ? 'fast communication and low costs, but each manager is stretched' : 'a balance of supervision and speed'], { hi: 0, size: 12 });
  },
};

const REC = [['Identify the vacancy', 'a technician leaves; the business is growing'], ['Job analysis', 'what will the new person actually do?'], ['Job description', 'title, duties, pay, hours, who they report to'], ['Person specification', 'qualifications, skills, experience, qualities'], ['Advertise', ''], ['Shortlist', 'compare CVs/applications with the person spec'], ['Interview and test', 'interviews, practical tests, references'], ['Appoint and induct', 'contract issued; induction training']];
M['bs-recruitment'] = {
  title: 'The recruitment process', view: [600, 400],
  choose: [{ k: 'm', label: 'Recruit', opts: [['int', 'Internally'], ['ext', 'Externally']] }],
  steps: REC.map(([l]) => ({ label: l, short: l.split(' ')[0], d: 2.5 })),
  draw: ({ step, v }) => {
    let s = '';
    REC.forEach(([l], i) => { const x = 30 + (i % 4) * 140, y = 24 + Math.floor(i / 4) * 70, cur = i === step; s += box(x, y, 124, 50, cur ? SOFT : i < step ? '#fff' : '#fbfaf6', cur ? ACC : i < step ? INK3 : '#e6e1d5', 8, cur ? 2.4 : 1.2) + txt(x + 62, y + 18, i + 1, 11, cur ? ACC : INK3, 'middle', 700) + txt(x + 62, y + 34, l, 11, cur ? ACC : i < step ? INK : INK3, 'middle', 700) + (i % 4 < 3 ? path(`M${x + 126} ${y + 25} h10`, INK3, 1.5) : ''); });
    const int = v.m === 'int', d = step === 4 ? (int ? 'staff noticeboard, intranet, email' : 'job websites, social media, agencies, local press') : REC[step][1];
    s += panelCard(30, 180, 540, REC[step][0], [d], { hi: 0, size: 13 });
    return s + panelCard(30, 262, 540, int ? 'internal recruitment' : 'external recruitment', int ? ['+ cheaper, quicker; the person knows the business; motivates staff', '− no new ideas; a smaller pool; leaves another vacancy'] : ['+ wider choice of candidates; brings new ideas and skills', '− costly and slow; needs a longer induction'], { size: 12 });
  },
};

const MAS = [['Self-actualisation', 'challenging projects, chance to lead'], ['Esteem', 'praise, job titles, promotion'], ['Social', 'team working, staff events'], ['Safety', 'permanent contract, safe workplace'], ['Physiological', 'a wage that pays for food and rent']];
const HZ = [['h', 'Pay'], ['h', 'Working conditions'], ['h', 'Supervision'], ['h', 'Company policy'], ['m', 'Achievement'], ['m', 'Recognition'], ['m', 'Responsibility'], ['m', 'Interesting work']];
M['bs-motivation'] = {
  title: 'Motivation theories · click to explore', view: [600, 400], dur: 8,
  choose: [{ k: 't', label: 'Theory', opts: [['mas', 'Maslow'], ['her', 'Herzberg'], ['tay', 'Taylor']] }],
  init: (S) => { S.st.m = 2; S.st.h = {}; },
  act: (S, a) => { if (a[0] === 'm') S.st.m = +a.slice(1); else { S.st.h ||= {}; S.st.h[a] = !S.st.h[a]; } }, acts: [...MAS.map((x, i) => 'm' + i), ...HZ.map((x, i) => 'h' + i)],
  draw: (S) => {
    const t = S.v.t; let s = '';
    if (t === 'mas') {
      const sel = S.st.m ?? 2;
      MAS.forEach(([n], i) => { const y = 30 + i * 62, w = 110 + i * 70, x = 200 - w / 2, on = i === sel; s += `<g data-act="m${i}" style="cursor:pointer">` + path(`M${x + 18} ${y} H${x + w - 18} L${x + w + 0} ${y + 56} H${x} Z`, on ? ACC : INK3, on ? 2.4 : 1.4, on ? SOFT : '#fff') + txt(200, y + 28, n, 12, on ? ACC : INK, 'middle', 700) + '</g>'; });
      const [n, ex] = MAS[sel];
      return s + panelCard(380, 40, 206, n, ['at work:', ...ex.split(', ')], { hi: -1, size: 12 }) + txt(480, 260, 'needs are met from the bottom up;', 11, INK3) + txt(480, 278, 'a satisfied need no longer motivates', 11, INK3);
    }
    if (t === 'her') {
      const on = S.st.h || {}; let sat = 0, dis = 0;
      HZ.forEach(([k], i) => { if (k === 'h' && !on['h' + i]) dis++; if (k === 'm' && on['h' + i]) sat++; });
      s += txt(150, 26, 'hygiene factors', 12, INK2, 'middle', 700) + txt(450, 26, 'motivators', 12, INK2, 'middle', 700);
      HZ.forEach(([k, n], i) => { const j = k === 'h' ? i : i - 4, x = k === 'h' ? 50 : 350, y = 40 + j * 44, o = !!on['h' + i]; s += `<g data-act="h${i}" style="cursor:pointer">` + box(x, y, 200, 36, o ? SOFT : '#fff', o ? ACC : '#c9c4b6', 8, o ? 2 : 1.4) + txt(x + 14, y + 18, (o ? '✓ ' : '○ ') + n, 12.5, o ? ACC : INK, 'start', 600) + '</g>'; });
      const X = (q) => 300 + q * 50;
      s += line(X(-4), 260, X(4), 260, INK3, 2) + txt(X(-4), 280, 'dissatisfied', 11, BAD, 'start', 600) + txt(X(0), 280, 'neutral', 11, INK2) + txt(X(4), 280, 'motivated', 11, GOOD, 'end', 600);
      const score = sat - dis; s += dot(X(score), 260, 9, score > 0 ? GOOD : score < 0 ? BAD : INK2, '#fff');
      return s + txt(300, 320, dis ? `${dis} hygiene factor${dis > 1 ? 's' : ''} poor: workers are dissatisfied` : 'all hygiene factors fixed: no dissatisfaction, but not motivated by them', 12, INK, 'middle', 600) + txt(300, 342, sat ? `${sat} motivator${sat > 1 ? 's' : ''} present: genuine motivation` : 'only motivators (enrichment) create real motivation', 12, INK2);
    }
    const units = Math.round(40 + 80 * S.u), rate = 0.75, pay = units * rate, faults = Math.max(0, units - 70) * 0.12;
    const G = grid({ x0: 0, x1: 130, y0: 0, y1: 100, box: [40, 30, 320, 300] }, { step: 10, ystep: 10, lab: 20, laby: 20, xl: 'units per day', yl: '£ per day' });
    s += G.s + G.fn((q) => q * rate, ACC, 3) + G.pt([units, pay], ACC, 6);
    return s + panelCard(380, 30, 206, 'Taylor: piece rate', [`${units} units × £0.75`, `= ${gbp(pay, 2)} per day`, `faulty items: about ${fx(faults, 1)}`, '', 'money motivates output;', 'quality can suffer'], { hi: 1, size: 12 }) + txt(480, 260, 'workers treated like machines:', 11, INK3) + txt(480, 278, 'simple, measured tasks', 11, INK3);
  },
};

// ───────── Operations ─────────
M['bs-production'] = {
  title: 'Stock control chart', view: [600, 400], dur: 6,
  sliders: [{ k: 'u', label: 'Usage per week', min: 50, max: 300, step: 10, v: 200 }, { k: 'l', label: 'Lead time', min: 0.5, max: 4, step: 0.5, v: 2, unit: ' weeks' }, { k: 'b', label: 'Buffer stock', min: 0, max: 600, step: 50, v: 300 }, { k: 'r', label: 'Reorder level', min: 200, max: 1500, step: 50, v: 700 }],
  draw: ({ v }) => {
    const MAX = 1600, rq = MAX - v.b, wk = 20, dt = 0.05; let st = MAX, pend = []; const pts = [[0, st]], orders = [];
    let out = 0;
    for (let t = dt; t <= wk + 1e-9; t += dt) { st -= v.u * dt; pend = pend.filter((o) => { if (t >= o) { st += rq; return false; } return true; }); if (st <= v.r && !pend.length) { pend.push(t + v.l); orders.push([t, st]); } if (st < 0) out += dt; pts.push([t, st]); }
    const lo = Math.min(0, ...pts.map((p) => p[1])), hi = Math.max(MAX, ...pts.map((p) => p[1]));
    const G = grid({ x0: 0, x1: wk, y0: Math.floor(lo / 200) * 200, y1: Math.ceil(hi / 200) * 200 + 200, box: [50, 20, 380, 320] }, { step: 1, lab: 4, ystep: 200, laby: 400, xl: 'weeks', yl: 'units' });
    let s = G.s;
    s += G.seg([0, MAX], [wk, MAX], INK3, 1.4, '5 4') + G.seg([0, v.r], [wk, v.r], COL.orange, 1.8, '6 4') + G.seg([0, v.b], [wk, v.b], BAD, 1.6, '3 3');
    s += path('M' + pts.map((p) => `${G.X(p[0]).toFixed(1)} ${G.Y(p[1]).toFixed(1)}`).join('L'), ACC, 2.6);
    orders.slice(0, 8).forEach(([t, q]) => (s += dot(G.X(t), G.Y(q), 4, COL.orange, '#fff')));
    s += G.lbl([wk, MAX], 'maximum', -4, -8, INK3, 'end') + G.lbl([wk, v.r], 'reorder level', -4, -8, COL.orange, 'end') + G.lbl([wk, v.b], 'buffer', -4, 14, BAD, 'end');
    const ideal = v.b + v.u * v.l, minSt = Math.min(...pts.slice(40).map((p) => p[1]));
    return s + panelCard(444, 20, 146, 'check', [`ideal reorder level`, `${v.b} + ${v.u} × ${v.l}`, `= ${comma(ideal)} units`, `reorder qty ${comma(rq)}`, `lowest stock ${comma(minSt)}`, out > 0 ? 'STOCK-OUT!' : minSt < v.b ? 'buffer used' : 'safe'], { hi: 2, size: 11.5 }) + txt(517, 196, out > 0 ? 'orders arrive too late' : '', 11, BAD, 'middle', 700);
  },
};

M['bs-quality'] = {
  title: 'Quality control vs quality assurance', view: [600, 400], dur: 10,
  choose: [{ k: 'm', label: 'Approach', opts: [['qc', 'Quality control (end)'], ['qa', 'Quality assurance (every stage)']] }],
  sliders: [{ k: 'p', label: 'Fault rate at each stage', min: 1, max: 20, step: 1, v: 8, unit: '%' }],
  draw: ({ v, u }) => {
    const p = v.p / 100, qa = v.m === 'qa', stages = ['Cut', 'Assemble', 'Finish'], X = [120, 280, 440];
    let s = line(30, 150, 560, 150, '#cfc9ba', 26) + stages.map((n, i) => box(X[i] - 40, 88, 80, 34, '#fff', INK, 6) + txt(X[i], 105, n, 12, INK, 'middle', 700) + (qa ? txt(X[i] + 52, 105, '✓ check', 10, ACC, 'middle', 700) : '')).join('') + box(510, 88, 70, 34, qa ? '#fff' : SOFT, qa ? '#c9c4b6' : ACC, 6) + txt(545, 105, 'inspect', 11, qa ? INK3 : ACC, 'middle', 700);
    for (let i = 0; i < 9; i++) {
      const pos = ((u * 3 + i / 9) % 1) * 560 + 20, item = Math.floor(u * 3 + i / 9) * 9 + i;
      const fs = [0, 1, 2].findIndex((k) => rnd(item * 3 + k + 0.5) < p), faultAt = fs < 0 ? null : X[fs];
      const bad = faultAt !== null && pos > faultAt, gone = bad && (qa ? pos > faultAt + 50 : pos > 545);
      if (!gone) s += fill(pos - 10, 140, 20, 20, bad ? BAD : ACC, 4);
      else s += fill(pos - 10, qa ? 190 : 190, 20, 20, '#c9c4b6', 4);
    }
    const valLost = qa ? [1, 2, 3].reduce((t, k, i) => t + p * Math.pow(1 - p, i) * k, 0) * 10 : (1 - Math.pow(1 - p, 3)) * 30;
    const rej = (1 - Math.pow(1 - p, 3)) * 100;
    s += txt(300, 222, 'rejected items', 11, INK3);
    return s + panelCard(30, 250, 540, qa ? 'quality assurance' : 'quality control', [`about ${fx(rej, 1)} in every 100 items have a fault`, `wasted work per 100 items: about ${gbp(valLost * 100)} (each stage adds £10)`, qa ? 'faults caught at the stage they happen, so less work is wasted' : 'faults found only at the end, after all three stages of work'], { hi: 1, size: 12.5 });
  },
};

// ───────── External ─────────
const PHASE = { boom: ['Boom', 0.25, 1.15], down: ['Recession', 0.5, 0.85], slump: ['Slump', 0.75, 0.75], rec: ['Recovery', 0.95, 0.95] };
M['bs-external'] = {
  title: 'Interest rates, exchange rates and the cycle', view: [600, 400], dur: 6,
  choose: [{ k: 'c', label: 'Economy', opts: Object.entries(PHASE).map(([k, v]) => [k, v[0]]) }],
  sliders: [{ k: 'i', label: 'Interest rate', min: 0.5, max: 10, step: 0.25, v: 4, unit: '%' }, { k: 'x', label: 'Exchange rate (US dollars per £1)', min: 1, max: 1.6, step: 0.05, v: 1.25 }],
  draw: ({ v }) => {
    const usd = 400 * v.x, imp = 120 / v.x, intr = 200000 * v.i / 100, base = { usd: 500, imp: 96, intr: 8000 };
    const arrow2 = (a, b) => (Math.abs(a - b) < 1e-6 ? '' : a > b ? ' ▲' : ' ▼');
    const [ph, px, dem] = PHASE[v.c];
    const demand = dem * (1 - (v.i - 4) * 0.025);
    let s = txt(20, 24, 'a UK bike maker: sells £400 bikes in the USA, imports 120-dollar parts, has a £200,000 loan', 11.5, INK2, 'start', 600);
    s += panelCard(20, 40, 180, 'US price of a bike', [`£400 × ${fx(v.x, 2)}`, `= ${fx(usd, 0)} dollars${arrow2(usd, base.usd)}`, v.x > 1.25 ? 'strong £: exports dearer' : v.x < 1.25 ? 'weak £: exports cheaper' : 'baseline'], { hi: 1, size: 12 });
    s += panelCard(210, 40, 180, 'cost of imported parts', [`120 ÷ ${fx(v.x, 2)}`, `= ${gbp(imp, 2)}${arrow2(imp, base.imp)}`, v.x > 1.25 ? 'strong £: imports cheaper' : v.x < 1.25 ? 'weak £: imports dearer' : 'baseline'], { hi: 1, size: 12 });
    s += panelCard(400, 40, 180, 'yearly loan interest', [`£200,000 × ${fx(v.i, 2)}%`, `= ${gbp(intr)}${arrow2(intr, base.intr)}`, v.i > 4 ? 'costs up, profit down' : v.i < 4 ? 'cheaper borrowing' : 'baseline'], { hi: 1, size: 12 });
    const G = { X: (t) => 40 + t * 330, Y: (y) => 300 - y * 60 };
    let d = ''; for (let k = 0; k <= 60; k++) { const t = k / 60, y = Math.sin(t * Math.PI * 2) * 0.8 + t * 0.6; d += (k ? 'L' : 'M') + G.X(t).toFixed(1) + ' ' + G.Y(y).toFixed(1); }
    const yP = Math.sin(px * Math.PI * 2) * 0.8 + px * 0.6;
    s += txt(40, 180, 'the business cycle (GDP over time)', 11.5, INK2, 'start', 700) + path(d, INK3, 2.2) + dot(G.X(px), G.Y(yP), 7, ACC, '#fff') + txt(G.X(px), G.Y(yP) - 16, ph, 11.5, ACC, 'middle', 700);
    return s + panelCard(400, 190, 180, 'consumer demand', [`index ${fx(demand * 100, 0)}`, ph === 'Boom' ? 'spending high' : ph === 'Recovery' ? 'spending rising' : 'spending falls', v.i > 4 ? 'high rates cut spending' : v.i < 4 ? 'low rates boost spending' : 'rates at 4%'], { hi: 0, size: 12 }) + txt(300, 385, 'SPICED: strong pound, imports cheaper, exports dearer', 11.5, INK3);
  },
};

M['bs-globalisation'] = {
  title: 'Ethics as a trade-off: an ethical T-shirt', view: [600, 400], dur: 6,
  sliders: [{ k: 'f', label: 'Fair-trade cotton', min: 0, max: 100, step: 10, v: 0, unit: '%' }, { k: 'g', label: 'Recycled packaging', min: 0, max: 100, step: 10, v: 0, unit: '%' }, { k: 'p', label: 'Selling price', min: 10, max: 24, step: 0.5, v: 15, fmt: (x) => gbp(x, 2) }],
  draw: ({ v }) => {
    const f = v.f / 100, g = v.g / 100, cost = 6 + 1.5 * f + 0.3 * g, eth = 0.7 * f + 0.3 * g;
    const Qm = 7000 * clamp(1 - (v.p - 12) / 10), Qe = 3000 * (0.3 + 0.7 * eth) * clamp(1 - (v.p - 12) / (10 + 10 * eth)), Q = Qm + Qe, prof = (v.p - cost) * Q - 30000;
    let s = txt(20, 26, 'cost per T-shirt', 12, INK2, 'start', 700) + fill(20, 36, 260 * 6 / 9, 26, '#c9c4b6', 4) + fill(20 + 260 * 6 / 9, 36, 260 * (cost - 6) / 9, 26, COL.orange, 4) + txt(290, 49, gbp(cost, 2), 13, INK, 'start', 700);
    s += txt(20, 90, 'reputation (ethical score)', 12, INK2, 'start', 700) + box(20, 100, 260, 26, '#fff', '#d8d3c6', 13, 1) + fill(20, 100, 260 * eth, 26, GOOD, 13) + txt(290, 113, Math.round(eth * 100) + '/100', 13, INK, 'start', 700);
    const sc = 200 / 10000;
    s += txt(20, 160, 'sales per year', 12, INK2, 'start', 700) + fill(20, 172, Qm * sc * 1.3, 26, ACC, 4) + fill(20 + Qm * sc * 1.3, 172, Qe * sc * 1.3, 26, GOOD, 4) + txt(30 + Q * sc * 1.3, 185, comma(Q), 13, INK, 'start', 700);
    s += txt(20, 216, 'mainstream buyers', 10.5, ACC, 'start', 600) + txt(140, 216, 'ethical buyers', 10.5, GOOD, 'start', 600);
    return s + panelCard(360, 30, 226, 'profit', [`(${gbp(v.p, 2)} − ${gbp(cost, 2)}) × ${comma(Q)}`, `− £30,000 fixed costs`, `= ${gbp(prof)}`], { hi: 2, size: 12 }) + panelCard(20, 250, 566, 'the trade-off', ['ethical sourcing raises costs and cuts the margin on every T-shirt,', 'but it attracts ethical buyers who will pay more and protects the brand', 'try: 100% fair trade with a higher price, against 0% at a low price'], { size: 12 });
  },
};

export default M;
