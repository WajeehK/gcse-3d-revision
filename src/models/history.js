// History interactive models: timelines, maps (Natural Earth coastlines), charts and a source explorer
import { clamp, lerp, sm, fx, part, fill, dot, txt, line, path, ACC, INK, INK2, INK3, SOFT, COL, panelCard, grid } from './lib.js';
import GEO from './geo-maps.js';
import { explorer } from './textx.js';
const M = {};
const box = (x, y, w, h, fillc = '#fff', stroke = 'var(--ink)', rx = 6, sw = 1.6) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" rx="${rx}" fill="${fillc}" stroke="${stroke}" stroke-width="${sw}"/>`;
const wrap = (s, n) => { const out = []; let cur = ''; String(s).split(' ').forEach((w) => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); out.push(cur); return out; };
const BAD = '#e5484d';

/** Timeline factory. ev: [year(decimal), date label, short title, detail, cat?]. */
function timeline({ title, ev, from, to, cats, tick = 10 }) {
  return {
    title, view: [600, 400], static: true,
    choose: cats ? [{ k: 'c', label: 'Show', opts: [['all', 'All'], ...Object.entries(cats).map(([k, [l]]) => [k, l])] }] : undefined,
    init: (S) => { S.st.sel = 0; }, act: (S, a) => { S.st.sel = +a; }, acts: ev.map((e, i) => String(i)),
    draw: (S) => {
      const X = (y) => 40 + ((y - from) / (to - from)) * 520, AY = 170, sel = S.st.sel ?? 0, f = S.v.c || 'all';
      let s = line(30, AY, 570, AY, INK, 2.4);
      for (let y = Math.ceil(from / tick) * tick; y <= to; y += tick) s += line(X(y), AY - 5, X(y), AY + 5, INK, 1.4) + txt(X(y), AY + 18, y, 10.5, INK3);
      const lvl = [-36, 36, -72, 72, -108, 108, -144, 126], used = lvl.map(() => []);
      ev.forEach(([y, , t, , c], i) => {
        const on = i === sel, dim = f !== 'all' && c !== f, col = cats && c ? cats[c][1] : ACC, x = X(y);
        const lw = Math.min(t.length, 22) * 6.2 + 14, l0 = clamp(x - lw / 2, 22, 578 - lw); let li = lvl.findIndex((_, j) => used[j].every(([a, b]) => l0 > b + 4 || l0 + lw < a - 4)); if (li < 0) li = i % lvl.length; used[li].push([l0, l0 + lw]); const dy = lvl[li];
        s += `<g data-act="${i}" style="cursor:pointer;opacity:${dim ? 0.25 : 1}">` + line(x, AY, x, AY + dy + (dy < 0 ? 10 : -10), col, on ? 2 : 1.2) + dot(x, AY, on ? 7 : 5, col, '#fff');
        const lab = t.length > 22 ? t.slice(0, 21) + '…' : t, w = lab.length * 6.2 + 14, bx = clamp(x - w / 2, 22, 578 - w);
        s += box(bx, AY + dy - 11, w, 22, on ? col : '#fff', col, 11, 1.4) + txt(bx + w / 2, AY + dy, lab, 10.5, on ? '#fff' : INK, 'middle', 600) + '</g>';
      });
      const [, d, t, det, c] = ev[sel], col = cats && c ? cats[c][1] : ACC;
      return s + box(20, 316, 560, 76, '#fff', col, 10, 1.6) + txt(34, 334, `${d} · ${t}`, 13, col, 'start', 700) + wrap(det, 92).slice(0, 3).map((l, i) => txt(34, 354 + i * 16, l, 11.5, INK, 'start')).join('') + (cats ? '' : '');
    },
  };
}

/** Map helper: draw coastlines for region key in box [x,y,w] and return projector. */
function map(key, x, y, w, crop, win) {
  const g = GEO[key], L = win ? win.lon : g.lon, A = win ? win.lat : g.lat;
  const fa = (L[0] - g.lon[0]) / (g.lon[1] - g.lon[0]), fb = (L[1] - g.lon[0]) / (g.lon[1] - g.lon[0]), ft = (g.lat[1] - A[1]) / (g.lat[1] - g.lat[0]), fbm = (g.lat[1] - A[0]) / (g.lat[1] - g.lat[0]);
  const k = w / ((fb - fa) * g.w), h = (fbm - ft) * g.h * k, ox = x - fa * g.w * k, oy = y - ft * g.h * k;
  const P = (lon, lat) => [ox + ((lon - g.lon[0]) / (g.lon[1] - g.lon[0])) * g.w * k, oy + ((g.lat[1] - lat) / (g.lat[1] - g.lat[0])) * g.h * k];
  const id = 'm' + key + (win ? 'w' : ''), H = crop ? Math.min(crop, h) : h;
  const s = `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${H.toFixed(1)}" rx="6"/></clipPath><g clip-path="url(#${id})">` + fill(x, y, w, H, '#dfe9f2', 6) + `<path d="${g.d}" transform="translate(${ox.toFixed(1)} ${oy.toFixed(1)}) scale(${k.toFixed(4)})" fill="#efe9da" stroke="#b9ad8f" stroke-width="${(1.1 / k).toFixed(2)}" stroke-linejoin="round"/></g>` + box(x, y, w, H, 'none', '#c9c4b6', 6, 1);
  return { s, P, h: H };
}
const place = (p, n, c = INK, dx = 7, dy = -7, a = 'start', r = 4) => dot(p[0], p[1], r, c, '#fff') + (n ? txt(p[0] + dx, p[1] + dy, n, 10.5, INK, a, 700) : '');
const route = (pts, c, w = 2.4, dash = '') => path('M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), c, w, 'none', dash ? `stroke-dasharray="${dash}"` : '');
const partial = (pts, q) => { if (q <= 0) return [pts[0]]; const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } let d = q * L; const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { if (d >= seg[i - 1]) { out.push(pts[i]); d -= seg[i - 1]; } else { const t = d / seg[i - 1]; out.push([lerp(pts[i - 1][0], pts[i][0], t), lerp(pts[i - 1][1], pts[i][1], t)]); break; } } return out; };

