import { initPage } from '../core/page.js';
import { THREE, createStage, tag, fatLine, gridPlane, circlePts, INK } from '../core/stage.js';
import { createTimeline } from '../core/timeline.js';
import { linkTerms, highlighter } from '../core/links.js';

initPage();

const R = 3, ACC = 0x2f5bff, ACC2 = 0x7b3fe4, D2R = Math.PI / 180;
const stage = createStage(document.getElementById('stage'), {
  target: [0, 0.35, 0], camera: [0, 0, 14], frame: [9.4, 8.6], polar: [Math.PI / 2 - 0.55, Math.PI / 2 + 0.55], azimuth: [-0.65, 0.65],
});
const { scene } = stage;
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const onC = (deg) => V(Math.cos(deg * D2R) * R, Math.sin(deg * D2R) * R);
const mod = (a, m = 360) => ((a % m) + m) % m;

const grid = gridPlane(26, 0.5); grid.position.z = -0.03; scene.add(grid);
const circle = fatLine(circlePts(R, 200), { width: 2.6 });
const circleHit = new THREE.Mesh(new THREE.TorusGeometry(R, 0.1, 6, 120), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
scene.add(circle, circleHit);

// centre
const centre = new THREE.Group();
centre.add(new THREE.Mesh(new THREE.CircleGeometry(0.075, 24), new THREE.MeshBasicMaterial({ color: INK })));
const oTag = tag('O', 'pt'); oTag.position.set(-0.05, -0.32, 0); centre.add(oTag);
const oHit = new THREE.Mesh(new THREE.CircleGeometry(0.3, 16), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
centre.add(oHit);
scene.add(centre);

// lines
const L = (color = INK, width = 2, extra = {}) => { const l = fatLine([V(0, 0), V(1, 0)], { color, width, ...extra }); l.position.z = 0.01; scene.add(l); return l; };
const OA = L(INK, 1.8), OB = L(INK, 1.8), PA = L(ACC, 2.4), PB = L(ACC, 2.4), QA = L(ACC2, 2.4), QB = L(ACC2, 2.4);
const AB = L(INK, 2.2);
const ABdash = L(INK, 1.4, { dashed: true, dash: 0.12, gap: 0.1, opacity: 0.45 });

// segment shading
const segMat = new THREE.MeshBasicMaterial({ color: 0xdfe6ff, transparent: true, opacity: 0.6, depthWrite: false });
const segment = new THREE.Mesh(new THREE.BufferGeometry(), segMat); segment.position.z = -0.01; scene.add(segment);

// angle markers
function makeAngle(color, r = 0.62) {
  const g = new THREE.Group(); g.position.z = 0.02;
  const fill = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.16, depthWrite: false }));
  const arc = fatLine(circlePts(r, 40), { color, width: 2 });
  const lab = tag('', 'big');
  lab.el.style.color = '#' + new THREE.Color(color).getHexString();
  g.add(fill, arc, lab);
  scene.add(g);
  return {
    g, fill, arc, lab,
    set(vertex, start, sweep, text, rad = r) {
      g.position.set(vertex.x, vertex.y, 0.02);
      fill.geometry.dispose(); fill.geometry = new THREE.CircleGeometry(rad, 48, start, sweep);
      arc.setPoints(circlePts(rad, 40, start, start + sweep));
      const mid = start + sweep / 2;
      lab.position.set(Math.cos(mid) * (rad + 0.5), Math.sin(mid) * (rad + 0.5), 0);
      lab.el.textContent = text;
    },
  };
}
const angO = makeAngle(INK, 0.55), angP = makeAngle(ACC), angQ = makeAngle(ACC2);
// right-angle marker
const rightG = new THREE.Group(); scene.add(rightG);
const rightL = fatLine([V(0, 0), V(1, 0), V(1, 1)], { color: ACC, width: 2 });
const rightF = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: ACC, transparent: true, opacity: 0.16, depthWrite: false }));
const rightTag = tag('90°', 'big'); rightTag.el.style.color = '#2f5bff';
rightG.add(rightL, rightF, rightTag);

