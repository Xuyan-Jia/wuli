import { reflectionPhase } from '../../../shared/physics/optics.js';
// P14–P16: phase contributions, two-interface classification, and fringe contrast.
const $=id=>document.getElementById(id);
const wave=(phase,y)=>Array.from({length:361},(_,j)=>`${j?'L':'M'}${(128+510*j/360).toFixed(2)} ${(y-31*Math.cos(6*Math.PI*j/360+phase)).toFixed(2)}`).join(' ');
function sketch(id,shift,labels,colors,caption){
  $(id).innerHTML=[0,1].map((j)=>{const y=49+91*j;return `<g><path d="M128 ${y}H638" stroke="#607b80" stroke-width="1"/><path d="M128 ${y-34}V${y+34}" stroke="#607b80" stroke-dasharray="4 5"/><text x="0" y="${y+7}" font-size="23" fill="${colors[j]}">${labels[j]}</text><path d="${wave(j*shift,y)}" fill="none" stroke="${colors[j]}" stroke-width="3.8" stroke-linecap="round"/></g>`}).join('')+`<text x="638" y="204" text-anchor="end" font-size="20" fill="#b6c9c9">${caption}</text>`;
}
sketch('wt-propagation',Math.PI/3,['光束 1','光束 2'],['#88c7d8','#e9c681'],'示例 Δφₚ = π/3 · 波形分别归一化');
sketch('wt-reflection',Math.PI,['反射前','反射后'],['#b6c9c9','#b6a2dc'],'示例：一次反相 · 波形分别归一化');
const ids=['wt-n1','wt-n2','wt-n3'];
const phaseText=p=>p===null?'无反射':p===Math.PI?'π · 反相':'0 · 同相';
function layer(){
  const [a,b,c]=ids.map(id=>Number($(id).value)),p=reflectionPhase(a,b),q=reflectionPhase(b,c);
  [a,b,c].forEach((n,j)=>{$(ids[j]+'-out').textContent=n.toFixed(2);$('wt-label'+(j+1)).textContent=['上层 n₁','薄膜 n₂','下层 n₃'][j]+' = '+n.toFixed(2)});
  $('wt-phase1').textContent=phaseText(p);$('wt-phase2').textContent=phaseText(q);
  for(const [i,v] of [[1,p],[2,q]]){const ray=$('wt-ray'+i);ray.style.visibility=v===null?'hidden':'visible';$('wt-join'+i).style.visibility=ray.style.visibility;$(i===1?'wt-top-phase':'wt-bottom-phase').textContent=v===null?'无反射':v===Math.PI?'π':'0';}
  const absent=p===null||q===null;const symbol=absent?'—':p===q?'0':'π',label=absent?'相对相位无定义':p===q?'无相对半波损失':'有相对半波损失';$('wt-relative').innerHTML=symbol+' <small>'+label+'</small>';
}
ids.forEach(id=>$(id).addEventListener('input',layer));
for(const [id,ns] of [['wt-air',[1,1.5,1]],['wt-ar',[1,1.38,1.52]],['wt-wedge',[1.5,1,1.5]]])$(id).addEventListener('click',e=>{ids.forEach((k,j)=>$(k).value=ns[j]);layer();if(e.detail)e.currentTarget.blur()});layer();
function band(id,phase){const x=14,w=792;const stops=Array.from({length:301},(_,j)=>{const I=.5*(1+Math.cos(6*Math.PI*j/300+phase));const rgb=[16,27,33].map((v,k)=>Math.round(v+I*([233,198,129][k]-v)));return `<stop offset="${j/300}" stop-color="rgb(${rgb.join(',')})"/>`}).join('');$(id).innerHTML=`<defs><linearGradient id="${id}-gradient">${stops}</linearGradient></defs><rect x="${x}" y="0" width="${w}" height="65" fill="url(#${id}-gradient)" stroke="#50646a" stroke-width="1"/>`+Array.from({length:7},(_,j)=>`<path d="M${x+j*w/6} 67v8" stroke="#80979d"/><text x="${x+j*w/6}" y="99" text-anchor="middle" fill="#b6c9c9" font-size="20">${j/2}</text>`).join('');}
band('wt-band0',0);band('wt-band1',Math.PI);
