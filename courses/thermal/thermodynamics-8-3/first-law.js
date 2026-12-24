export function bindFirstLaw(deck){
 const root=document.getElementById('th-8-3-02');
 const el=id=>root.querySelector('#fl-'+id);
 const nav=[...el('nav').children];
 let q=60,a=100,vote=null;
 const signed=x=>(x<0?'−':'+')+Math.abs(x);
 function draw(){
   const delta=q-a;
   el('heat').textContent=q>0?'吸热':'放热';
   el('work').textContent=a>0?'对外做功':'外界做功';
   el('left').setAttribute('transform','translate('+(q>0?0:300)+' 232) scale('+Math.sign(q)+' 1)');
   el('right').setAttribute('transform','translate('+(a>0?590:890)+' 232) scale('+Math.sign(a)+' 1)');
   el('q').textContent=' = '+signed(q)+' J';
   el('a').textContent=' = '+signed(a)+' J';
   el('change').textContent=root.dataset.law==='0'?'?':signed(delta)+' J';
   const index=(q<0?2:0)+(a<0?1:0);
   [...el('sum').children].forEach((p,i)=>{p.hidden=i!==index});
 }
 function sync(){
   const step=el('steps').querySelectorAll('.visible').length;
   root.dataset.law=String(step);
   if(!step)vote=null;
   el('feedback').textContent=step===1&&vote!==null?(vote===2?'判断正确，内能减少':'再比较流入和流出的能量'):'';
   q=step===2?-60:60;
   a=step===2?-100:100;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
   draw();
 }
 function go(b,i){b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()}
 nav.forEach((b,i)=>b.onclick=()=>{vote=null;go(b,i)});
 [...el('answers').children].forEach((b,i)=>b.onclick=()=>{vote=i;go(b,1)});
 [...el('flips').children].forEach((b,i)=>b.onclick=()=>{b.blur();if(i)a=-a;else q=-q;draw()});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
