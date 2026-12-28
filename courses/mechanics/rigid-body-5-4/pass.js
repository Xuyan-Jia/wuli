import {bindBrake} from "./brake.js";
import {bindLarmor} from "./larmor.js";
import {bindTurbine} from "./turbine.js";
import {bindBend} from "./bend.js";
import {bindGyro} from "./gyro.js";
import {bindDespin} from "./despin.js";
import {bindBeacon} from "./beacon.js";
import {bindProcession} from "./procession.js";
import {bindClutch} from "./clutch.js";
import {bindCarom} from "./carom.js";
import {bindCatch} from "./catch.js";
import {bindStrike} from "./strike.js";
import {bindDuet} from "./duet.js";
import {bindFlight} from "./flight.js";
import {bindGimbal} from "./gimbal.js";
import {bindIris} from "./iris.js";
import {bindYolk} from "./yolk.js";
import {bindImpulse} from "./impulse.js";
import {bindSpindle} from "./spindle.js";
import {bindFlyby} from "./flyby.js";
import {bindPivot} from "./pivot.js";
import {bindReel} from "./reel.js";
import {bindSail} from "./sail.js";
import {bindAxis} from "./axis.js";
import {bindOrbit} from "./orbit.js";
import {createSlides} from '../../../shared/components/slides.js';

const deck=await createSlides();
const page=document.getElementById('rb-5-4-01'),el=id=>page.querySelector('#pass-'+id);
const play=el('play'),range=el('time'),choices=[...el('options').children];
let frame=0,side=-1,seed=541;
function random(){
  seed=(seed*16807)%2147483647;
  return seed/2147483647;
}
let stars='';
for(let i=0;i<480;i++){
  stars+='<circle cx="'+random()*1600+'" cy="'+random()*900+'" r="'+(.4+random()**4*1.8)+'" opacity="'+(.12+random()*.52)+'"/>';
}
el('stars').innerHTML=stars;
let grid='';
for(let j=1;j<=4;j++)grid+='<circle cx="205" cy="0" r="'+90*j+'"/>';
el('grid').innerHTML=grid;

function draw(){
  const step=Number(page.dataset.step),x=step===3?340+315*range.value/1000:565;
  const y=295-180*side,dx=x-205,dy=295-y,r=Math.hypot(dx,dy);
  page.dataset.side=side;
  el('origin').setAttribute('transform','translate(205 '+y+')');
  el('origin').querySelector('text').setAttribute('y',side?16:-26);
  el('grid').setAttribute('transform','translate(0 '+y+')');
  el('particle').setAttribute('transform','translate('+x+' 295)');
  let trail='<path d="M0 277L'+x+' 295L0 313Z" fill="url(#pass-trail)" opacity=".52"/>';
  for(let i=1;i<=(step<2?6:0);i++){
    const at=x-i*90;
    if(at>0)trail+='<circle cx="'+at+'" cy="295" r="7" fill="#bdfdf2" opacity="'+(.9-i*.095)+'"/>';
  }
  el('tail').innerHTML=trail;
  el('fan').setAttribute('d','M205 '+y+'L'+(step===0?25:205)+' 295H'+x+'Z');
  el('radius').setAttribute('d','M205 '+y+'L'+(x-dx*18/r)+' '+(295-dy*18/r));
  el('r').setAttribute('x',205+dx*.54+5);
  el('r').setAttribute('y',y+dy*.54+(side>0?-27:55));
  el('perp').setAttribute('d','M205 295V'+y);
  el('right').setAttribute('d','M205 '+(295-24*side)+'h24V295');
  el('d').setAttribute('x',145);
  el('d').setAttribute('y',(y+295)/2+14);
  el('arc').setAttribute('d','M328 475A123 123 0 0 0 '+(205+123*dx/r)+' '+(475+123*dy/r));
  play.textContent=frame?'暂停':range.value===range.max?'重放':range.value==='0'?'播放':'继续';
}

function select(value){
  side=value;
  choices.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.side)===side));
  el('result').innerHTML='<i>L</i><sub>z</sub> = '+['−6','0','+6'][side+1]+' kg·m²/s';
  el('offset').value=['⊗　指向屏内','角动量为零','⊙　指向屏外'][side+1]+'　　 d = '+2*Math.abs(side)+' m';
  draw();
}
function stop(){cancelAnimationFrame(frame);frame=0;}
function pause(){stop();draw();}
choices.forEach(b=>b.onclick=()=>select(Number(b.dataset.side)));
play.onclick=()=>{
  if(frame)return pause();
  if(range.value===range.max)range.value=0;
  const start=performance.now()-range.value*4;
  function tick(t){
    range.value=(t-start)/4;
    frame=range.value===range.max?0:requestAnimationFrame(tick);
    draw();
  }
  frame=requestAnimationFrame(tick);draw();
};
el('reset').onclick=()=>{stop();range.value=0;select(-1);};
range.oninput=pause;
range.addEventListener('keydown',e=>e.stopPropagation());
function sync(){
  stop();
  if(deck.getCurrentSlide()!==page)return;
  page.dataset.step=page.querySelectorAll('.pass-cues .visible').length;
  range.value=0;
  select(-1);
}
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)pause();});
sync();
bindOrbit(deck);
bindAxis(deck);
bindSail(deck);
bindReel(deck);
bindPivot(deck);
bindFlyby(deck);
bindSpindle(deck);
bindImpulse(deck);
bindYolk(deck);
bindIris(deck);
bindGimbal(deck);
bindFlight(deck);
bindDuet(deck);
bindStrike(deck);
bindCatch(deck);
bindCarom(deck);
bindClutch(deck);
bindProcession(deck);
bindBeacon(deck);
bindDespin(deck);
bindGyro(deck);
bindBend(deck);
bindTurbine(deck);
bindLarmor(deck);
bindBrake(deck);
