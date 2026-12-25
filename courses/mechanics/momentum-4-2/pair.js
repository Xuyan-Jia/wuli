import {bindFreight} from "./freight.js";
import {bindLanding} from "./landing.js";
import {bindChain} from "./chain.js";
import {bindRain} from "./rain.js";
import {bindPulley} from "./pulley.js";
import {bindBeam} from './beam.js';
import {bindTug} from './tug.js';
import {createSlides} from '../../../shared/components/slides.js';

const root=document.getElementById('sys-4-2-01'), get=s=>root.querySelector(s);
const slider=get('#time'), play=get('#play'), reset=get('#reset'), svg=get('.track > svg');
const scopes=[...root.querySelectorAll('[data-scope]')], votes=[...root.querySelectorAll('[data-vote]')];
const green='#006961', red='#a23d1e', ink='#19363e';
const line=(d,c,w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
const text=(x,y,t,c=ink,s=40)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" text-anchor="middle">${t}</text>`;
const metal=(id,colors)=>`<linearGradient id="${id}" x2="0" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;

function rail(){
  let ticks='';
  for(let i=0;i<=100;i++)ticks+=line(`M${20+i*14} 286v${i%10===0?21:i%5===0?14:8}`,'#446269',i%5===0?2:1);
  return `<defs>
    ${metal('rail',['#13313a','#78908c','#ebeee6','#748988','#263f46'])}
    ${metal('jade',['#0a8078','#045952','#034741'])}
    ${metal('brick',['#d25b35','#ae391d','#8f311e'])}
    ${metal('copper',['#643922','#d9904c','#ffcc83','#a65829','#673620'])}
    <radialGradient id="hub"><stop stop-color="#fff5d8"/><stop offset=".6" stop-color="#acb5ae"/><stop offset="1" stop-color="#506365"/></radialGradient>
    </defs>
    <rect x="12" y="263" width="1416" height="19" rx="3" fill="url(#rail)"/>
    ${ticks}${line('M12 315H1428','#657578',1)}
    <g id="boundary"></g><g id="spring"></g><g id="body-a">${cart(true)}</g><g id="body-b">${cart(false)}</g><g id="arrows"></g>`;
}
function cart(a){
  let wheels='',grooves='';
  for(const x of [-78,78])wheels+=`<g transform="translate(${x} 236)">
    <circle r="27" fill="#152e35"/><circle r="20" fill="url(#hub)" stroke="#fff5da" stroke-width="2"/>
    <circle r="9" fill="#263c40"/><circle r="4" fill="#ffcb90"/></g>`;
  for(let j=0;j<6;j++)grooves+=line(`M${-111+6*j} 151v50M${81+6*j} 151v50`,'#f8f5d859',2);
  return `${a?'':'<path d="M-102 137V108H102V137" fill="#49575a"/><rect x="-102" y="113" width="204" height="12" fill="url(#rail)"/>'}
    <rect x="-128" y="135" width="256" height="90" rx="9" fill="url(#${a?'jade':'brick'})"/>
    ${grooves}${line('M-120 143H120','#fff4d27a',2)}
    <rect x="-125" y="219" width="250" height="13" rx="3" fill="#28434a"/>
    ${text(0,193,(a?'甲  1':'乙  2')+' kg','#fffbed',42)}${wheels}`;
}
function spring(length){
  let turns='';
  const pitch=(length-18)/6;
  for(let j=0;j<6;j++){
    const x=9+j*pitch;
    turns+=line(`M${x} 180q${pitch/4} -54 ${pitch/2} 0t${pitch/2} 0`,'url(#copper)',3.2);
  }
  return line('M0 180h9M'+(length-9)+' 180h9','#86512c',5)+turns+
    `<rect x="${length-5}" y="150" width="5" height="60" fill="#644631"/>`;
}
const signed=v=>(v<0?'−':v>0?'+':'')+Math.abs(v).toFixed(2);
function vector(x,v,c){
  const len=104*Math.abs(v), head=Math.min(23,len*.45);
  const arrow=len?`<g transform="translate(${x} 79) scale(${Math.sign(v)} 1)">
    ${line('M0 0H'+(len-head*.8),c,6)}
    <path d="M${len} 0l${-head} -10v20Z" fill="${c}"/></g>`:'';
  return arrow+`<circle cx="${x}" cy="79" r="5" fill="${c}"/>`+text(x,46,signed(v)+' kg·m/s',c);
}

// SI units. mA=1, mB=2, k=6, initial compression 1. No adhesion after first release.
const release=Math.PI/6, scale=134;
function state(t){
  const u=Math.min(t,release);
  const opening=1-Math.cos(3*u)+3*(t-u);
  const p=2*Math.sin(3*u);
  return {a:560-2*scale*opening/3,b:880+scale*opening/3,p,len:64+scale*(1-Math.cos(3*u))};
}
let step=0,scope='both',frame=0;
function draw(value){
  const t=value/100, {a,b,p,len}=state(t);
  slider.value=value;
  get('#stamp').value='t = '+t.toFixed(2)+' s';
  get('#va').value=signed(-p);get('#vb').value=signed(p/2);
  get('#body-a').setAttribute('transform','translate('+a+' 0)');
  get('#body-b').setAttribute('transform','translate('+b+' 0)');
  get('#spring').setAttribute('transform','translate('+(a+128)+' 0)');
  get('#spring').innerHTML=spring(len);
  get('#arrows').innerHTML=step?vector(a,-p,green)+vector(b,p,red):'';
  const left=scope==='b'?b-177:a-242, right=scope==='a'?a+128+len+24:b+242;
  get('#boundary').innerHTML=step===2?`<rect x="${left}" y="5" width="${right-left}" height="266" rx="32" fill="#20496208" stroke="#204962" stroke-width="3" stroke-dasharray="11 8"/>`:'';
  get('#scope-info').textContent={a:'乙对甲的力是外力。',b:'甲对乙的力是外力。',both:'两车间的作用力是一对内力。'}[scope];
  get('#scope-value').textContent={a:'甲的水平动量变化量为 −2 N·s',b:'乙的水平动量变化量为 +2 N·s',both:'系统总动量的变化量为 0'}[scope];
  for(const b of scopes)b.setAttribute('aria-pressed',b.dataset.scope===scope);
}
function stop(){
  cancelAnimationFrame(frame);frame=0;
  play.textContent=+slider.value===120?'重播':'慢放';
}
slider.oninput=()=>{draw(+slider.value);stop()};
slider.onpointerup=()=>slider.blur();
reset.onclick=()=>{draw(0);stop()};
play.onclick=()=>{
  if(frame)return stop();
  const start=+slider.value===120?0:+slider.value, origin=performance.now();
  play.textContent='暂停';
  function tick(now){
    const n=Math.min(120,start+Math.round((now-origin)/40));
    if(n!==+slider.value)draw(n);
    if(n===120)return stop();
    frame=requestAnimationFrame(tick);
  }
  tick(origin);
};
for(const b of scopes)b.onclick=()=>{scope=b.dataset.scope;draw(120)};
for(const b of votes)b.onclick=()=>{
  for(const v of votes)v.setAttribute('aria-pressed',v===b);
  get('#guess').textContent='你的预测是“'+b.textContent+'”。下一步验证。';
};
for(const b of [...scopes,...votes,reset,play])b.addEventListener('click',e=>{if(e.detail)b.blur()});
svg.innerHTML=rail();
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('pagehide',stop);
createSlides().then(deck=>{
  bindTug(deck);
  bindBeam(deck);
  bindPulley(deck);
  bindRain(deck);
  bindChain(deck);
  bindLanding(deck);
  bindFreight(deck);
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    scope='both';
    draw(step?120:0);stop();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
});