// points
const pts = {};
function makePoint(name, color) {
  const g = new THREE.Group(); g.position.z = 0.04;
  const halo = new THREE.Mesh(new THREE.CircleGeometry(0.27, 32), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.14, depthWrite: false }));
  const ring = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.11, 32), new THREE.MeshBasicMaterial({ color }));
  const hit = new THREE.Mesh(new THREE.CircleGeometry(0.5, 16), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
  ring.position.z = 0.001; dot.position.z = 0.002;
  const t = tag(name, 'pt'); t.el.style.color = '#' + new THREE.Color(color).getHexString();
  g.add(halo, ring, dot, hit, t);
  hit.userData.drag = name;
  scene.add(g);
  pts[name] = { g, halo, t, hit, deg: 0 };
}
makePoint('A', INK); makePoint('B', INK); makePoint('P', ACC); makePoint('Q', ACC2);

// ---------- state ----------
const TH = [
  { A: 215, B: 325, P: 90, Q: 60 },
  { A: 180, B: 0, P: 90, Q: 60 },
  { A: 210, B: 330, P: 120, Q: 40 },
];
let ch = 0;
const fmt = (x) => { const r = Math.round(x * 2) / 2; return (Number.isInteger(r) ? r.toFixed(0) : r.toFixed(1)) + '°'; };
function inscribed(v, a, b) { // angle at v between va and vb
  const a1 = Math.atan2(a.y - v.y, a.x - v.x), a2 = Math.atan2(b.y - v.y, b.x - v.x);
  let sw = a2 - a1; while (sw <= -Math.PI) sw += 2 * Math.PI; while (sw > Math.PI) sw -= 2 * Math.PI;
  return sw >= 0 ? { start: a1, sweep: sw } : { start: a2, sweep: -sw };
}
const inArc = (from, to, x) => mod(x - from) < mod(to - from); // ccw from 'from' to 'to'
const vals = document.getElementById('thm-vals'), check = document.getElementById('thm-check'), thmN = document.getElementById('thm-n');