// ───────── Medicine ─────────
const HUM = [['blood', 'Blood', 'hot and wet', 'spring', 'fever, flushed skin', 'bloodletting; cooling foods (cucumber)', '#c2417f'], ['phlegm', 'Phlegm', 'cold and wet', 'winter', 'cold, runny nose, cough', 'warm, dry treatments (pepper)', '#2f5bff'], ['yellow', 'Yellow bile', 'hot and dry', 'summer', 'fever, vomiting', 'purging; cool, moist foods', '#f2b705'], ['black', 'Black bile', 'cold and dry', 'autumn', 'melancholy, depression', 'purging; warm, moist foods', '#3a3a3a']];
M['hi-med-medieval'] = {
  title: 'The four humours · click a humour to put it out of balance', view: [600, 400], static: true,
  init: (S) => { S.st.h = -1; }, act: (S, a) => { S.st.h = +a === S.st.h ? -1 : +a; }, acts: ['0', '1', '2', '3'],
  draw: (S) => {
    const h = S.st.h ?? -1, cx = 170, cy = 200, R = 120;
    let s = '';
    HUM.forEach(([, n, q, se, , , c], i) => {
      const a0 = (i / 4) * Math.PI * 2 - Math.PI / 2, a1 = a0 + Math.PI / 2, r = h === i ? R + 18 : h >= 0 ? R - 10 : R;
      const d = `M${cx} ${cy} L${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)} A ${r} ${r} 0 0 1 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)} Z`, am = a0 + Math.PI / 4;
      s += `<g data-act="${i}" style="cursor:pointer"><path d="${d}" fill="${c}" fill-opacity="${h === i ? 0.95 : 0.7}" stroke="#fff" stroke-width="3"/>` + txt(cx + r * 0.58 * Math.cos(am), cy + r * 0.58 * Math.sin(am) - 8, n, 12.5, '#fff', 'middle', 700) + txt(cx + r * 0.58 * Math.cos(am), cy + r * 0.58 * Math.sin(am) + 9, q, 10, '#fff', 'middle', 600) + '</g>';
    });
    s += `<circle cx="${cx}" cy="${cy}" r="26" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + txt(cx, cy, h < 0 ? 'healthy' : 'ill', 12, h < 0 ? COL.green : BAD, 'middle', 700);
    if (h < 0) return s + panelCard(330, 40, 256, 'Hippocrates and Galen', ['health = the four humours in balance', 'illness = too much or too little of one', 'each humour linked to a season and', 'an element; click one to add excess'], { size: 12 }) + txt(458, 200, 'the theory of opposites (Galen):', 11.5, INK2) + txt(458, 218, 'treat a cold illness with heat', 11.5, INK2);
    const [, n, q, se, sym, tr, c] = HUM[h];
    return s + panelCard(330, 40, 256, `too much ${n.toLowerCase()}`, [`${q}; linked to ${se}`, `symptoms: ${sym}`, '', 'treatment:', ...wrap(tr, 34)], { hi: 4, size: 12 }) + txt(458, 260, 'treatments aimed to restore balance:', 11, INK3) + txt(458, 276, 'bleeding, purging, opposites', 11, INK3);
  },
};

M['hi-med-renaissance'] = timeline({
  title: 'Renaissance medicine · click an event', from: 1440, to: 1700, tick: 20, cats: { ideas: ['Ideas', COL.purple], people: ['Individuals', ACC], health: ['Public health', COL.orange] },
  ev: [[1440, 'c1440', 'Printing press', 'Gutenberg’s printing press allows accurate copies of books and diagrams; Caxton brings printing to England in 1476.', 'ideas'], [1536, '1536–41', 'Monasteries closed', 'Henry VIII dissolves the monasteries; the Church loses some of its control over medicine, and some hospitals close.', 'ideas'], [1543, '1543', 'Vesalius: Fabric', 'Vesalius publishes On the Fabric of the Human Body, correcting about 300 of Galen’s anatomical mistakes through human dissection.', 'people'], [1575, '1575', 'Paré’s works', 'Ambroise Paré publishes his work on ligatures and soothing ointments for wounds instead of cauterising with boiling oil.', 'people'], [1628, '1628', 'Harvey: circulation', 'William Harvey proves that blood circulates around the body, pumped by the heart, disproving Galen.', 'people'], [1660, '1660', 'Royal Society', 'The Royal Society is founded, encouraging scientific experiment and sharing results.', 'ideas'], [1665, '1665', 'Great Plague', 'About 100,000 Londoners die. The council shuts up infected houses, employs searchers and bans gatherings.', 'health'], [1676, '1676', 'Sydenham', 'Thomas Sydenham publishes Observationes Medicae, stressing close observation and classifying diseases by symptoms.', 'people']],
});

// Snow's map (illustrative, synthetic positions)
const PUMPS = [['Broad Street', 300, 190], ['Rupert Street', 420, 300], ['Bridle Street', 150, 110], ['Little Marlborough', 210, 270], ['Warwick Street', 420, 120]];
const DEATHS = (() => { const out = []; let k = 0; for (let i = 0; i < 240; i++) { const a = (Math.sin(i * 12.9898) * 43758.5453) % 1, b = (Math.sin(i * 78.233) * 12345.678) % 1, r = Math.abs(a) * Math.abs(a) * 150, t = Math.abs(b) * Math.PI * 2; const x = 300 + Math.cos(t) * r * 1.1, y = 190 + Math.sin(t) * r * 0.8; if (x > 30 && x < 530 && y > 30 && y < 360) { out.push([x, y]); k++; } } return out; })();
M['hi-med-industrial'] = {
  title: 'John Snow’s cholera map, 1854 · click a pump', view: [600, 400], static: true,
  choose: [{ k: 'v', label: 'Show', opts: [['d', 'Deaths'], ['n', 'Nearest pump areas']] }],
  init: (S) => { S.st.p = 0; }, act: (S, a) => { S.st.p = +a; }, acts: ['0', '1', '2', '3', '4'],
  draw: (S) => {
    const sel = S.st.p ?? 0, near = (x, y) => { let b = 0, bd = 1e9; PUMPS.forEach(([, px, py], i) => { const d = (px - x) ** 2 + (py - y) ** 2; if (d < bd) { bd = d; b = i; } }); return b; };
    const cols = ['#e5484d', '#2f5bff', '#0f9d74', '#f2b705', '#6a4fc9'];
    let s = fill(20, 20, 520, 350, '#f4efe2', 6);
    if (S.v.v === 'n') for (let gx = 0; gx < 26; gx++) for (let gy = 0; gy < 18; gy++) { const x = 20 + gx * 20, y = 20 + gy * 19.5; s += fill(x, y, 20, 19.5, cols[near(x + 10, y + 10)], 0, 0.12); }
    for (let i = 0; i < 7; i++) s += fill(20, 60 + i * 46, 520, 8, '#fff', 0) + fill(60 + i * 72, 20, 8, 350, '#fff', 0);
    const cnt = [0, 0, 0, 0, 0];
    DEATHS.forEach(([x, y]) => { const n = near(x, y); cnt[n]++; s += fill(x - 3, y - 2, 6, 4, '#1c2333', 0); });
    PUMPS.forEach(([n, x, y], i) => (s += `<g data-act="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${i === sel ? 11 : 8}" fill="${cols[i]}" stroke="#fff" stroke-width="2"/></g>` + txt(x, y - 16, n, 10, INK, 'middle', 700)));
    const [n] = PUMPS[sel];
    return s + panelCard(390, 270, 196, n + ' pump', [`${cnt[sel]} of ${DEATHS.length} deaths nearest`, sel === 0 ? 'Snow had the handle removed' : 'few deaths cluster here', sel === 0 ? '(8 September 1854)' : ''], { hi: 0, size: 12 }) + txt(280, 385, 'illustrative positions · Snow showed deaths clustered around one water pump', 10.5, INK3);
  },
};

M['hi-med-modern'] = timeline({
  title: 'Modern medicine · click an event', from: 1890, to: 2010, tick: 10, cats: { sci: ['Science and technology', ACC], gov: ['Government', COL.orange], war: ['War', BAD] },
  ev: [[1895, '1895', 'X-rays', 'Wilhelm Röntgen discovers X-rays; within months they are used to locate bullets and broken bones.', 'sci'], [1909, '1909', 'Salvarsan 606', 'Ehrlich’s team finds the first magic bullet, a chemical cure for syphilis.', 'sci'], [1911, '1911', 'National Insurance', 'The Liberal government introduces sick pay and free doctors for insured workers.', 'gov'], [1917, '1917', 'Blood bank', 'Stored blood is used at the Battle of Cambrai; the Thomas splint already cuts deaths from leg fractures.', 'war'], [1928, '1928', 'Fleming: penicillin', 'Alexander Fleming notices mould killing bacteria, but cannot purify it.', 'sci'], [1941, '1940–44', 'Florey and Chain', 'Penicillin is purified and tested; US government funding allows mass production in time for D-Day (1944).', 'war'], [1948, '1948', 'NHS founded', 'Aneurin Bevan launches the NHS on 5 July: free healthcare at the point of use.', 'gov'], [1953, '1953', 'DNA structure', 'Crick and Watson, using Rosalind Franklin’s X-ray images, describe the double helix.', 'sci'], [1967, '1967', 'Heart transplant', 'Christiaan Barnard performs the first human heart transplant in South Africa.', 'sci'], [1972, '1970s', 'CT scans', 'CT scanning (Hounsfield, 1971) and later MRI transform diagnosis.', 'sci'], [2003, '2003', 'Human genome', 'The Human Genome Project completes the map of human DNA.', 'sci'], [2007, '2007', 'Smoking ban', 'Smoking is banned in enclosed public places in England.', 'gov']],
});

// ───────── Elizabethan ─────────
const SETT = [['Supreme Governor', 0.55, 'Elizabeth, not the Pope, heads the Church; "Governor" was less offensive than "Supreme Head" to Catholics.'], ['Book of Common Prayer', 0.7, 'Protestant services in English were compulsory in every church (Act of Uniformity).'], ['Bishops kept', 0.3, 'The Church kept a Catholic-style hierarchy of bishops, which Puritans disliked.'], ['Vestments', 0.25, 'Clergy wore special robes, as Catholic priests did: the cause of the 1566 vestment controversy.'], ['Communion wording', 0.45, 'The wording could be read in a Catholic or a Protestant way.'], ['English Bible', 0.8, 'Royal Injunctions required an English Bible in every church.'], ['Crucifixes and candles', 0.15, 'Allowed in some churches, reassuring Catholics.'], ['Clergy could marry', 0.85, 'A Protestant practice continued from Edward VI’s reign.'], ['Recusancy fines', 0.65, 'Those who refused to attend church were fined 12 pence a week.']];
M['hi-eliz-govt'] = {
  title: 'The 1559 settlement: a "middle way" · click a feature', view: [600, 400], static: true,
  init: (S) => { S.st.s = 0; }, act: (S, a) => { S.st.s = +a; }, acts: SETT.map((x, i) => String(i)),
  draw: (S) => {
    const sel = S.st.s ?? 0, X = (q) => 40 + q * 520;
    let s = `<defs><linearGradient id="relg"><stop offset="0" stop-color="#c2417f"/><stop offset="1" stop-color="#2f5bff"/></linearGradient></defs>` + fill(40, 60, 520, 12, 'url(#relg)', 6) + txt(40, 44, '← pleased Catholics', 12, '#c2417f', 'start', 700) + txt(560, 44, 'pleased Protestants →', 12, '#2f5bff', 'end', 700) + txt(300, 44, 'middle way', 11, INK2, 'middle', 700);
    const rows = [[], [], [], [], []];
    SETT.forEach(([n, q], i) => { const x = X(q), on = i === sel, bw = n.length * 6.8 + 20, b0 = clamp(x - bw / 2, 20, 580 - bw); let r = rows.findIndex((R) => R.every(([a, b]) => b0 > b + 6 || b0 + bw < a - 6)); if (r < 0) r = 4; rows[r].push([b0, b0 + bw]); const y = 92 + r * 36; s += `<g data-act="${i}" style="cursor:pointer">` + line(x, 72, x, y, '#c9c4b6', 1) + dot(x, 66, 5, INK, '#fff') + box(clamp(x - n.length * 3.4 - 10, 20, 580 - n.length * 6.8 - 20), y, n.length * 6.8 + 20, 28, on ? ACC : '#fff', on ? ACC : '#c9c4b6', 14, 1.4) + txt(clamp(x - n.length * 3.4 - 10, 20, 580 - n.length * 6.8 - 20) + (n.length * 6.8 + 20) / 2, y + 14, n, 11.5, on ? '#fff' : INK, 'middle', 600) + '</g>'; });
    const [n, , d] = SETT[sel];
    return s + panelCard(20, 290, 560, n, wrap(d, 84), { size: 12.5 }) + txt(300, 390, 'positions are a judgement for revision, not a measurement', 10.5, INK3);
  },
};

// Armada route (approximate)
const ARM = [[-9.1, 38.7, 'Lisbon (May)'], [-8.4, 43.4, 'Corunna'], [-5.2, 49.9, 'Lizard (29 Jul)'], [-1.5, 50.4, ''], [1.0, 50.8, ''], [1.85, 50.95, 'Calais (6 Aug)'], [2.1, 51.0, 'Gravelines (8 Aug)'], [2.8, 53.5, ''], [0.5, 56.5, ''], [-1.8, 59.3, 'Fair Isle'], [-5.5, 59.0, ''], [-9.5, 56.5, ''], [-11.2, 53.5, 'wrecks off Ireland'], [-10.5, 51.5, ''], [-8.5, 46.5, ''], [-3.8, 43.5, 'Santander (Sept)']];
M['hi-eliz-threats'] = {
  title: 'The Spanish Armada, 1588', view: [600, 400], dur: 16,
  draw: ({ u }) => {
    const m = map('armada', 20, 20, 300, 360), pts = ARM.map(([lo, la]) => m.P(lo, la)), cur = partial(pts, u);
    let s = m.s + route(pts, '#c9c4b6', 1.6, '4 4') + route(cur, BAD, 3);
    ARM.forEach(([lo, la, n], i) => { if (n) s += place(pts[i], n, INK, i > 8 ? -7 : 7, -7, i > 8 ? 'end' : 'start', 3.5); });
    const head = cur[cur.length - 1]; s += `<circle cx="${head[0].toFixed(1)}" cy="${head[1].toFixed(1)}" r="7" fill="${BAD}" stroke="#fff" stroke-width="2"/>`;
    s += place(m.P(-0.13, 51.5), 'London', ACC, 6, -6) + place(m.P(-4.14, 50.37), 'Plymouth', ACC, 6, 10) + place(m.P(4.4, 51.2), 'Parma’s army', COL.purple, 6, -6);
    const stage = u < 0.18 ? 0 : u < 0.36 ? 1 : u < 0.45 ? 2 : u < 0.6 ? 3 : 4;
    const ST = [['Setting out', 'about 130 ships under Medina Sidonia sail from Lisbon and regroup at Corunna'], ['Up the Channel', 'sighted off Cornwall; beacons lit; running fights in crescent formation'], ['Calais and fire ships', 'anchors off Calais but Parma is not ready; eight English fire ships scatter the fleet (7 August)'], ['Gravelines', 'faster English ships with better guns inflict heavy damage; the wind drives the Spanish north'], ['The long way home', 'around Scotland and Ireland; storms wreck many ships; only about 65 return']];
    return s + panelCard(340, 30, 246, ST[stage][0], wrap(ST[stage][1], 34), { size: 12 }) + txt(463, 380, 'route approximate · coastlines: Natural Earth', 10, INK3);
  },
};

M['hi-eliz-society'] = timeline({
  title: 'Elizabethan society · click an event', from: 1558, to: 1603, tick: 5, cats: { poor: ['Poverty', COL.orange], cult: ['Culture', COL.purple], exp: ['Exploration', ACC] },
  ev: [[1563, '1563', 'Statute of Artificers', 'Fixed maximum wages and required the able-bodied to work; JPs could set wages.', 'poor'], [1572, '1572', 'Vagabonds Act', 'Vagrants were whipped and burned through the ear; a compulsory local poor rate could be collected.', 'poor'], [1576, '1576', 'The Theatre opens', 'James Burbage opens the first purpose-built playhouse in Shoreditch. Also the Act for Setting the Poor on Work.', 'cult'], [1577, '1577–80', 'Drake sails the world', 'The Golden Hind returns with treasure worth more than the Crown’s annual income; Drake is knighted in 1581.', 'exp'], [1585, '1585', 'Roanoke colony', 'Raleigh’s first colony in Virginia is abandoned after a year.', 'exp'], [1587, '1587', 'Lost Colony', 'A second Roanoke colony disappears; supply ships were delayed by the Armada.', 'exp'], [1594, '1594–97', 'Bad harvests', 'A run of poor harvests drives up food prices and poverty.', 'poor'], [1599, '1599', 'The Globe', 'The Globe Theatre opens on the South Bank, home of the Lord Chamberlain’s Men (Shakespeare).', 'cult'], [1600, '1600', 'East India Company', 'A joint-stock company is chartered to trade with Asia.', 'exp'], [1601, '1601', 'Poor Law', 'A compulsory poor rate in every parish; overseers of the poor; it lasted until 1834.', 'poor']],
});

// ───────── Norman ─────────
const H66 = { hard: [[5.3, 60.4], [-3.0, 59.0], [-1.4, 55.0], [-1.06, 53.83]], fulford: [-1.07, 53.93], stam: [-0.91, 53.99], york: [-1.08, 53.96], london: [-0.13, 51.51], harold: [[-0.13, 51.51], [-1.1, 52.8], [-0.91, 53.99], [-1.1, 52.8], [-0.13, 51.51], [0.49, 50.91]], will: [[-0.1, 49.29], [1.63, 50.18], [0.33, 50.82], [0.49, 50.91]], hast: [0.49, 50.91] };
M['hi-norman-conquest'] = {
  title: 'Autumn 1066: two invasions in three weeks', view: [600, 400], dur: 18,
  draw: ({ u }) => {
    const m = map('e1066', 20, 20, 290, 360), P = (q) => m.P(q[0], q[1]);
    const day = lerp(8, 45, u), dlab = day <= 30 ? `${Math.floor(day)} September` : `${Math.floor(day - 30)} October`;
    const hq = clamp((day - 8) / 12), wq = clamp((day - 27) / 1.5), harq = day < 19 ? 0 : day < 25 ? 0.33 * (day - 19) / 6 : day < 26 ? 0.4 : day < 38 ? 0.4 + 0.45 * (day - 26) / 12 : 0.85 + 0.15 * clamp((day - 38) / 6);
    let s = m.s + route(H66.hard.map(P), '#c9c4b6', 1.4, '3 3') + route(partial(H66.hard.map(P), hq), '#6a4fc9', 3) + route(H66.will.map(P), '#c9c4b6', 1.4, '3 3') + route(partial(H66.will.map(P), wq), '#2f5bff', 3) + route(partial(H66.harold.map(P), harq), BAD, 3);
    s += place(P(H66.york), 'York', INK, 7, -7) + place(P(H66.stam), day >= 25 ? 'Stamford Bridge ✕' : '', INK, 7, 6) + place(P(H66.fulford), day >= 20 ? 'Fulford ✕' : '', INK, -7, 12, 'end') + place(P(H66.london), 'London', INK, 7, -6) + place(P([0.33, 50.82]), day >= 28 ? 'Pevensey' : '', INK, 7, 10) + place(P(H66.hast), day >= 44 ? 'Hastings ✕' : '', BAD, 7, -6) + place(P([1.63, 50.18]), 'St-Valery', INK, 7, 8);
    const ev = day < 18 ? 'Hardrada and Tostig sail south; William waits for the wind' : day < 20 ? 'Vikings land at Riccall near York' : day < 25 ? '20 Sept: Fulford, Hardrada beats Edwin and Morcar' : day < 27 ? '25 Sept: Stamford Bridge, Harold wins; Hardrada killed' : day < 30 ? '28 Sept: William lands at Pevensey unopposed' : day < 38 ? 'Harold marches back to London' : day < 44 ? 'Harold heads to Hastings without waiting for all his troops' : '14 Oct: Battle of Hastings: Harold killed';
    return s + panelCard(326, 30, 260, dlab + ' 1066', wrap(ev, 36), { hi: -1, size: 12 }) + txt(336, 190, '— Harald Hardrada', 11.5, '#6a4fc9', 'start', 700) + txt(336, 208, '— Harold Godwinson', 11.5, BAD, 'start', 700) + txt(336, 226, '— William of Normandy', 11.5, '#2f5bff', 'start', 700) + txt(456, 380, 'routes approximate · coastlines: Natural Earth', 10, INK3);
  },
};

const FEUD = [['King', 'owns all the land; grants it in return for loyalty', 'loyalty, knights, taxes', '#1c2333'], ['Tenants-in-chief', 'barons and bishops: about 200 held land directly from the king', 'land; must provide knights and swear fealty', '#6a4fc9'], ['Knights', 'held land from barons in return for about 40 days of military service a year', 'land (a manor); give military service', '#2f5bff'], ['Peasants', 'villeins and serfs: worked the lord’s land, paid in labour and produce', 'a strip of land and protection; cannot leave the manor', '#0f9d74']];
M['hi-norman-control'] = {
  title: 'The feudal system · click a level', view: [600, 400], static: true,
  init: (S) => { S.st.l = 0; }, act: (S, a) => { S.st.l = +a; }, acts: ['0', '1', '2', '3'],
  draw: (S) => {
    const sel = S.st.l ?? 0; let s = '';
    FEUD.forEach(([n, , , c], i) => { const w = 90 + i * 70, y = 30 + i * 70, x = 170 - w / 2; s += `<g data-act="${i}" style="cursor:pointer">` + path(`M${x + 22} ${y} H${x + w - 22} L${x + w + 12} ${y + 62} H${x - 12} Z`, sel === i ? INK : '#fff', sel === i ? 2.4 : 1.4, c) + txt(170, y + 31, n, 13, '#fff', 'middle', 700) + '</g>'; });
    s += path('M360 60 v 230', INK3, 1.6) + txt(370, 70, 'land and protection ↓', 11, INK2, 'start', 600) + txt(370, 284, 'service and loyalty ↑', 11, INK2, 'start', 600);
    const [n, d, g] = FEUD[sel];
    return s + panelCard(330, 110, 256, n, [...wrap(d, 34), '', ...wrap(g, 34)], { size: 12 }) + txt(300, 372, 'by 1086 only about 5% of land was still held by English people', 11, INK3);
  },
};

// ───────── Germany ─────────
const LOAF = [[1918.9, 0.63, 'Nov 1918'], [1922.0, 163, 'Jan 1922'], [1923.0, 250, 'Jan 1923'], [1923.5, 3465, 'Jul 1923'], [1923.67, 1512000, 'Sep 1923'], [1923.88, 201e9, 'Nov 1923']];
M['hi-weimar'] = {
  title: 'Hyperinflation: the price of a loaf of bread', view: [600, 400], dur: 6,
  sliders: [{ k: 'i', label: 'Date', min: 0, max: 5, step: 1, v: 3, fmt: (x) => LOAF[x][2] }],
  draw: ({ v }) => {
    const G = grid({ x0: 1918.5, x1: 1924.2, y0: -1, y1: 12, box: [60, 30, 350, 310] }, { step: 0.5, lab: 1, ystep: 1, laby: 1, noLabels: true });
    let s = G.s;
    for (let e = 0; e <= 12; e += 2) s += txt(54, G.Y(e), e === 0 ? '1' : '10' + String(e).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join(''), 10.5, INK3, 'end');
    for (let y = 1919; y <= 1924; y++) s += txt(G.X(y), 352, y, 10.5, INK3);
    const pts = LOAF.map(([y, p]) => [y, Math.log10(p)]);
    s += G.seg([1923.04, -1], [1923.04, 12], COL.orange, 1.4, '4 3') + txt(G.X(1923.04) - 4, 50, 'Ruhr occupied', 10.5, COL.orange, 'end', 700) + G.seg([1923.87, -1], [1923.87, 12], COL.green, 1.4, '4 3') + txt(G.X(1923.87) + 4, 300, 'Rentenmark', 10.5, COL.green, 'start', 700);
    s += path('M' + pts.map((p) => `${G.X(p[0]).toFixed(1)} ${G.Y(p[1]).toFixed(1)}`).join('L'), ACC, 3) + pts.map((p, i) => G.pt(p, i === v.i ? INK : ACC, i === v.i ? 7 : 4)).join('');
    const [, pr, lab] = LOAF[v.i], fmt = pr < 1000 ? fx(pr, 2) : pr < 1e9 ? Math.round(pr).toLocaleString('en-GB') : fx(pr / 1e9, 0) + ' billion';
    return s + txt(60, 22, 'marks (log scale: each line is ×10)', 10.5, INK2, 'start', 600) + panelCard(426, 40, 160, lab, [`${fmt} marks`, '', 'printing money to', 'pay striking workers', 'made it worthless'], { hi: 0, size: 12 }) + txt(506, 220, 'commonly quoted prices;', 10.5, INK3) + txt(506, 234, 'figures vary by source', 10.5, INK3);
  },
};

const ELEC = [['May 1928', 491, [12, 73, 61, 153, 54]], ['Sep 1930', 577, [107, 41, 68, 143, 77]], ['Jul 1932', 608, [230, 37, 75, 133, 89]], ['Nov 1932', 584, [196, 52, 70, 121, 100]], ['Mar 1933', 647, [288, 52, 73, 120, 81]]];
const PARTY = [['Nazi', '#8a5a2b'], ['DNVP', '#1c2333'], ['Centre', '#9aa1ad'], ['SPD', '#e5484d'], ['KPD', '#b3261e']];
M['hi-nazi-rise'] = {
  title: 'Reichstag elections 1928–1933 (seats)', view: [600, 400], dur: 6,
  sliders: [{ k: 'e', label: 'Election', min: 0, max: 4, step: 1, v: 2, fmt: (x) => ELEC[x][0] }],
  draw: ({ v }) => {
    const [n, tot, seats] = ELEC[v.e], other = tot - seats.reduce((a, b) => a + b, 0), sc = 300 / 300;
    let s = line(40, 320, 400, 320, INK2, 1.5);
    [...seats, other].forEach((q, i) => { const x = 50 + i * 58, h = q * sc * 0.9; s += fill(x, 320 - h, 44, h, i < 5 ? PARTY[i][1] : '#c9c4b6', 3) + txt(x + 22, 312 - h, q, 12, INK, 'middle', 700) + txt(x + 22, 336, i < 5 ? PARTY[i][0] : 'Others', 11, INK2); });
    const unemp = ['1.4m', '3.0m', '5.6m', '5.1m', '6.0m (Jan)'][v.e];
    s += ELEC.map(([, t, q], i) => fill(440 + i * 28, 300 - q[0] * 0.33, 20, q[0] * 0.33, i === v.e ? '#8a5a2b' : '#d9c2a5', 2) + txt(450 + i * 28, 314, ["'28", "'30", "J'32", "N'32", "'33"][i], 9, INK3)).join('') + txt(510, 190, 'Nazi seats over time', 10.5, INK2, 'middle', 700);
    return s + panelCard(420, 30, 166, n, [`Nazis ${seats[0]} of ${tot}`, `majority needs ${Math.floor(tot / 2) + 1}`, `${fx((seats[0] / tot) * 100, 1)}% of seats`, `unemployed ${unemp}`], { hi: 0, size: 12 }) + txt(220, 370, 'Hitler became Chancellor (30 January 1933) by a deal, not a majority', 11.5, INK2, 'middle', 600);
  },
};

M['hi-nazi-life'] = timeline({
  title: 'Nazi Germany 1933–1939 · click an event', from: 1933, to: 1940, tick: 1, cats: { ctl: ['Control', '#1c2333'], soc: ['Society and economy', ACC], per: ['Persecution', BAD] },
  ev: [[1933.2, 'Mar 1933', 'Dachau opens', 'The first concentration camp holds political prisoners.', 'ctl'], [1933.25, 'Apr 1933', 'Boycott of Jewish shops', 'SA men stand outside Jewish shops; Jews are banned from the civil service.', 'per'], [1933.37, 'May 1933', 'Unions banned; book burning', 'Trade unions replaced by the DAF; books by Jewish and opposition writers burned.', 'ctl'], [1933.55, 'Jul 1933', 'Concordat', 'Agreement with the Pope; the Nazis later break it.', 'soc'], [1934.5, 'Jun 1934', 'Long Knives', 'SA leaders including Röhm killed by the SS.', 'ctl'], [1935.2, '1935', 'Conscription, RAD', 'Labour service and conscription cut unemployment.', 'soc'], [1935.7, 'Sep 1935', 'Nuremberg Laws', 'Jews lose citizenship; marriage between Jews and other Germans banned.', 'per'], [1936.6, '1936', 'Olympics; Hitler Youth compulsory', 'Berlin Olympics showcase the regime; Hitler Youth membership made compulsory.', 'soc'], [1937.5, '1937', 'Niemöller arrested', 'The Confessing Church pastor is sent to a concentration camp.', 'ctl'], [1938.86, 'Nov 1938', 'Kristallnacht', 'Synagogues burned, Jewish shops smashed; about 30,000 Jewish men sent to camps.', 'per'], [1939.7, 'Sep 1939', 'War; T4 programme', 'War begins; the T4 programme to murder disabled people starts.', 'per']],
});

// ───────── Russia ─────────
M['hi-russia'] = timeline({
  title: 'Russia 1894–1924 · click an event', from: 1894, to: 1925, tick: 5, cats: { tsar: ['Tsarism', '#6a4fc9'], rev: ['Revolution', BAD], war: ['War', '#1c2333'] },
  ev: [[1894, '1894', 'Nicholas II', 'Nicholas II becomes Tsar, determined to rule as an autocrat.', 'tsar'], [1905, 'Jan 1905', 'Bloody Sunday', 'Troops fire on Father Gapon’s peaceful march; revolution follows.', 'rev'], [1905.8, 'Oct 1905', 'October Manifesto', 'The Tsar promises a Duma and civil rights, splitting the opposition.', 'tsar'], [1911.7, '1911', 'Stolypin killed', 'The Prime Minister who combined repression with land reform is assassinated.', 'tsar'], [1914.6, 'Aug 1914', 'War; Tannenberg', 'Russia enters the First World War and suffers a heavy defeat at Tannenberg.', 'war'], [1915.7, '1915', 'Tsar takes command', 'Nicholas goes to the front; Alexandra and Rasputin are left in Petrograd.', 'war'], [1917.17, 'Feb 1917', 'February Revolution', 'Bread riots and mutinies in Petrograd; the Tsar abdicates on 2 March.', 'rev'], [1917.8, 'Oct 1917', 'Bolsheviks seize power', 'Trotsky’s Military Revolutionary Committee takes Petrograd; Lenin forms a government.', 'rev'], [1918.2, 'Mar 1918', 'Brest-Litovsk', 'Peace with Germany at the cost of huge territory.', 'war'], [1919.5, '1918–21', 'Civil War', 'The Red Army defeats the Whites; War Communism and the Red Terror.', 'war'], [1921.2, '1921', 'Kronstadt; NEP', 'Sailors rebel; Lenin introduces the New Economic Policy.', 'rev'], [1924.05, 'Jan 1924', 'Lenin dies', 'A power struggle between Stalin and Trotsky begins.', 'rev']],
});

const FYP = { coal: ['Coal', [35.4, 64.4, 128], [35.4, 75, 152.5]], steel: ['Steel', [4.0, 5.9, 17.7], [4.0, 10.4, 17.0]], oil: ['Oil', [11.7, 21.4, 28.5], [11.7, 21.7, 46.8]] };
M['hi-stalin'] = {
  title: 'Five-Year Plans: output and targets (million tonnes)', view: [600, 400], dur: 6,
  choose: [{ k: 'r', label: 'Product', opts: Object.entries(FYP).map(([k, v]) => [k, v[0]]) }],
  draw: ({ v }) => {
    const [n, act, tg] = FYP[v.r], mx = Math.max(...act, ...tg) * 1.15, Y = (q) => 320 - (q / mx) * 270;
    let s = line(50, 320, 420, 320, INK2, 1.5);
    ['1928', '1932 (end of 1st)', '1937 (end of 2nd)'].forEach((y, i) => { const x = 80 + i * 120; s += fill(x, Y(act[i]), 40, 320 - Y(act[i]), ACC, 3) + txt(x + 20, Y(act[i]) - 10, act[i], 12, INK, 'middle', 700) + (i ? fill(x + 44, Y(tg[i]), 24, 320 - Y(tg[i]), 'none', 0) + box(x + 44, Y(tg[i]), 24, 320 - Y(tg[i]), 'none', COL.orange, 2, 1.6) + txt(x + 56, Y(tg[i]) - 10, tg[i], 10.5, COL.orange, 'middle', 700) : '') + txt(x + 32, 336, y, 10.5, INK2); });
    const g = act[2] / act[0];
    return s + txt(60, 26, n + ' output', 13, INK, 'start', 700) + txt(300, 26, '■ actual', 11, ACC, 'start', 700) + txt(370, 26, '□ target', 11, COL.orange, 'start', 700) + panelCard(436, 40, 150, '1928 → 1937', [`× ${fx(g, 1)} growth`, act[2] >= tg[2] ? 'target met' : 'target missed', '', 'cost: famine,', 'the Gulag, purges'], { hi: 0, size: 12 }) + txt(240, 372, 'figures as usually quoted in textbooks; Soviet statistics were often exaggerated', 10.5, INK3);
  },
};

// ───────── USA ─────────
const DOW = [[1920, 72], [1921, 81], [1922, 99], [1923, 96], [1924, 120], [1925, 156], [1926, 157], [1927, 202], [1928, 300], [1929.67, 381], [1929.83, 230], [1930, 248], [1930.3, 294], [1931, 165], [1931.9, 78], [1932.52, 41], [1933, 60], [1933.5, 100], [1934, 104]];
const DEV = [[1920, 'Prohibition begins', 'The 18th Amendment bans alcohol; speakeasies and gangsters follow.'], [1925, 'Boom years', 'Mass production, hire purchase and advertising drive consumer spending; shares rise.'], [1928, 'Speculation', 'Many buy shares on the margin, borrowing most of the price.'], [1929.67, 'Peak: 381', '3 September 1929: the Dow Jones reaches its peak.'], [1929.82, 'The Crash', 'Black Thursday (24 Oct) and Black Tuesday (29 Oct): panic selling.'], [1931, 'Banks fail', 'Thousands of banks collapse; savings are wiped out.'], [1932.52, 'Low: 41', 'July 1932: shares worth about a tenth of their peak; Hoovervilles; the Bonus Army.'], [1933.2, 'New Deal', 'Roosevelt takes office; the Hundred Days and the Alphabet Agencies.']];
M['hi-usa-boom'] = {
  title: 'Boom and bust: the Dow Jones index 1920–1934', view: [600, 400], dur: 6,
  sliders: [{ k: 'y', label: 'Event', min: 0, max: DEV.length - 1, step: 1, v: 4, fmt: (x) => DEV[x][1] }],
  draw: ({ v }) => {
    const G = grid({ x0: 1920, x1: 1934, y0: 0, y1: 400, box: [50, 30, 360, 300] }, { step: 1, lab: 2, ystep: 50, laby: 100, xl: 'year', yl: 'index' });
    const f = (x) => { for (let i = 1; i < DOW.length; i++) if (x <= DOW[i][0]) return lerp(DOW[i - 1][1], DOW[i][1], (x - DOW[i - 1][0]) / (DOW[i][0] - DOW[i - 1][0])); return DOW[DOW.length - 1][1]; };
    const [y, n, d] = DEV[v.y];
    let s = G.s + G.fn(f, ACC, 2.8, 1920, 1934) + G.seg([y, 0], [y, 400], INK, 1.2, '4 3') + G.pt([y, f(y)], INK, 6);
    const unemp = y < 1929.9 ? 'about 3%' : y < 1931 ? 'about 9%' : y < 1932 ? 'about 16%' : y < 1933 ? 'about 24%' : 'about 25%';
    return s + panelCard(424, 30, 162, n, [...wrap(d, 24), '', `unemployment ${unemp}`], { size: 11.5 }) + txt(230, 380, 'annual or key-date values, rounded', 10.5, INK3);
  },
};

const CR = [['Little Rock', -92.29, 34.75, '1957', 'Nine Black students enter Central High School under the protection of federal troops sent by Eisenhower.'], ['Montgomery', -86.3, 32.37, '1955–56', 'Rosa Parks’s arrest sparks a 381-day bus boycott led by Martin Luther King; bus segregation ruled illegal.'], ['Greensboro', -79.79, 36.07, '1960', 'Four students sit in at a Woolworth’s lunch counter; sit-ins spread and the SNCC is formed.'], ['Birmingham', -86.8, 33.52, '1963', 'Bull Connor uses dogs and fire hoses on protesters, including children; TV images shock the nation.'], ['Washington, DC', -77.04, 38.9, 'Aug 1963', 'About 250,000 march for jobs and freedom; King’s "I have a dream" speech.'], ['Selma', -87.02, 32.41, '1965', 'Voting rights marchers are attacked on "Bloody Sunday"; the Voting Rights Act follows.'], ['Oxford, MS', -89.52, 34.37, '1962', 'James Meredith enrols at the University of Mississippi under federal protection after riots.'], ['Memphis', -90.05, 35.15, 'Apr 1968', 'Martin Luther King is assassinated on 4 April 1968.'], ['Money, MS', -90.2, 33.65, '1955', 'Emmett Till, aged 14, is murdered; his killers are acquitted.']];
M['hi-civil-rights'] = {
  title: 'The civil rights movement · click a place', view: [600, 400], static: true,
  init: (S) => { S.st.p = 1; }, act: (S, a) => { S.st.p = +a; }, acts: CR.map((x, i) => String(i)),
  draw: (S) => {
    const m = map('usse', 20, 20, 560), sel = S.st.p ?? 1; let s = m.s;
    CR.forEach(([n, lo, la], i) => { const p = m.P(lo, la), on = i === sel; s += `<g data-act="${i}" style="cursor:pointer"><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${on ? 9 : 6}" fill="${on ? BAD : ACC}" stroke="#fff" stroke-width="2"/>` + txt(p[0] + ([0, 5, 8].includes(i) ? -10 : 10), p[1] + [4, 6, 4, -8, 4, 4, -6, 4, 4][i], n, 11, INK, [0, 5, 8].includes(i) ? 'end' : 'start', 700) + '</g>'; });
    const [n, , , d, det] = CR[sel];
    return s + box(20, 300, 560, 80, '#fff', BAD, 10) + txt(34, 320, `${n} · ${d}`, 13, BAD, 'start', 700) + wrap(det, 90).map((l, i) => txt(34, 342 + i * 17, l, 12, INK, 'start')).join('') + txt(576, 290, 'coastlines: Natural Earth; state borders omitted', 9.5, INK3, 'end');
  },
};

