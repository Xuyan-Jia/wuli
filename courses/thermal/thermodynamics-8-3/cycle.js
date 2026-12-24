export function bindCycle(deck){
 const root=document.getElementById('th-8-3-03');
 const el=id=>root.querySelector('#cy-'+id);
 const nav=[...el('nav').children];
 const [next,reset]=el('controls').children;
 let turns=0,vote=null;
 for(let n=0;n<=3;n++){
   const y=383-70*n;
   el('scale').insertAdjacentHTML('beforeend','<path d="M746 '+y+'h16" stroke="#d8c59d" stroke-width="2"/><text x="786" y="'+(y+11)+'">'+n+' m</text>');
 }
 for(let i=0;i<12;i++){
   el('plate').insertAdjacentHTML('beforeend','<g transform="rotate('+30*i+')"><circle cy="-197" r="5"/><path d="M-3-197h6" stroke="#3d291d" stroke-width="2"/></g>');
 }
 function show(n){
   turns=n;
   const y=383-70*n;
   el('weight').setAttribute('y',y);
   el('cord').setAttribute('d','M680 55V'+(y-43));
   // Fixed outer anchor. Release one winding for each turn of the drum.
   const points=[];
   for(let j=0;j<=720;j++){
     const t=j/720,r=158-122*t,theta=Math.PI+2*Math.PI*(7-n)*t;
     points.push((j?'L':'M')+(r*Math.cos(theta)).toFixed(2)+' '+(r*Math.sin(theta)).toFixed(2));
   }
   el('coil').setAttribute('d',points.join(' '));
   el('joules').textContent=(60-20*n)+' J';
   el('level').querySelectorAll('i').forEach((b,i)=>b.classList.toggle('full',i<3-n));
   next.disabled=n===3;
   next.textContent=n===3?'储能耗尽':'再转一圈';
 }
 const compare=[...el('compare').children];
 function restore(i){
   show(i?0:3);
   compare.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
   el('status').textContent=i?'发条储能恢复至 60 J':'发条储能已耗尽';
 }
 compare.forEach((b,i)=>b.onclick=()=>{b.blur();restore(i)});
 function sync(){
   const step=el('steps').querySelectorAll('.visible').length;
   if(!step)vote=null;
   root.dataset.cycle=String(step);
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
   show(step===1?1:0);
   el('status').textContent=step===1&&vote!==null?(vote===0?'判断正确，最多三圈':'每一圈都要消耗发条的储能'):'';
   if(step===2)restore(1);
 }
 function go(b,i){b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()}
 nav.forEach((b,i)=>b.onclick=()=>{vote=null;go(b,i)});
 [...el('vote').children].forEach((b,i)=>b.onclick=()=>{vote=i;go(b,1)});
 next.onclick=()=>{next.blur();show(Math.min(3,turns+1))};
 reset.onclick=()=>{reset.blur();show(1)};
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
