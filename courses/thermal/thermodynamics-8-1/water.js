import {createSlides} from '../../../shared/components/slides.js';

const root=document.getElementById('th-8-1-01');
const canvas=root.querySelector('canvas'), ctx=canvas.getContext('2d');
const play=root.querySelector('#th81-play'), reset=root.querySelector('#th81-reset');
const range=root.querySelector('input');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const printing=new URLSearchParams(location.search).has('wuli-pdf');

// A reproducible, qualitative 2D view. Short-range repulsion keeps neighbours
// apart. Positions and orientations are interpolated, not measured trajectories.
let seed=811;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const atoms=[];
for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){
 const a=400+72*x+(y%2)*36,b=400+63*y;
 if(Math.hypot(a-400,b-400)<510)atoms.push({x:a,y:b,v:0,w:0,r:random()*6.28});
}
const tracked=atoms.findIndex(a=>a.x===400&&a.y===400);
const frames=[];
for(let i=-65;i<=240;i++){
 for(const a of atoms){
  a.v=.68*a.v+(random()-.5)*11;
  a.w=.68*a.w+(random()-.5)*11;
  a.x+=a.v;a.y+=a.w;a.r+=(random()-.5)*.54;
  const d=Math.hypot(a.x-400,a.y-400);
  if(d>526){a.x=400+526*(a.x-400)/d;a.y=400+526*(a.y-400)/d}
 }
 for(let k=0;k<3;k++)for(let j=0;j<atoms.length;j++)for(let l=0;l<j;l++){
  const a=atoms[j],b=atoms[l],x=a.x-b.x,y=a.y-b.y;
  if(x*x+y*y>=64*64)continue;
  const z=32/Math.sqrt(x*x+y*y)-.5;
  a.x+=z*x;a.y+=z*y;b.x-=z*x;b.y-=z*y;
 }
 if(i>=0)frames.push(atoms.map(({x,y,r})=>({x,y,r})));
}
function ball(x,y,r,colors){
 const g=ctx.createRadialGradient(x-r*.37,y-r*.45,1,x,y,r);
 colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
}
const pale=['#fff','#d1eef2','#77aabb','#466a7c'];
function draw(t){
 ctx.fillStyle='#081e2b';ctx.fillRect(0,0,800,800);
 const n=Math.floor(t),f=t-n;
 frames[n].forEach((a,i)=>{
  const b=frames[Math.min(n+1,240)][i];
  const x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f,r=a.r+(b.r-a.r)*f;
  if(Math.hypot(x-400,y-400)>438)return;
  const marked=i===tracked;
  ctx.globalAlpha=marked?1:.88;
  for(const sign of [-1,1]){
   const angle=r+sign*104.5*Math.PI/360;
   ball(x+23*Math.cos(angle),y+23*Math.sin(angle),10,pale);
  }
  ball(x,y,20,marked?['#fffbe0','#ffc05f','#ef7429','#9d3817']:['#dcffff','#5db9d2','#246d91','#153c54']);
  if(marked){ctx.strokeStyle='#ffc477';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,36,0,Math.PI*2);ctx.stroke()}
 });
 range.value=String(Math.round(t));
}
let time=0,raf=0,last=0;
function stop(){cancelAnimationFrame(raf);raf=0;play.textContent=time>=240?'重放':'播放'}
function tick(now){
 time=Math.min(240,time+Math.min(60,now-last)*.015);last=now;draw(time);
 if(time>=240)stop();else raf=requestAnimationFrame(tick);
}
function start(){
 if(raf||printing)return;
 if(time>=240)time=0;
 last=performance.now();play.textContent='暂停';raf=requestAnimationFrame(tick);
}
play.onclick=()=>raf?stop():start();
range.oninput=()=>{time=Number(range.value);stop();draw(time)};
reset.onclick=()=>{time=0;stop();draw(time)};
const deck=await createSlides();
function sync(){
 time=0;stop();
 root.dataset.step=String(root.querySelectorAll('.beats .visible').length);
 if(deck.getCurrentSlide()===root&&root.dataset.step==='1'){
  draw(0);if(!reduced.matches&&!document.hidden)start();
 }
}
for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,sync);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
sync();
import {bindGas} from './gas.js';
bindGas(deck);
import {bindFluctuations} from './fluctuations.js';
bindFluctuations(deck);
