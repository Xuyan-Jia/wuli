export function bindHeat(deck){
 const root=document.getElementById('th-8-4-04'),el=id=>root.querySelector('#hc-'+id);
 const nav=[...el('nav').children],options=[...el('options').children];
 function gas(id,y,hot){
   const dots=[];
   for(let i=0;i<96;i++){
     const x=16+20*(i%12)+6*Math.sin(33*i*i+1);
     const t=(Math.floor(i/12)+.5+.31*Math.cos(i*i*13))/8;
     dots.push('<circle cx="'+x+'" cy="'+(y+t*(354-y))+'" r="4.2"/>');
   }
   el(id).setAttribute('fill',hot?'#ffc08c':'#92ded8');
   el(id).innerHTML=dots.join('');
 }
 function heat(dt){
   const y=156-198*dt/300;
   gas('vgas',156,dt);gas('pgas',y,dt);
   el('free').setAttribute('y',y);
   el('up').setAttribute('d','M-25 156V'+y+'m-10 11 10-11 10 11');
   el('answer').textContent='温升 '+dt+' K，多吸热约 '+Math.round(8.314*dt)+' J。';
   options.forEach((b,i)=>b.setAttribute('aria-pressed',String(dt===30*(i+1))));
 }
 function sync(){
   const step=el('steps').querySelectorAll('.visible').length;
   root.dataset.phase=step;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
   heat(step?60:0);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 options.forEach((b,i)=>b.onclick=()=>{b.blur();heat(30*(i+1))});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
