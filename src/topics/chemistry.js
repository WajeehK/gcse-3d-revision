import { initPage } from '../core/page.js';
import { THREE, createStage, tag, fatLine, gridPlane, circlePts, smooth, lerp, INK } from '../core/stage.js';
import { createTimeline } from '../core/timeline.js';
import { linkTerms, highlighter } from '../core/links.js';

initPage();

const SHELL_R = [0.82, 1.38, 1.98], NA_E = 0xf08a24, CL_E = 0x0f9d74;
const stage = createStage(document.getElementById('stage'), {
  target: [0, -0.35, 0], camera: [0, 1.6, 14], frame: [11.8, 7.7], polar: [0.7, 2.2], azimuth: [-0.9, 0.9],
});
const { scene } = stage;
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const grid = gridPlane(30, 0.5, { opacity: 0.4 }); grid.position.z = -0.6; scene.add(grid);

// ---------- builders ----------
function nucleus(p, n) {
  const total = p + n, rs = 0.115;
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(rs, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, emissive: 0x000000 }), total);
  const R = rs * Math.cbrt(total) * 1.02;
  const order = [...Array(total).keys()].sort((a, b) => Math.sin(a * 12.9898 + b) - 0.0001 * b); // deterministic mix
  const m = new THREE.Matrix4(), cp = new THREE.Color('#e5484d'), cn = new THREE.Color('#c9c2b2');
  for (let i = 0; i < total; i++) {
    const k = i + 0.5, phi = Math.acos(1 - (2 * k) / total), th = Math.PI * (1 + Math.sqrt(5)) * k, r = R * Math.cbrt(k / total);
    m.makeTranslation(r * Math.sin(phi) * Math.cos(th), r * Math.sin(phi) * Math.sin(th), r * Math.cos(phi));
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, (i % total) < 0 ? cp : (order.indexOf(i) < p ? cp : cn));
  }
  mesh.instanceColor.needsUpdate = true;
  return mesh;
}
const eGeo = new THREE.SphereGeometry(0.105, 20, 14);
function atom(symbol, p, n, config, eColor, x) {
  const g = new THREE.Group(); g.position.x = x; scene.add(g);
  const nuc = nucleus(p, n); g.add(nuc);
  const shells = [], electrons = [], spin = [];
  config.forEach((count, i) => {
    const sg = new THREE.Group(); g.add(sg);
    const ring = fatLine(circlePts(SHELL_R[i], 128), { width: 1.4, opacity: 0.5 });
    g.add(ring); shells.push(ring);
    const slots = i === 0 ? 2 : 8;
    const list = [];
    for (let k = 0; k < count; k++) {
      const e = new THREE.Mesh(eGeo, new THREE.MeshStandardMaterial({ color: eColor, roughness: 0.35, emissive: 0x000000 }));
      e.userData.a0 = (k / slots) * Math.PI * 2 + i * 0.4; e.userData.r = SHELL_R[i];
      sg.add(e); list.push(e);
    }
    electrons.push(list); spin.push(sg);
  });
  const name = tag('', 'big'); name.position.set(0, 2.85, 0); g.add(name);
  const card = tag('', 'atom-card ' + symbol.toLowerCase()); card.position.set(0, -3.05, 0); g.add(card);
  const ringHit = new THREE.Mesh(new THREE.RingGeometry(SHELL_R[0] - 0.12, SHELL_R[config.length - 1] + 0.12, 64), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  g.add(ringHit);
  return { g, nuc, shells, electrons, spin, name, card, ringHit };
}

const na = atom('Na', 11, 12, [2, 8, 1], NA_E, -3.2);
const cl = atom('Cl', 17, 18, [2, 8, 7], CL_E, 3.2);
// the transferring electron is Na's 3rd-shell electron, moved to the scene root
const ex = na.electrons[2][0];
scene.attach(ex);
const exTag = tag('e⁻', 'plain'); exTag.el.style.color = '#d9700f'; exTag.position.set(0.22, 0.24, 0); ex.add(exTag);
const naShell3 = na.shells[2];
// brackets + charges
function brackets(group, r, sign, color) {
  const b = new THREE.Group(); group.add(b);
  const k = 0.32;
  const L = fatLine([V(-r + k, r), V(-r, r), V(-r, -r), V(-r + k, -r)], { width: 2, color });
  const Rr = fatLine([V(r - k, r), V(r, r), V(r, -r), V(r - k, -r)], { width: 2, color });
  const ch = tag(sign, 'charge'); ch.el.style.color = '#' + new THREE.Color(color).getHexString(); ch.position.set(r + 0.28, r + 0.1, 0);
  b.add(L, Rr, ch); b.userData.lines = [L, Rr]; b.userData.charge = ch;
  return b;
}
const naBr = brackets(na.g, 1.72, '+', 0xd9700f), clBr = brackets(cl.g, 2.2, '−', 0x0f9d74);
// attraction
const attr = new THREE.Group(); scene.add(attr);
const attrLine = fatLine([V(-1, 0), V(1, 0)], { width: 2, color: INK, dashed: true, dash: 0.12, gap: 0.1, opacity: 0.8 });
const coneG = new THREE.ConeGeometry(0.1, 0.26, 16);
const c1 = new THREE.Mesh(coneG, new THREE.MeshBasicMaterial({ color: INK })), c2 = new THREE.Mesh(coneG, c1.material);
c1.rotation.z = Math.PI / 2; c2.rotation.z = -Math.PI / 2;
const attrTag = tag('electrostatic<br>attraction', 'plain attr'); attrTag.position.set(0, 0.42, 0);
const attrHit = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
attr.add(attrLine, c1, c2, attrTag, attrHit);

// ---------- timeline ----------
const T = { tr0: 2.4, tr1: 6.0, ion0: 6.2, ion1: 7.6, at0: 8.4, at1: 10.2, end: 12 };
const chapters = [
  { t: 0, label: 'Two neutral atoms: Na 2,8,1 and Cl 2,8,7', short: 'Atoms' },
  { t: T.tr0, label: 'Sodium transfers its outer electron to chlorine', short: 'Transfer' },
  { t: T.ion0, label: 'Ions form: Na⁺ [2,8] and Cl⁻ [2,8,8]', short: 'Ions' },
  { t: T.at0, label: 'Opposite charges attract: the ionic bond', short: 'Ionic bond' },
];
const eq1 = document.getElementById('eq1'), eq2 = document.getElementById('eq2');
let tNow = 0, lastState = '';
const tmpV = V(0, 0), from = V(0, 0), to = V(0, 0), ctrl = V(0, 0);
function slotPos(a, i, k, slots, time, target) { // world pos of a shell slot
  const ang = (k / slots) * Math.PI * 2 + i * 0.4 + a.spin[i].rotation.z;
  return target.set(Math.cos(ang) * SHELL_R[i], Math.sin(ang) * SHELL_R[i], 0).multiply(a.g.scale).add(a.g.position);
}
function cardHTML(sym, ion, e, charge, cfg) {
  return `<b>${ion ? (sym === 'Na' ? 'Sodium ion, Na⁺' : 'Chloride ion, Cl⁻') : (sym === 'Na' ? 'Sodium atom, Na' : 'Chlorine atom, Cl')}</b>` +
    `<div class="row"><span>protons</span><span>${sym === 'Na' ? 11 : 17}</span></div>` +
    `<div class="row"><span>electrons</span><span>${e}</span></div>` +
    `<div class="row"><span>charge</span><span class="chg">${charge}</span></div>` +
    `<div class="row"><span>shells</span><span>${cfg}</span></div>`;
}
function update(t) { tNow = t; }
function frame(dt) {
  const t = tNow;
  // ambient spin
  [na, cl].forEach((a) => a.spin.forEach((s, i) => (s.rotation.z += dt * (0.32 / (i + 1)) * (a === na ? 1 : -1))));
  // electrons on shells
  [na, cl].forEach((a) => a.electrons.forEach((list) => list.forEach((e) => { if (e === ex) return; e.position.set(Math.cos(e.userData.a0) * e.userData.r, Math.sin(e.userData.a0) * e.userData.r, 0); })));
  // positions: ions drift together
  const pAt = smooth(T.at0, T.at1, t);
  na.g.position.x = lerp(-3.2, -2.85, pAt); cl.g.position.x = lerp(3.2, 2.85, pAt);
  const pIon = smooth(T.ion0, T.ion1, t);
  na.g.scale.setScalar(lerp(1, 0.94, pIon)); cl.g.scale.setScalar(lerp(1, 1.04, pIon));
  // transfer
  const p = smooth(T.tr0, T.tr1, t);
  slotPos(na, 2, 0, 8, t, from); // Na outer electron spot (rotates with Na shell 3)
  from.copy(V(Math.cos(0.8) * SHELL_R[2], Math.sin(0.8) * SHELL_R[2], 0).applyAxisAngle(V(0, 0, 1), na.spin[2].rotation.z).multiply(na.g.scale).add(na.g.position));
  slotPos(cl, 2, 7, 8, t, to);
  ctrl.set((from.x + to.x) / 2, 2.7, 0.6);
  const q = 1 - p;
  ex.position.set(q * q * from.x + 2 * q * p * ctrl.x + p * p * to.x, q * q * from.y + 2 * q * p * ctrl.y + p * p * to.y, q * q * from.z + 2 * q * p * ctrl.z + p * p * to.z);
  ex.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.45);
  exTag.el.classList.toggle('hidden', !(p > 0.02 && p < 0.98));
  naShell3.material.opacity = 0.5 * (1 - pIon);
  naShell3.visible = pIon < 0.999;
  // brackets / charges
  [naBr, clBr].forEach((b) => { b.userData.lines.forEach((l) => (l.material.opacity = pIon)); b.userData.charge.el.style.opacity = pIon; b.visible = pIon > 0.001; });
  // attraction
  attr.visible = pAt > 0.001 || t >= T.at0;
  const ax0 = na.g.position.x + 1.62 * na.g.scale.x + 0.12, ax1 = cl.g.position.x - 2.2 * cl.g.scale.x - 0.12;
  attrLine.setPoints([V(ax0 + 0.22, 0), V(ax1 - 0.22, 0)]);
  c1.position.set(ax0 + 0.08, 0, 0); c2.position.set(ax1 - 0.08, 0, 0);
  attrHit.position.set((ax0 + ax1) / 2, 0.15, 0); attrHit.scale.set(Math.max(0.2, ax1 - ax0), 1, 1);
  attrTag.position.set((ax0 + ax1) / 2, 0.5, 0);
  const pa = smooth(T.at0, T.at0 + 0.8, t);
  attrLine.material.opacity = 0.8 * pa; c1.material.opacity = pa; c1.material.transparent = true; attrTag.el.style.opacity = pa;
  // live data
  const arrived = p >= 0.985, ion = t >= T.ion0;
  const state = `${arrived}|${ion}`;
  if (state !== lastState) {
    na.card.el.innerHTML = cardHTML('Na', ion, arrived ? 10 : 11, arrived ? '+1' : '0', arrived ? '2,8' : '2,8,1');
    cl.card.el.innerHTML = cardHTML('Cl', ion, arrived ? 18 : 17, arrived ? '−1' : '0', arrived ? '2,8,8' : '2,8,7');
    na.name.el.textContent = ion ? 'Na⁺' : 'Na'; cl.name.el.textContent = ion ? 'Cl⁻' : 'Cl';
    if (lastState) [na.card.el, cl.card.el].forEach((e) => { e.classList.remove('flash'); void e.offsetWidth; e.classList.add('flash'); });
    lastState = state;
  }
  eq1.style.opacity = eq2.style.opacity = t >= T.tr0 ? 1 : 0.35;
}
const tl = createTimeline(document.getElementById('timeline'), { duration: T.end, chapters, onUpdate: update, rate: 0.85 });
stage.onFrame((dt) => { tl.tick(dt); frame(dt); });
window.__tl = tl;
na.name.el.style.color = '#d9700f'; cl.name.el.style.color = '#0f9d74';

