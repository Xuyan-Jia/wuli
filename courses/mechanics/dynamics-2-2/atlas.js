export function bindAtlas(deck){
  const slide=document.getElementById('dyn-2-2-02');
  const lab=slide.querySelector('.atlas');
  const el=id=>document.getElementById('atlas-'+id);
  const choices=[...lab.querySelectorAll('button')];
  const ns='http://www.w3.org/2000/svg';
  const radial=(angle,r)=>[r*Math.cos(angle),r*Math.sin(angle)].join(' ');
  let ticks='',spokes='';
  for(let i=0;i<180;i++){
    const a=i*Math.PI/90;
    ticks+='M'+radial(a,341)+'L'+radial(a,i%15===0?318:i%5===0?326:334);
    if(i%15===0)spokes+='M0 0L'+radial(a,316);
  }
  el('ticks').setAttribute('d',ticks);
  el('spokes').setAttribute('d',spokes);
  for(let i=1;i<=350;i++){
    const dot=document.createElementNS(ns,'circle');
    const a=i*2.39996,r=316*Math.sqrt(((i*191)%353)/353);
    dot.setAttribute('cx',r*Math.cos(a));
    dot.setAttribute('cy',r*Math.sin(a));
    dot.setAttribute('r',i%17===0?2:1);
    dot.setAttribute('fill',i%7===0?'#ffe9a7':'#bdd8ea');
    dot.setAttribute('opacity',(i%5+1)*.14);
    el('dust').append(dot);
  }
  function arrow(id,x,y,dx,dy,width){
    const node=el(id),length=Math.hypot(dx,dy);
    const shaft=length-5*width;
    node.setAttribute('d','M0 '+(-width)+'H'+shaft+'V'+(-2.5*width)+'L'+length+' 0L'+shaft+' '+(2.5*width)+'V'+width+'H0Z');
    node.setAttribute('transform','translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')');
  }
  function label(id,x,y){
    el(id).style.left=(404+x)+'px';
    el(id).style.top=(413+y)+'px';
  }
  function select(i){
    choices.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
    // Mathematical direction (±4/5, ±3/5); SVG y increases downwards.
    const sx=[1,-1,-1,1][i],sy=[-1,-1,1,1][i];
    const x=224*sx,y=168*sy,dx=-140*sx,dy=-105*sy;
    el('dot').setAttribute('cx',x);
    el('dot').setAttribute('cy',y);
    el('projections').setAttribute('d','M0 '+y+'H'+x+'V0');
    arrow('radius',0,0,x,y,5);
    arrow('force',x,y,dx,dy,6);
    arrow('x',x,y,dx,0,4);
    arrow('y',x,y,0,dy,4);
    el('dash').setAttribute('d','M'+(x+dx)+' '+y+'v'+dy+'h'+(-dx));
    label('body',x+30*sx,y+9*sy);
    label('source',-42*sx,-44*sy);
    label('r',80*sx,111*sy);
    label('f',51*sx,95*sy);
    label('fx',154*sx,205*sy);
    label('fy',270*sx,116*sy);
    const pair=(a,b)=>('= ('+a+', '+b+')').replaceAll('-','−');
    el('xy').value=pair(.8*sx,-.6*sy);
    el('pair').value=pair(-.8*sx,.6*sy);
    lab.querySelector('svg').setAttribute('aria-label','质点 M 在原点，质点 m 在'+choices[i].textContent+'象限，引力指向原点');
  }
  choices.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();select(i);});
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    select(step===3?1:0);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
