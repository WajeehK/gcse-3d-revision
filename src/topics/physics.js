import { initPage } from '../core/page.js';
import { THREE, createStage, tag, fatLine, gridPlane, INK } from '../core/stage.js';
import { createTimeline } from '../core/timeline.js';
import { linkTerms, highlighter } from '../core/links.js';

initPage();

const G = 9.8, M = 2, H = 5, FLAT = 1.4, HALF = 5.4, R = 0.3, W = 0.42;
const E0 = M * G * H; // 98 J
const C_GPE = new THREE.Color('#2f6bff'), C_KE = new THREE.Color('#ff5a36'), C_TH = '#d99a00';

// ---------- track profile ----------
const yOf = (x) => { const a = Math.abs(x); if (a <= FLAT) return 0; const u = (a - FLAT) / (HALF - FLAT); return H * u * u; };
const N = 600, xs = [], ys = [], ss = [0];
for (let i = 0; i <= N; i++) {
  const x = -HALF + (2 * HALF * i) / N; xs.push(x); ys.push(yOf(x));
  if (i) ss.push(ss[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]));
}
const L = ss[N];
function seg(s) { s = Math.min(L, Math.max(0, s)); let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ss[m] <= s) lo = m; else hi = m; } return [lo, (s - ss[lo]) / (ss[lo + 1] - ss[lo] || 1)]; }
function at(s) { const [i, f] = seg(s); return { x: xs[i] + (xs[i + 1] - xs[i]) * f, y: ys[i] + (ys[i + 1] - ys[i]) * f, i }; }
function slope(s) { const [i] = seg(s); return (ys[i + 1] - ys[i]) / (ss[i + 1] - ss[i]); }

// ---------- physics: integrate along the track ----------
function simulate(F) {
  const dt = 1 / 4000, rec = [];
  let s = 0, v = 0, dist = 0, t = 0, n = 0, prevV = 0, stopT = null;
  const maxT = F ? 22 : 12;
  while (t <= maxT) {
    if (t >= n / 120) { rec.push([s, v, dist]); n++; }
    let a = -G * slope(s);
    if (F) {
      if (Math.abs(v) > 1e-9) a -= Math.sign(v) * F / M;
      else if (Math.abs(M * a) <= F) a = 0;
      else a -= Math.sign(a) * F / M;
    }
    let v1 = v + a * dt;
    if (F && v !== 0 && Math.sign(v1) !== Math.sign(v)) v1 = 0;
    v = v1; s += v * dt; dist += Math.abs(v) * dt;
    if (s < 0) { s = 0; v = Math.abs(v); } if (s > L) { s = L; v = -Math.abs(v); }
    t += dt;
    if (!F && t > 1 && prevV < 0 && v >= 0) break; // back at the start: one full period
    if (F && v === 0 && a === 0 && stopT === null) stopT = t;
    if (F && stopT !== null && t > stopT + 1.5) break;
    prevV = v;
  }
  rec.push([s, v, dist]);
  return { rec, T: (rec.length - 1) / 120, F, stopT };
}
const sims = { off: simulate(0), on: simulate(1.6) };
function sample(sim, t) {
  const k = Math.min(sim.rec.length - 1.001, t * 120), i = Math.floor(k), f = k - i;
  const a = sim.rec[i], b = sim.rec[i + 1];
  return { s: a[0] + (b[0] - a[0]) * f, v: a[1] + (b[1] - a[1]) * f, dist: a[2] + (b[2] - a[2]) * f };
}
function chaptersFor(sim) {
  const r = sim.rec, tIdx = (pred) => { const i = r.findIndex(pred); return i < 0 ? 0 : i / 120; };
  const flatIn = tIdx((q) => at(q[0]).y < 1e-3);
  if (!sim.F) {
    const flatOut = tIdx((q, i) => i / 120 > flatIn && at(q[0]).y > 1e-3);
    return [
      { t: 0, label: 'Released from rest: all 98 J is in the GPE store', short: 'Release' },
      { t: flatIn, label: 'At the bottom: GPE has become KE, maximum speed', short: 'Bottom' },
      { t: flatOut, label: 'Climbing: KE is transferred back to GPE', short: 'Climb' },
      { t: sim.T / 2, label: 'Back to 5.0 m on the far side: no energy lost', short: 'Far side' },
    ];
  }
  const turn = tIdx((q, i) => i > 30 && q[1] <= 0);
  return [
    { t: 0, label: 'Released from rest: all 98 J is in the GPE store', short: 'Release' },
    { t: flatIn, label: 'Friction dissipates energy to thermal stores', short: 'Friction' },
    { t: turn, label: 'Turns back lower than 5.0 m: some energy wasted', short: 'Lower swing' },
    { t: Math.max(sim.stopT - 0.3, turn + 1), label: 'Comes to rest: the energy is now in thermal stores', short: 'At rest' },
  ];
}

