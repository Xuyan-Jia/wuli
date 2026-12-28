export function bindCoda(deck){
 const root=document.getElementById('th-8-11-07');
 const el=id=>document.getElementById('cd-'+id);
 const nav=[...el('nav').children],pick=[...el('pick').children],modes=[...el('switch').children];
 const mark=(buttons,i)=>buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 function mode(i){
   mark(modes,i);
   root.dataset.combined=i===0;
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;
   mark(nav,n);mark(pick,-1);mode(0);el('reply').textContent='';
 }
 pick.forEach((b,i)=>b.onclick=()=>{
   b.blur();mark(pick,i);
   el('reply').textContent=i?'再看看蓝色箭头，水池的能量怎样变化？':'试着用第一定律说明，多出的热量来自哪里。';
 });
 modes.forEach((b,i)=>b.onclick=()=>{b.blur();mode(i)});
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
