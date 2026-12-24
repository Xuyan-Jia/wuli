import artwork from './assets/rotor.svg?raw';

const byId = id => document.getElementById(id);
const instrument = byId('instrument');
instrument.innerHTML = artwork;
const svg = instrument.querySelector('svg');
svg.setAttribute('viewBox', '350 0 900 900');
const slider = byId('radius'), play = byId('play');
const wheel = byId('wheel');
let omega, frame, last, angle = 32, running = false;

function setRadius() {
  const cm = Number(slider.value);
  // SI units. The guide and disc rotate together. Both 0.50 kg masses
  // have the same radius and their radial velocities contribute no Lz.
  omega = 0.135 / (0.045 + 2 * 0.50 * (cm / 100) ** 2);
  byId('orbit').setAttribute('r', cm * 9);
  byId('left').setAttribute('x', -cm * 9);
  byId('right').setAttribute('x', cm * 9);
  byId('distance').value = cm + ' cm';
  byId('speed').value = omega.toFixed(2) + ' rad/s';
  slider.setAttribute('aria-valuetext', cm + ' 厘米');
}
function draw() {
  wheel.setAttribute('transform', 'rotate(' + -angle + ')');
}
function tick(now) {
  if (last !== undefined) angle = (angle + (now - last) * omega * 0.18 / Math.PI) % 360;
  last = now;
  draw();
  frame = requestAnimationFrame(tick);
}
function animate(value) {
  running = value;
  cancelAnimationFrame(frame);
  last = undefined;
  play.textContent = running ? '暂停' : '播放';
  if (running && !document.hidden) frame = requestAnimationFrame(tick);
}
slider.addEventListener('input', setRadius);
play.addEventListener('click', () => animate(!running));
byId('reset').addEventListener('click', () => {
  animate(false);
  slider.value = slider.defaultValue;
  angle = 32;
  setRadius();
  draw();
});
document.addEventListener('visibilitychange', () => animate(running));
setRadius();