// ───────── International ─────────
const CAP = { Britain: [-0.13, 51.5, 'E'], France: [2.35, 48.86, 'E'], Russia: [30.3, 59.9, 'E'], Germany: [13.4, 52.52, 'A'], 'Austria-Hungary': [16.37, 48.2, 'A'], Italy: [12.5, 41.9, 'A'], Serbia: [20.46, 44.8, 'S'], Belgium: [4.35, 50.85, 'N'], 'Ottoman Empire': [28.97, 41.0, 'C'] };
const JULY = [['28 June', 'Archduke Franz Ferdinand assassinated in Sarajevo by Gavrilo Princip.', ['Serbia', 'Austria-Hungary']], ['5–6 July', 'Germany gives Austria-Hungary a "blank cheque" of support.', ['Germany', 'Austria-Hungary']], ['23 July', 'Austria-Hungary sends Serbia an ultimatum.', ['Austria-Hungary', 'Serbia']], ['28 July', 'Austria-Hungary declares war on Serbia; Russia mobilises.', ['Austria-Hungary', 'Serbia', 'Russia']], ['1–3 August', 'Germany declares war on Russia (1st) and France (3rd).', ['Germany', 'Russia', 'France']], ['4 August', 'Germany invades Belgium; Britain declares war on Germany.', ['Germany', 'Belgium', 'Britain']]];
M['hi-ww1'] = {
  title: 'The July Crisis, 1914', view: [600, 400],
  steps: JULY.map(([d]) => ({ label: d, short: d, d: 3 })),
  draw: ({ step }) => {
    const m = map('europe', 20, 20, 380, 360); let s = m.s;
    const sar = m.P(18.41, 43.86); s += `<circle cx="${sar[0]}" cy="${sar[1]}" r="5" fill="#f2b705" stroke="${INK}"/>` + txt(sar[0] - 8, sar[1] + 12, 'Sarajevo', 10, INK, 'end', 700);
    const [d, t, inv] = JULY[step];
    Object.entries(CAP).forEach(([n, [lo, la, g]]) => { const p = m.P(lo, la), c = g === 'E' ? '#2f5bff' : g === 'A' ? BAD : g === 'S' ? '#0f9d74' : g === 'N' ? '#9aa1ad' : '#8a5a2b', on = inv.includes(n); s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${on ? 9 : 6}" fill="${c}" stroke="${on ? INK : '#fff'}" stroke-width="${on ? 2.4 : 1.5}"/>` + txt(p[0] + 10, p[1] + 4, n, 10.5, INK, 'start', on ? 800 : 600); });
    if (step >= 3) { const a = m.P(16.37, 48.2), b = m.P(20.46, 44.8); s += path(`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`, BAD, 2.6); }
    return s + panelCard(410, 30, 176, d + ' 1914', wrap(t, 26), { size: 12 }) + txt(416, 220, '● Triple Entente', 11.5, '#2f5bff', 'start', 700) + txt(416, 238, '● Triple Alliance', 11.5, BAD, 'start', 700) + txt(416, 256, '● Serbia', 11.5, '#0f9d74', 'start', 700) + txt(416, 274, '● neutral Belgium', 11.5, '#9aa1ad', 'start', 700) + txt(416, 300, 'Italy did not join', 10.5, INK3, 'start') + txt(416, 314, 'its allies in 1914', 10.5, INK3, 'start') + txt(590, 390, 'capitals shown · coastlines: Natural Earth', 9.5, INK3, 'end');
  },
};

const EXP = [[1935, 'Saar', 7.0, 49.3, 'January 1935: a plebiscite returns the Saar to Germany (over 90% vote yes).'], [1936, 'Rhineland', 7.1, 50.5, 'March 1936: troops remilitarise the Rhineland; Britain and France do nothing.'], [1938, 'Austria', 15.5, 47.6, 'March 1938: Anschluss. German troops enter Austria; a plebiscite claims 99% approval.'], [1938.7, 'Sudetenland', 14.0, 50.6, 'September 1938: the Munich Agreement hands the Sudetenland to Germany.'], [1939.2, 'Czechoslovakia', 15.5, 49.6, 'March 1939: Germany occupies the rest of Czechoslovakia; appeasement ends.'], [1939.7, 'Poland', 19.5, 52.0, '1 September 1939: invasion of Poland after the Nazi–Soviet Pact; Britain and France declare war on 3 September.']];
M['hi-interwar'] = {
  title: 'The road to war 1935–1939', view: [600, 400], dur: 6,
  sliders: [{ k: 'i', label: 'Step', min: 0, max: 5, step: 1, v: 3, fmt: (x) => EXP[x][1] }],
  draw: ({ v }) => {
    const m = map('europe', 20, 20, 380, 360, { lon: [1, 25], lat: [44.5, 56.5] }); let s = m.s;
    const B = m.P(13.4, 52.52); s += `<circle cx="${B[0]}" cy="${B[1]}" r="7" fill="#1c2333"/>` + txt(B[0] + 10, B[1] - 8, 'Berlin', 11, INK, 'start', 800);
    EXP.forEach(([y, n, lo, la], i) => { const p = m.P(lo, la), done = i <= v.i, on = i === v.i; s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${on ? 11 : 8}" fill="${done ? '#8a5a2b' : '#fff'}" fill-opacity="${done ? 0.85 : 1}" stroke="${on ? INK : '#8a5a2b'}" stroke-width="${on ? 2.4 : 1.4}"/>` + txt(p[0] + [-12, -12, 14, 14, 14, 14][i], p[1] + [4, 4, 4, -14, 6, 4][i], n, 10.5, done ? INK : INK3, i < 2 ? 'end' : 'start', 700) + (done ? path(`M${B[0]} ${B[1]} L${p[0]} ${p[1]}`, '#8a5a2b', 1.2, 'none', 'stroke-dasharray="3 3"') : ''); });
    const [, n, , , d] = EXP[v.i];
    return s + panelCard(410, 30, 176, n, wrap(d, 26), { size: 12 }) + txt(416, 260, 'each success made Hitler', 11, INK2, 'start', 600) + txt(416, 276, 'bolder: appeasement', 11, INK2, 'start', 600) + txt(416, 292, 'gave him time and land', 11, INK2, 'start', 600) + txt(590, 390, 'approximate centres · coastlines: Natural Earth', 9.5, INK3, 'end');
  },
};

const EAST = [['Poland', 21.0, 52.23, 1947], ['East Germany', 13.4, 52.0, 1949], ['Czechoslovakia', 14.42, 50.08, 1948], ['Hungary', 19.04, 47.5, 1947], ['Romania', 26.1, 44.43, 1947], ['Bulgaria', 23.32, 42.7, 1946], ['Albania', 19.82, 41.33, 1946], ['Yugoslavia', 20.46, 44.8, 1945]];
M['hi-coldwar-origins'] = {
  title: 'The iron curtain descends, 1945–1949', view: [600, 400], dur: 6,
  sliders: [{ k: 'y', label: 'Year', min: 1945, max: 1949, step: 1, v: 1948 }],
  draw: ({ v }) => {
    const m = map('europe', 20, 20, 380, 360, { lon: [2, 32], lat: [38, 58] }); let s = m.s;
    const a = m.P(14.55, 53.43), b = m.P(13.77, 45.65);
    if (v.y >= 1946) s += path(`M${a[0]} ${a[1]} Q ${a[0] - 14} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}`, INK, 3.2, 'none', 'stroke-dasharray="8 4"') + txt(a[0] - 4, a[1] - 10, 'Stettin', 10, INK, 'end', 700) + txt(b[0] - 6, b[1] + 14, 'Trieste', 10, INK, 'end', 700);
    EAST.forEach(([n, lo, la, y]) => { const p = m.P(lo, la), red = v.y >= y; s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="8" fill="${red ? (n === 'Yugoslavia' ? '#f29c9e' : BAD) : '#fff'}" stroke="${BAD}" stroke-width="1.5"/>` + txt(p[0] + 10, p[1] + 4, n, 10, INK, 'start', 600); });
    const be = m.P(13.4, 52.52);
    if (v.y >= 1948) { const L = m.P(8.68, 50.11); s += path(`M${L[0]} ${L[1]} L${be[0]} ${be[1]}`, '#2f5bff', 2, 'none', 'stroke-dasharray="2 4"') + txt(L[0] - 4, L[1] + 14, 'airlift', 10, '#2f5bff', 'end', 700); }
    const ev = { 1945: 'Yalta and Potsdam; Germany divided into four zones; Red Army occupies the east', 1946: 'Churchill’s iron curtain speech (March); communists gain power in Bulgaria and Albania', 1947: 'Truman Doctrine and Marshall Plan; Poland, Hungary and Romania under communist control; Cominform', 1948: 'communist coup in Czechoslovakia (February); Berlin Blockade begins (June)', 1949: 'blockade lifted (May); NATO formed; two German states; Soviet atomic bomb' }[v.y];
    return s + panelCard(410, 30, 176, String(v.y), wrap(ev, 26), { size: 11.5 }) + txt(416, 300, '● communist control', 11, BAD, 'start', 700) + txt(416, 316, 'Yugoslavia: communist but', 10.5, INK2, 'start') + txt(416, 330, 'independent of Moscow', 10.5, INK2, 'start') + txt(590, 390, 'capitals shown · dates simplified', 9.5, INK3, 'end');
  },
};

const CUBA = [['14 Oct', 'A U-2 spy plane photographs missile sites on Cuba.'], ['16 Oct', 'Kennedy sees the photos and forms ExComm to weigh options.'], ['22 Oct', 'Kennedy announces a naval "quarantine" of Cuba on TV.'], ['24 Oct', 'Soviet ships heading for Cuba turn back at the blockade line.'], ['26 Oct', 'Khrushchev’s first letter: missiles removed if the USA promises not to invade.'], ['27 Oct', 'A second letter demands US missiles leave Turkey; a U-2 is shot down. Robert Kennedy agrees in secret.'], ['28 Oct', 'Khrushchev agrees to dismantle the missiles.']];
const CITY = [['Washington', -77.04, 38.9], ['New York', -74.0, 40.71], ['Chicago', -87.63, 41.88], ['Dallas', -96.8, 32.78], ['Miami', -80.19, 25.76], ['Denver', -104.99, 39.74]];
M['hi-coldwar-crises'] = {
  title: 'The Cuban Missile Crisis, October 1962', view: [600, 400],
  steps: CUBA.map(([d]) => ({ label: d, short: d, d: 3 })),
  draw: ({ step }) => {
    const m = map('cuba', 20, 20, 380, 316); let s = m.s;
    const site = m.P(-82.9, 22.6), kmpx = (m.P(-82.9, 22.6)[1] - m.P(-82.9, 31.6)[1]) / 1000;
    s += `<clipPath id="cub2"><rect x="20" y="20" width="380" height="316"/></clipPath><g clip-path="url(#cub2)"><circle cx="${site[0]}" cy="${site[1]}" r="${(2000 * kmpx).toFixed(1)}" fill="${BAD}" fill-opacity=".1" stroke="${BAD}" stroke-dasharray="5 4"/><circle cx="${site[0]}" cy="${site[1]}" r="${(4500 * kmpx).toFixed(1)}" fill="none" stroke="${BAD}" stroke-opacity=".6" stroke-dasharray="2 4"/></g>`;
    CITY.forEach(([n, lo, la]) => (s += place(m.P(lo, la), n, INK, 6, -6)));
    s += `<circle cx="${site[0]}" cy="${site[1]}" r="6" fill="${BAD}" stroke="#fff" stroke-width="2"/>` + txt(site[0] + 8, site[1] + 14, 'missile sites', 10.5, BAD, 'start', 700);
    if (step >= 2 && step <= 5) { const c = m.P(-79, 21); s += `<circle cx="${c[0]}" cy="${c[1]}" r="${(900 * kmpx).toFixed(1)}" fill="none" stroke="#2f5bff" stroke-width="2.4"/>` + txt(c[0] + 40, c[1] + 40, 'quarantine', 10.5, '#2f5bff', 'start', 700); }
    const [d, t] = CUBA[step];
    return s + panelCard(410, 30, 176, d + ' 1962', wrap(t, 26), { size: 12 }) + txt(410, 226, 'inner ring ≈ 2,000 km', 10.5, BAD, 'start', 700) + txt(410, 242, '(medium-range R-12)', 10.5, INK2, 'start') + txt(410, 262, 'outer ring ≈ 4,500 km', 10.5, BAD, 'start', 700) + txt(410, 278, '(intermediate-range R-14)', 10.5, INK2, 'start') + txt(410, 300, 'approximate ranges', 10, INK3, 'start') + txt(20, 356, 'distances to scale near Cuba (equirectangular) · coastlines: Natural Earth', 10, INK3, 'start');
  },
};

M['hi-sources'] = explorer({
  title: 'Analysing a source · click the highlights',
  cats: { con: ['Content', '#2f5bff'], prov: ['Provenance', '#c2417f'], ctx: ['Context needed', '#0f9d74'] },
  multi: [
    { label: 'Tilbury, 1588', src: 'Source A · Elizabeth I, speech to troops at Tilbury, August 1588 (as later recorded)', intro: 'Enquiry: how useful is Source A for studying English reactions to the Armada? Click each highlight.', text: '[[prov|My loving people,|A direct address to soldiers: the purpose is to inspire and persuade, so it shows how Elizabeth wanted to be seen.]] we have been persuaded by some that are careful of our safety, to take heed how we commit our selves to armed multitudes, for fear of treachery; [[con|but I assure you I do not desire to live to distrust my faithful and loving people.|She stresses trust in her subjects: useful evidence of royal propaganda and of fears of Catholic treachery.]]\n\n[[con|I know I have the body of a weak and feeble woman; but I have the heart and stomach of a king, and of a king of England too,|She tackles doubts about a female ruler head-on: useful for attitudes to gender and monarchy.]] and think foul scorn that [[ctx|Parma or Spain,|Context: Parma’s army in the Netherlands was meant to invade with the Armada’s help. By the time of the speech, the Armada had already been scattered at Gravelines.]] or any prince of Europe, should dare to invade the borders of my realm.\n\n[[prov|(The best-known text comes from a letter written decades later by Leonel Sharp.)|Provenance: the wording was recorded long after the event, so we cannot be sure these were her exact words. That limits reliability for what she said, but not for how her image was remembered.]]' },
    { label: 'Chadwick, 1842', src: 'Source B · Edwin Chadwick, Report on the Sanitary Condition of the Labouring Population, 1842', intro: 'Enquiry: how useful is Source B for studying public health in industrial towns? Click each highlight.', text: '[[con|The various forms of epidemic, endemic, and other disease caused, or aggravated, or propagated chiefly amongst the labouring classes by atmospheric impurities produced by decomposing animal and vegetable substances, by damp and filth, and close and overcrowded dwellings prevail amongst the population in every part of the kingdom.|Content: links disease to filth, overcrowding and bad air, so it shows the miasma theory still dominated in 1842.]]\n\n[[con|The annual loss of life from filth and bad ventilation are greater than the loss from death or wounds in any wars in which the country has been engaged in modern times.|A striking comparison designed to shock readers into action.]]\n\n[[prov|Report of a government-appointed inquiry, based on evidence from doctors and officials across the country.|Provenance: an official report with wide evidence, so it is useful for conditions, but Chadwick was campaigning for reform, so he chose dramatic evidence.]] [[ctx|(Parliament passed a voluntary Public Health Act in 1848.)|Context: the report influenced the 1848 Act, but laissez-faire attitudes meant councils did not have to act until 1875.]]' },
  ],
});

export default M;
