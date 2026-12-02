import * as THREE from 'three';

/** Generic highlight: tints materials of given objects toward a colour. */
export function highlighter(stage, objects, color) {
  const hc = new THREE.Color(color);
  const mats = [];
  const seen = new Set();
  for (const o of objects) o.traverse((n) => {
    const ms = n.material ? (Array.isArray(n.material) ? n.material : [n.material]) : [];
    for (const m of ms) if (!seen.has(m) && m.color) { seen.add(m); mats.push({ m, c: m.color.clone(), e: m.emissive ? m.emissive.clone() : null, op: m.opacity }); }
  });
  let k = 0, target = 0;
  stage.onFrame((dt) => {
    if (Math.abs(target - k) < 1e-3) { if (k === target) return; k = target; }
    else k += (target - k) * Math.min(1, dt * 14);
    for (const x of mats) {
      if (x.e) x.m.emissive.copy(x.e).lerp(hc, k * 0.6);
      else x.m.color.copy(x.c).lerp(hc, k);
      if (x.m.transparent) x.m.opacity = x.op + (Math.min(1, Math.max(x.op, 0.85)) - x.op) * k;
    }
  });
  return { on() { target = 1; }, off() { target = 0; } };
}

/**
 * Two-way term <-> model linking.
 * parts: { key: { objects, on, off, title, info, priority } }
 */
export function linkTerms(stage, parts, { root = document, infoEl = stage.host.querySelector('.info') } = {}) {
  const hit = [];
  for (const [k, p] of Object.entries(parts)) {
    for (const o of p.hit || p.objects || []) o.traverse((n) => { n.userData.part = k; if (n.isMesh || n.isLine || n.isPoints) hit.push(n); });
  }
  const terms = [...root.querySelectorAll('[data-part]')];
  let active = null, pinned = false;

  function set(k) {
    if (k === active) return;
    if (active) { parts[active].off?.(); terms.forEach((t) => t.dataset.part === active && t.classList.remove('is-active')); }
    active = k;
    if (k && parts[k]) {
      parts[k].on?.();
      terms.forEach((t) => t.dataset.part === k && t.classList.add('is-active'));
      if (infoEl) { infoEl.innerHTML = `<strong>${parts[k].title || k}</strong><span>${parts[k].info || ''}</span>`; infoEl.classList.add('show'); }
    } else if (infoEl) infoEl.classList.remove('show');
    document.querySelectorAll('[data-hud-part]').forEach((e) => e.classList.toggle('is-active', e.dataset.hudPart === k));
  }
  for (const t of terms) {
    t.tabIndex = 0;
    t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { pinned = false; set(t.dataset.part); } });
    t.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !pinned) set(null); });
    t.addEventListener('click', () => { if (active === t.dataset.part && pinned) { pinned = false; set(null); } else { pinned = true; set(t.dataset.part); } });
    t.addEventListener('focus', () => set(t.dataset.part));
    t.addEventListener('blur', () => { if (!pinned) set(null); });
  }

  const ray = new THREE.Raycaster();
  ray.params.Line.threshold = 0.12;
  ray.params.Points.threshold = 0.1;
  const ptr = new THREE.Vector2();
  let dirty = false, inside = false, down = null;
  const dom = stage.dom;
  function pick() {
    ray.setFromCamera(ptr, stage.camera);
    const hits = ray.intersectObjects(hit, false).filter((h) => h.object.visible !== false && isVisible(h.object));
    hits.sort((a, b) => (parts[a.object.userData.part].priority || 0) - (parts[b.object.userData.part].priority || 0) || a.distance - b.distance);
    return hits[0]?.object.userData.part || null;
  }
  function toNdc(e) { const r = dom.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); }
  dom.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || e.buttons) return; toNdc(e); dirty = true; inside = true; });
  dom.addEventListener('pointerleave', () => { inside = false; if (!pinned) set(null); dom.classList.remove('pointer'); });
  dom.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  dom.addEventListener('pointerup', (e) => {
    if (!down || e.pointerType === 'mouse') return;
    if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8) { toNdc(e); const k = pick(); pinned = !!k; set(k === active ? null : k); }
  });
  stage.onFrame(() => {
    if (!dirty || !inside) return;
    dirty = false;
    const k = pick();
    dom.classList.toggle('pointer', !!k);
    if (!pinned || k) { pinned = false; set(k); }
  });
  return { set, get active() { return active; } };
}
function isVisible(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
