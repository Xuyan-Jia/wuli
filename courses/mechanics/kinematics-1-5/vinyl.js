import {bindTrace} from './trace.js';
import {bindCrank} from './crank.js';
import {bindDisc} from './disc.js';
import {bindPace} from "./pace.js";
import {bindReel} from "./reel.js";
import {bindLatitude} from "./latitude.js";
import {bindRim} from "./rim.js";
import {bindScope} from "./scope.js";
import {createSlides} from '../../../shared/components/slides.js';

const cream='#fff7db',amber='#ffca56',mint='#70f5e2',dark='#151d25';
const rad=Math.PI/180;
const xy=(r,a)=>[r*Math.cos(a*rad),-r*Math.sin(a*rad)];
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const circle=(r,fill,stroke='none',width=1)=>`<circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const label=([x,y],s,c=cream)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
const line=(p,q,c,w=3,d='')=>`<path d="M${p}L${q}" stroke="${c}" fill="none" stroke-width="${w}" stroke-dasharray="${d}"/>`;
function arc(r,a,b,c,w){
  const delta=b-a;
  if(!delta)return '';
  if(Math.abs(delta)>=360)return circle(r,'none',c,w);
  return `<path d="M${xy(r,a)}A${r} ${r} 0 ${Math.abs(delta)>180?1:0} ${delta>0?0:1} ${xy(r,b)}" stroke="${c}" fill="none" stroke-width="${w}"/>`;
}
function turntable(){
  return `<defs>
    <linearGradient id="vn-metal"><stop stop-color="#52605c"/><stop offset=".32" stop-color="#fffce7"/><stop offset=".62" stop-color="#bfc5b6"/><stop offset="1" stop-color="#435055"/></linearGradient>
    <linearGradient id="vn-wax" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#0a0f17"/><stop offset=".29" stop-color="#232a34"/><stop offset=".45" stop-color="#4c5962"/><stop offset=".59" stop-color="#202933"/><stop offset="1" stop-color="#090e19"/></linearGradient>
    <linearGradient id="vn-base" x2=".8" y2="1"><stop stop-color="#c65631"/><stop offset="1" stop-color="#893426"/></linearGradient>
  </defs>
  <g transform="translate(1160 390)">
    <rect x="-304" y="-311" width="688" height="630" rx="24" fill="#51261f"/>
    <rect x="-304" y="-322" width="688" height="628" rx="24" fill="url(#vn-base)"/>
    ${repeat(4,i=>`<g transform="translate(${i%2?359:-280} ${i<2?-299:283})">${circle(7,'url(#vn-metal)')}${line([-4,0],[4,0],dark,2)}</g>`)}
    ${circle(287,'#69291e')}${circle(281,'url(#vn-metal)',dark,3)}${circle(270,dark)}
    ${repeat(136,i=>`<g transform="rotate(${i*360/136})">${line([0,-279],[0,-273],dark,3)}</g>`)}
    ${circle(262,'url(#vn-wax)','#030813',3)}
    ${repeat(87,i=>circle(76+i*2.1,'none',i%14===0?'#070d12':'#111724',i%14===0?4:1))}
    ${circle(73,'#dc5734',cream,1)}
    <g id="vn-label">${circle(61,'none','#f9ac66',2)}
      <path d="M-49 -16H49M-49 16H49" stroke="#63291e" stroke-width="2"/>
      ${repeat(7,i=>line([-24+8*i,26],[-24+8*i,26+17*Math.sin((i+1)*Math.PI/8)],'#ffcf88',4))}
    </g>
    <g transform="translate(328 -210)">
      ${circle(44,dark)}${circle(37,'url(#vn-metal)')}${circle(25,'#273038')}
      <path d="M0 -47V252l-29 79" stroke="#6a291e" stroke-width="20" fill="none" transform="translate(6 7)"/>
      <path d="M0 -47V252l-29 79" stroke="#1e282d" stroke-width="14" fill="none"/>
      <path d="M-2 -47V252l-29 79" stroke="#e2e1c8" stroke-width="6" fill="none"/>
      <rect x="-17" y="-73" width="34" height="57" rx="4" fill="url(#vn-metal)"/>
      <rect x="-17" y="302" width="34" height="62" rx="4" transform="rotate(20 0 252)" fill="#151c21"/>
      ${circle(13,'url(#vn-metal)')}
    </g>
    <g transform="translate(325 223)">${circle(28,dark)}${circle(22,'url(#vn-metal)')}${line([0,0],[-10,-16],dark,4)}</g>
    <g id="vinyl-live"></g>
  </g>`;
}
const el=document.querySelector('.vinyl'),get=s=>el.querySelector(s);
const slider=get('#vn-progress'),play=get('#vn-play'),angle=get('#vn-angle');
get('.vn-scene').innerHTML=turntable();
let step=0,f=1,period=2,frame=0;
function select(key,value){
  el.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===String(value)));
}
function draw(){
  const a=step===3?350:0;
  const delta=step===2?Number(angle.value):f*(step===3?20:step===4?360:90);
  const b=a+delta;
  get('#vn-label').setAttribute('transform','rotate('+(-b)+')');
  let g=line([0,0],[253,0],cream,3,'10 6')+label([250,40],'x');
  if(step===3)g+=line([0,0],xy(223,a),cream,3,'8 5');
  if(step<=1)g+=arc(96,a,b,mint,8)+arc(192,a,b,amber,8);
  else g+=arc(223,a,b,amber,7);
  g+=line([0,0],xy(213,b),cream,4);
  for(const [r,name,c] of [[96,'A',mint],[192,'B',amber]]){
    const [x,y]=xy(r,b),[dx,dy]=xy(35,b+(Math.sin(b*rad)<-0.001?-90:90));
    g+=`<g transform="translate(${x} ${y})">${circle(12,c,dark,3)}</g>`+label([x+dx,y+dy+12],name,c);
  }
  g+=circle(13,'url(#vn-metal)',dark,3)+label([-23,Math.sin(b*rad)<-0.01?-27:45],'O');
  get('#vn-meter').hidden=step<3;
  get('#vn-meter').textContent=step===3?'连续记角　θ = '+b.toFixed(1)+'°':'用时 '+(period*f).toFixed(2)+' s　 Δθ = '+delta.toFixed(0)+'°';
  get('#vinyl-live').innerHTML=g;
  get('#vn-value').textContent='θ = '+delta+'° ≈ '+(delta*rad).toFixed(2)+' rad';
  get('#vn-omega').textContent='平均角速度　'+(period===2?'π':'π/2')+' rad/s';
  select('period',period);select('pos',delta);
  slider.value=f*1000;
  if(!frame)play.textContent=f>=1?'重播':'播放';
}
function stop(){
  cancelAnimationFrame(frame);frame=0;play.textContent=f>=1?'重播':'播放';
}
function start(from){
  stop();
  const begin=performance.now(),duration=step===4?period*1000:step===3?1800:2400;
  play.textContent='暂停';
  function tick(now){
    f=Math.min(1,from+Math.max(0,now-begin)/duration);
    draw();
    if(f<1)frame=requestAnimationFrame(tick);else stop();
  }
  frame=requestAnimationFrame(tick);
}
slider.oninput=()=>{stop();f=Number(slider.value)/1000;draw()};
angle.oninput=draw;
for(const s of [angle,slider])s.onpointerup=()=>s.blur();
el.addEventListener('click',ev=>{
  const b=ev.target.closest('button');
  if(!b)return;
  b.blur();
  const d=b.dataset;
  if(b===play){if(frame)stop();else start(f===1?0:f);return}
  if(b.id==='vn-home'){stop();f=0;draw()}
  if(d.vote){
    select('vote',d.vote);
    get('#vn-hint').textContent=d.vote==='equal'?'对，两点所在的半径一起转动。':'看两点的连线，它们会分开转吗？';
  }
  if(d.pos){angle.value=d.pos;draw()}
  if(d.cross){
    stop();f=1;draw();select('cross',d.cross);
    get('#vn-proof').hidden=d.cross!=='ok';
    get('#vn-answer').textContent=d.cross==='ok'?'对，逆时针为正。':'−340° 代表顺时针绕行的另一条路径。';
  }
  if(d.period){period=Number(d.period);f=0;draw();start(0)}
});
createSlides().then(deck=>{
  bindScope(deck);
  bindRim(deck);
  bindLatitude(deck);
  bindReel(deck);
  bindPace(deck);
  bindDisc(deck);
  bindCrank(deck);
  bindTrace(deck);
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.vn-story>div').forEach((x,i)=>x.hidden=i!==step);
    get('.vn-controls').hidden=step===2;
    get('#vn-hint').textContent=get('#vn-answer').textContent='';
    get('#vn-proof').hidden=true;
    select('vote',null);select('cross',null);
    angle.value=90;period=2;f=step===3?0:1;draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}).catch(e=>{
  document.querySelector('#failure').hidden=false;document.querySelector('#failure').textContent=e.message;console.error(e);
});
