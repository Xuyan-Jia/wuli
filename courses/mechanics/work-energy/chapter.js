import { amplitude, angle, period } from './model.js';
const get = selector => document.querySelector(selector);
const art = get('object');
function init() {
  const bob = art.contentDocument?.getElementById('bob');
  if (!bob || !get('.controls').hidden) return;
  get('.controls').hidden = get('.energy').hidden = false;
  const slider = get('#time'), toggle = get('#toggle');
  let phase = .65, frame = 0;
  function show() {
    const p = phase <= 1 ? phase : 2 - phase;
    const a = angle(p);
    bob.setAttribute('transform', 'rotate(' + (-a * 180 / Math.PI) + ')');
    const fraction = (1 - Math.cos(a)) / (1 - Math.cos(amplitude));
    const potential = Math.round(100 * fraction);
    get('#u').textContent = potential + '%';
    get('#k').textContent = (100 - potential) + '%';
    get('.track i').style.width = (100 - 100 * fraction) + '%';
    slider.value = Math.round(1000 * p);
    slider.setAttribute('aria-valuetext', '半周期进度 ' + Math.round(p*100) + '%，动能占 ' + (100-potential) + '%');
  }
  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    toggle.textContent = '▶　播放';
  }
  toggle.onclick = () => {
    if (frame) return pause();
    let last = performance.now();
    function tick(now) {
      phase = (phase + Math.max(0, now-last) / (500 * period)) % 2;
      last = now;
      show();
      frame = requestAnimationFrame(tick);
    }
    toggle.textContent = 'Ⅱ　暂停';
    frame = requestAnimationFrame(tick);
  };
  slider.onpointerdown = pause;
  slider.oninput = () => { pause(); phase = slider.valueAsNumber / 1000; show(); };
  get('#reset').onclick = () => { pause(); phase = 0; show(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  window.addEventListener('pagehide', pause);
  show();
}
art.addEventListener('load', init);
init();
if (!get('[data-status="pending"]')) get('.guide').hidden = true;