// ---------- scene ----------
const stage = createStage(document.getElementById('stage'), {
  target: [0, 2.3, 0], camera: [2.6, 4.6, 14], frame: [13.6, 7.6], polar: [0.55, 1.62], azimuth: [-1.0, 1.0],
});
const { scene } = stage;
const floor = gridPlane(34, 0.5); floor.rotation.x = -Math.PI / 2; floor.position.y = -0.001; scene.add(floor);

const P = (x, y, z) => new THREE.Vector3(x, y, z);
const railA = [], railB = [];
for (let i = 0; i <= N; i += 4) { railA.push(P(xs[i], ys[i], W)); railB.push(P(xs[i], ys[i], -W)); }
const trackGroup = new THREE.Group(); scene.add(trackGroup);
trackGroup.add(fatLine(railA, { width: 2.2 }), fatLine(railB, { width: 2.2 }));
// surface
{
  const pos = [], idx = [];
  railA.forEach((a, i) => { pos.push(a.x, a.y, a.z, railB[i].x, railB[i].y, railB[i].z); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const surf = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xe4ddcd, emissive: 0x000000, roughness: 0.9, side: THREE.DoubleSide, transparent: true, opacity: 0.78 }));
  trackGroup.add(surf);
  // ties + supports
  const tie = [], sup = [];
  for (let s = 0.15; s < L; s += 0.34) { const p = at(s); tie.push(p.x, p.y + 0.004, W, p.x, p.y + 0.004, -W); }
  for (let x = -HALF; x <= HALF + 1e-6; x += 0.9) { const y = yOf(x); if (y > 0.15) sup.push(x, y, W, x, 0, W, x, y, -W, x, 0, -W, x, 0, W, x, 0, -W); }
  const lg = (arr, op) => { const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); return new THREE.LineSegments(g2, new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: op })); };
  trackGroup.add(lg(tie, 0.4), lg(sup, 0.22));
}
// height ruler + release line
const ruler = new THREE.Group(); scene.add(ruler);
const RX = -HALF - 0.75;
ruler.add(fatLine([P(RX, 0, -W), P(RX, H + 0.4, -W)], { width: 1.5, color: 0x2f6bff, opacity: 0.8 }));
for (let m = 0; m <= H; m++) {
  ruler.add(fatLine([P(RX - 0.14, m, -W), P(RX + 0.14, m, -W)], { width: 1.5, color: 0x2f6bff, opacity: 0.8 }));
  const t = tag(`${m} m`, 'plain'); t.position.set(RX - 0.5, m, -W); ruler.add(t);
}
const release = fatLine([P(RX, H, -W), P(HALF + 0.3, H, -W)], { width: 1.2, color: INK, opacity: 0.35, dashed: true, dash: 0.14, gap: 0.12 });
scene.add(release);
const relTag = tag('release height', 'plain'); relTag.position.set(0, H + 0.26, -W); scene.add(relTag);

// ball
const ballMat = new THREE.MeshStandardMaterial({ color: C_GPE.clone(), roughness: 0.32, metalness: 0.05, emissive: 0x000000 });
const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), ballMat);
scene.add(ball);
const halo = new THREE.Mesh(new THREE.RingGeometry(R * 1.35, R * 1.55, 48), new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0, depthWrite: false }));
scene.add(halo);
const shadow = new THREE.Mesh(new THREE.CircleGeometry(R * 1.1, 32), new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.12, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2; scene.add(shadow);

// height marker
const hGroup = new THREE.Group(); scene.add(hGroup);
const hLine = fatLine([P(0, 0, 0), P(0, 1, 0)], { width: 1.6, color: 0x2f6bff, dashed: true, dash: 0.1, gap: 0.08 });
hGroup.add(hLine);
const hTag = tag('', ''); hGroup.add(hTag);
// velocity arrow
const vGroup = new THREE.Group(); scene.add(vGroup);
const vLine = fatLine([P(0, 0, 0), P(1, 0, 0)], { width: 2.6, color: 0xff5a36 });
const cone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 20), new THREE.MeshBasicMaterial({ color: 0xff5a36 }));
const vHit = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1, 8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
vGroup.add(vLine, cone, vHit);
const vTag = tag('', ''); vGroup.add(vTag);

// ---------- HUD ----------
const $ = (id) => document.getElementById(id);
const hud = { bg: $('b-gpe'), bk: $('b-ke'), bt: $('b-th'), vg: $('v-gpe'), vk: $('v-ke'), vt: $('v-th'), tot: $('etot'), calc: $('calc') };

