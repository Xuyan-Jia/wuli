import {createSlides} from '../../../shared/components/slides.js';
const deck=await createSlides();
const root=document.getElementById('th-8-9-01'),el=id=>root.querySelector('#cf-'+id);
const nav=[...el('nav').children],pick=[...el('pick').children],toggle=[...el('switch').children];
function select(list,n){list.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))}
function show(n){
 const q=[0,4,-4,8][n],reverse=q<0;
 el('a').textContent=(70-q*1000/400)+' °C';
 el('b').textContent=(30+q*1000/400)+' °C';
 el('heat').style.display=Math.abs(q)===4?'':'none';
 el('arrow').setAttribute('transform',reverse?'translate(801 0) scale(-1 1)':'translate(0 0)');
 el('caption').textContent=['初态　温差 40 K','自发传热　温差 20 K','反向设想　温差 60 K','热平衡　温差 0 K'][n];
 el('desc').textContent=reverse?'假设凉杯放热，热杯吸热。':'热杯放热，凉杯吸热。';
 el('balance').style.display=reverse?'block':'none';
 el('normal').style.display=reverse?'none':'block';
 select(toggle,Number(reverse));
}
function predict(n){
 select(pick,n);
 el('hint').textContent=['对。热杯降温，凉杯升温。','先算一下，温差增大会违反能量守恒吗？'][n]||'先预测，再比较能量的变化。';
}
function sync(){
 const n=el('steps').querySelectorAll('.visible').length;
 root.dataset.frame=n;
 select(nav,n);predict(-1);show(n);
}
pick.forEach((b,i)=>b.onclick=()=>{b.blur();predict(i)});
toggle.forEach((b,i)=>b.onclick=()=>{b.blur();show(i+1)});
nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
for(const ev of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(ev,sync);
sync();

import {bindKelvin} from "./kelvin.js";
bindKelvin(deck);

import {bindPair} from "./pair.js";
bindPair(deck);
