import {bindLanding} from './landing.js';
import {bindPickup} from './pickup.js';
import {bindCapstan} from './capstan.js';
import {bindCone} from './cone.js';
import {bindChain} from './chain.js';
import {bindWedge} from './wedge.js';
import {bindTram} from './tram.js';
import {bindRod} from './rod.js';
import {bindRain} from './rain.js';
import {bindSettling} from './settle.js';
import {bindMobile} from './mobile.js';
import katex from 'katex';
import {createSlides} from '../../../shared/components/slides.js';

const el=id=>document.getElementById('lift-'+id);
const lab=document.querySelector('.lift');
const gold='#ffcf7e', mint='#80f9df', rose='#ffab91';
const bodies=[{x:260,y:470,name:'A',color:mint,m:2},{x:500,y:547,name:'B',color:rose,m:3}];
const svg=(id,html)=>{document.getElementById(id).innerHTML=html};
const label=(x,y,s,c)=>`<text x="${x}" y="${y}" fill="${c}">${s}</text>`;
const sub=name=>`<tspan dy="10" font-size="30">${name}</tspan><tspan dy="-10">​</tspan>`;
function draw(){
  svg('skyline',Array.from({length:16},(_,i)=>
    `<use href="#tower" transform="translate(${i*54-65} 900) scale(.88 ${.63+.58*Math.cos(i*3)**2})"/>`).join(''));
  svg('spokes',Array.from({length:12},(_,i)=>
    `<path transform="rotate(${30*i} 380 235)" d="M374 211L368 134H392L386 211Z" fill="url(#brass)"/>`).join(''));
  svg('masses',bodies.map(({x,y,name,color,m})=>`
    <g transform="translate(${x} ${y})">
      <rect x="-${m*25}" y="-53" width="${m*50}" height="106" rx="7" fill="${color}" />
      <rect x="-${m*25-7}" y="-46" width="${m*50-14}" height="92" rx="3" stroke="#102735" stroke-width="2" fill="none"/>
      ${label(0,15,name,'#091925')}
    </g>`).join(''));
}
function arrow(x,y,d,c){
  if(Math.abs(d)<.01)return `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`;
  const h=Math.sign(d)*16;
  if(Math.abs(d)<16)d=h;
  return `<path d="M${x} ${y}v${d-h}" stroke="${c}" stroke-width="7"/>
    <path fill="${c}" d="M${x} ${y+d}l-12 ${-h}h24Z"/>`;
}
function render(step){
  const e=Number(el('slider').value);
  const a=2+1.2*e,b=-2+.8*e,t=24+2.4*e;
  let marks='';
  for(const {x,y,name,m,color} of bodies){
    const sign=name==='A'?-1:1;
    if(step===1||step===2){
      marks+=arrow(x,y-53,-96,gold)+label(x+sign*41,y-101,'T',gold);
      marks+=arrow(x,y+53,m*40,color)+label(x-sign*73,y+118,'m'+sub(name)+'g',color);
    }else if(step===3){
      const u=x+sign*96;
      marks+=`<path d="M${x} 235H${u}V${y-53}H${x}" stroke="${color}" fill="none" stroke-dasharray="7 5" stroke-width="3"/>`;
      marks+=label(x-sign*110,y-47,'y'+sub(name),color);
    }else if(step===4){
      marks+=arrow(x+sign*102,y,-31*(m===2?a:b),color);
    }
  }
  if(step===3)marks+=label(558,219,'y'+sub('E'),gold);
  svg('vectors',marks);
  el('caption').textContent=['电梯与滑轮一起上升','匀速上升时的受力','对地加速度等大反向','两段直绳总长不变','对地加速度'][step];
  el('e').value=e.toFixed(1);
  if(step===4){
    el('caption').textContent='B 对地加速度'+(e===2.5?'为零':e>2.5?'向上':'向下');
    svg('vectors',marks+label(379,687,'T = '+t.toFixed(2)+'<tspan font-style="normal"> N</tspan>',gold));
  }
  el('result').innerHTML=katex.renderToString(
    'a_A='+a.toFixed(2)+'\\,\\mathrm{m/s^2},\\quad a_B='+b.toFixed(2)+'\\,\\mathrm{m/s^2}'
  );

}
try{
  draw();
  const deck=await createSlides();
  bindMobile(deck);
  bindSettling(deck);
  bindRain(deck);
  bindRod(deck);
  bindTram(deck);
  bindWedge(deck);
  bindChain(deck);
  bindCone(deck);
  bindCapstan(deck);
  bindPickup(deck);
  bindLanding(deck);
  function sync(){
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    render(step);
  }
  el('slider').oninput=sync;
  el('slider').onpointerup=e=>e.target.blur();
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
  document.documentElement.removeAttribute('data-wuli-startup');
}catch(error){
  document.documentElement.dataset.wuliStartup='error';
  throw error;
}
