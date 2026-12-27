import {bindCoda} from './coda.js';
import {bindSkate} from './skate.js';
import {bindDive} from './dive.js';
import {bindRecoil} from './recoil.js';
import {bindDrift} from './drift.js';
import {bindDome} from './dome.js';
import {bindWire} from './wire.js';
import {bindPrism} from './prism.js';
import {bindBalance} from './balance.js';
import {bindSlice} from './slice.js';
import {bindWeight} from './weight.js';
import {createSlides} from '../../../shared/components/slides.js';

const root=document.getElementById('mass-4-4-01');
const get=id=>root.querySelector('#fl-'+id),time=get('time'),play=get('play');
const modes=root.querySelectorAll('[data-turns]');
let step=0,turns=1.5,frame=0;

// t is the fraction of the two-second flight. Scale: 45 px per metre.
// The light and heavy masses are respectively 81 and 27 px from the centre.
function pose(t){
  const x=120+1200*t,y=340-900*t*(1-t),angle=-28+360*turns*t;
  const a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  return {x,y,transform:'translate('+x+' '+y+') rotate('+angle+')',
    a:[x-81*c,y-81*s],b:[x+27*c,y+27*s]};
}
function draw(n){
  time.value=n;
  get('clock').value=(n/200).toFixed(3)+' s';
  get('now').setAttribute('transform',pose(n/400).transform);
}
function scene(){
  const samples=Array.from({length:401},(_,i)=>pose(i/400));
  const stills=samples.filter((_,i)=>i%50===0);
  for(const id of ['a','b']){
    get(id).setAttribute('d',samples.map((p,i)=>(i?'L':'M')+p[id].join(' ')).join(''));
  }
  get('stills').innerHTML=stills.map(p=>'<use href="#fl-pair" transform="'+p.transform+'"/>').join('');
  get('markers').innerHTML=stills.map(p=>'<use href="#fl-dot" x="'+p.x+'" y="'+p.y+'"/>').join('');
  get('parabola').setAttribute('d','M120 340Q720 -110 1320 340');
  get('trails').style.display=step===1||step===2||step===4?'':'none';
  get('trails').style.opacity=step===2?'.32':step===4?'.65':'1';
  get('detail').style.display=step===3?'':'none';
  get('stills').style.display=step===3?'none':'';
  get('stills').style.opacity=step===4?'.14':'1';
  get('markers').style.display=step===2?'':'none';
  get('parabola').style.display=step===2||step===4?'':'none';
  get('now').style.display=step===4?'':'none';
  for(const b of modes)b.setAttribute('aria-pressed',Number(b.dataset.turns)===turns);
  draw(+time.value);
}
function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
play.onclick=()=>{
  if(frame)return stop();
  const start=performance.now(),offset=Number(time.value)%400;
  play.textContent='暂停';
  function tick(now){
    const n=Math.min(400,offset+Math.round(Math.max(0,now-start)/15));
    draw(n);
    if(n===400)stop();else frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
};
time.oninput=()=>{stop();draw(+time.value)};
time.onchange=()=>time.blur();
get('home').onclick=()=>{stop();draw(0)};
for(const b of modes)b.onclick=()=>{stop();turns=+b.dataset.turns;scene()};
for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('pagehide',stop);
createSlides().then(deck=>{
  bindWeight(deck);
  bindSlice(deck);
  bindBalance(deck);
  bindPrism(deck);
  bindWire(deck);
  bindDome(deck);
  bindDrift(deck);
  bindRecoil(deck);
  bindDive(deck);
  bindSkate(deck);
  bindCoda(deck);
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    [...root.querySelector('.fl-copy').children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    turns=step===4?3:1.5;
    time.value=0;scene();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
});
