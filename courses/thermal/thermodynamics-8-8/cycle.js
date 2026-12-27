import {createSlides} from '../../../shared/components/slides.js';
const deck=await createSlides();
const el=id=>document.getElementById('cy-'+id);
const nav=[...el('nav').children],toggle=[...el('switch').children];
const tips=[el('foot').textContent,'每小格对应 100 J。膨胀时体积增加，气体做正功。','压缩时体积减小，气体做负功。等体积的两段都不贡献体积功。','回路围住六小格。每格 100 J，净功正好是 600 J。','顺时针为正循环，逆时针为逆循环。反向后，净功与净热量同时变号。'];
function show(n,reverse=false){
 document.getElementById('th-8-8-01').dataset.step=n;
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 toggle.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(reverse))));
 el('foot').textContent=tips[n];
 el('point').setAttribute('cx',n===1?660:195);
 el('point').setAttribute('cy',n===1?100:360);
 el('arrows').innerHTML=reverse
 ?'<path d="M445 82L406 100 445 118Z M177 212L195 251 213 212Z"/><path fill="#076579" d="M410 342L449 360 410 378Z M642 248L660 209 678 248Z"/>'
 :forward;
 el('label').textContent=['','膨胀功','剩余净功','循环净功','循环净功'][n];
 el('value').textContent=n===0?'':n===1?'+900 J':reverse?'−600 J':'+600 J';
 el('route').textContent=reverse?'a → d → c → b → a':'a → b → c → d → a';
 el('sum').textContent=reverse?'300 J − 900 J = −600 J':'900 J − 300 J = 600 J';
 el('result').textContent=reverse?'外界做净功，气体净放热 600 J。':'气体做净功，净吸热 600 J。';
}
const forward=el('arrows').innerHTML;
function sync(){
 const n=el('steps').querySelectorAll('.visible').length;
 show(n,n===4);
}
nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(document.getElementById("th-8-8-01")).h,0,i-1);sync()});
toggle.forEach((b,i)=>b.onclick=()=>{b.blur();show(4,i===1)});
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();

import { bindEngine } from "./engine.js";
bindEngine(deck);

import {bindFridge} from "./fridge.js";
bindFridge(deck);

import {bindReturn} from "./return.js";
bindReturn(deck);

import {bindRatio} from "./ratio.js";
bindRatio(deck);
