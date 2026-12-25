export function bindMayer(deck){
 const root=document.getElementById('th-8-5-03'),el=id=>root.querySelector('#my-'+id);
 const nav=[...el('nav').children],gas=[...el('gas').children];
 function draw(i){
   const step=+root.dataset.stage,cv=i?2.5:1.5,unit=78,h=cv*unit;
   const top=165-(h+unit)/2,mid=top+h;
   // Both outlets use the same scale as the inlet, 78 units per R.
   function ribbon(a,b,w){
     return 'M0 '+a+'H445C655 '+a+' 615 '+b+' 825 '+b+'H1435v'+w+
       'H825C615 '+(b+w)+' 655 '+(a+w)+' 445 '+(a+w)+'H0Z';
   }
   el('source').setAttribute('y',top);
   el('source').setAttribute('height',h+unit);
   el('internal').setAttribute('d',ribbon(top,12,h));
   el('work').setAttribute('d',ribbon(mid,240,unit));
   el('texture').setAttribute('d','M825 240H875V318H825Z');
   const centers=[12+h/2,279];
   centers.forEach((y,j)=>{
     el(j?'out':'store').setAttribute('y',y);
     el('arrow'+(j+1)).setAttribute('d','M1305 '+y+'h82m-17-15 17 15-17 15');
   });
   const joules=k=>(k*8.314).toFixed(1)+' J';
   const labels=[
    ['定压吸热','内能增加','对外做功'],
    ['定压吸热','内能增加　dE','做功　p dV'],
    ['定压吸热','内能增加','做功　8.31 J'],
    ['吸热　'+joules(cv+1),'内能增加　'+joules(cv),'做功　'+joules(1)]
   ][step];
   ['in','store','out'].forEach((id,j)=>el(id).textContent=labels[j]);
   el('ratio').textContent=i?' 7/5 = 1.40':' 5/3 ≈ 1.67';
   el('note').textContent=step===3?'能量取到 0.1 J　·　铜色带宽度不变':step===2?'1 mol 氮气升温 1 K，室温附近的理想模型':'带宽按室温下氮气的理想模型绘制';
   gas.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.stage=n;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   draw(1);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 gas.forEach((b,i)=>b.onclick=()=>{b.blur();draw(i)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
