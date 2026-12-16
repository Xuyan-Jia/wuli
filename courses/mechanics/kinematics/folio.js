const curve = document.querySelector('#folio-curve');
const controls = document.querySelector('.folio-controls');
const slider = document.querySelector('#folio-time');
const currentPoint = document.querySelector('#folio-point');
const output = document.querySelector('#folio-reading');
const play = document.querySelector('#folio-play');
const samples = [...document.querySelectorAll('#folio-samples circle')];
const duration = 6;
const length = curve.getTotalLength();
let time = Number(slider.value);
let frame = null;
let startTime;
let from;

// s/L = (u + 2u²)/3, u = t/6: the sampled distance per second increases.
// Measuring along the SVG path avoids treating its drawing parameter as length.
function position(t) {
  const u = t / duration;
  return curve.getPointAtLength(length * (u + 2 * u * u) / 3);
}
function show(t) {
  time = t;
  slider.value = String(t);
  slider.setAttribute('aria-valuetext', `${t.toFixed(1)} 秒`);
  output.value = `${t.toFixed(1)} s`;
  const {x,y} = position(t);
  currentPoint.setAttribute('transform', `translate(${x} ${y})`);
  samples.forEach((sample,i)=>sample.classList.toggle('elapsed',i<=t));
}
function label() {
  const word = frame !== null ? '暂停' : time >= duration ? '重播' : '播放';
  play.querySelector('[data-play-label]').textContent = word;
  play.firstElementChild.textContent = frame !== null ? 'Ⅱ' : '▷';
  play.setAttribute('aria-label', `${word}时间切片`);
}
function stop() {
  if (frame !== null) cancelAnimationFrame(frame);
  frame = null;
  label();
}
function tick(now) {
  if (startTime === undefined) startTime = now;
  const elapsed = from + (now - startTime) / 1000;
  show(Math.min(duration,elapsed));
  if (elapsed >= duration) stop();
  else frame = requestAnimationFrame(tick);
}
samples.forEach((sample,i)=>{
  const {x,y} = position(i);
  sample.setAttribute('cx',x);
  sample.setAttribute('cy',y);
});
slider.addEventListener('input',()=>{
  show(Number(slider.value));
  stop();
});
play.addEventListener('click',()=>{
  if (frame !== null) { stop(); return; }
  if (time >= duration) show(0);
  from = time;
  startTime = undefined;
  frame = requestAnimationFrame(tick);
  label();
});
document.addEventListener('visibilitychange',()=>{if (document.hidden) stop();});
window.addEventListener('pagehide',stop);
show(time);
controls.hidden = false;

const challenge = document.querySelector('.folio-question');
const comparison = document.querySelector('#folio-comparison');
const feedback = document.querySelector('.folio-feedback');
const choices = [...challenge.querySelectorAll('[data-answer]')];
const early = 2 / 27;
const late = 7 / 27;

function clearComparison() {
  comparison.setAttribute('hidden','');
  choices.forEach(button=>button.setAttribute('aria-pressed','false'));
  feedback.textContent = '';
}
slider.addEventListener('input',clearComparison);
play.addEventListener('click',clearComparison);
challenge.addEventListener('toggle',()=>{if(!challenge.open)clearComparison();});
choices.forEach(button=>button.addEventListener('click',()=>{
  stop();
  const finalSecond = button.dataset.answer === 'late';
  show(finalSecond ? 6 : 1);
  comparison.setAttribute('stroke-dasharray', finalSecond ? `0 ${1-late} ${late} 1` : `${early} 1`);
  comparison.removeAttribute('hidden');
  choices.forEach(choice=>choice.setAttribute('aria-pressed',String(choice===button)));
  feedback.textContent = finalSecond
    ? '对，5–6 s 走得更远。两段都用了一秒，沿曲线的路程更长，平均速率就更大。'
    : '看看高亮的这一小段，再选 5–6 s 对照。两段用时一样，沿曲线的路程并不一样。';
}));
challenge.hidden = false;
