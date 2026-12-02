const PLAY = '<svg viewBox="0 0 16 16"><path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.3-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5z" fill="currentColor"/></svg>';
const PAUSE = '<svg viewBox="0 0 16 16"><rect x="3.5" y="2.5" width="3.2" height="11" rx="1" fill="currentColor"/><rect x="9.3" y="2.5" width="3.2" height="11" rx="1" fill="currentColor"/></svg>';

export function createTimeline(host, { duration, chapters = [], onUpdate, loop = true, autoplay = true, rate = 1 }) {
  host.classList.add('tl');
  host.innerHTML = `
    <button class="tl-play" type="button" aria-label="Play">${PLAY}</button>
    <div class="tl-head"><span class="tl-chapter"></span><span class="tl-time"></span></div>
    <div class="tl-track"><div class="tl-rail"></div><div class="tl-fill"></div><div class="tl-ticks"></div>
      <input type="range" min="0" max="1000" step="1" value="0" aria-label="Scrub timeline"><div class="tl-thumb"></div></div>
    <div class="tl-steps"></div>`;
  const $ = (s) => host.querySelector(s);
  const btn = $('.tl-play'), input = $('input'), fill = $('.tl-fill'), thumb = $('.tl-thumb'), chap = $('.tl-chapter'), time = $('.tl-time'), ticks = $('.tl-ticks'), steps = $('.tl-steps');
  // tl-play spans two rows; steps go in col 2
  let t = 0, playing = false, dragging = false, ended = false;
  const listeners = [];

  function build() {
    ticks.innerHTML = ''; steps.innerHTML = '';
    chapters.forEach((c, i) => {
      if (c.t > 0) { const k = document.createElement('div'); k.className = 'tl-tick'; k.style.left = (c.t / duration * 100) + '%'; ticks.appendChild(k); }
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = `${i + 1}. ${c.short || c.label}`;
      b.addEventListener('click', () => { set(c.t + 0.001); play(); });
      steps.appendChild(b);
    });
  }
  function chapterIndex() { let i = 0; chapters.forEach((c, j) => { if (t >= c.t) i = j; }); return i; }
  function render() {
    const f = t / duration;
    fill.style.width = (f * 100) + '%';
    thumb.style.left = (f * 100) + '%';
    if (!dragging) input.value = Math.round(f * 1000);
    time.textContent = `${t.toFixed(1)}s / ${duration.toFixed(1)}s`;
    if (chapters.length) {
      const i = chapterIndex();
      const html = `<b>${String(i + 1).padStart(2, '0')}</b>${chapters[i].label}`;
      if (chap.innerHTML !== html) chap.innerHTML = html;
      [...steps.children].forEach((b, j) => b.classList.toggle('on', j === i));
      [...ticks.children].forEach((k) => k.classList.toggle('past', parseFloat(k.style.left) <= f * 100 + 0.01));
    }
  }
  function set(nt, silent) {
    t = Math.max(0, Math.min(duration, nt));
    ended = false;
    render();
    if (!silent) { onUpdate?.(t); listeners.forEach((l) => l(t)); }
  }
  function play() { if (ended || t >= duration - 1e-3) set(0); playing = true; btn.innerHTML = PAUSE; btn.setAttribute('aria-label', 'Pause'); }
  function pause() { playing = false; btn.innerHTML = PLAY; btn.setAttribute('aria-label', 'Play'); }
  btn.addEventListener('click', () => (playing ? pause() : play()));
  input.addEventListener('input', () => { dragging = true; pause(); set(input.value / 1000 * duration); });
  input.addEventListener('change', () => { dragging = false; });
  input.addEventListener('pointerup', () => { dragging = false; });

  const api = {
    get t() { return t; }, get playing() { return playing; }, get duration() { return duration; },
    set, play, pause,
    tick(dt) {
      if (!playing) return;
      let nt = t + dt * rate;
      if (nt >= duration) { if (loop) nt = nt % duration; else { nt = duration; pause(); ended = true; } }
      set(nt);
    },
    setChapters(d, ch) { duration = d; chapters = ch; build(); set(Math.min(t, d)); },
    onChange(l) { listeners.push(l); },
  };
  build();
  set(0);
  if (autoplay && !matchMedia('(prefers-reduced-motion: reduce)').matches) play();
  return api;
}
