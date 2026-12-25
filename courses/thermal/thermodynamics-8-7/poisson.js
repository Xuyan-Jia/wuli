export function bindPoisson(deck){
 const root=document.getElementById('th-8-7-02'),el=id=>root.querySelector('#po-'+id);
 const nav=[...el('nav').children],options=[...el('select').children];
 const temp=(r,t=300)=>t*r**(-.4),x=r=>126+592*(r-.5),y=t=>76+2.05*(400-t);
 function line(a,b,t=300){
   return Array.from({length:161},(_,i)=>{
     const r=a+(b-a)*i/160;
     return (i?'L':'M')+x(r)+' '+y(temp(r,t));
   }).join('');
 }
 el('curve').setAttribute('d',line(.5,1.5));
 for(const t of [260,280,320,340]){
   const path=document.createElementNS('http://www.w3.org/2000/svg','path');
   path.setAttribute('d',line(Math.max(.5,(t/410)**2.5),Math.min(1.5,(t/233)**2.5),t));
   el('family').append(path);
 }
 function show(r){
   const t=temp(r),ink=r<1?'#ffab70':r>1?'#7ce0ff':'#ffe7ad';
   el('guide').setAttribute('d','M114 '+y(t)+'H'+x(r)+'V426');
   el('arc').setAttribute('d',line(1,r));el('arc').setAttribute('stroke',ink);
   el('point').setAttribute('cx',x(r));el('point').setAttribute('cy',y(t));el('point').setAttribute('fill',ink);
   el('temp').textContent=Math.round(t)+' K';el('temp').setAttribute('fill',ink);
   el('label').textContent=r<1?'压缩后':r>1?'膨胀后':'初态';
   el('output').textContent='末温约 '+t.toFixed(1)+' K，'+(r===1?'温度不变。':(r<1?'升温 ':'降温 ')+Math.abs(t-300).toFixed(1)+' K。');
   options.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.textContent)===r)));
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.step=n;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   show(.75);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 options.forEach(b=>b.onclick=()=>{b.blur();show(Number(b.textContent))});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
