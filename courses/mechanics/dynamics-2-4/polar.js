import {bindLimits} from './limits.js';
import {bindLift} from './lift.js';
import {bindBelt} from './belt.js';
import {bindMeter} from './meter.js';
import {bindDisc} from './disc.js';
import {bindRail} from './rail.js';
import {createSlides} from '../../../shared/components/slides.js';

const el=id=>document.getElementById('po-'+id);
const circle=(r,c,w=1)=>`<circle r="${r}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
function instrument(){
  // Deterministic decorative sky. Its orientation is fixed to the distant stars.
  let seed=319;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  let sky='',dial='';
  for(let i=0;i<1050;i++){
    const x=rand()*790-395,y=rand()*794-397,size=rand()**5;
    if(x*x+y*y>393**2)continue;
    sky+=`<circle cx="${x}" cy="${y}" r="${.5+size*1.8}" fill="${i%7?'#c6eaff':'#ffe5b3'}" opacity="${.19+size*.74}"/>`;
    if(size>.964)sky+=`<path d="M${x-8} ${y}h16M${x} ${y-8}v16" stroke="#cbfbff" opacity=".85"/>`;
  }
  // A faint stellar band makes the motion of the background easier to follow.
  for(let i=0;i<1250;i++){
    const x=rand()*690-345,y=.63*x+92+80*(rand()+rand()+rand()-1.5);
    if(x*x+y*y<388**2)sky+=`<circle cx="${x}" cy="${y}" r="${.6+rand()}" fill="#b8e5ff" opacity="${.12+rand()*.42}"/>`;
  }
  el('sky').innerHTML=sky;
  dial+=circle(302,'#112032',64)+circle(336,'url(#po-metal)',8)+circle(326,'#f1c686',2)
    +circle(272,'#cb9752',3)+circle(261,'url(#po-metal)',5);
  for(let i=0;i<360;i++){
    const len=i%45===0?10:i%15===0?21:i%5===0?14:7;
    dial+=`<path d="M0 -324v${len}" stroke="#f8ce89" stroke-width="${i%5?1.4:3}" transform="rotate(${i})"/>`;
  }
  for(let i=0;i<24;i++){
    dial+=`<g transform="rotate(${i*15})"><path d="M0 -267V-35" stroke="#a8ad9c" opacity=".28" stroke-dasharray="3 7"/>`;
    if(i%3===0)dial+=`<text transform="translate(0 -292) rotate(${-15*i})" y="13">${i*15}</text>`;
    else dial+='<path d="M0 -296l5 7 -5 7 -5 -7Z" fill="#e2b77d"/>';
    dial+='</g>';
  }
  for(const r of [56,118,182,243])dial+=circle(r,'#56818b',1.2);
  dial+='<path d="M-23 -369H23L0 -329Z" fill="#ffd67d" stroke="#ffedb8" stroke-width="2"/>';
  el('dial').innerHTML=dial;
}
function bind(deck){
  const lab=document.querySelector('.polar'),play=el('play'),time=el('time');
  const buttons=[...el('views').children],numbers=el('dial').querySelectorAll('text');
  let step=0,ground=true,hours=0,frame=0,last=0;
  function draw(){
    // North pole, viewed from above. SVG positive angles are clockwise.
    const a=hours*15,earth=ground?0:-a,sky=ground?a:0;
    el('sky').setAttribute('transform',`rotate(${sky})`);
    el('dial').setAttribute('transform',`rotate(${earth})`);
    numbers.forEach((node,i)=>node.setAttribute('transform',`translate(0 -292) rotate(${-45*i-earth})`));
    el('plane').setAttribute('transform',`rotate(${sky})`);
    // Illustrative slow swing; the dial alone follows the astronomical time scale.
    el('ball').setAttribute('transform',`translate(0 ${-216*Math.cos(2*Math.PI*hours)}) rotate(${-sky})`);
    const t=a*Math.PI/180;
    el('arc').innerHTML=a>0?`<g transform="rotate(${earth})">
      <path d="M0 0V-183A183 183 0 0 1 ${183*Math.sin(t)} ${-183*Math.cos(t)}Z" fill="#efb852" opacity=".18"/>
      <path d="M0 -262V0" stroke="#ffc672" stroke-width="4" stroke-dasharray="12 7"/>
      <path d="M0 -183A183 183 0 0 1 ${183*Math.sin(t)} ${-183*Math.cos(t)}" fill="none" stroke="#ffc672" stroke-width="4"/></g>`:'';
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(ground===(i===1))));
    time.value=hours;
    el('readout').textContent='经过 '+hours.toFixed(1)+' 恒星小时　相对偏角 '+(Math.round(a*10)/10)+'°';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=hours===6?'重放':hours===0?'演示':'继续';
  }
  function tick(now){
    hours=Math.min(6,hours+(now-last)/2000);last=now;draw();
    if(hours===6)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame)return stop();
    if(hours===6)hours=0;
    last=performance.now();play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{hours=+time.value;stop();draw()};
  time.onpointerup=()=>time.blur();
  el('zero').onclick=e=>{if(e.detail)e.target.blur();hours=0;stop();draw()};
  buttons.forEach((b,i)=>b.onclick=e=>{
    if(e.detail)b.blur();
    if(ground===(i===1))return;
    if(step===1)return deck.nextFragment();
    if(step===2)return deck.prevFragment();
    ground=i===1;draw();
  });
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const before=step;
    step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    ground=step!==1;
    if(step===0)hours=0;
    else if(step===3)hours=6;
    else if(before===0||before===3)hours=3;
    stop();draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
try{
  instrument();
  const deck=await createSlides();
  bind(deck);
  bindRail(deck);
  bindDisc(deck);
  bindMeter(deck);
  bindBelt(deck);
  bindLift(deck);
  bindLimits(deck);
  document.documentElement.removeAttribute('data-wuli-startup');
}catch(error){
  document.documentElement.dataset.wuliStartup='error';
  throw error;
}
