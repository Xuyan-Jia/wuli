export function bindVacuum(deck){
 const root=document.getElementById('th-8-10-02'),el=id=>root.querySelector('#ve-'+id);
 const nav=[...el('nav').children],pick=[...el('pick').children],toggle=[...el('switch').children],slider=el('slide');
 const mark=(buttons,n)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 const dots=Array.from({length:128},(_,i)=>{
   const node=document.createElementNS('http://www.w3.org/2000/svg','circle');
   node.setAttribute('r',3.8);el('dots').append(node);
   const angle=i*2.39996,speed=145+95*Math.sin(i*19.2);
   return {node,x:10+i%16*20+5*Math.sin(i*37),y:12+Math.floor(i/16)*26+6*Math.cos(i*53),vx:speed*Math.cos(angle),vy:speed*Math.sin(angle)};
 });
 const reflect=(z,length)=>length-Math.abs(((z%(2*length))+2*length)%(2*length)-length);
 function place(width,t){
   dots.forEach(({node,x,y,vx,vy})=>{
     node.setAttribute('cx',59+(t===null?x/330*(width-10):reflect(x+vx*t,650)));
     node.setAttribute('cy',100+(t===null?y/210*200:reflect(y+vy*t,200)));
   });
 }
 let frame;
 function render(stage,progress=1){
   cancelAnimationFrame(frame);
   const ratio=stage===0?1:stage===1?2:2-progress;
   const cost=stage<2?0:8.314*300*Math.log(2/ratio)/1000;
   el('wall').style.display=stage===0?'':'none';
   el('arrows').style.display=stage===2&&progress>0?'':'none';
   el('push').setAttribute('transform',`translate(${54+330*ratio} 0) scale(${Math.min(1,progress*2)} 1)`);
   el('push').style.display=progress<.25?'none':'';
   el('piston').setAttribute('transform','translate('+(stage===0?714:54+330*ratio)+' 0)');
   el('state').textContent=['初态　V₀','膨胀后　2V₀','等温压缩　'+ratio.toFixed(2)+' V₀','压回后　V₀'][stage];
   el('heat').textContent=el('work').textContent=cost.toFixed(2)+' kJ';
   place(330*ratio,stage===1?3.5:null);
 }
 function replay(){
   render(1);
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){place(660,3.5);return}
   const start=performance.now();
   function animate(now){
     const t=(now-start)/1000;
     if(t>=3.5){place(660,3.5);el('state').textContent='膨胀后　2V₀';return}
     el('state').textContent='隔板已移除';
     place(660,t);frame=requestAnimationFrame(animate);
   }
   frame=requestAnimationFrame(animate);
 }
 function vote(i){
   mark(pick,i);el('hint').textContent=['膨胀时，气体克服了外压吗？','对，初末温度相同。','想一想，气体从哪里获得能量？'][i]||'';
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;mark(nav,n);vote(-1);mark(toggle,1);
   slider.value=100;render(n);
 }
 slider.oninput=()=>render(2,slider.valueAsNumber/100);
 slider.onkeydown=e=>e.stopPropagation();
 slider.onpointerup=()=>slider.blur();
 pick.forEach((b,i)=>b.onclick=()=>{b.blur();vote(i)});
 toggle.forEach((b,i)=>b.onclick=()=>{b.blur();mark(toggle,i);render(i*3)});
 el('replay').firstElementChild.onclick=e=>{e.currentTarget.blur();replay()};
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
