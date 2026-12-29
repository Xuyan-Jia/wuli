import {prepareArt} from '../../../shared/components/prepare-art.js';
import katex from 'katex';

const ink='#123940',red='#ad3c1e',green='#12665c',paper='#fff4d3';
const el=id=>document.getElementById('cp-'+id);
const line=(x,y,u,v,c=ink,w=3,d='')=>
  `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const circle=(x,y,r,c,stroke='none',w=2)=>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
const label=(x,y,t,c=ink,cls='cp-caption')=>
  `<text x="${x}" y="${y}" class="${cls}" fill="${c}">${t}</text>`;
const math=(x,y,t,c=ink)=>label(x,y,t,c,'');
function arrow(x,y,angle,len,c){
  return `<g transform="translate(${x} ${y}) rotate(${angle})">${line(0,0,len-18,0,c,6)}
    <path d="M${len} 0l-24 -10v20Z" fill="${c}"/></g>`;
}
// Curved strands follow the centreline of the rope.
function rope(d){
  // Lay the fibres at a bias, turning each stroke with the local tangent.
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',d);
  let fibres='';
  const limit=path.getTotalLength()-8;
  for(let i=9;i<limit;i+=17){
    const p=path.getPointAtLength(i),q=path.getPointAtLength(i+1);
    const a=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
    fibres+=`<g transform="translate(${p.x} ${p.y}) rotate(${a})">
      <path d="M-7 -16Q-6 0 7 16" fill="none" stroke="#92582d" stroke-width="3"/>
      <path d="M-3 -13Q-1 0 9 12" fill="none" stroke="#ffefbd" stroke-width="3"/></g>`;
  }
  return [ [38,'#633d21'],[33,'#b67438'],[28,'#f1bf71'],[18,'#ffe5a5'] ].map(([w,c])=>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`).join('')
    +fibres;
}
function drum(){
  let art=circle(380,370,234,'url(#cp-metal)',ink,5);
  for(const r of [226,199,185,103,94])art+=circle(380,370,r,'none','#d7b67e',2);
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30,x=Math.cos(a),y=Math.sin(a);
    art+=line(380+206*x,370+206*y,380+221*x,370+221*y,paper,i%5?1:4);
    if(i%5===0)art+=circle(380+165*x,370+165*y,12,'url(#cp-nut)',ink);
  }
  art+=circle(380,370,76,'url(#cp-nut)',ink,4)+circle(380,370,60,'url(#cp-metal)',ink,4)
    +rope('M128 654V370A252 252 0 0 1 632 370V654')
    +arrow(128,653,90,87,red)+arrow(632,653,90,87,green)
    +label(152,797,'A　负载端',red)+label(608,797,'B　握持端',green)
    +label(380,690,'俯视　·　半圈')
    +`<path d="M510 370A130 130 0 0 0 250 370" fill="none" stroke="${paper}" stroke-width="5"/>`
    +arrow(252,342,96,33,paper)+math(380,385,'π',paper);
  return art;
}
function element(){
  // End tangents are 24° below the horizontal. The angle is enlarged for visibility.
  const a=24*Math.PI/180,r=370,x=r*Math.sin(a),y=660-r*Math.cos(a);
  let art=`<path d="M80 477.6 A351.5 351.5 0 0 1 680 477.6 L680 657 H80Z" fill="#1b7068" opacity=".06"/>`;
  art+=line(380-x,y,380,660,ink,2,'9 8')+line(380+x,y,380,660,ink,2,'9 8')
    +`<path d="M327.12 541.24A130 130 0 0 1 432.88 541.24" stroke="${red}" fill="none" stroke-width="4"/>`
    +math(380,503,'dθ',red)+circle(380,660,6,ink)
    +rope(`M${380-x} ${y}A370 370 0 0 1 ${380+x} ${y}`)
    +arrow(380-x,y,156,183,red)+arrow(380+x,y,24,155,red)
    +math(146,472,'T + dT',red)+math(642,464,'T',red)
    +arrow(380,290,-90,144,green)+math(460,166,'dN',green)
    +arrow(380,290,0,178,ink)+math(516,253,'df')
    +label(380,768,'绳元放大图　·　角度夸张');
  return art;
}
const force=n=>200*Math.exp(-.4*Math.PI*n);
function plot(n){
  const X=t=>130+265*t,Y=f=>647-2.35*f;
  let art=label(375,94,'最小握力 / N');
  for(const f of [40,100,200]){
    art+=line(130,Y(f),677,Y(f),f===40?red:'#9da99c',3,'9 7')+label(71,Y(f)+13,f,f===40?red:ink);
  }
  art+=arrow(130,647,-90,516,ink)+arrow(130,647,0,578,ink);
  for(let t=0;t<=2;t+=.5)art+=line(X(t),647,X(t),660)+label(X(t),708,t);
  const curve=Array.from({length:201},(_,i)=>X(i/100)+','+Y(force(i/100))).join(' ');
  return art+`<polyline points="${curve}" stroke="${green}" stroke-width="7" fill="none"/>`
    +line(X(n),647,X(n),Y(force(n)),ink,3,'8 6')+circle(X(n),Y(force(n)),13,red,paper,4)
    +label(394,787,'绕绳圈数');
}
export function bindCapstan(deck){
  const lab=document.querySelector('.cap-lab'),buttons=[...el('buttons').children];
  // The two drawings are immutable. Preserve their SVG nodes between
  // steps and compute the rope tangents only once per drawing.
  const drawings=new Map();
  function drawing(draw){
    if(!drawings.has(draw)){
      const group=document.createElementNS('http://www.w3.org/2000/svg','g');
      group.innerHTML=draw();
      drawings.set(draw,group);
    }
    return drawings.get(draw);
  }
  prepareArt(function*(){drawing(drum);yield;drawing(element)});
  function illustration(draw){
    const root=el('art'),group=drawing(draw);
    if(group.parentNode!==root)root.replaceChildren(group);
  }
  function choose(n){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===(i+1)/2)));
    el('art').innerHTML=plot(n);
    el('live').innerHTML=katex.renderToString('T_{B,\\min}=200\\,\\mathrm e^{-0.4\\pi n}\\,\\mathrm N\\approx '+force(n).toFixed(1)+'\\,\\mathrm N');
    el('verdict').textContent=force(n)>40?'握不住。试试再绕半圈。':
      force(n-.5)>40?'能握住。四个选项中，圈数最少。':'握得住。少半圈再试试？';
  }
  buttons.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();choose((i+1)/2)});
  function sync(){
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(step===4)choose(1);
    else illustration(step===1||step===2?element:drum);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
