import {bindRim} from "./rim.js";
import {bindMill} from "./mill.js";
import {bindTip} from "./tip.js";
import {bindFall} from "./fall.js";
import {bindStone} from "./stone.js";
import {bindPulse} from "./pulse.js";
import {bindSweep} from "./sweep.js";
import {createSlides} from '../../../shared/components/slides.js';

const page=document.getElementById('rb-5-3-01');
const el=id=>page.querySelector('#en-'+id);
const range=el('range'),play=el('play'),plate=el('plate');
const ink='#112e48',blue='#164e75',red='#c14023',gold='#ffcc50',cream='#fff3d6';
const label=(x,y,t,c='')=>'<text class="'+c+'" x="'+x+'" y="'+y+'">'+t+'</text>';
const circle=(x,y,r,c,line='none',w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+line+'" stroke-width="'+w+'"/>';
const path=(d,c,w)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const votes=Array.from(el('vote').querySelectorAll('button'));
let step=0,angle=0,frame=0;
function wheel(x,y,r,hoop){
  const color=hoop?red:blue;
  let s='<g transform="translate('+x+' '+y+')">';
  s+=circle(0,0,r,'none',ink,1);
  for(let i=0;i<72;i++){
    s+='<g transform="rotate('+i*5+')">'+path('M0 '+(-r-6)+'v'+(i%6?-6:-15),ink,i%6?1:2)+'</g>';
  }
  s+='<g class="en-spin">';
  s+=hoop?circle(0,0,r-11,'none',color,22):circle(0,0,r,color);
  if(!hoop){
    // Annuli of equal radial width contain progressively more equal-area cells.
    for(let k=1;k<=12;k++){
      const radius=r*(k-.5)/12;
      for(let i=0;i<6*k-3;i++){
        const a=2*Math.PI*(i+.5)/(6*k-3);
        s+=circle(radius*Math.cos(a),radius*Math.sin(a),r/76,'#f7f0df', 'none').replace('<circle','<circle opacity="'+(step===2 ? .62 : .26)+'"');
      }
    }
  }
  if(step!==1&&step!==2){
    s+=path('M0 0V'+(-r+11),hoop?red:cream,3)+circle(0,-r+11,11,gold,ink,3);
  }
  s+='</g>';
  if(step===1||step===2){
    const pair=step===1;
    const b=r*.8;
    s+=path('M0 0H'+b,cream,3);
    for(const q of pair?[1,2]:[2]){
      const dx=b*q/2,h=q*59;
      s+=path('M'+dx+' 0v-'+(h-9),gold,6)+'<path d="M'+dx+' '+(-h)+'l-11 23h22Z" fill="'+gold+'"/>';
      s+=circle(dx,0,10,gold,ink,3)+label(dx,51,pair?(q===1?'A':'B'):'i','en-letter');
      if(!pair)s+=label(dx/2,-22,'r<tspan baseline-shift="sub" font-size="30">i</tspan>','en-letter');
    }
  }
  return s+circle(0,0,13,ink,cream,3)+circle(0,0,4,cream)+'</g>';
}
function scene(){
  let s='';
  if(step===1||step===2){
    s=wheel(398,step===1?515:482,step===1?277:252,false);
  }else{
    const y=[457,0,0,399,433][step],r=step===4?152:180;
    s=wheel(420,y,r,true)+wheel(1180,y,r,false);
    if(step===0)s+=label(420,713,'薄圆环')+label(1180,713,'均匀圆盘');
    if(step===4){
      for(const x of [420,1180]){
        s+=label(x,666,'','en-read');
        s+=path('M'+(x-242)+' 702h484','#dcd3bd',15)+'<rect class="en-bar" x="'+(x-242)+'" y="694.5" height="15" fill="'+(x===420?red:blue)+'"/>';
      }
    }
  }
  plate.innerHTML=s;
}
function rotate(){
  for(const rotor of plate.querySelectorAll('.en-spin'))rotor.setAttribute('transform','rotate('+(-angle*180/Math.PI)+')');
}
function update(){
  const w=Number(range.value);
  el('omega').textContent=w.toFixed(1)+' rad/s';
  const bars=plate.querySelectorAll('.en-bar');
  plate.querySelectorAll('.en-read').forEach((node,i)=>{
    const e=w*w/(i+1);
    node.textContent=(i?'均匀圆盘　':'薄圆环　')+Number(e.toFixed(3))+' J';
    bars[i].setAttribute('width',484*e/16);
  });
}
function stop(){
  cancelAnimationFrame(frame);frame=0;play.textContent='播放';
}
play.onclick=()=>{
  if(frame){stop();return;}
  let last=performance.now();
  function tick(now){
    angle=(angle+Number(range.value)*Math.max(0,now-last)/1000)%(2*Math.PI);
    last=now;rotate();frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);play.textContent='暂停';
};
range.oninput=update;
votes.forEach(b=>b.onclick=()=>votes.forEach(v=>v.setAttribute('aria-pressed',v===b)));
const deck=await createSlides();
function sync(){
  stop();if(deck.getCurrentSlide()!==page)return;
  step=page.querySelectorAll('.en-cues .visible').length;
  page.dataset.step=step;
  angle=0;range.value=2;
  votes.forEach(v=>v.setAttribute('aria-pressed',false));
  scene();update();
}
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
sync();
bindSweep(deck);
bindPulse(deck);
bindStone(deck);
bindFall(deck);
bindTip(deck);
bindMill(deck);
bindRim(deck);
