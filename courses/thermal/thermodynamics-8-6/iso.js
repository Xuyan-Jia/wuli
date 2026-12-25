import {bindNitrogen} from './nitrogen.js';
import {bindIsotherm} from './isotherm.js';
import {bindIsobar} from './isobar.js';
import {createSlides} from '../../../shared/components/slides.js';
const deck=await createSlides();
const root=document.getElementById('th-8-6-01'),el=id=>root.querySelector('#iv-'+id);
const nav=[...el('nav').children],choices=[...el('choices').children];
const angle=p=>(p-100)*1.3;
let vote=null;
for(let p=0;p<=200;p+=5){
 const a=angle(p),rad=a*Math.PI/180;
 const major=p%25===0;
 el('scale').insertAdjacentHTML('beforeend','<path transform="rotate('+a+')" stroke-width="'+(major?4:2)+'" d="M0 -191V'+(major?-168:-181)+'"/>');
 if(major)el('scale').insertAdjacentHTML('beforeend','<text stroke="none" text-anchor="middle" font-size="29" x="'+(138*Math.sin(rad))+'" y="'+(10-138*Math.cos(rad))+'">'+p+'</text>');
}
function show(p){
 const y=396-1.5*p,sign=Math.sign(p-100),q=15*(p-100),ink=sign>0?'#b54521':'#2565a2';
 el('needle').setAttribute('transform','rotate('+angle(p)+')');
 el('display').textContent=p;
 el('end').setAttribute('visibility',sign?'visible':'hidden');
 el('guide').setAttribute('d','M562 '+y+'H712');
 el('guide').setAttribute('stroke',ink);
 el('dot').setAttribute('cy',y);el('dot').setAttribute('fill',ink);
 el('path').setAttribute('stroke',ink);
 el('path').setAttribute('d','M712 246V'+y+'M698 '+((246+y)/2+sign*14)+'l14 '+(-sign*14)+' 14 '+(sign*14));

 el('answer').textContent='Q = '+String(q).replace('-','−')+' J，'+(q<0?'氦气放热。':q>0?'氦气吸热。':'净吸热量为零。');
 choices.forEach(b=>b.setAttribute('aria-pressed',String(parseInt(b.textContent)===p)));
}
function sync(){
 const n=el('steps').querySelectorAll('.visible').length;
 root.dataset.stage=n;
 if(!n)vote=null;
 el('status').textContent=n===1&&vote?'你的判断：'+vote+'　·　实际做功为零':'';
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 show([100,150,150,50][n]);
}
function go(b,i){b.blur();deck.slide(0,0,i-1);sync()}
nav.forEach((b,i)=>b.onclick=()=>go(b,i));
for(const b of el('vote').children)b.onclick=()=>{vote=b.textContent;go(b,1)};
for(const b of choices)b.onclick=()=>{b.blur();show(parseInt(b.textContent))};
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();

bindIsobar(deck);

bindIsotherm(deck);

bindNitrogen(deck);