let sim = sims.off;
const tmp = new THREE.Color();
function update(t) {
  const q = sample(sim, t);
  const p = at(q.s);
  const Ep = M * G * p.y, Eth = sim.F * q.dist, Ek = Math.max(0, E0 - Ep - Eth), v = Math.sqrt((2 * Ek) / M);
  // tangent + normal
  const [i] = seg(q.s); const tx = xs[i + 1] - xs[i], ty = ys[i + 1] - ys[i], tl = Math.hypot(tx, ty);
  const T = P(tx / tl, ty / tl, 0), Nn = P(-ty / tl, tx / tl, 0);
  const c = P(p.x, p.y, 0).addScaledVector(Nn, R);
  ball.position.copy(c); halo.position.copy(c);
  shadow.position.set(p.x, 0.002, 0); shadow.visible = p.y > 0.02;
  ballMat.color.copy(tmp.copy(C_GPE).lerp(C_KE, Ek / (Ep + Ek || 1)));
  // h marker
  hLine.setPoints([P(p.x, p.y, 0), P(p.x, 0, 0)]);
  hLine.visible = p.y > 0.05;
  hTag.position.set(p.x + (p.x < 0 ? -0.75 : 0.75), p.y / 2, 0);
  hTag.el.textContent = `h = ${p.y.toFixed(2)} m`;
  hTag.el.classList.toggle('hidden', p.y < 0.25);
  // velocity arrow
  const dirSign = Math.sign(q.v) || 1, len = 0.1 * v;
  vGroup.visible = v > 0.05;
  const start = c.clone().addScaledVector(Nn, 0.0), d = T.clone().multiplyScalar(dirSign);
  const tip = start.clone().addScaledVector(d, R + 0.1 + len);
  vLine.setPoints([start.clone().addScaledVector(d, R + 0.05), tip]);
  cone.position.copy(tip).addScaledVector(d, 0.12);
  cone.quaternion.setFromUnitVectors(P(0, 1, 0), d);
  vHit.position.copy(start).addScaledVector(d, R + len / 2); vHit.scale.y = Math.max(0.2, len); vHit.quaternion.copy(cone.quaternion);
  vTag.position.copy(tip).addScaledVector(d, 0.35).add(P(0, 0.42, 0));
  vTag.el.textContent = `v = ${v.toFixed(2)} m/s`;
  // HUD
  hud.bg.style.width = (Ep / E0 * 100) + '%'; hud.bk.style.width = (Ek / E0 * 100) + '%'; hud.bt.style.width = (Eth / E0 * 100) + '%';
  hud.vg.textContent = Ep.toFixed(1) + ' J'; hud.vk.textContent = Ek.toFixed(1) + ' J'; hud.vt.textContent = Eth.toFixed(1) + ' J';
  hud.tot.textContent = `Σ ${(Ep + Ek + Eth).toFixed(1)} J`;
  hud.calc.innerHTML = `E<sub>p</sub> = 2 × 9.8 × <b>${p.y.toFixed(2)}</b> = <b>${Ep.toFixed(1)}</b> J<br>E<sub>k</sub> = ½ × 2 × <b>${v.toFixed(2)}</b>² = <b>${Ek.toFixed(1)}</b> J`;
}

const tl = createTimeline(document.getElementById('timeline'), { duration: sim.T, chapters: chaptersFor(sim), onUpdate: update, rate: 0.75 });
stage.onFrame((dt) => { tl.tick(dt); halo.quaternion.copy(stage.camera.quaternion); });
update(0);
window.__tl = tl;

const fBtn = $('friction');
fBtn.addEventListener('click', () => {
  const on = fBtn.getAttribute('aria-pressed') !== 'true';
  fBtn.setAttribute('aria-pressed', on);
  sim = on ? sims.on : sims.off;
  $('row-th').style.opacity = on ? 1 : 0.4;
  document.querySelector('.stage-title').textContent = on ? 'Fig. 1 · friction force 1.6 N · g = 9.8 N/kg' : 'Fig. 1 · m = 2.0 kg · g = 9.8 N/kg';
  tl.setChapters(sim.T, chaptersFor(sim));
  tl.set(0); tl.play();
});

// ---------- hover links ----------
const trackHi = highlighter(stage, [trackGroup], 0xff5a36);
const thermHi = highlighter(stage, [trackGroup], 0xd99a00);
let ballOn = false;
stage.onFrame((dt) => { const k = halo.material.opacity, t = ballOn ? 0.8 : 0; halo.material.opacity = k + (t - k) * Math.min(1, dt * 12); });
linkTerms(stage, {
  gpe: { objects: [hGroup, ruler], ...highlighter(stage, [hLine, ruler], 0x0b2fb0), title: 'Gravitational potential energy', info: 'E<sub>p</sub> = mgh. It depends on the height above the lowest point. Shown in blue.' },
  ke: { objects: [vGroup], ...highlighter(stage, [vLine, cone], 0xc2300f), title: 'Kinetic energy', info: 'E<sub>k</sub> = ½mv². It depends on speed, so it is largest at the bottom of the track.' },
  ball: { objects: [ball], on: () => (ballOn = true), off: () => (ballOn = false), title: 'The ball (m = 2.0 kg)', info: 'Its colour shows the split between GPE (blue) and KE (orange).', priority: -1 },
  track: { objects: [trackGroup], ...trackHi, title: 'The track', info: 'Heights are measured from its lowest point (h = 0). It is frictionless unless you switch friction on.', priority: 1 },
  thermal: { objects: [], ...thermHi, title: 'Thermal energy store', info: 'Work done against friction heats the ball, track and air. This energy is dissipated, so it is wasted.' },
});
