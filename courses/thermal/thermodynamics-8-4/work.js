export function bindWork(deck){
 const root=document.getElementById('th-8-4-02');
 const el=id=>root.querySelector('#wk-'+id);
 const nav=[...el('nav').children],parts=[...el('parts').children],way=[...el('way').children];
 const x=v=>119+184*v,p=v=>300/v,y=v=>498-.84*p(v);
 const curve=Array.from({length:369},(_,i)=>(i?'L':'M')+(303+i)+' '+y(1+i/184).toFixed(3)).join(' ');
 el('line').setAttribute('d',curve);
 function piston(position){
   el('head').setAttribute('transform','translate('+position+' 0)');
   for(const id of ['gas','dots'])el(id).setAttribute('width',position-119);
 }
 function bars(n){
   const dv=2/n;
   let svg='',work=0;
   for(let i=0;i<n;i++){
     const v=1+i*dv;
     work+=p(v)*dv;
     svg+='<rect x="'+x(v)+'" y="'+y(v)+'" width="'+184*dv+'" height="'+(498-y(v))+'" fill="url(#wk-wash)" stroke="#ffcf86" stroke-width="'+(n===64?.65:1.8)+'"/>';
   }
   el('fill').innerHTML=svg;
   el('estimate').textContent='矩形面积之和　'+work.toFixed(1)+' J';
   parts.forEach((b,i)=>b.setAttribute('aria-pressed',String([4,16,64][i]===n)));
 }
 function direction(reverse){
   root.dataset.reverse=String(reverse);
   piston(reverse?303:671);
   el('fill').innerHTML='<path d="'+curve+'L671 498H303Z" fill="url(#wk-wash)"/>';
   el('arrow').setAttribute('transform','translate(487 372) rotate('+(reverse?198.9:18.9)+')');
   el('explain').textContent=reverse?'体积减小，气体对外做负功。':'体积增大，气体对外做正功。';
   way.forEach((b,i)=>b.setAttribute('aria-pressed',String(Boolean(i)===reverse)));
 }
 function sync(){
   const step=el('steps').querySelectorAll('.visible').length;
   root.dataset.work=String(step);
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
   piston(step<2?517:671);
   el('fill').innerHTML=step===1?'<rect x="487" y="372" width="30" height="126" fill="#ffbf63" opacity=".94"/>':'';
   if(step===2)bars(4);
   if(step===3)direction(false);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 parts.forEach((b,i)=>b.onclick=()=>{b.blur();bars([4,16,64][i])});
 way.forEach((b,i)=>b.onclick=()=>{b.blur();direction(Boolean(i))});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