function render() {
  const s = TH[ch];
  const A = onC(s.A), B = onC(s.B), P = onC(s.P), Q = onC(s.Q), O = V(0, 0);
  const set = (l, a, b) => l.setPoints([a, b]);
  for (const [k, p] of Object.entries(pts)) {
    p.deg = s[k];
    const pos = onC(s[k]); p.g.position.set(pos.x, pos.y, 0.04);
    p.t.position.set(Math.cos(s[k] * D2R) * 0.42, Math.sin(s[k] * D2R) * 0.42, 0);
  }
  const show = (on, ...objs) => objs.forEach((o) => (o.visible = on));
  show(ch === 0, OA, OB, ABdash); show(ch !== 0, AB);
  show(ch === 2, QA, QB, angQ.g, pts.Q.g, segment);
  show(ch !== 1, angP.g); show(ch === 1, rightG); show(ch !== 2, angO.g);
  set(OA, O, A); set(OB, O, B); set(PA, P, A); set(PB, P, B); set(QA, Q, A); set(QB, Q, B); set(AB, A, B); set(ABdash, A, B);

  // angle at P
  const ip = inscribed(P, A, B);
  angP.set(P, ip.start, ip.sweep, fmt(ip.sweep / D2R));
  // centre angle: arc AB not containing P
  let cStart, cSweep;
  if (inArc(s.A, s.B, s.P)) { cStart = s.B; cSweep = mod(s.A - s.B); } else { cStart = s.A; cSweep = mod(s.B - s.A); }
  if (ch === 1) { cStart = s.B; cSweep = 180; }
  angO.set(O, cStart * D2R, cSweep * D2R, fmt(cSweep), 0.55);
  { const m = (cStart + cSweep / 2) * D2R; oTag.position.set(-Math.cos(m) * 0.3, -Math.sin(m) * 0.3, 0); }
  const pAng = ip.sweep / D2R;

  if (ch === 0) {
    thmN.textContent = 'Theorem 1 · centre';
    vals.innerHTML = `<div><span>∠AOB</span><span>${fmt(cSweep)}</span></div><div class="c1"><span>∠APB</span><span>${fmt(pAng)}</span></div>`;
    check.textContent = `${fmt(cSweep)} = 2 × ${fmt(pAng)}  ✓`; check.className = 'sub ok';
  } else if (ch === 1) {
    // right angle marker
    const ua = A.clone().sub(P).normalize().multiplyScalar(0.36), ub = B.clone().sub(P).normalize().multiplyScalar(0.36);
    rightG.position.set(P.x, P.y, 0.02);
    rightL.setPoints([ua, ua.clone().add(ub), ub]);
    rightF.geometry.dispose();
    rightF.geometry = new THREE.BufferGeometry().setFromPoints([V(0, 0), ua, ua.clone().add(ub), V(0, 0), ua.clone().add(ub), ub]);
    const mid = ua.clone().add(ub).normalize().multiplyScalar(0.95); rightTag.position.copy(mid);
    thmN.textContent = 'Theorem 2 · semicircle';
    vals.innerHTML = `<div><span>∠AOB (diameter)</span><span>180°</span></div><div class="c1"><span>∠APB</span><span>${fmt(pAng)}</span></div>`;
    check.textContent = `½ × 180° = 90°  ✓`; check.className = 'sub ok';
  } else {
    const iq = inscribed(Q, A, B);
    angQ.set(Q, iq.start, iq.sweep, fmt(iq.sweep / D2R));
    const qAng = iq.sweep / D2R;
    // segment containing P: arc from B ccw to A if P is in it
    const pSide = inArc(s.B, s.A, s.P);
    const from = pSide ? s.B : s.A, len = pSide ? mod(s.A - s.B) : mod(s.B - s.A);
    const shape = [];
    for (let i = 0; i <= 64; i++) { const d = (from + (len * i) / 64) * D2R; shape.push(new THREE.Vector2(Math.cos(d) * R, Math.sin(d) * R)); }
    segment.geometry.dispose(); segment.geometry = new THREE.ShapeGeometry(new THREE.Shape(shape));
    const same = inArc(s.B, s.A, s.Q) === pSide;
    thmN.textContent = 'Theorem 3 · segment';
    vals.innerHTML = `<div class="c1"><span>∠APB</span><span>${fmt(pAng)}</span></div><div class="c2"><span>∠AQB</span><span>${fmt(qAng)}</span></div>`;
    if (same) { check.textContent = `Same segment: ${fmt(pAng)} = ${fmt(qAng)}  ✓`; check.className = 'sub ok'; }
    else { check.textContent = `Opposite segments: ${fmt(pAng)} + ${fmt(qAng)} = 180° (cyclic quadrilateral)`; check.className = 'sub'; }
  }
}

// ---------- timeline ----------
const CH = 7;
const chapters = [
  { t: 0, label: 'Angle at the centre is twice the angle at the circumference', short: 'Centre' },
  { t: CH, label: 'The angle in a semicircle is 90°', short: 'Semicircle' },
  { t: CH * 2, label: 'Angles in the same segment are equal', short: 'Same segment' },
];
function animate(t) {
  ch = Math.min(2, Math.floor(t / CH));
  const u = (t - ch * CH) / CH, s = TH[ch], d = mod(s.A - s.B);
  const w = Math.sin(2 * Math.PI * u);
  if (ch === 2) { s.P = Math.round(s.B + d * (0.7 + 0.18 * w)); s.Q = Math.round(s.B + d * (0.3 + 0.15 * Math.sin(2 * Math.PI * u + 1))); }
  else s.P = Math.round(s.B + d * (0.5 + 0.36 * w));
  s.P = mod(s.P); s.Q = mod(s.Q);
  render();
}
const tl = createTimeline(document.getElementById('timeline'), { duration: CH * 3, chapters, onUpdate: animate, rate: 1 });
stage.onFrame((dt) => tl.tick(dt));
animate(0);
window.__tl = tl;
if (location.search.includes('debug')) window.__dbg = { stage, pts };

