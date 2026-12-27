export function bindRatio(deck){
 const root=document.getElementById('th-8-8-05'),el=id=>root.querySelector('#rx-'+id);
 const nav=[...el('nav').children],choices=[...el('switch').children];
 const g=1.4,x=v=>88+148*v,y=(v,k)=>450-380/v**k;
 function plot(r){
   const points=Array.from({length:401},(_,j)=>1+j*(r-1)/400);
   const curve=(vs,k)=>vs.map(v=>x(v)+' '+y(v,k)).join('L');
   const hot=curve(points,1),cold=curve(points.reverse(),g);
   el('area').setAttribute('d','M'+hot+'L'+cold+'Z');
   el('hot').setAttribute('d','M'+hot);
   el('cold').setAttribute('d','M'+cold);
   const b=y(r,1),c=y(r,g);
   el('down').setAttribute('d','M'+x(r)+' '+b+'V'+c);
   el('guides').setAttribute('d','M236 70V450M'+x(r)+' '+c+'V450');
   el('v').setAttribute('x',x(r)-21);
   for(const [id,h] of [['b',b],['c',c],['drop',(b+c)/2]])
     el(id).setAttribute('transform','translate('+x(r)+' '+h+')');
   const mid=(1+r)/2;
   for(const [id,k] of [['right',1],['left',g]]){
     const angle=Math.atan2(380*k/mid**(k+1),148)*180/Math.PI;
     el(id).setAttribute('transform','translate('+x(mid)+' '+y(mid,k)+') rotate('+angle+')');
   }
   const t=r**(1-g),eta=1-(1-t)/((g-1)*Math.log(r));
   el('temp').textContent='r = '+r+' 时，C 点温度是 T 的 '+(100*t).toFixed(1)+'%。';
   el('use').style.width=eta*100+'%';
   el('result').textContent='r = '+r+'　　η ≈ '+(100*eta).toFixed(1)+'%';
   choices.forEach((a,j)=>a.setAttribute('aria-pressed',String(r===j+2)));
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
 }
 choices.forEach((b,i)=>b.onclick=()=>{b.blur();plot(i+2)});
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const ev of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(ev,sync);
 plot(3);sync();
}
