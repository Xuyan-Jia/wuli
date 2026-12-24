export function bindPV(deck){
 const root=document.getElementById('th-8-2-04');
 const el=id=>root.querySelector('#pv-'+id);
 const nav=[...el('nav').children],pick=[...el('pick').children];
 // Reduced coordinates x=V/V0, y=p/p0, so xy=T/T0.
 const X=v=>110+240*v,Y=p=>450-140*p;
 for(const [name,t] of [['cold',1],['warm',2]]){
   const path=[];
   for(let i=0;i<=240;i++){
     const v=t/3+(2.53-t/3)*i/240;
     path.push((i?'L':'M')+X(v).toFixed(2)+' '+Y(t/v).toFixed(2));
   }
   el(name).setAttribute('d',path.join(' '));
 }
 function select(i){
   const [v,p]=[[1,1],[2,.5],[2,1]][i];
   el('ring').setAttribute('cx',X(v));
   el('ring').setAttribute('cy',Y(p));
   el('area').setAttribute('width',X(v)-X(0));
   el('area').setAttribute('height',Y(0)-Y(p));
   el('area').setAttribute('y',Y(p));
   pick.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
   [...el('values').children].forEach((row,j)=>{row.hidden=i!==j});
 }
 function sync(){
   const step=root.querySelectorAll('#pv-steps .visible').length;
   root.dataset.pv=String(step);
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
   select([0,1,2,0][step]);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 pick.forEach((b,i)=>b.onclick=()=>{b.blur();select(i)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
