/**
 * Folio interactive engine.
 * A model is a plain config object:
 *  { title, view:[w,h], dur, loop, steps:[{label,short,d,info}], sliders:[{k,label,min,max,step,v,unit}],
 *    choose:[{k,label,opts:[[value,label],...],v}], parts:{key:{title,info,terms:[...]}},
 *    init(state)?, draw(S) -> svg body string, layers(S)? -> [{part,z,body}] (2.5D explorer),
 *    out(S)? -> [[label, value],...], live?:bool (redraw every frame) }
 * S = { t, u, step, p, v, on, ex, dt, st }  (u = t/dur, p = progress within current step, ex = explode 0..1)
 */
import { createTimeline } from '../core/timeline.js';

const RESET = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9"/><path d="M2.5 2.5v3h3"/></svg>';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmtV = (sl, x) => (sl.fmt ? sl.fmt(x) : (+x).toFixed(sl.dp ?? (sl.step < 1 ? (String(sl.step).split('.')[1] || '').length : 0))) + (sl.unit ? ` ${sl.unit}` : '');

export function mountModel(col, cfg, notesRoot) {
  const [W, H] = cfg.view || [640, 420];
  const parts = cfg.parts || {};
  const steps = cfg.steps || [];
  let acc = 0;
  const chapters = steps.map((s) => { const c = { t: acc, label: s.label, short: s.short }; acc += s.d || 3; return c; });
  const dur = steps.length ? acc : cfg.dur || 8;
  const v = {};
  (cfg.sliders || []).forEach((s) => { v[s.k] = s.v; });
  (cfg.choose || []).forEach((c) => { v[c.k] = c.v ?? c.opts[0][0]; });
  const initPts = () => Object.fromEntries(Object.entries(cfg.pts || {}).map(([k, q]) => [k, [...q]]));
  const S = { t: 0, u: 0, step: 0, p: 0, v, on: null, ex: 0, dt: 0, st: {}, pt: initPts(), drag: null, moved: false };
  cfg.init?.(S);

  col.innerHTML = `<div class="stage-wrap"><div class="stage m-stage">
    <div class="m-view fig${cfg.layers ? ' m-3d' : ''}"><div class="m-tilt"></div><div class="m-cap" aria-live="polite"></div></div>
    <span class="corner c1"></span><span class="corner c2"></span><span class="corner c3"></span><span class="corner c4"></span>
    <div class="m-tag"><span>Interactive</span>${esc(cfg.title || '')}</div>
    <div class="hud hud-tr">${cfg.layers ? '<button class="btn" data-x type="button" aria-pressed="false"><span class="switch"></span><span class="lbl">Exploded</span></button>' : ''}<button class="btn" data-reset type="button" title="Reset">${RESET}<span class="lbl">Reset</span></button></div>
    <div class="hud info info-tl" aria-live="polite"></div>
    <div class="m-panel"></div>
  </div><div class="m-tl"></div></div>`;
  const $ = (s) => col.querySelector(s);
  const view = $('.m-view'), tilt = $('.m-tilt'), panel = $('.m-panel'), info = $('.info'), cap = $('.m-cap');

  // ---- controls panel
  const sl = (cfg.sliders || []).map((s) => `<label class="m-sl"><span>${s.label}</span><input type="range" min="${s.min}" max="${s.max}" step="${s.step || 1}" value="${s.v}" data-k="${s.k}"><output data-o="${s.k}"></output></label>`).join('');
  const ch = (cfg.choose || []).map((c) => `<div class="m-ch" role="group" aria-label="${esc(c.label || c.k)}">${c.label ? `<span>${c.label}</span>` : ''}<div>${c.opts.map(([val, l]) => `<button type="button" data-c="${c.k}" data-val="${val}">${l}</button>`).join('')}</div></div>`).join('');
  const chips = Object.keys(parts).length && !cfg.noChips ? `<div class="m-chips">${Object.entries(parts).map(([k, p]) => `<button type="button" data-part="${k}">${esc(p.title)}</button>`).join('')}</div>` : '';
  const stepsH = steps.length ? `<div class="m-steps">${steps.map((st, i) => `<button type="button" data-step="${i}">${i + 1}. ${esc(st.short || st.label)}</button>`).join('')}</div>` : '';
  panel.innerHTML = `${stepsH}${ch}${sl ? `<div class="m-sls">${sl}</div>` : ''}${chips}<div class="m-out"></div>`;
  if (!panel.textContent.trim() && !chips && !cfg.out) panel.remove();
  const outEl = $('.m-out');

  let dirty = true;
  const sync = () => {
    (cfg.sliders || []).forEach((s) => { const o = col.querySelector(`[data-o="${s.k}"]`); if (o) o.textContent = fmtV(s, v[s.k]); });
    col.querySelectorAll('[data-c]').forEach((b) => b.classList.toggle('on', String(v[b.dataset.c]) === b.dataset.val));
    dirty = true;
  };
  panel.addEventListener('input', (e) => { const k = e.target.dataset?.k; if (k) { v[k] = +e.target.value; cfg.onChange?.(S, k); sync(); } });
  panel.addEventListener('click', (e) => {
    const sb = e.target.closest('[data-step]'); if (sb) { tl.set(chapters[+sb.dataset.step].t + 0.001); tl.play(); return; }
    const b = e.target.closest('[data-c]'); if (!b) return;
    const c = cfg.choose.find((x) => x.k === b.dataset.c);
    const opt = c.opts.find(([val]) => String(val) === b.dataset.val);
    v[c.k] = opt[0]; cfg.onChange?.(S, c.k); sync();
  });

  // ---- parts: notes <-> model linking
  let active = null, pinned = false;
  function setPart(k) {
    if (k === active) return;
    active = k; S.on = k; dirty = true;
    document.querySelectorAll('[data-part]').forEach((e) => e.closest('.m-view') || e.classList.toggle('is-active', e.dataset.part === k));
    if (k && parts[k]) { info.innerHTML = `<strong>${esc(parts[k].title)}</strong><span>${parts[k].info || ''}</span>`; info.classList.add('show'); }
    else info.classList.remove('show');
  }
  const bindTerm = (el) => {
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { pinned = false; setPart(el.dataset.part); } });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !pinned) setPart(null); });
    el.addEventListener('click', () => { if (pinned && active === el.dataset.part) { pinned = false; setPart(null); } else { pinned = true; setPart(el.dataset.part); } });
  };
  panel.querySelectorAll('[data-part]').forEach(bindTerm);
  view.addEventListener('pointerover', (e) => { const p = e.target.closest?.('[data-part]'); if (p && e.pointerType === 'mouse') { pinned = false; setPart(p.dataset.part); } });
  view.addEventListener('pointerleave', () => { if (!pinned) setPart(null); });
  view.addEventListener('click', (e) => { const a = e.target.closest?.('[data-act]'); if (a && cfg.act) { cfg.act(S, a.dataset.act); dirty = true; } });
  view.addEventListener('click', (e) => { const p = e.target.closest?.('[data-part]'); if (p) { pinned = true; setPart(p.dataset.part); } else if (pinned) { pinned = false; setPart(null); } });
  if (notesRoot) linkNotes(notesRoot, parts).forEach(bindTerm);

  // ---- draggable points (cfg.pts, optional cfg.plane {x0,x1,y0,y1,box:[x,y,w,h]}, cfg.snap, cfg.constrain)
  if (cfg.pts) {
    const toModel = (e) => {
      const svg = tilt.querySelector('svg'); const m = svg?.getScreenCTM(); if (!m) return null;
      const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); let x = q.x, y = q.y;
      const P = cfg.plane;
      if (P) { const [bx, by, bw, bh] = P.box; x = P.x0 + (x - bx) / bw * (P.x1 - P.x0); y = P.y1 - (y - by) / bh * (P.y1 - P.y0); x = Math.max(P.x0, Math.min(P.x1, x)); y = Math.max(P.y0, Math.min(P.y1, y)); }
      if (cfg.snap) { x = Math.round(x / cfg.snap) * cfg.snap; y = Math.round(y / cfg.snap) * cfg.snap; }
      return [x, y];
    };
    view.addEventListener('pointerdown', (e) => { const h = e.target.closest?.('[data-drag]'); if (!h) return; S.drag = h.dataset.drag; S.moved = true; view.setPointerCapture(e.pointerId); view.classList.add('dragging'); e.preventDefault(); });
    view.addEventListener('pointermove', (e) => { if (!S.drag) return; const q = toModel(e); if (!q) return; const c = cfg.constrain ? cfg.constrain(S, S.drag, q) : q; if (c) { S.pt[S.drag] = c; cfg.onChange?.(S, S.drag); dirty = true; } });
    const up = () => { if (S.drag) { S.drag = null; view.classList.remove('dragging'); dirty = true; } };
    view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up);
  }

  // ---- 2.5D rotation for layered explorers
  let rx = 18, ry = -24, drag = null, user = false, exT = 0;
  if (cfg.layers) {
    view.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY, rx, ry]; user = true; view.setPointerCapture(e.pointerId); });
    view.addEventListener('pointermove', (e) => { if (!drag) return; ry = drag[3] + (e.clientX - drag[0]) * 0.35; rx = Math.max(-60, Math.min(70, drag[2] - (e.clientY - drag[1]) * 0.35)); dirty = true; });
    view.addEventListener('pointerup', () => { drag = null; });
    $('[data-x]').addEventListener('click', (e) => { exT = exT ? 0 : 1; e.currentTarget.setAttribute('aria-pressed', exT ? 'true' : 'false'); });
  }
  $('[data-reset]').addEventListener('click', () => {
    (cfg.sliders || []).forEach((s) => { v[s.k] = s.v; const i = col.querySelector(`[data-k="${s.k}"]`); if (i) i.value = s.v; });
    (cfg.choose || []).forEach((c) => { v[c.k] = c.v ?? c.opts[0][0]; });
    rx = 18; ry = -24; user = false; exT = 0; S.st = {}; S.pt = initPts(); S.moved = false; cfg.init?.(S); tl.set(0); tl.play(); sync();
  });

  // ---- timeline
  const tl = createTimeline($('.m-tl'), { duration: dur, chapters, loop: cfg.loop !== false, onUpdate: (t) => { S.t = t; if (!cfg.static) dirty = true; } });

  function stepAt(t) { let i = 0; chapters.forEach((c, j) => { if (t >= c.t) i = j; }); return i; }
  let lastCap = '';
  function render() {
    S.u = S.t / dur;
    if (steps.length) { S.step = stepAt(S.t); S.p = Math.min(1, (S.t - chapters[S.step].t) / (steps[S.step].d || 3)); }
    if (cfg.layers) {
      if (!user) ry = -24 + 16 * Math.sin(S.t * 0.5);
      const ls = cfg.layers(S);
      tilt.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      tilt.innerHTML = ls.map((l) => `<svg class="m-layer${l.part ? '' : ''}" viewBox="0 0 ${W} ${H}" style="transform:translateZ(${(l.z * (14 + S.ex * 70)).toFixed(1)}px)"${l.part ? ` data-layer="${l.part}"` : ''}>${l.part ? `<g data-part="${l.part}">${l.body}</g>` : l.body}</svg>`).join('');
    } else if (cfg.html) tilt.innerHTML = `<div class="m-html">${cfg.html(S)}</div>`;
    else tilt.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.title || 'Interactive model')}">${cfg.draw(S)}</svg>`;
    if (active) { view.classList.add('has-on'); tilt.querySelectorAll(`[data-part="${active}"]`).forEach((e) => e.classList.add('on')); } else view.classList.remove('has-on');
    if (outEl && cfg.out) outEl.innerHTML = cfg.out(S).map(([k, x]) => `<span><i>${k}</i><b>${x}</b></span>`).join('');
    if (steps.length) panel.querySelectorAll('[data-step]').forEach((b, i) => b.classList.toggle('on', i === S.step));
    const c = steps.length ? steps[S.step].info || '' : cfg.caption?.(S) || '';
    if (c !== lastCap) { cap.innerHTML = c; cap.classList.toggle('show', !!c); lastCap = c; }
  }

  let last = performance.now(), alive = true;
  function frame(now) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; S.dt = dt;
    tl.tick(dt);
    const exTarget = exT; if (Math.abs(S.ex - exTarget) > 1e-3) { S.ex += (exTarget - S.ex) * Math.min(1, dt * 6); dirty = true; }
    if (dirty || cfg.live) { dirty = false; render(); }
    requestAnimationFrame(frame);
  }
  sync(); render(); requestAnimationFrame(frame);
  return { destroy() { alive = false; }, setPart };
}

/** Wrap occurrences of each part's terms in the notes so hovering them highlights the model. */
export function linkNotes(root, parts) {
  const out = [];
  const entries = Object.entries(parts).flatMap(([k, p]) => (p.terms || [p.title]).map((w) => [k, w])).sort((a, b) => b[1].length - a[1].length);
  if (!entries.length) return out;
  const re = new RegExp(`\\b(${entries.map(([, w]) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'i');
  const count = {};
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest('.katex, .tex, h1, .term, svg, .m-stage, a, button') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  for (let n of nodes) {
    for (let guard = 0; guard < 6; guard++) {
      const m = re.exec(n.nodeValue); if (!m) break;
      const hit = entries.find(([, w]) => w.toLowerCase() === m[1].toLowerCase()); const k = hit[0];
      if ((count[k] = (count[k] || 0) + 1) > 3) { const rest = n.splitText(m.index + m[1].length); n = rest; continue; }
      const mid = n.splitText(m.index); const rest = mid.splitText(m[1].length);
      const span = document.createElement('span'); span.className = 'term'; span.dataset.part = k; span.tabIndex = 0; span.textContent = mid.nodeValue;
      mid.replaceWith(span); out.push(span); n = rest;
    }
  }
  return out;
}
