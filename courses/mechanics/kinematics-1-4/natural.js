import {bindBearing} from "./bearing.js";
import {bindShell} from "./shell.js";
import {bindFolio} from "./folio.js";
import {bindStrobe} from "./strobe.js";
import {bindLoom} from "./loom.js";
import {bindPass} from "./pass.js";
import {bindOrbit} from "./orbit.js";
import {bindBrass} from "./brass.js";
import {bindSwift} from "./swift.js";
import {bindDial} from "./dial.js";
import {bindCoast} from "./coast.js";
import {bindGorge} from "./gorge.js";
import {bindSummit} from "./summit.js";
import {bindTurn} from "./turn.js";
import {createSlides} from '../../../shared/components/slides.js';

const R=120, radius=272, origin=135, P=origin+180/Math.PI;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rad=a=>a*Math.PI/180;
const point=(a,r=radius)=>[1200+r*Math.cos(rad(a)),382+r*Math.sin(rad(a))];
const arc=(a,b,r=radius)=>`M${point(a,r)}A${r} ${r} 0 ${Math.abs(a-b)>180?1:0} ${b>=a?1:0} ${point(b,r)}`;
export function measure(degrees){
  const angle=rad(degrees);
  return {length:R*angle,chord:2*R*Math.sin(angle/2)};
}
function landscape(){
  return `<defs>
    <linearGradient id="cv-paper"><stop offset=".46" stop-color="#fff4db"/><stop offset=".56" stop-color="#fff4db" stop-opacity="0"/></linearGradient>
    <linearGradient id="cv-fade" x2="0" y2="1"><stop offset=".67" stop-color="#052e32" stop-opacity="0"/><stop offset=".82" stop-color="#062e31"/></linearGradient>
    <path id="cv-river" d="M1430 -85C1500 140 1040 180 1260 400S1434 625 1050 927"/>
    <path id="cv-rails" d="M${point(48)}A272 272 0 1 1 ${point(366)}L1440 900"/>
    <g id="cv-car"><rect x="-30" y="-13" width="60" height="26" rx="5" fill="#dc3821" stroke="#492c24" stroke-width="2"/><rect x="-25" y="-8" width="50" height="16" rx="4" fill="#ffe7af"/><path d="M-18 -7v14M-12 -7v14M14 -7v14" stroke="#a64226" stroke-width="3"/></g>
    <marker id="cv-head" orient="auto" markerUnits="userSpaceOnUse" markerWidth="24" markerHeight="24" refX="20" refY="10"><path d="M0 0L21 10 0 20Z" fill="#fffbe9"/></marker>
  </defs>
  <rect width="1600" height="900" fill="#357661"/>
  ${repeat(14,i=>`<path d="M${810+i*33} -50q-200 208 30 390t-85 570" stroke="#83ae7f" opacity=".46" stroke-width="2" fill="none"/>`)}
  <path d="M1450 -50L1570 48 1480 253 1496 396 1600 528V0Z" fill="#adc783"/>
  <path d="M750 0H1060L962 146 996 265 859 513 750 560Z" fill="#90b074"/>
  ${repeat(260,i=>{
    const x=825+i*73%800,y=i*113%794;
    return `<g transform="translate(${x} ${y}) scale(${.4+i%9*.09})"><path d="M-16 0L0 -19 15 0 0 19Z" fill="#123f3b" opacity=".6"/><path d="M-18 -5L0 -23V12Z" fill="#74a269"/></g>`;
  })}
  <g fill="none" stroke-linejoin="round">
    ${['#173f3e','#729487','#d9c493','#68c8b4','#208d8d','#196b74'].map((c,i)=>`<use href="#cv-river" stroke="${c}" stroke-width="${[212,181,148,126,110,82][i]}"/>`).join('')}
    <use href="#cv-river" stroke="#9de5d5" stroke-width="3" stroke-dasharray="33 17 72 81"/>
    <use href="#cv-rails" stroke="#0d3536" stroke-width="50" opacity=".72" transform="translate(7 11)"/>
    <use href="#cv-rails" stroke="#e8cb95" stroke-width="43"/>
    <use href="#cv-rails" stroke="#654739" stroke-width="28" stroke-dasharray="5 6"/>
    <use href="#cv-rails" stroke="#273837" stroke-width="21"/>
    <use href="#cv-rails" stroke="#c8af82" stroke-width="14"/>
    <use href="#cv-rails" stroke="#4e4d40" stroke-width="10"/>
  </g>
  <rect width="1600" height="900" fill="url(#cv-fade)"/>
  <rect width="1600" height="900" fill="url(#cv-paper)"/>
  <g id="cv-ink"></g>`;
}
const ink=document.getElementById('mk-1-4-01');
const get=id=>ink.querySelector('#cv-'+id);
ink.querySelector('.cv-map').innerHTML=landscape();
const choice=ink.querySelectorAll('[data-choice]'),directions=ink.querySelectorAll('[data-dir]');
let step=0,frame=0;
const path=(d,stroke,width,extra='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
function label([x,y],name,dx,dy){
  return `<text x="${x+dx}" y="${y+dy}" text-anchor="middle">${name}</text>`;
}
function train(a){
  return repeat(4,i=>{
    const angle=a-5-i*13.6;
    return `<use href="#cv-car" transform="translate(${point(angle)}) rotate(${angle+90})"/>`;
  })+`<circle cx="${point(a)[0]}" cy="${point(a)[1]}" r="10" fill="white" stroke="#15363b" stroke-width="4"/>`;
}
function vector(a,angle,len,color){
  return `<path transform="translate(${point(a)}) rotate(${angle})" d="M0 -5H${len-25}V-14L${len} 0 ${len-25} 14V5H0Z" fill="${color}" stroke="#16373c" stroke-width="2"/>`;
}
function draw(f=1){
  const p=point(P),o=point(origin),delta=+get('angle').value,Q=P+delta,q=point(Q);
  let svg='',meter='';
  if(step<=1){
    const s=+get('position').value,angle=origin+s/R*180/Math.PI;
    svg+=path(arc(origin,angle),'#ffdd4d',10);
    svg+=path(arc(143,170,213),'#fffbe9',5,'marker-end="url(#cv-head)"');
    svg+=label(point(160,175),'+',0,0);
    svg+=train(angle);
    svg+=`<circle cx="${o[0]}" cy="${o[1]}" r="9" stroke="#172e38" stroke-width="4" fill="#ffdc57"/>`+label(o,'O′',-37,40);
    if(step===0){
      svg+=path(`M${p}L1200 382L${point(295)}`,'#fff6cc',3,'stroke-dasharray="8 8"');
      svg+='<circle cx="1200" cy="382" r="7" fill="#fffbd2"/>';
      meter='圆弧半径 120 m　/　白点为车头';
    }else{
      get('s').textContent='s = '+s+' m';
      meter=s<0?'在原点的负向一侧':s>0?'在原点的正向一侧':'列车到达原点';
    }
  }else if(step<=3){
    const {length,chord}=measure(delta);
    svg+=path(arc(P,Q),'#ffda3a',12);
    if(step===2)svg+=train(P+delta*f);
    const d=`M${p}L${q}`;
    if(step===3&&delta<48){
      svg+=path(`M${p}l${224*Math.cos(rad(P+90+delta/2))} ${224*Math.sin(rad(P+90+delta/2))}`,'#fffbe9',4,'stroke-dasharray="9 6" marker-end="url(#cv-head)"');
    }
    svg+=path(d,'#103e40',11)+path(d,'#fffbe9',6,delta>6?'marker-end="url(#cv-head)"':'');
    svg+=label(p,'P',-39,29)+label(q,'Q',38,-19);
    const digits=delta<15?4:1;
    meter=`弧长 ${length.toFixed(digits)} m　弦长 ${chord.toFixed(digits)} m\n`+(step===2?'沿轨道行驶　 /　位移沿弦':'弦长 ÷ 弧长 = '+(chord/length).toFixed(4));
  }else{
    const sign=Number(ink.querySelector('[data-dir][aria-pressed="true"]').dataset.dir);
    svg+=vector(P,P+90,195,'#fffbe9')+vector(P,P+90*sign,115,'#ffcc36')+label(p,'P',-46,10);
    svg+=`<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="white" stroke="#15363b" stroke-width="4"/>`;
    svg+=label(p,'τ',94,-170)+label(p,'v',sign>0?76:16,sign>0?-90:116);
    meter=sign>0?'正向　ds/dt = +10 m/s':'反向　ds/dt = −10 m/s';
  }
  get('ink').innerHTML=svg;
  get('meter').textContent=meter;
}
function stop(){cancelAnimationFrame(frame);frame=0}
function animate(fn){
  stop();
  const start=performance.now();
  function tick(now){
    const f=Math.min(1,Math.max(0,(now-start)/2700));
    fn(f);
    if(f<1)frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
}
get('run').onclick=()=>{get('run').blur();animate(draw)};
get('close').onclick=()=>{get('close').blur();animate(f=>{get('angle').value=120-117*f;draw()})};
get('wide').onclick=()=>{get('wide').blur();stop();get('angle').value=120;draw()};
for(const slider of ink.querySelectorAll('input')){
  slider.oninput=()=>{stop();draw()};
  slider.onpointerup=()=>slider.blur();
}
function select(list,b){list.forEach(a=>a.setAttribute('aria-pressed',String(a===b)))}
choice.forEach(b=>b.onclick=()=>{
  b.blur();select(choice,b);
  get('hint').textContent=b.dataset.choice==='arc'?'对。沿正向走得越远，弧长越大。':'整段圆弧的半径相同，无法分辨列车的位置。';
});
directions.forEach(b=>b.onclick=()=>{b.blur();select(directions,b);draw()});
createSlides().then(deck=>{
  bindTurn(deck);
  bindSummit(deck);
  bindGorge(deck);
  bindCoast(deck);
  bindDial(deck);
  bindSwift(deck);
  bindBrass(deck);
  bindOrbit(deck);
  bindPass(deck);
  bindLoom(deck);
  bindStrobe(deck);
  bindFolio(deck);
  bindShell(deck);
  bindBearing(deck);
  function update(){
    stop();
    if(deck.getCurrentSlide()!==ink)return;
    step=ink.querySelectorAll('.fragment.visible').length;
    ink.dataset.step=step;
    ink.querySelectorAll('.cv-story>div').forEach((e,i)=>e.hidden=i!==step);
    select(choice,null);select(directions,directions[0]);
    get('hint').textContent='';
    get('position').value=120;get('angle').value=120;
    draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}).catch(error=>{
  const msg=document.getElementById('failure');
  msg.hidden=false;msg.textContent='放映启动失败 · '+error.message;
  console.error(error);
});
