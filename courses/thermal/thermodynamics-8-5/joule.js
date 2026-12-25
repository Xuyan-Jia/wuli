import {bindMayer} from './mayer.js';
import {bindCapacity} from './capacity.js';
import {createSlides} from '../../../shared/components/slides.js';
const deck=await createSlides();
const root=document.getElementById('th-8-5-01'),el=id=>root.querySelector('#je-'+id);
const nav=[...el('nav').children];
let vote=null;
// Two equilibrium snapshots. Preserve the particle count without suggesting a trajectory.
const dots=Array.from({length:144},(_,i)=>{
 const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
 dot.setAttribute('r',4.5);
 const x=82+19.2*(i%12)+5*Math.sin(13*i*i+5);
 dot.setAttribute('cy',136+20.3*Math.floor(i/12)+5*Math.cos(17*i*i));
 el('dots').append(dot);
 return {dot,x,right:(i+Math.floor(i/12))%2};
});
function sync(){
 const n=el('steps').querySelectorAll('.visible').length;
 root.dataset.phase=n;
 if(!n)vote=null;
 for(const {dot,x,right} of dots)dot.setAttribute('cx',x+(n&&right?424:0));
 el('valve').textContent=n?'阀门打开':'阀门关闭';
 el('left').textContent=n?'一半气体':'理想气体';
 el('right').textContent=n?'一半气体':'真空';
 el('status').textContent=n>=2&&vote!==null?'你的预测：'+vote+'　·　理想气体：不变':'';
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
}
function go(b,i){b.blur();deck.slide(0,0,i-1);sync()}
nav.forEach((b,i)=>b.onclick=()=>go(b,i));
for(const b of el('vote').children)b.onclick=()=>{vote=b.textContent;go(b,1)};
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();

bindCapacity(deck);

bindMayer(deck);
