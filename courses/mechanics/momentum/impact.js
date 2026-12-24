import art from './assets/impact.svg?raw';

const scene = document.querySelector('#scene');
scene.innerHTML = art;
const svg = scene.querySelector('svg');
const time = document.querySelector('#time');
const play = document.querySelector('#play');
const center = document.querySelector('#center');
const state = document.querySelector('output');
const ghosts = svg.querySelectorAll('[data-t]');
const shift = 39 * Math.SQRT2;
let frame = 0;
function place(id, attrs) {
  const element = svg.querySelector(id);
  for (const [name,value] of Object.entries(attrs)) element.setAttribute(name,value);
}

function draw() {
  // Equal masses, zero external force. At contact the normal is (1,-1)/√2
  // in screen coordinates. Transfer the incident normal velocity to B.
  const t = Number(time.value);
  const d = 30 * Math.max(t,0);
  const x1 = 495 + 60*t - d, y1 = 297 + d;
  const x2 = 495 + shift + d, y2 = 297 - shift - d;
  place('#a',{x:x1,y:y1});
  place('#b',{x:x2,y:y2});
  place('#join',{x1,y1,x2,y2});
  place('#mid',{transform:'translate('+ (x1+x2)/2 +' '+ (y1+y2)/2 +')'});
  for (const g of ghosts) g.style.display = Number(g.dataset.t)<t ? '' : 'none';
  state.value = t<0 ? '碰前' : t>0 ? '碰后' : '接触';
  time.setAttribute('aria-valuetext',state.value+'，进度 '+Math.round((t+6)*100/12)+'%');
}
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  play.textContent = Number(time.value)===6 ? '▶　重播' : '▶　播放';
}
play.onclick = () => {
  if (frame) return stop();
  if (Number(time.value)===6) time.value = -6;
  draw();
  const start = performance.now(), initial = Number(time.value);
  play.textContent = 'Ⅱ　暂停';
  function tick(now) {
    time.value = Math.min(6, initial + Math.max(0,now-start)/500);
    draw();
    if (Number(time.value)===6) stop();
    else frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
};
time.oninput = () => {stop();draw();};
time.addEventListener("pointerup", () => {
  if (Math.abs(Number(time.value)) < .14) { time.value = 0; draw(); }
});
center.onclick = () => {
  const on = center.getAttribute('aria-pressed')==='false';
  center.setAttribute('aria-pressed',String(on));
  center.textContent = on ? '隐藏质心' : '显示质心';
  document.querySelector('#answer').hidden = !on;
  place('#guide',{visibility:on?'visible':'hidden'});
};
document.addEventListener('visibilitychange',()=>{ if(document.hidden) stop(); });
window.addEventListener('pagehide',stop);
draw();