// ---------- dragging ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(V(0, 0, 1), 0), hitP = V(0, 0);
let drag = null;
function setNdc(e) { const r = stage.dom.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, stage.camera); }
const handles = () => Object.values(pts).filter((p) => p.g.visible).map((p) => p.hit);
stage.canvasHost.addEventListener('pointerdown', (e) => {
  setNdc(e);
  const h = ray.intersectObjects(handles(), false)[0];
  if (!h) return;
  e.stopPropagation(); e.preventDefault();
  drag = h.object.userData.drag; tl.pause(); stage.controls.enabled = false;
  stage.dom.setPointerCapture?.(e.pointerId);
}, { capture: true });
window.addEventListener('pointermove', (e) => {
  if (!drag) {
    if (e.pointerType === 'mouse' && !e.buttons && e.target === stage.dom) { setNdc(e); stage.dom.classList.toggle('grab', !!ray.intersectObjects(handles(), false)[0]); }
    return;
  }
  setNdc(e);
  if (!ray.ray.intersectPlane(plane, hitP)) return;
  const deg = mod(Math.round(Math.atan2(hitP.y, hitP.x) / D2R));
  const s = TH[ch], next = { ...s, [drag]: deg };
  if (ch === 1) { if (drag === 'A') next.B = mod(deg + 180); if (drag === 'B') next.A = mod(deg + 180); }
  const keys = ch === 2 ? ['A', 'B', 'P', 'Q'] : ['A', 'B', 'P'];
  for (const a of keys) for (const b of keys) if (a < b) { const g = Math.min(mod(next[a] - next[b]), mod(next[b] - next[a])); if (g < 5) return; }
  Object.assign(s, next);
  render();
});
window.addEventListener('pointerup', () => { if (drag) { drag = null; stage.controls.enabled = true; setTimeout(() => { if (!drag) tl.play(); }, 4000); } });

// ---------- hover links ----------
linkTerms(stage, {
  centre: { objects: [centre], ...highlighter(stage, [centre], ACC), title: 'Centre O', info: 'Every point on the circle is the same distance (the radius) from O.', priority: -1 },
  radius: { objects: [OA, OB], ...highlighter(stage, [OA, OB], ACC), title: 'Radii OA and OB', info: 'OA = OB, so triangle AOB is isosceles.' },
  circumference: { objects: [circleHit], ...highlighter(stage, [circle], ACC), title: 'Circumference', info: 'P is “at the circumference” because it lies on the circle itself.', priority: 2 },
  chord: { objects: [AB, ABdash], ...highlighter(stage, [AB, ABdash], ACC), title: 'Chord AB', info: 'A straight line joining two points on the circle. Every angle here is subtended by AB.' },
  diameter: { objects: [], ...highlighter(stage, [AB], ACC), title: 'Diameter', info: 'A chord through the centre. It splits the circle into two semicircles.' },
  angleCentre: { objects: [angO.fill], ...highlighter(stage, [angO.fill, angO.arc], ACC), title: 'Angle at the centre', info: 'Measured at O between the two radii, on the side away from P.', priority: 1 },
  angleCirc: { objects: [angP.fill, angQ.fill], ...highlighter(stage, [angP.fill, angP.arc, PA, PB], 0x0a2db8), title: 'Angle at the circumference', info: 'Measured at a point on the circle, between the lines to A and B.', priority: 1 },
  segment: { objects: [segment], ...highlighter(stage, [segment], 0x9db0ff), title: 'Segment', info: 'The region between a chord and an arc. P and Q sit in the same segment.', priority: 3 },
});
