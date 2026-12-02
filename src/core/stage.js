import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
export { THREE };

export const INK = 0x24314b;
export const INK_SOFT = 0x8790a3;

const lineMats = new Set();

export function createStage(host, o = {}) {
  const canvasHost = host.querySelector('.stage-canvas');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  canvasHost.appendChild(renderer.domElement);
  const labels = new CSS2DRenderer();
  labels.domElement.className = 'label-layer';
  canvasHost.appendChild(labels.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(o.fov ?? 30, 1, 0.1, 400);
  const target = new THREE.Vector3(...(o.target || [0, 0, 0]));
  const dir = new THREE.Vector3(...(o.camera || [0, 3, 12])).sub(target).normalize();
  camera.position.copy(target).addScaledVector(dir, 12);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 0.6;
  if (o.polar) { controls.minPolarAngle = o.polar[0]; controls.maxPolarAngle = o.polar[1]; }
  if (o.azimuth) { controls.minAzimuthAngle = o.azimuth[0]; controls.maxAzimuthAngle = o.azimuth[1]; }

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d0bf, 2.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.7);
  sun.position.set(4, 9, 7);
  scene.add(sun);

  const frame = o.frame || [10, 6];
  let fitDist = 12, homePos = null;
  function fit() {
    const w = canvasHost.clientWidth, h = canvasHost.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    labels.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    for (const m of lineMats) m.resolution.set(w, h);
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const d = Math.max(frame[1] / 2 / t, frame[0] / 2 / (t * camera.aspect)) * 1.06;
    const ratio = camera.position.distanceTo(controls.target) / fitDist;
    fitDist = d;
    camera.position.sub(controls.target).setLength(d * (homePos ? ratio : 1)).add(controls.target);
    controls.minDistance = d * 0.5;
    controls.maxDistance = d * 1.7;
    homePos = controls.target.clone().addScaledVector(dir, d);
    api.needsRender = true;
  }

  const cbs = [];
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 }).observe(host);
  const clock = new THREE.Clock();
  let tween = null;

  function loop() {
    requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!visible || document.hidden) return;
    api.time += dt;
    if (tween) {
      tween.k = Math.min(1, tween.k + dt / 0.7);
      const e = 1 - Math.pow(1 - tween.k, 3);
      camera.position.lerpVectors(tween.from, tween.to, e);
      if (tween.k >= 1) tween = null;
    }
    controls.update();
    for (const f of cbs) f(dt, api.time);
    renderer.render(scene, camera);
    labels.render(scene, camera);
  }

  const api = {
    scene, camera, renderer, controls, host, canvasHost, dom: renderer.domElement, time: 0, needsRender: true,
    onFrame: (f) => cbs.push(f),
    resetView() { if (homePos) tween = { from: camera.position.clone(), to: homePos.clone(), k: 0 }; },
  };
  new ResizeObserver(fit).observe(canvasHost);
  fit();
  loop();

  host.querySelector('[data-reset]')?.addEventListener('click', () => api.resetView());
  return api;
}

export function tag(html, cls = '') {
  const el = document.createElement('div');
  el.className = 'tag ' + cls;
  el.innerHTML = html;
  const obj = new CSS2DObject(el);
  obj.el = el;
  return obj;
}

export function lineMat(color = INK, opacity = 1) {
  return new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity });
}

export function outline(geom, color = INK, opacity = 0.5, angle = 25) {
  return new THREE.LineSegments(new THREE.EdgesGeometry(geom, angle), lineMat(color, opacity));
}

/** Fat (pixel-width) line. pts = array of Vector3. */
export function fatLine(pts, { color = INK, width = 2, opacity = 1, dashed = false, dash = 0.15, gap = 0.1 } = {}) {
  const g = new LineGeometry();
  g.setPositions(flat(pts));
  const m = new LineMaterial({ color, linewidth: width, transparent: true, opacity, dashed, dashSize: dash, gapSize: gap, worldUnits: false });
  m.resolution.set(800, 600);
  lineMats.add(m);
  const l = new Line2(g, m);
  if (dashed) l.computeLineDistances();
  l.setPoints = (p) => {
    const arr = flat(p);
    const old = l.geometry;
    if (old._n === arr.length) {
      const ia = old.attributes.instanceStart.data;
      // update in place: segments start/end interleaved
      const a = ia.array;
      for (let i = 0, j = 0; i < arr.length - 3; i += 3, j += 6) {
        a[j] = arr[i]; a[j + 1] = arr[i + 1]; a[j + 2] = arr[i + 2];
        a[j + 3] = arr[i + 3]; a[j + 4] = arr[i + 4]; a[j + 5] = arr[i + 5];
      }
      ia.needsUpdate = true;
      old.computeBoundingSphere();
    } else {
      const ng = new LineGeometry();
      ng.setPositions(arr);
      ng._n = arr.length;
      l.geometry = ng;
      old.dispose();
    }
    if (dashed) l.computeLineDistances();
  };
  g._n = flat(pts).length;
  return l;
}
function flat(pts) { const a = []; for (const p of pts) a.push(p.x, p.y, p.z); return a; }

export function circlePts(r, n = 128, a0 = 0, a1 = Math.PI * 2, cx = 0, cy = 0, z = 0) {
  const p = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n); p.push(new THREE.Vector3(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z)); }
  return p;
}

/** Infinite-looking blueprint grid that fades out radially. Lies in local XY plane. */
export function gridPlane(size = 30, cell = 0.5, { color = 0x8a8170, opacity = 0.55, major = 5 } = {}) {
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uCell: { value: cell }, uMajor: { value: major }, uR: { value: size / 2 }, uColor: { value: new THREE.Color(color) }, uOpacity: { value: opacity } },
    vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform float uCell; uniform float uMajor; uniform float uR; uniform vec3 uColor; uniform float uOpacity; varying vec2 vP;
      float grid(vec2 p, float s){ vec2 c = p / s; vec2 g = abs(fract(c - 0.5) - 0.5) / fwidth(c); return 1.0 - min(min(g.x, g.y), 1.0); }
      void main(){ float a = max(grid(vP, uCell) * 0.28, grid(vP, uCell * uMajor) * 0.6);
        float f = 1.0 - smoothstep(uR * 0.35, uR, length(vP));
        gl_FragColor = vec4(uColor, a * f * uOpacity); }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m);
  mesh.renderOrder = -1;
  return mesh;
}

export const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
