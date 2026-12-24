import {bindDalton} from './dalton.js';
import {bindPV} from './pv.js';
import {bindScale} from './scale.js';
import {bindBalance} from './balance.js';
import {createSlides} from '../../../shared/components/slides.js';
const root=document.getElementById('th-8-2-01');
const el=id=>root.querySelector('#eq-'+id);
const buttons=[...root.querySelectorAll('.eq-nav button')];
const deck=await createSlides();
const names=['绝热气缸　·　密闭无泄漏','初始平衡　·　忽略重力','快速压缩　·　压缩波向左传播','重新平衡　·　忽略重力'];
const captions=['虚线内的气体是系统','A、B 两处的温度和压强相同','蓝色为未受扰动区，橙色为压缩区','体积不再变化，气体逐渐达到平衡'];
// Each marker represents the same amount of gas. Compress only the region
// behind the left-moving front, then redistribute uniformly at equilibrium.
function field(step){
 const moving=step===2,end=step<2?660:524;
 const front=340;
 const shade=step<2?'#12546d':step===3?'#9b4a24':'url(#eq-front)';
 let svg='<defs><linearGradient id="eq-front"><stop offset="50%" stop-color="#12546d"/><stop offset="57%" stop-color="#216680"/><stop offset="58.2%" stop-color="#ffda91"/><stop offset="60%" stop-color="#d36b27"/><stop offset="100%" stop-color="#a4421f"/></linearGradient></defs>';
 svg+='<rect x="84" y="103" width="'+(end-84)+'" height="220" fill="'+shade+'"/>';
 let seed=8201;
 function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 for(let i=0;i<360;i++){
  const u=random(),initial=84+576*u;
  let x=moving?(initial<front?initial:front+(initial-front)*(end-front)/(660-front)):84+(end-84)*u;
  const y=108+random()*210;
  const hot=step===3||(moving&&x>front);
  const r=1.5+random()*1.4;
  x=Math.max(88,Math.min(end-4,x));
  svg+='<circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="'+r.toFixed(2)+'" fill="'+(hot?'#ffeabe':'#a1faff')+'"/>';
 }
 svg+='<rect x="84" y="103" width="'+(end-84)+'" height="220" fill="url(#eq-shade)"/>';
 if(moving)svg+='<path d="M385 134H284m18 -10-18 10 18 10" fill="none" stroke="#fff3d4" stroke-width="4"/>';
 el('parts').innerHTML=svg;
 el('plunger').setAttribute('transform','translate('+end+' 0)');
}
function sync(){
 const step=root.querySelectorAll('.eq-steps .visible').length;
 root.dataset.phase=String(step);
 el('event').textContent=names[step];el('caption').textContent=captions[step];
 field(step);
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
}
buttons.forEach((b,i)=>b.onclick=()=>{deck.slide(deck.getIndices(root).h,0,i-1);sync();b.blur()});
for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
sync();

bindBalance(deck);

bindScale(deck);

bindPV(deck);

bindDalton(deck);
