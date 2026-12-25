export function bindIsotherm(deck){
 const root=document.getElementById('th-8-6-03'),el=id=>root.querySelector('#it-'+id);
 const nav=[...el('nav').children],options=[...el('select').children];
 const x=v=>118+30*v,y=v=>432-1720/v;
 const path=(id,d)=>el(id).setAttribute('d',d);
 const line=(a,b)=>Array.from({length:201},(_,i)=>{
   const v=a+(b-a)*i/200;
   return (i?'L':'M')+x(v)+' '+y(v);
 }).join('');
 const area=(a,b)=>line(a,b)+'V432H'+x(a)+'Z';
 path('curve',line(4.55,22));
 let vote=null;
 function show(i){
   const step=+root.dataset.step,[a,b]=[[5,10],[10,20],[20,10],[10,15]][i];
   const work=1000*Math.log(b/a),m=(a+b)/2;
   const amount=String(Math.round(work)).replace('-','−')+' J';
   for(const [id,v] of [['first',a],['last',b]]){
     el(id).setAttribute('cx',x(v));el(id).setAttribute('cy',y(v));
   }
   path('trace',line(a,b));
   const angle=Math.atan2(1720/m/m,30)*180/Math.PI+(b<a?180:0);
   el('dir').setAttribute('transform','translate('+x(m)+' '+y(m)+') rotate('+angle+')');
   path('legs',[a,b].map(v=>'M118 '+y(v)+'H'+x(v)+'V432').join(''));
   path('a',i===3?area(a,b):area(5,10));
   path('b',i===3?'':area(10,20));
   el('a').setAttribute('opacity',i===0||i===3?1:.35);
   el('b').setAttribute('opacity',i===0 ? .35 : 1);
   path('hatch',area(a,b));
   el('val').setAttribute('x',x(m));el('val').textContent=step>=2?amount:'';
   el('read').textContent=a+' → '+b+' L';
   el('answer').textContent='Q = A ≈ '+amount;
   el('explain').textContent=b>a?'体积翻倍，气体吸热并做正功。':'体积减半，气体放热并做负功。';
   options.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.step=n;
   if(!n)vote=null;
   el('status').textContent=n===1&&vote?'你的判断：'+vote+'　·　实际吸热':'';
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   show(n===3?0:3);
 }
 function go(b,i){b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()}
 nav.forEach((b,i)=>b.onclick=()=>go(b,i));
 for(const b of el('vote').children)b.onclick=()=>{vote=b.textContent;go(b,1)};
 options.forEach((b,i)=>b.onclick=()=>{b.blur();show(i)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
