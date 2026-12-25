import {bindPaths} from './paths.js';
import {bindWorkIntegral} from './integral.js';
import {bindSlopes} from './slopes.js';
import {bindPoisson} from './poisson.js';
import {createSlides} from '../../../shared/components/slides.js';
const deck=await createSlides();
const root=document.getElementById('th-8-7-01'),el=id=>root.querySelector('#ad-'+id);
const nav=[...el('nav').children],options=[...el('select').children];
let vote=null;
const dots=Array.from({length:96},(_,i)=>{
 const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
 dot.setAttribute('cx',98+20.3*(i%12)+5*Math.sin(i*i*17));
 dot.setAttribute('r',4.2);el('dots').append(dot);return dot;
});
function show(i){
 const ratio=[1,.75,1.25,1.25][i],h=200*ratio,y=430-h;
 const t=i===3?300:300*ratio**(-.4);
 const de=Math.round(.25*8.314*(t-300));
 const ink=['#ffdc91','#ff965c','#7ce0ff','#ffdc91'][i];
 const signed=n=>(n>0?'+':'')+String(n).replace('-','−')+' J';
 el('air').setAttribute('y',y);el('air').setAttribute('height',h);
 el('air').setAttribute('fill',['#285759','#a33c1c','#115887','#285759'][i]);
 el('dots').setAttribute('fill',ink);
 dots.forEach((d,j)=>d.setAttribute('cy',y+h*(Math.floor(j/12)+.5+.26*Math.cos(j*j*7))/8));
 el('ram').setAttribute('visibility',i===3?'hidden':'visible');
 el('vacuum').setAttribute('visibility',i===3?'visible':'hidden');
 el('ram').setAttribute('transform','translate(0 '+y+')');
 el('handle').setAttribute('transform','translate(0 -48)');
 el('rod').setAttribute('height',142);
 el('direction').setAttribute('stroke',ink);
 el('direction').setAttribute('d',['','M37 230V280M24 264L37 280L50 264','M37 230V180M24 196L37 180L50 196',''][i]);
 el('temp').textContent=Math.round(t)+' K';
 el('temp').setAttribute('fill',ink);
 el('marker').setAttribute('transform','translate(0 '+(245-4*(t-300))+')');
 el('kind').setAttribute('font-family','Noto Serif CJK SC, serif');
 el('kind').textContent=['初态','V = 0.75 V₀','V = 1.25 V₀','V = 1.25 V₀'][i];
 el('work').textContent=i?'A = '+signed(-de):'0.10 mol';
 el('energy').textContent=i?'ΔE = '+signed(de):'密闭气缸';
 el('formula').textContent=['','A < 0，ΔE > 0','A > 0，ΔE < 0','A = 0，ΔE = 0'][i];
 el('answer').textContent=['','外界压缩气体，气体升温。','气体推动活塞，消耗内能，温度下降。','移去隔板，气体向真空膨胀。外壁固定，气体不做功，初末温度相同。'][i];
 options.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j+1)));
}
function sync(){
 const n=el('steps').querySelectorAll('.visible').length;
 root.dataset.phase=n;
 if(!n)vote=null;
 el('status').textContent=n===1&&vote?'你的判断：'+vote:'';
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 show(n);
}
function go(b,i){b.blur();deck.slide(0,0,i-1);sync()}
nav.forEach((b,i)=>b.onclick=()=>go(b,i));
for(const b of el('vote').children)b.onclick=()=>{vote=b.textContent;go(b,1)};
options.forEach((b,i)=>b.onclick=()=>{b.blur();show(i+1)});
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();

bindPoisson(deck);

bindSlopes(deck);

bindWorkIntegral(deck);

bindPaths(deck);
