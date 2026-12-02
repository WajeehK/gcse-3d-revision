import { initPage } from '../core/page.js';
import { THREE, createStage, tag, fatLine, gridPlane, smooth, lerp, INK } from '../core/stage.js';
import { createTimeline } from '../core/timeline.js';
import { linkTerms, highlighter } from '../core/links.js';

initPage();

const stage = createStage(document.getElementById('stage'), {
  target: [0, -0.1, 0], camera: [3.2, 3.4, 12], frame: [8.8, 7.6], polar: [0.2, 2.6],
});
const { scene } = stage;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const floor = gridPlane(30, 0.5, { opacity: 0.45 }); floor.rotation.x = -Math.PI / 2; floor.position.y = -3.1; scene.add(floor);
const cell = new THREE.Group(); scene.add(cell);

// ---------- cell shape ----------
const RAD = 3, SQ = 0.8;
const shapeR = (d) => RAD * (1 + 0.045 * Math.sin(3 * d.x + 1.3) + 0.04 * Math.sin(4 * d.y + 2.1) + 0.035 * Math.sin(5 * d.z + 0.4) + 0.02 * Math.sin(7 * (d.x + d.z)));
const surf = (d, out = V(0, 0, 0)) => { const r = shapeR(d); return out.set(d.x * r, d.y * r * SQ, d.z * r); };
const dirOf = (phi, th) => V(-Math.cos(phi) * Math.sin(th), Math.cos(th), Math.sin(phi) * Math.sin(th));
function inside(p, margin) { // is point inside membrane with margin (0..1)
  const l = Math.hypot(p.x, p.y / SQ, p.z); if (!l) return true;
  const d = V(p.x / l, p.y / SQ / l, p.z / l);
  return l < shapeR(d) * margin;
}

// membrane (fresnel shader)
const memMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { uColor: { value: new THREE.Color('#f6d2dc') }, uRim: { value: new THREE.Color('#c2417f') }, uOpacity: { value: 1 }, uHi: { value: 0 }, uHiColor: { value: new THREE.Color('#ff2d7a') } },
  vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `uniform vec3 uColor; uniform vec3 uRim; uniform float uOpacity; uniform float uHi; uniform vec3 uHiColor; varying vec3 vN; varying vec3 vV;
    void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; float f = pow(1.0 - abs(dot(n, vV)), 2.0);
      vec3 c = mix(uColor, uRim, f * 0.85); c = mix(c, uHiColor, uHi * 0.55);
      float a = (mix(0.16, 0.9, f) + uHi * 0.2) * uOpacity; gl_FragColor = vec4(c, a); }`,
});
const membrane = new THREE.Mesh(new THREE.BufferGeometry(), memMat);
membrane.renderOrder = 3;
cell.add(membrane);
const rimA = fatLine([V(0, 0, 0), V(0, 1, 0)], { color: 0xc2417f, width: 2.4 }), rimB = fatLine([V(0, 0, 0), V(0, 1, 0)], { color: 0xc2417f, width: 2.4 });
cell.add(rimA, rimB);
// cut faces (cytoplasm cross-section)
const cytoMat = new THREE.MeshStandardMaterial({ color: 0xf1cfc2, emissive: 0x000000, roughness: 1, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
const faceA = new THREE.Mesh(new THREE.BufferGeometry(), cytoMat), faceB = new THREE.Mesh(new THREE.BufferGeometry(), cytoMat);
faceA.renderOrder = faceB.renderOrder = 2;
cell.add(faceA, faceB);

function meridian(phi, n = 48) { const pts = []; for (let i = 0; i <= n; i++) pts.push(surf(dirOf(phi, (i / n) * Math.PI))); return pts; }
function faceGeo(pts) {
  const pos = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], a0 = V(0, a.y, 0), b0 = V(0, b.y, 0);
    pos.push(a0.x, a0.y, a0.z, a.x, a.y, a.z, b.x, b.y, b.z, a0.x, a0.y, a0.z, b.x, b.y, b.z, b0.x, b0.y, b0.z);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
let lastW = -1;
function setCut(w) {
  if (Math.abs(w - lastW) < 1e-4) return; lastW = w;
  const p0 = Math.PI / 2 + w / 2, len = Math.PI * 2 - Math.max(w, 1e-4);
  const g = new THREE.SphereGeometry(1, 112, 72, p0, len), pa = g.attributes.position, v = V(0, 0, 0);
  for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).normalize(); surf(v, v); pa.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals();
  membrane.geometry.dispose(); membrane.geometry = g;
  const open = w > 0.01;
  [rimA, rimB, faceA, faceB].forEach((o) => (o.visible = open));
  if (open) {
    const mA = meridian(p0), mB = meridian(p0 + len);
    rimA.setPoints(mA); rimB.setPoints(mB);
    faceA.geometry.dispose(); faceA.geometry = faceGeo(mA);
    faceB.geometry.dispose(); faceB.geometry = faceGeo(mB);
  }
}
setCut(0);

// cytoplasm granules
{
  const pts = [];
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  while (pts.length < 1800) { const p = V(rnd() * 6 - 3, (rnd() * 6 - 3) * SQ, rnd() * 6 - 3); if (inside(p, 0.95)) pts.push(p.x, p.y, p.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  var granules = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xb07a74, size: 0.028, transparent: true, opacity: 0.45, depthWrite: false }));
  cell.add(granules);
}

