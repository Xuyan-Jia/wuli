import {prepareArt} from '../../../shared/components/prepare-art.js';
import {bindTrough} from './trough.js';
import {bindLaunch} from './launch.js';
import {bindCarriage} from './carriage.js';
import {bindPress} from './press.js';
import {bindContact} from './contact.js';
import {createSlides} from '../../../shared/components/slides.js';

const root=document.getElementById('keep-4-3-01'),get=s=>root.querySelector(s);
const sky=get('#or-dust'),svg=get('#or-path'),clock=get('#or-clock'),play=get('#or-play'),field=get('#or-field');
const cells=root.querySelectorAll('.or-table output');
const gold='#ffbd63',blue='#79dbff',white='#fff9e9',tau=2*Math.PI;
const dot=(x,y,r,c,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>';
const line=(d,c,w,opacity=1,dash='none')=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" opacity="'+opacity+'" stroke-dasharray="'+dash+'"/>';
let step=0,gravity=false,frame=0,wide=true;

const skies=new Map(),orbits=new Map();
function backdrop(w,h){
  if(skies.has(w))return skies.get(w);
  let seed=431;
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  let s='<defs><radialGradient id="or-cloud"><stop stop-color="#5685a9" stop-opacity=".32"/><stop offset="1" stop-color="#132844" stop-opacity="0"/></radialGradient></defs>';
  s+='<ellipse cx="'+w*.45+'" cy="'+h*.53+'" rx="'+w*.68+'" ry="'+h*.74+'" fill="url(#or-cloud)"/>';
  for(let i=0;i<w*1.2;i++){
    const x=w*random(), y=i%2?h*random():h*(.85-.65*x/w+(random()+random()-1)*.46);
    const r=random()**5*1.65+.42;
    s+=dot(x,y,r,i%9?'#c8ebff':'#ffddab',.12+random()*.62);
    if(i%107===0)s+=line('M'+(x-5)+' '+y+'h10M'+x+' '+(y-5)+'v10',white,1,.6);
  }
  const group=document.createElementNS('http://www.w3.org/2000/svg','g');
  group.innerHTML=s;
  skies.set(w,group);
  return group;
}
function light(id,c){
  return '<radialGradient id="'+id+'"><stop stop-color="'+white+'"/><stop offset=".19" stop-color="'+c+'"/><stop offset=".3" stop-color="'+c+'" stop-opacity=".36"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>';
}
const defs='<defs>'+light('or-a',gold)+light('or-b',blue)+'</defs>';
// Units: each mass, orbital radius and angular speed are one; G = 4.
// The same uniform acceleration acts on both masses, so relative motion is unchanged.
function state(t){
  const a=gravity ? .08 : 0,r=wide?137:86;
  const x=(wide?397:168)+r*.75*t,y=(wide?192.5:180)+r*a*t*t/2;
  const c=Math.cos(t),s=Math.sin(t);
  return {x,y,stars:[1,-1].map(sign=>({
    x:x+sign*r*c,y:y-sign*r*s,px:.75-sign*s,py:sign*c-a*t
  }))};
}
function arrow(p,color){
  const length=70*Math.hypot(p.px,p.py),head=Math.min(18,length*.54);
  return '<g transform="translate('+p.x+' '+p.y+') rotate('+Math.atan2(-p.py,p.px)*180/Math.PI+')">'+
    line('M0 0H'+(length-head*.72),color,5)+
    '<path fill="'+color+'" d="M'+length+' 0l-'+head+' '+head*.43+'v-'+head*.86+'Z"/></g>';
}
const number=v=>Math.abs(v)<.005?'0.00':v.toFixed(2).replace('-','−');
function draw(k){
  clock.value=k;
  const t=tau*k/360,p=state(t),start=state(0),end=state(tau);
  let s=defs;
  s+=line('M'+start.x+' '+start.y+'H'+end.x,'#bed5d8',2,.56,'8 10');
  const key=Number(gravity)+2*Number(wide);
  if(!orbits.has(key))orbits.set(key,Array.from({length:181},(_,i)=>state(i*tau/180)));
  const points=orbits.get(key);
  const curve=ps=>ps.map((a,j)=>(j?'L':'M')+a.x.toFixed(2)+' '+a.y.toFixed(2)).join('');
  if(gravity)s+=line(curve(points),white,2,.65);
  for(const [i,color] of [gold,blue].entries()){
    const path=points.map(o=>o.stars[i]);
    s+=line(curve(path),color,2,.26);
    const trail=curve([...path.slice(0,Math.ceil(k/2)),p.stars[i]]);
    s+=line(trail,color,wide?10:7,.09)+line(trail,color,wide?3:2.5,.91);
    for(let j=0;j*2<k;j+=6)s+=dot(path[j].x,path[j].y,wide?4.6:3.6,color,.78);
  }
  const [a,b]=p.stars;
  s+=line('M'+a.x+' '+a.y+'L'+b.x+' '+b.y,white,1.8,.56)+dot(p.x,p.y,5,white);
  for(const [i,q] of p.stars.entries()){
    const color=i?blue:gold;
    s+=dot(q.x,q.y,wide?106:66,'url(#or-'+(i?'b':'a')+')')+dot(q.x,q.y,wide?19:10,color)+dot(q.x,q.y,wide?14:7,white);
    if(!wide)s+=arrow(q,color);
  }
  svg.innerHTML=s;
  const totals=[a.px+b.px,a.py+b.py];
  [a.px,a.py,b.px,b.py,...totals].forEach((v,i)=>cells[i].value=number(v));
  get('#or-x').value=number(totals[0]);get('#or-y').value=number(totals[1]);
  get('#or-time').value='t = '+(k/360).toFixed(3)+' T';
}
function stop(){
  cancelAnimationFrame(frame);frame=0;
  play.textContent=+clock.value===360?'重播':'播放';
}
play.onclick=()=>{
  if(frame)return stop();
  const start=+clock.value===360?0:+clock.value,t0=performance.now();
  play.textContent='暂停';
  function tick(now){
    const k=Math.min(360,start+Math.floor((now-t0)/24));
    if(k!==+clock.value)draw(k);
    if(k===360)return stop();
    frame=requestAnimationFrame(tick);
  }
  tick(t0);
};
clock.oninput=()=>{draw(+clock.value);stop()};
clock.onpointerup=()=>clock.blur();
get('#or-reset').onclick=()=>{draw(0);stop()};
function switchField(on){
  gravity=on;
  field.textContent=on?'对照无外力':'加竖直外力';
  field.setAttribute('aria-pressed',on);
  svg.setAttribute('aria-label',on?'双星在均匀竖直外场中绕转，质心沿抛物线运动':'两颗星绕转，质心向右匀速运动');
}
field.onclick=()=>{stop();switchField(!gravity);draw(+clock.value)};
for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('pagehide',stop);
createSlides().then(deck=>{
  bindContact(deck);
  bindPress(deck);
  bindCarriage(deck);
  bindLaunch(deck);
  bindTrough(deck);
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    wide=step===0;
    const [w,h]=wide?[1440,385]:[748,457];
    for(const layer of [sky,svg])layer.setAttribute('viewBox','0 0 '+w+' '+h);
    const stars=backdrop(w,h);
    if(stars.parentNode!==sky)sky.replaceChildren(stars);
    switchField(step>=3);draw(wide?315:225);stop();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
  // Two fixed sky sizes. Parse the second star field before switching views.
  prepareArt(function*(){backdrop(748,457)});
});
