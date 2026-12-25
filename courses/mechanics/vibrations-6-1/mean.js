import {energyAt} from './energy.js';

export function meanSamples(degrees){
  return Array.from({length:769},(_,i)=>energyAt(i/768+degrees/360).p);
}
export function mountMean(deck){
  const s=document.getElementById('mv-6-1-17'),el=id=>s.querySelector('#av-'+id);
  const rule=el('rule'),level=el('level'),phase=el('phase');
  const y=q=>368-320*q;
  const path=values=>values.map((q,i)=>(i?'L':'M')+(100+i)+' '+y(q).toFixed(3)).join('');
  let step=0,samples;
  function shade(){
    const n=+level.value,h=step===1?0:n/100;
    const close='V'+y(h)+'H100Z';
    el('over').setAttribute('d',path(samples.map(q=>Math.max(h,q)))+close);
    const under=path(samples.map(q=>Math.min(h,q)))+close;
    el('under').setAttribute('d',under);
    el('hatch').setAttribute('d',under);
    rule.setAttribute('transform','translate(0 '+y(h)+')');
    el('value').textContent=''+h.toFixed(2)+' E';
    el('feedback').textContent=n===50?'面积相等，平均势能为总能量的一半。':n<50?'橙色面积较大，试着升高水平线。':'蓝绿色面积较大，试着降低水平线。';
  }
  function draw(){
    samples=meanSamples(+phase.value);
    el('p').setAttribute('d',path(samples));
    el('k').setAttribute('d',path(samples.map(q=>1-q)));
    el('angle').textContent=phase.value+'°';
    shade();
  }
  rule.onpointerdown=e=>{
    if(step!==2||!e.isPrimary)return;
    e.stopPropagation();rule.setPointerCapture(e.pointerId);
  };
  rule.onpointermove=e=>{
    if(!rule.hasPointerCapture(e.pointerId)||step!==2)return;
    const rect=rule.ownerSVGElement.getBoundingClientRect();
    level.value=Math.round((368-(e.clientY-rect.top)*450/rect.height)/3.2);
    shade();
  };
  level.oninput=shade;
  phase.oninput=draw;
  el('reset').onclick=()=>{phase.value=0;draw()};
  function sync(){
    if(deck.getCurrentSlide()!==s)return;
    step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;phase.value=0;level.value=step===2?30:50;draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