// nucleus
const nucleusG = new THREE.Group(); nucleusG.position.set(0.25, 0.1, -0.15); cell.add(nucleusG);
const nucMat = new THREE.MeshStandardMaterial({ color: 0x6a4fc9, roughness: 0.5, emissive: 0x000000 });
const nucleus = new THREE.Mesh(new THREE.SphereGeometry(1.05, 64, 48), nucMat);
nucleus.scale.set(1, 0.9, 1);
nucleusG.add(nucleus);
{ // pores
  const n = 70, m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshStandardMaterial({ color: 0x3b2a86, emissive: 0x000000 }), n), mt = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const k = i + 0.5, phi = Math.acos(1 - 2 * k / n), th = Math.PI * (1 + Math.sqrt(5)) * k; mt.makeTranslation(1.05 * Math.sin(phi) * Math.cos(th), 0.945 * Math.cos(phi), 1.05 * Math.sin(phi) * Math.sin(th)); m.setMatrixAt(i, mt); }
  nucleusG.add(m);
  const nucleolus = new THREE.Mesh(new THREE.SphereGeometry(0.38, 32, 24), new THREE.MeshStandardMaterial({ color: 0x3b2a86, roughness: 0.6 }));
  nucleolus.position.set(0.3, 0.2, 0.55); nucleolus.scale.setScalar(0.6);
  nucleusG.add(nucleolus);
}

// mitochondria with cristae texture
function cristaeTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#ff8a3d'; x.fillRect(0, 0, 256, 128);
  x.strokeStyle = '#c4531a'; x.lineWidth = 5; x.lineCap = 'round';
  for (let i = 0; i < 9; i++) { x.beginPath(); const y0 = 10 + i * 14; for (let u = 0; u <= 256; u += 8) { const y = y0 + Math.sin(u / 18 + i) * 4; u ? x.lineTo(u, y) : x.moveTo(u, y); } x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const mitoMat = new THREE.MeshStandardMaterial({ map: cristaeTexture(), roughness: 0.55, emissive: 0x000000 });
const mitoGeo = new THREE.CapsuleGeometry(0.2, 0.6, 8, 20);
const mitos = [];
const MITO = [[-1.7, 0.6, 0.9, 0.4, 1.2], [-1.9, -0.7, -0.3, 1.2, 0.3], [1.8, -0.9, 0.9, 0.8, 2.1], [2.05, 0.7, -0.5, 2.2, 0.9], [-0.3, -1.5, 1.6, 1.5, 0.4], [0.7, 1.45, 1.3, 0.3, 2.4], [-0.9, 1.2, -1.6, 2.6, 1.1], [1.0, -1.3, -1.6, 0.9, 1.7]];
for (const [x, y, z, a, b] of MITO) {
  const m = new THREE.Mesh(mitoGeo, mitoMat); m.position.set(x, y, z); m.rotation.set(a, b, a * 0.5);
  m.userData.home = m.position.clone(); cell.add(m); mitos.push(m);
}
// ribosomes
const RIBO_N = 420;
const ribo = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshStandardMaterial({ color: 0x2b3a55, roughness: 0.6, emissive: 0x000000 }), RIBO_N);
const riboHome = [];
{
  let s = 99; const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647); const mt = new THREE.Matrix4();
  for (let i = 0; i < RIBO_N;) {
    const p = V(rnd() * 5.6 - 2.8, (rnd() * 5.6 - 2.8) * SQ, rnd() * 5.6 - 2.8);
    if (!inside(p, 0.9) || p.distanceTo(nucleusG.position) < 1.3 || mitos.some((m) => m.position.distanceTo(p) < 0.55)) continue;
    riboHome.push(p); mt.makeTranslation(p.x, p.y, p.z); ribo.setMatrixAt(i++, mt);
  }
  cell.add(ribo);
}

