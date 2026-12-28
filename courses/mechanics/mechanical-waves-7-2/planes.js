import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import { bindShell } from './shell.js';
import { bindBend } from './bend.js';
import { bindAxis } from './axis.js';
import { bindRulers } from './rulers.js';
import { bindReference } from './reference.js';
import { bindTwins } from './twins.js';
import { bindCrest } from './crest.js';
import { bindSnapshot } from './snapshot.js';
import { bindTrace } from './trace.js';
import { bindPhase } from './phase.js';
import {bindDelay} from './delay.js';
import {createSlides} from '../../../shared/components/slides.js';

const slide=document.getElementById('mw-7-2-01');
const ctx=slide.querySelector('canvas').getContext('2d');
scaleCanvas(ctx);
document.fonts.load('50px KaTeX_Math').then(()=>draw(+time.value));
const play=slide.querySelector('#pl-play'),move=slide.querySelector('#pl-move');
const time=slide.querySelector('input'),out=slide.querySelector('output');
const gold='#ffce78',white='#fff7e7',origin=390,wave=640;
let step=0,whole=false,frame=0;

function path(points,ink,w,fill){
  ctx.beginPath();
  for(const [x,y] of points)ctx.lineTo(x,y);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  ctx.strokeStyle=ink;ctx.lineWidth=w;ctx.stroke();
}
function dot(x,y,r,c){
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();
}
function draw(value){
  time.value=value;
  const t=value/1000,other=origin+wave*(whole?1:.5);
  const initial=!step&&!whole&&value===0;
  slide.dataset.copy=initial?0:whole?2:step?1:3;
  move.textContent=whole?'PR = λ':'PR = λ/2';
  out.textContent='t = '+t.toFixed(3)+' T';
  time.setAttribute('aria-valuetext',t+' 个周期');
  ctx.clearRect(0,0,1600,460);
  // A common depth projection is applied only after computing displacement.
  function project(x,z,v=0){return [x+212*z,312-142*z-v]}
  function particle(x,z){return project(x,z,86*Math.sin(2*Math.PI*(t-(x-origin)/wave)))}
  function plane(x){
    const points=[[0,111],[1,111],[1,-111],[0,-111],[0,111]].map(([z,v])=>project(x,z,v));
    path(points,gold+'9a',2,'#ffbd5019');
  }
  if(!initial){plane(origin);if(whole)plane(other)}
  for(let i=16;i>=0;i--){
    const z=i/16,edge=i===16||i===0;
    const row=[];
    for(let x=90;x<=1270;x+=4)row.push(particle(x,z));
    ctx.save();
    if(edge){ctx.shadowColor='#4cfff5';ctx.shadowBlur=14}
    path(row,edge?'#89eee5':'rgba(100,221,224,'+(.18+.34*(1-z))+')',edge?4:1.7);
    ctx.restore();
    for(let x=110;x<=1270;x+=40){
      const marked=!initial&&(x===origin||whole&&x===other);
      dot(...particle(x,z),marked?5:edge?4:2.3,marked?gold:edge?'#d2fff8':'#74caca');
    }
  }
  for(const [name,x,z] of [['P',origin,0],['Q',origin,1],['R',other,0]]){
    const [a,b]=particle(x,z);
    ctx.save();ctx.setLineDash([6,7]);
    path([project(x,z,102),project(x,z,-102)],white+'99',2);
    ctx.restore();
    dot(a,b,18,'#062232');dot(a,b,13,initial||name==='R'&&!whole?white:gold);
    ctx.font='50px KaTeX_Math, serif';ctx.textAlign='center';
    ctx.strokeStyle='#062232';ctx.lineWidth=9;ctx.lineJoin='round';
    ctx.strokeText(name,a+42,b+(z?10:-14));ctx.fillStyle=white;ctx.fillText(name,a+42,b+(z?10:-14));
  }
}
function stop(){
  cancelAnimationFrame(frame);frame=0;
  play.textContent=+time.value===1000?'重播':'慢放';
}
function reset(){whole=step===2;draw(step?250:0);stop()}
play.onclick=()=>{
  if(frame){stop();return}
  if(+time.value===1000)draw(0);
  const start=performance.now()-Number(time.value)*6;
  play.textContent='暂停';
  function tick(now){
    const v=Math.max(0,Math.min(1000,Math.round((now-start)/6)));
    draw(v);
    if(v===1000)stop();else frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
};
time.oninput=()=>{stop();draw(+time.value)};
time.onpointerup=()=>time.blur();
move.onclick=()=>{whole=!whole;draw(+time.value)};
slide.querySelector('#pl-reset').onclick=reset;
slide.addEventListener('click',e=>{if(e.detail&&e.target.matches('button'))e.target.blur()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('pagehide',stop);
createSlides().then(deck=>{
  function sync(){
    if(deck.getCurrentSlide()!==slide){stop();return}
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;reset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
  bindDelay(deck);
  bindPhase(deck);
  bindTrace(deck);
  bindSnapshot(deck);
  bindCrest(deck);
  bindTwins(deck);
  bindReference(deck);
  bindRulers(deck);
  bindAxis(deck);
  bindBend(deck);
  bindShell(deck);
  document.documentElement.removeAttribute('data-wuli-startup');
}).catch(error=>{document.documentElement.dataset.wuliStartup='error';console.error(error)});
