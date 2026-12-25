export function bindNitrogen(deck){
 const root=document.getElementById('th-8-6-04'),el=id=>root.querySelector('#np-'+id);
 const nav=[...el('nav').children],compare=[...el('compare').children];
 let vote=null;
 const curve=Array.from({length:401},(_,i)=>{
   const v=100-i/5;
   return (i?'L':'M')+(90+5.8*v)+' '+(435-7200/v);
 }).join('');
 el('curve').setAttribute('d',curve);
 const q1=10.13*Math.log(5),q2=.1013*80;
 function shade(i){
   const d=[curve+'V435H670Z','M670 363H206V435H670Z',curve+'V363Z',''][i];
   for(const id of ['fill','hatch'])el(id).setAttribute('d',d);
   el('fill').setAttribute('fill',['#dc905d','#3a978a','#e6ad50','none'][i]);
   el('low').setAttribute('opacity',i===0 ? .2 : 1);
   el('high').setAttribute('opacity',i===1 ? .2 : 1);
   const value=[q1,q2,q1-q2,0][i].toFixed(1)+' J';
   el('reading').textContent=i===3?'':(i===2?'功之差　':'外界做功　')+value;
   el('result').textContent=i===3?'':['Ⅰ 净放热约 ','Ⅱ 净放热约 ','Ⅰ 比Ⅱ多放热约 '][i]+value+'。';
   compare.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.step=n;
   if(n===0)vote=null;
   el('status').textContent=n===4&&vote!==null?(vote===0?'预测正确，路径Ⅰ放热更多':'再比较两条路径下的面积'):'';
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   shade([3,3,0,1,2][n]);
 }
 function go(b,i){b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()}
 nav.forEach((b,i)=>b.onclick=()=>go(b,i));
 [...el('vote').children].forEach((b,i)=>b.onclick=()=>{vote=i;go(b,1)});
 compare.forEach((b,i)=>b.onclick=()=>{b.blur();shade(i)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
