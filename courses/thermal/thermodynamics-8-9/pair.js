export function bindPair(deck){
 const root=document.getElementById('th-8-9-03'),el=id=>root.querySelector('#pr-'+id);
 const nav=[...el('nav').children],toggle=[...el('switch').children];
 const visible=(id,on)=>el(id).style.display=on?'':'none';
 const mark=(buttons,n)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 function draw(net){
   const second=Number(root.dataset.frame)>=2;
   mark(toggle,Number(net));
   visible('pair',!net);visible('net',net);
   visible('up',!second);visible('only',second);
   visible('reject',second);visible('work',!second);visible('export',second);
   el('hot').textContent='高温热源'+(net?(second?'　−40 J':'　+60 J'):'');
   el('cold').textContent='低温热源'+(net?(second?'　0 J':'　−60 J'):'');
   el('in').textContent=second?'100 J':'40 J';
   el('out').textContent=second?'60 J':'100 J';
   el('sink').textContent=second?'60 J':'';
   el('name').setAttribute('x',second?205:178);
   el('engine').setAttribute('x',second?108:51);
   el('engine').setAttribute('width',second?193:254);
   el('flag').setAttribute('x',second?620:178);
   for(const id of ['engine','pump']){
     const fake=(id==='pump')===second;
     el(id).setAttribute('stroke',fake?'#ffc277':'#a6e2d7');
     el(id).setAttribute('stroke-dasharray',fake?'12 7':'none');
   }
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;mark(nav,n);draw(n%2===1);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 toggle.forEach((b,i)=>b.onclick=()=>{b.blur();draw(i===1)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
