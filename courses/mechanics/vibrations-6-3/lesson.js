import {mountHarmonograph} from './harmonograph.js';
import {mountVortex} from './vortex.js';
import {mountFlutter} from './flutter.js';
import {mountEngineering} from './engineering.js';
import {mountVelocity} from './velocity.js';
import {mountPeak} from './peak.js';
import {mountPhasor} from './phasor.js';
import {mountResponse} from './response.js';
import {mountDriver} from './driver.js';
import {mountMeters} from './meters.js';
import {mountEnvelope} from './envelope.js';
import {mountForces} from './forces.js';
import {createSlides} from '../../../shared/components/slides.js';
import {state} from './motion.js';
const deck=await createSlides();
const slide=document.getElementById('mv-6-3-01');
const el=id=>document.getElementById('dec-'+id);
const play=el('play'),clock=el('clock');
const X=t=>240+82.5*t,Y=x=>306-1800*x;
let beat,damped,frame=0,points;
el('marks').innerHTML=[2,4,6,8].map(t=>'<text text-anchor="middle" x="'+X(t)+'" y="527">'+t+'</text>').join('')+
  [10,5,-5,-10].map(x=>'<text text-anchor="end" x="225" y="'+(Y(x/100)+12)+'">'+String(x).replace('-','−')+'</text>').join('');
function spring(y){
  const path=['M100 24V36'];
  for(let i=0;i<=264;i++){
    const u=i/264,a=u*14*Math.PI;
    path.push('L'+(100+24*Math.sin(a)).toFixed(2)+' '+(36+u*(y-80)).toFixed(2));
  }
  return path.join('')+'V'+(y-34);
}
function draw(i){
  const t=i/100,{x,energy}=state(t,damped),y=Y(x);
  clock.value=i;el('time').value=t.toFixed(2)+' s';
  el('read').textContent=beat<2?'x = '+(Math.abs(x)<.0005?'0.0':(100*x).toFixed(1)).replace('-','−')+' cm':'剩余机械能　'+(energy*100).toFixed(1)+'%';
  for(const id of ['ball','center','pen'])el(id).setAttribute('cy',y);
  el('pen').setAttribute('cx',X(t));
  el('wire').setAttribute('d',spring(y));
  el('link').setAttribute('d','M100 '+y+'H174M240 '+y+'H'+X(t));
  const path=points.slice(0,i+1).join('');
  for(const id of ['trail','glow'])el(id).setAttribute('d',path);
  el('first').setAttribute('aria-pressed',String(i===0));
  el('last').setAttribute('aria-pressed',String(i===400));
}
function stop(){
  cancelAnimationFrame(frame);frame=0;
  play.textContent=+clock.value===800?'重播':+clock.value?'继续':'播放';
}
function seek(i){draw(i);stop()}
function configure(d,i){
  damped=d;
  points=Array.from({length:801},(_,j)=>(j?'L':'M')+X(j/100).toFixed(2)+' '+Y(state(j/100,d).x).toFixed(2));
  el('future').setAttribute('d',points.join(''));
  el('peaks').innerHTML=(beat===2?[0,4]:[]).map(t=>'<circle r="11" cx="'+X(t)+'" cy="'+Y(state(t,d).x)+'"/>').join('');
  el('none').setAttribute('aria-pressed',String(!d));
  el('weak').setAttribute('aria-pressed',String(d));
  seek(i);
}
el('none').onclick=()=>configure(false,+clock.value);
el('weak').onclick=()=>configure(true,+clock.value);
el('first').onclick=()=>seek(0);el('last').onclick=()=>seek(400);
clock.oninput=()=>seek(+clock.value);el('reset').onclick=()=>seek(0);
play.onclick=()=>{
  if(frame)return stop();
  if(+clock.value===800)draw(0);
  const start=performance.now()-10*clock.value;
  function tick(now){
    const i=Math.max(0,Math.min(800,Math.round((now-start)/10)));
    draw(i);
    if(i===800)stop();else frame=requestAnimationFrame(tick);
  }
  play.textContent='暂停';frame=requestAnimationFrame(tick);
};
function sync(){
  stop();if(deck.getCurrentSlide()!==slide)return;
  beat=slide.querySelectorAll('.fragment.visible').length;
  slide.dataset.beat=beat;configure(beat>0,beat===2?400:800);
}
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
sync();
mountForces(deck);
mountEnvelope(deck);
mountMeters(deck);
mountDriver(deck);
mountResponse(deck);
mountPhasor(deck);
mountPeak(deck);
mountVelocity(deck);
mountEngineering(deck);
mountFlutter(deck);
mountVortex(deck);
mountHarmonograph(deck);
document.documentElement.removeAttribute('data-wuli-startup');
