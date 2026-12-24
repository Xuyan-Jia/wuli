import art from './assets/strand.svg?raw';

// Only the bright near edge is the string. The finer lines are an engraving effect.
const stage = document.querySelector('.mw-stage');
const svg = new DOMParser().parseFromString(art, 'image/svg+xml').documentElement;
svg.setAttribute('role','img');
svg.setAttribute('aria-label',stage.querySelector('img').alt);
stage.replaceChildren(svg);
const train = svg.querySelector('#train'), bead = svg.querySelector('#bead');
const play = document.querySelector('#play'), time = document.querySelector('#time');
const output = document.querySelector('output');
let phase = 0, frame = 0;
function draw(t) {
  phase = t;
  // A crest advances one wavelength per period. The marked particle keeps x = 410.
  const y = 310 - 135 * Math.cos(2 * Math.PI * ((410-230)/590 - t));
  train.setAttribute('transform','translate('+590*t+' 0)');
  bead.setAttribute('transform','translate(410 '+y+')');
  time.value = Math.round(t*1000);
  output.value = t.toFixed(2)+' T';
  time.setAttribute('aria-valuetext',t.toFixed(2)+' 个周期');
}
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  play.textContent = '播放';
}
play.onclick = () => {
  if (frame) return stop();
  play.textContent = '暂停';
  const start = performance.now() - phase*6000;
  function tick(now) {
    draw((Math.max(0,now-start)/6000)%1);
    frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
};
time.oninput = () => { stop(); draw(Number(time.value)/1000); };
document.querySelector('#reset').onclick = () => { stop(); draw(0); };
document.addEventListener('visibilitychange',()=>{ if(document.hidden) stop(); });
window.addEventListener('pagehide',stop);
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting) stop();}).observe(stage);
draw(0);
document.querySelector('.mw-controls').hidden = false;
