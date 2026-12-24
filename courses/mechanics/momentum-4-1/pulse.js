import {bindSail} from './sail.js';
import {bindForge} from './forge.js';
import {bindMean} from './mean.js';
import {bindSigned} from './signed.js';
import {bindTurn} from './turn.js';
import {createSlides} from '../../../shared/components/slides.js';

const root = document.querySelector('#imp-4-1-01');
const get = s => root.querySelector(s);
const clock = get('#clock'), run = get('#run');

// One common scale: ms and kN. Both impulses are positive along x.
function trace(svg, T, peak, id) {
  const X = t => 68 + 87*t, Y = f => 340 - 86*f;
  const path = 'M68 340 Q'+X(T/2)+' '+Y(2*peak)+' '+X(T)+' 340';
  const pattern = 'hatch-'+id, clip = 'area-'+id, glow = 'glow-'+id;
  let axes = '';
  for(let i=1;i<=3;i++){
    const y=Y(i);
    axes += '<path d="M61 '+y+'H590" stroke="#46616b" stroke-dasharray="5 7"/><text x="46" y="'+(y+10)+'" text-anchor="end">'+i+'</text>';
  }
  for(let i=0;i<=6;i++){
    const x=X(i);
    axes += '<path d="M'+x+' 340v10" stroke="#b6d3da" stroke-width="2"/><text x="'+x+'" y="384" text-anchor="middle">'+i+'</text>';
  }
  svg.innerHTML = `
    <defs>
      <linearGradient id="${glow}" x2="0" y2="1">
        <stop stop-color="currentColor" stop-opacity=".83"/>
        <stop offset="1" stop-color="currentColor" stop-opacity=".18"/>
      </linearGradient>
      <pattern id="${pattern}" width="7" height="7" patternUnits="userSpaceOnUse">
        <path d="M1 0V7" stroke="currentColor" stroke-width="2" opacity=".44"/>
      </pattern>
      <clipPath id="${clip}"><rect x="68" y="0" width="0" height="340"/></clipPath>
    </defs>
    ${axes}
    <path d="M68 39V340H635" fill="none" stroke="#c2d9dc" stroke-width="2.5"/>
    <path d="M61 44l7-17 7 17M632 333l17 7-17 7" fill="#c2d9dc"/>
    <text class="units" x="91" y="43"><tspan font-style="italic">F</tspan><tspan dy="8" font-size="25">x</tspan><tspan dy="-8"> / kN</tspan></text>
    <text class="units" x="601" y="309" textLength="79" lengthAdjust="spacingAndGlyphs"><tspan font-style="italic">t</tspan> / ms</text>
    <path d="${path}Z" fill="url(#${pattern})" class="texture"/>
    <path d="${path}Z" fill="url(#${glow})" clip-path="url(#${clip})"/>
    <path d="${path}" fill="none" stroke="currentColor" stroke-width="13" opacity=".10"/>
    <path d="${path}" fill="none" stroke="currentColor" stroke-width="5"/>
    <circle cx="${X(T/2)}" cy="${Y(peak)}" r="8" fill="currentColor" stroke="#071c28" stroke-width="3"/>
    <g class="scan"><path d="M0 69V340" stroke="#fff6d9" stroke-width="2.5" stroke-dasharray="6 6"/>
      <circle r="9" fill="#fff6d9" stroke="#0e2130" stroke-width="3"/></g>`;
  const scan=svg.querySelector('.scan'), rect=svg.querySelector('rect');
  return (time,step) => {
    const u=Math.min(1,time/T);
    rect.setAttribute('width',87*T*u);
    scan.setAttribute('visibility', step===1?'visible':'hidden');
    scan.setAttribute('transform','translate('+X(time)+' 0)');
    scan.querySelector('circle').setAttribute('cy',Y(4*peak*u*(1-u)));
    svg.querySelector('.texture').style.opacity=step===0 ? '.64' : '.08';
    // Integral of 4 peak u (1-u), with dt = T du. kN ms = N s.
    get('#imp-'+id).textContent=(peak*T*(2*u*u-4*u*u*u/3)).toFixed(2);
  };
}
const curves=[trace(get('.short svg'),2,3,'a'),trace(get('.long svg'),6,1,'b')];
let frame=0,step=0;
function paint(){
  const time=Number(clock.value);
  get('#stamp').textContent=time.toFixed(2);
  clock.setAttribute('aria-valuetext',time.toFixed(2)+' 毫秒');
  curves.forEach(draw=>draw(time,step));
}
function pause(){
  cancelAnimationFrame(frame);
  frame=0;
  run.textContent=clock.value==='6'?'重播':'播放';
}
function seek(time){
  clock.value=time;
  pause();
  paint();
}
run.onclick=()=>{
  if(frame) return pause();
  const t=clock.value==='6'?0:Number(clock.value);
  const start=performance.now();
  run.textContent='暂停';
  function tick(now){
    clock.value=Math.min(6,t+Math.max(0,now-start)/1000);
    paint();
    if(clock.value==='6') pause();
    else frame=requestAnimationFrame(tick);
  }
  tick(start);
};
clock.oninput=()=>seek(clock.value);
get('#zero').onclick=()=>seek(0);
const votes=[...root.querySelectorAll('.predict button')];
votes.forEach(button=>button.onclick=()=>{
  for(const b of votes)b.setAttribute('aria-pressed',String(b===button));
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('pagehide',pause);
createSlides().then(deck=>{
  bindTurn(deck);
  bindSigned(deck);
  bindMean(deck);
  bindForge(deck);
  bindSail(deck);
  function sync(){
    pause();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    seek(step===2?6:0);
    if(step===0)votes.forEach(b=>b.setAttribute('aria-pressed','false'));
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
});