// labels
const labels = {
  nucleus: tag('Nucleus', 'big'), membrane: tag('Cell membrane', 'big'), cytoplasm: tag('Cytoplasm', 'big'), mito: tag('Mitochondrion', 'big'), ribo: tag('Ribosomes', 'big'),
};
labels.nucleus.position.set(0, 1.25, 0); nucleusG.add(labels.nucleus);
labels.mito.position.set(0, 0.55, 0); mitos[2].add(labels.mito);
cell.add(labels.membrane, labels.cytoplasm, labels.ribo);
labels.membrane.position.set(2.2, 2.05, 0.9);
labels.cytoplasm.position.set(1.7, -1.8, 1.6);
labels.ribo.position.copy(riboHome[3]).add(V(0, 0.3, 0));
// scale bar (cell ≈ 6 units ≈ 20 µm, so 3 units ≈ 10 µm)
const bar = new THREE.Group(); bar.position.set(0, -3.05, 3.4); scene.add(bar);
bar.add(fatLine([V(-1.5, 0, 0), V(1.5, 0, 0)], { width: 2, color: INK }), fatLine([V(-1.5, -0.1, 0), V(-1.5, 0.1, 0)], { width: 2, color: INK }), fatLine([V(1.5, -0.1, 0), V(1.5, 0.1, 0)], { width: 2, color: INK }));
const barTag = tag('10 µm', 'plain'); barTag.position.set(0, -0.28, 0); bar.add(barTag);

// ---------- timeline ----------
const chapters = [
  { t: 0, label: 'Whole cell: the cell membrane surrounds everything', short: 'Whole cell' },
  { t: 3, label: 'Cut away the membrane to see the cytoplasm', short: 'Cut away' },
  { t: 6, label: 'Exploded view: each part labelled', short: 'Exploded' },
  { t: 9, label: 'Hover or tap a part to see its function', short: 'Explore' },
];
let tNow = 0, labelsOn = false, hover = null;
const mt = new THREE.Matrix4(), tmp = V(0, 0, 0);
let lastExp = -1;
function update(t) {
  tNow = t;
  cell.rotation.y = 0.7 * Math.sin((Math.min(t, 3) / 3) * Math.PI);
  setCut(smooth(3, 5.6, t) * Math.PI * 0.6);
  const e = smooth(6, 8.4, t);
  memMat.uniforms.uOpacity.value = lerp(1, 0.55, e);
  if (Math.abs(e - lastExp) > 1e-4) {
    lastExp = e;
    nucleusG.position.set(0.25, 0.1 + e * 0.25, -0.15);
    for (const m of mitos) m.position.copy(m.userData.home).multiplyScalar(1 + e * 0.42);
    for (let i = 0; i < RIBO_N; i++) { tmp.copy(riboHome[i]).multiplyScalar(1 + e * 0.12); mt.makeTranslation(tmp.x, tmp.y, tmp.z); ribo.setMatrixAt(i, mt); }
    ribo.instanceMatrix.needsUpdate = true;
  }
  showLabels();
}
function showLabels() {
  const auto = labelsOn || tNow >= 6.6;
  for (const [k, l] of Object.entries(labels)) { l.el.classList.toggle('hidden', !(auto || hover === k)); l.el.classList.toggle('on', hover === k); }
}
const tl = createTimeline(document.getElementById('timeline'), { duration: 11, chapters, onUpdate: update, rate: 0.8 });
stage.onFrame((dt) => tl.tick(dt));
update(0);
window.__tl = tl;
const lb = document.getElementById('labels');
lb.addEventListener('click', () => { labelsOn = !labelsOn; lb.setAttribute('aria-pressed', labelsOn); showLabels(); });

// ---------- hover links ----------
const wrap = (k, h) => ({ on() { hover = k; h.on(); showLabels(); }, off() { if (hover === k) hover = null; h.off(); showLabels(); } });
let memHi = 0, memT = 0;
stage.onFrame((dt) => { memHi += (memT - memHi) * Math.min(1, dt * 12); memMat.uniforms.uHi.value = memHi; });
linkTerms(stage, {
  nucleus: { objects: [nucleusG], ...wrap('nucleus', highlighter(stage, [nucleus], 0x9d7bff)), title: 'Nucleus', info: 'Contains genetic material (DNA in chromosomes) that controls the cell’s activities.', priority: -1 },
  mito: { objects: mitos, ...wrap('mito', highlighter(stage, mitos, 0xffb000)), title: 'Mitochondria', info: 'Site of aerobic respiration, which releases energy for the cell.', priority: -1 },
  ribo: { objects: [ribo], ...wrap('ribo', highlighter(stage, [ribo], 0x2f5bff)), title: 'Ribosomes', info: 'Where proteins are made (protein synthesis). Only visible with an electron microscope.', priority: -1 },
  cytoplasm: { objects: [faceA, faceB, granules], ...wrap('cytoplasm', highlighter(stage, [faceA, granules], 0xff9e7a)), title: 'Cytoplasm', info: 'Jelly-like liquid where most chemical reactions happen, controlled by enzymes.', priority: 1 },
  membrane: { objects: [membrane], ...wrap('membrane', { on: () => (memT = 1), off: () => (memT = 0) }), title: 'Cell membrane', info: 'Controls which substances move into and out of the cell. It is partially permeable.', priority: 2 },
});
