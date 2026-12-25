import {bindHeat} from './heat.js';
import {bindPaths} from './paths.js';
import {bindWork} from './work.js';
import {createSlides} from '../../../shared/components/slides.js';
const root=document.getElementById('th-8-4-01');
const el=id=>root.querySelector('#rx-'+id);
const nav=[...el('nav').children],times=[...el('times').children];
const deck=await createSlides();
let vote=null;
// x = 114 + 560 V/V0, y = 404 - 160 p/p0.
const path=[];
for(let i=0;i<=280;i++){
 const v=.5+i/560,x=114+560*v,y=404-160/v;
 path.push((i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2));
 if(i>0&&i<280&&i%35===0)el('points').insertAdjacentHTML('beforeend',
   '<circle cx="'+x+'" cy="'+y+'" r="4.8" fill="#fff5da" stroke="#144853" stroke-width="3"/>');
}
el('isotherm').setAttribute('d',path.join(' '));
function cylinder(fast){
 let dots='',seed=841;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<200;i++){
   const u=(i+rand())/200;
   // Left 3/8 of the initial length is undisturbed; compress the rest into 3/8.
   const x=fast?520*(u<.375?u:.375+.6*(u-.375)):390*u;
   const y=28+114*rand();
   dots+='<circle cx="'+(27+x*380/390).toFixed(2)+'" cy="'+y.toFixed(2)+'" r="2.8" fill="'+(fast&&u>=.375?'#ffda93':'#a4f4e9')+'"/>';
 }
 el('atoms').innerHTML=dots;
 el('gas').setAttribute('fill',fast?'url(#rx-shock)':'#113943');
}
function compare(i){
 times.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 root.dataset.path=i===2?'slow':'fast';
 el('ratio').textContent=['压缩用时是弛豫时间的 0.1 倍','压缩用时等于弛豫时间','压缩用时是弛豫时间的 1000 倍'][i];
 el('reply').textContent=['气体来不及恢复平衡。','两个时间相近，不能作准静态近似。','气体有充分时间接近平衡。'][i];
}
function sync(){
 const step=el('steps').querySelectorAll('.visible').length;
 root.dataset.relax=String(step);
 if(step===0)vote=null;
 root.dataset.path=['none','fast','slow','slow'][step];
 if(step===1||step===2)cylinder(step===1);
 if(step===3)compare(2);
 el('status').textContent=step===1&&vote!==null?(vote?'判断正确，初末同温不保证全程等温':'初末同温不能推出全程等温'):'';
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
}
function go(b,i){b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()}
nav.forEach((b,i)=>b.onclick=()=>{vote=null;go(b,i)});
[...el('vote').children].forEach((b,i)=>b.onclick=()=>{vote=i;go(b,1)});
times.forEach((b,i)=>b.onclick=()=>{b.blur();compare(i)});
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();

bindWork(deck);

bindPaths(deck);

bindHeat(deck);
