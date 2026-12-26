export function bindFridge(deck){
 const root=document.getElementById('th-8-8-03'),el=id=>root.querySelector('#rf-'+id);
 const nav=[...el('nav').children],choices=[...el('switch').children];
 const replies=['门口有冷风。再看看箱外的散热管，它向房间放了多少热量？','吸热与放热并不相等。还要计入室外电源输入的电能。','房间会升温。按图中数值，每循环空气净吸热 4 J − 3 J = 1 J。'];
 function answer(i){
   choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   el('answer').textContent=replies[i]||'先预测室内平均温度的变化。';
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
   el('hot').textContent=n?'4 J':'？';
   answer(-1);
 }
 choices.forEach((b,i)=>b.onclick=()=>{b.blur();answer(i)});
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const ev of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(ev,sync);
 sync();
}
