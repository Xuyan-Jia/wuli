import {mountBuoyancy} from './buoyancy.js';
import {mountCrossing} from './crossing.js';
import {mountFork} from './fork.js';
import {mountTangent} from './tangent.js';
import {mountRotor} from './rotor.js';
import {mountSpringPend} from './springpend.js';
import {mountCompound} from './compound.js';
import {mountPendulum} from './pendulum.js';
import {mountMean} from './mean.js';
import {mountTwice} from './twice.js';
import {mountEnergy} from './energy.js';
import {mountVertical} from './vertical.js';
import {mountExample} from './example.js';
import {mountGuess} from './guess.js';
import {mountInitial} from './initial.js';
import {mountSprings} from './springs.js';
import {mountTrio} from './trio.js';
import {mountReadout} from './readout.js';
import {mountDuet} from './duet.js';
import {mountPhase} from './phase.js';
import {mountMeasure} from './measure.js';
import {mountTraces} from './traces.js';
import {mountForce} from './force.js';
import {mountComparison} from './compare.js';
import {createSlides} from '../../../shared/components/slides.js';

const slide=document.getElementById('mv-6-1-01');
const nodes=new Map([...slide.querySelectorAll('[id]')].map(el=>[el.id,el]));
const el=id=>nodes.get(id);
const deck=await createSlides();
const run=el('run'), clock=el('clock');
let frame=0, time=0;
const position=t=>-Math.sin(Math.PI*t/2);
const graph=t=>[67+154*t,140-98*position(t)];
const dots=Array.from({length:17},(_,i)=>{
  const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
  const [x,y]=graph(i/4);
  dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('r',5);
  el('samples').append(dot);
  return dot;
});
// The graph is sampled in hundredths of a second. Append samples only
// when advancing, and retain an exact endpoint for manual scrubbing.
const samples=Array.from({length:401},(_,i)=>'L'+graph(i/100).join(' '));
let trace='M67 140',last=0,shown=-1;
function draw(t){
  time=t;
  const x=820+410*position(t),v=-Math.cos(Math.PI*t/2);
  el('mass').setAttribute('transform','translate('+x+' 170)');
  const tip=178*v;
  el('velocity').setAttribute('visibility',Math.abs(v)<1e-8?'hidden':'visible');
  el('v-label').setAttribute('x',tip/2);
  el('shaft').setAttribute('d','M0 -85 H'+(tip*.85)+' V-94 L'+tip+' -82 L'+(tip*.85)+' -70 V-79 H0Z');
  // Project a helical spring with fixed turn count and variable pitch.
  const pitch=(x-252)/14;
  let back='M134 170H156',front='';
  for(let i=0;i<14;i++){
    const left=156+i*pitch;
    // The pitch is shared by the front and back half-turns.
    back+='M'+left+' 208 C'+(left+pitch*.28)+' 208 '+(left+pitch*.22)+' 132 '+(left+pitch*.5)+' 132';
    front+='M'+(left+pitch*.5)+' 132 C'+(left+pitch*.78)+' 132 '+(left+pitch*.72)+' 208 '+(left+pitch)+' 208';
  }
  el('coil-back').setAttribute('d',back+'M156 170V208');
  el('coil').setAttribute('d',front+'Q'+(x-87)+' 208 '+(x-84)+' 170H'+(x-74));
  const index=Math.floor(t*100);
  if(index<last){last=0;trace='M67 140'}
  while(last<index)trace+=samples[++last];
  const [px,py]=graph(t);
  el('curve').setAttribute('d',index/100===t?trace:trace+'L'+px+' '+py);
  const count=Math.floor(t*4);
  if(shown!==count){
    dots.forEach((dot,i)=>{
      if(shown<0 || (i<=shown)!==(i<=count))dot.setAttribute('visibility',i<=count?'visible':'hidden');
    });
    shown=count;
  }
  el('pen').setAttribute('cx',px);el('pen').setAttribute('cy',py);
  const step=t%2===0?String(t/2):'moving';
  if(slide.dataset.step!==step)slide.dataset.step=step;
  clock.value=t;
  el('time').value=t.toFixed(2)+' s';
}
function pause(){
  cancelAnimationFrame(frame);frame=0;
  run.textContent=time===4?'重播':time===0?'播放':'继续';
}
function sync(){
  if(deck.getCurrentSlide()!==slide){pause();return}
  draw(slide.querySelectorAll('.fragment.visible').length*2);
  pause();
}
// Align the presenter controls with the last completed half-cycle.
function seek(t){
  const f=Math.floor(t/2)-1;
  if((deck.getIndices().f??-1)!==f)deck.slide(deck.getIndices(slide).h,0,f);
  draw(t);pause();
}
run.onclick=()=>{
  if(frame){pause();return}
  if(time===4)seek(0);
  const from=time, end=from<2?2:4, start=performance.now();
  function animate(now){
    const t=from+Math.max(0,now-start)/1000;
    if(t>=end){seek(end);return}
    draw(Math.floor(t*100)/100);
    frame=requestAnimationFrame(animate);
  }
  frame=requestAnimationFrame(animate);run.textContent='暂停';
};
clock.oninput=()=>seek(Number(clock.value));
el('reset').onclick=()=>seek(0);
for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
sync();
mountComparison(deck);
mountForce(deck);
mountTraces(deck);
mountMeasure(deck);
mountPhase(deck);
mountDuet(deck);
mountReadout(deck);
mountTrio(deck);
mountSprings(deck);
mountInitial(deck);
mountGuess(deck);
mountExample(deck);
mountVertical(deck);
mountEnergy(deck);
mountTwice(deck);
mountMean(deck);
mountPendulum(deck);
mountCompound(deck);
mountSpringPend(deck);
mountRotor(deck);
mountTangent(deck);
mountFork(deck);
mountCrossing(deck);
mountBuoyancy(deck);
document.documentElement.removeAttribute('data-wuli-startup');
