export function bindChain(deck){
 const root=document.getElementById('th-8-10-03');
 const el=id=>document.getElementById('ch-'+id);
 const nav=[...el('nav').children], paths=[...el('switch').children];
 const mark=(buttons,n)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 function choose(real){
   root.dataset.real=real;
   mark(paths,real?0:1);
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;
   el('state').textContent=n?'复原':'膨胀';
   choose(false);
   mark(nav,n);
 }
 paths.forEach((b,i)=>b.onclick=()=>{b.blur();choose(i===0)});
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
