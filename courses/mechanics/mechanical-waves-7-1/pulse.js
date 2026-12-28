import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import {bindScope} from './scope.js';
import {bindElastic} from './elastic.js';
import {bindStrings} from './strings.js';
import {bindCycle} from './cycle.js';
import {bindWavelength} from './wavelength.js';
import {bindSectionView} from './section-view.js';
import {bindFar} from './far.js';
import {bindFront} from './front.js';
import {bindPhase} from './phase.js';
import {bindDirections} from './directions.js';
import {bindChain} from './chain.js';
import {createSlides} from '../../../shared/components/slides.js';

const slide = document.getElementById('mw-7-1-01');
const canvas = slide.querySelector('canvas');
const ctx = canvas.getContext('2d');
const play = slide.querySelector('#pulse-play');
const time = slide.querySelector('#pulse-time');
const reset = slide.querySelector('#pulse-rewind');
const anchor = 800, baseline = 330, amplitude = 225, halfWidth = 345;
const stops = [0,500,1000];
let frame = 0, step = 0, position = 0;
scaleCanvas(ctx);

// Raised cosine with compact support. Apparent vertical displacement is magnified.
// All fibers and the tracer use the same transverse displacement at fixed x.
function height(x,center){
  const u = (x-center)/halfWidth;
  return Math.abs(u)>=1 ? baseline : baseline-amplitude*(1+Math.cos(Math.PI*u))/2;
}
function line(path,color,width){
  ctx.strokeStyle=color;
  ctx.lineWidth=width;
  ctx.stroke(path);
}
function segment(x,y,a,b,color,width=1){
  const p=new Path2D();
  p.moveTo(x,y); p.lineTo(a,b); line(p,color,width);
}
function glow(x,y,r,color){
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,'rgba(8,40,51,0)');
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
}
function curve(center){
  const p=new Path2D();
  for(let x=-4;x<=1604;x+=4)p.lineTo(x,height(x,center));
  return p;
}
function cord(center){
  const p=curve(center);
  for(const [color,width] of [['#68edf008',78],['#68edf00c',46],['#68edf018',30],['#061824',24],['#5298a3',21],['#a9dad4',16]])line(p,color,width);
  // Three twisted strands, with a narrow highlight on each raised ridge.
  const strand=new Path2D();
  for(let x=-16;x<1620;x+=12){
    for(let i=-10;i<=10;i+=5){
      const a=x-i*.65, b=height(a,center)+i;
      if(i===-10)strand.moveTo(a,b);else strand.lineTo(a,b);
    }
  }
  line(strand,'#1b5365',4);
  ctx.save();ctx.translate(3,0);line(strand,'#f0ffef',2);ctx.restore();
  ctx.save();
  ctx.translate(0,-6);line(p,'#f4ffef99',4);
  ctx.translate(0,13);line(p,'#09364baa',6);
  ctx.restore();
}
function marker(y){
  ctx.save();
  ctx.translate(anchor,y);
  glow(0,0,82,'#ffb548aa');
  const g=ctx.createLinearGradient(0,-21,0,21);
  ['#a85617','#ffb845','#fff4ba','#ffc960','#bc6416'].forEach((color,i)=>g.addColorStop(i/4,color));
  ctx.beginPath();ctx.arc(0,0,21,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
  ctx.strokeStyle='#5f361c';ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,29,0,Math.PI*2);ctx.strokeStyle='#ffcf80';ctx.stroke();
  ctx.restore();
}
const historyLines=[380,800].map(x=>[x,curve(x)]);
const grid=new Path2D();
for(let x=32;x<1600;x+=32)for(let y=42;y<400;y+=32)grid.rect(x,y,2,2);
function render(value){
  position=value;
  const center=380+value*.84;
  time.value=Math.round(value);
  time.setAttribute('aria-valuetext',Math.round(value/10)+'%');
  ctx.clearRect(0,0,1600,450);
  ctx.save();ctx.translate(center,160);ctx.scale(2.2,1);glow(0,0,158,'#0d777c70');ctx.restore();
  slide.classList.toggle('has-history',value>40);
  ctx.fillStyle='#a7cfd13b';ctx.fill(grid);
  const y=height(anchor,center);
  ctx.setLineDash([7,9]);
  segment(anchor,64,anchor,376,'#ffce80cf',2);
  segment(0,baseline,1600,baseline,'#c9f6f584',2);
  ctx.setLineDash([]);
  for(const [old,trace] of historyLines){
    if(center<=old+33.6)continue;
    ctx.save();
    ctx.globalAlpha=Math.min(1,(center-old-33.6)/125);
    line(trace,'#75b4b9',3);
    ctx.restore();
  }
  // A short arrow moves with the crest, while the particle stays on its guide.
  segment(center-60,44,center+80,44,'#b1f8ee',4);
  for(const sign of [-1,1])segment(center+80,44,center+59,44+sign*11,'#b1f8ee',4);
  cord(center);
  marker(y);
}
function stop(){
  cancelAnimationFrame(frame);frame=0;
  play.textContent=position>=1000?'重播':'播放';
}
function seek(value){render(value);stop()}
play.onclick=()=>{
  if(frame){stop();return}
  if(position>=1000)render(0);
  const start=performance.now()-position*6;
  play.textContent='暂停';
  function tick(now){
    render(Math.min(1000,Math.max(0,(now-start)/6)));
    if(position>=1000)stop();
    else frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
};
reset.onclick=()=>seek(stops[step]);
time.oninput=()=>seek(Number(time.value));
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('pagehide',stop);
createSlides().then(deck=>{
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    seek(stops[step]);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
  bindChain(deck);
  bindDirections(deck);
  bindPhase(deck);
  bindFront(deck);
  bindFar(deck);
  bindSectionView(deck);
  bindWavelength(deck);
  bindCycle(deck);
  bindStrings(deck);
  bindElastic(deck);
  bindScope(deck);
  document.documentElement.removeAttribute('data-wuli-startup');
}).catch(error=>{document.documentElement.dataset.wuliStartup='error';console.error(error)});
