import {createSlides} from '../../../shared/components/slides.js';
const deck=await createSlides();
const root=document.getElementById('th-8-10-01'),el=id=>root.querySelector('#st-'+id);
const nav=[...el('nav').children],pick=[...el('pick').children],toggle=[...el('switch').children],slider=el('slider');
const mark=(buttons,n)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
const atoms=Array.from({length:72},(_,i)=>{
 const a=document.createElementNS('http://www.w3.org/2000/svg','circle');
 a.setAttribute('r',4.5);a.setAttribute('cy',130+Math.floor(i/12)*32+8*Math.sin(37*i));
 el('atoms').append(a);return a;
});
let friction=5;
function draw(){
 const cm=Number(slider.value),x=530-22*Math.min(cm,20-cm),energy=friction*cm/100;
 slider.setAttribute('aria-valuetext',cm+' 厘米，累计耗散 '+energy.toFixed(2)+' 焦耳');
 el('move').setAttribute('transform','translate('+x+' 0)');
 el('gas').setAttribute('width',x-68);
 atoms.forEach((a,i)=>a.setAttribute('cx',68+(x-68)*(i%12+.5+.22*Math.cos(i*47))/12));
 el('energy').textContent=energy.toFixed(2)+' J';
 el('meter').setAttribute('width',283*energy);
 el('rings').style.display=friction?'':'none';
}
function model(i){
 friction=i?0:5;mark(toggle,i);
 el('result').textContent=i?'无其他耗散时，在准静态极限下，往返两程的功恰好抵消，过程可逆。':'一次往返耗散 1 J。即使运动再慢，有滑动摩擦的过程仍不可逆。';
 draw();
}
function guess(i){
 mark(pick,i);
 el('hint').textContent=['回程时，摩擦力的方向也变了。','对，两程中摩擦力都阻碍运动。'][i]||'';
}
function sync(){
 const n=el('steps').querySelectorAll('.visible').length;
 root.dataset.frame=n;mark(nav,n);guess(-1);
 el('force').style.display=n===1||n===2?'':'none';
 el('arrow').setAttribute('transform',n===2?'translate(1349 0) scale(-1 1)':'translate(0 0)');
 slider.disabled=n===1||n===2;
 slider.value=[0,10,20,20][n];model(0);
}
slider.oninput=draw;
slider.onkeydown=e=>{if(e.key!=='Escape')e.stopPropagation()};
slider.addEventListener('pointerup',()=>slider.blur());
pick.forEach((b,i)=>b.onclick=()=>{b.blur();guess(i)});
toggle.forEach((b,i)=>b.onclick=()=>{b.blur();model(i)});
nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();

import {bindVacuum} from "./vacuum.js";
bindVacuum(deck);

import {bindChain} from "./chain.js";
bindChain(deck);