// ---------- hover links ----------
linkTerms(stage, {
  nucleus: { objects: [na.nuc, cl.nuc], ...highlighter(stage, [na.nuc, cl.nuc], 0xffd24a), title: 'Nucleus', info: 'Protons (red) and neutrons (grey). Na: 11p + 12n. Cl: 17p + 18n. Almost all the mass is here.', priority: -1 },
  shells: { objects: [na.ringHit, cl.ringHit], ...highlighter(stage, [...na.shells, ...cl.shells], 0x0f9d74), title: 'Electron shells', info: 'Shells fill from the inside out: 2 in the first shell, then up to 8, then 8.', priority: 2 },
  outer: { objects: [ex], ...highlighter(stage, [ex], 0xff3b00), title: 'Outer electron', info: 'Sodium’s single outer electron. Losing it leaves a full outer shell [2,8].', priority: -2 },
  naion: { objects: [naBr], ...highlighter(stage, [naBr, ...na.shells.slice(0, 2)], 0xd9700f), title: 'Positive ion, Na⁺', info: '11 protons and 10 electrons, so the overall charge is +1.' },
  clion: { objects: [clBr], ...highlighter(stage, [clBr, ...cl.shells], 0x0f9d74), title: 'Negative ion, Cl⁻', info: '17 protons and 18 electrons, so the overall charge is −1. It is called a chloride ion.' },
  attraction: { objects: [attr], ...highlighter(stage, [attrLine, c1], 0xe5484d), title: 'Electrostatic attraction', info: 'The strong force between oppositely charged ions. This is the ionic bond.' },
});
