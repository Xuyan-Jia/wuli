export function bindWorkIntegral(deck){
 const root=document.getElementById('th-8-7-04'),el=id=>root.querySelector('#aw-'+id);
 const nav=[...el('nav').children],options=[...el('choices').children],directions=[...el('sense').children];
 const g=1.4,x=v=>174+52*(v-10),y=p=>435-3.2*p,p=v=>100*(10/v)**g;
 const work=(1000-20*p(20))/(g-1);
 const curve=Array.from({length:401},(_,i)=>{
   const v=10+i/40;
   return (i?'L':'M')+x(v)+' '+y(p(v));
 }).join('');
 el('curve').setAttribute('d',curve);
 el('area').setAttribute('d',curve+'V435H174Z');
 function estimate(n){
   const width=10/n;
   let sum=0;
   el('strips').replaceChildren();
   for(let j=0;j<n;j++){
     const v=10+j*width,pressure=p(v+width/2);
     sum+=pressure*width;
     const bar=document.createElementNS('http://www.w3.org/2000/svg','rect');
     const hue=j%2?'#21827f':'#dc8344';
     for(const [key,value] of Object.entries({x:x(v),y:y(pressure),width:52*width,height:pressure*3.2,fill:hue,stroke:'#f7f0de','stroke-width':1}))
       bar.setAttribute(key,value);
     el('strips').append(bar);
   }
   el('caption').textContent=n+' 段中点估算';
   el('value').textContent=sum.toFixed(2)+' J';
   options.forEach(b=>b.setAttribute('aria-pressed',String(parseInt(b.textContent)===n)));
 }
 function show(back){
   const sign=back?'−':'';
   const angle=Math.atan2(3.2*g*p(15)/15,52)*180/Math.PI;
   el('arrow').setAttribute('transform','translate(434 '+y(p(15))+') rotate('+(angle+(back?180:0))+')');
   for(const [id,v] of [['start',back?20:10],['end',back?10:20]]){
     el(id).setAttribute('cx',x(v));el(id).setAttribute('cy',y(p(v)));
   }
   el('caption').textContent='气体做功';
   el('value').textContent=sign+work.toFixed(2)+' J';
   el('range').textContent=back?'从 20 L 压缩到 10 L。':'从 10 L 膨胀到 20 L。';
   el('result').textContent='内能'+(back?'增加':'减少')+'约 '+work.toFixed(2)+' J。';
   directions.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===Number(back))));
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.mode=n;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   show(n===4);
   if(!n)estimate(4);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const b of options)b.onclick=()=>{b.blur();estimate(parseInt(b.textContent))};
 directions.forEach((b,i)=>b.onclick=()=>{b.blur();show(i===1)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
