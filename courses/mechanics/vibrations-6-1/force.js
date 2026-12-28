// SI units. Phase is the coordinate on a single unforced orbit.
const mass=.4, k=10, amplitude=.2, omega=Math.sqrt(k/mass);
export function state(phase){
  const x=amplitude*Math.cos(phase),v=-omega*amplitude*Math.sin(phase);
  return {x,v,F:-k*x,a:-omega*omega*x};
}
export function mountForce(deck){
  const slide=document.getElementById('mv-6-1-03');
  const nodes=new Map([...slide.querySelectorAll('[id^="fl-"]')].map(el=>[el.id.slice(3),el]));
  const el=id=>nodes.get(id);
  const range=el('phase'),play=el('play'),swap=el('swap');
  const rad=Math.PI/180;
  let phase,frame=0;
  const arrows=['speed','pull'].map(el).map(group=>({
    group,label:group.querySelector('text'),path:group.querySelector('path')
  }));
  function arrow({group,label,path},cx,cy,dx){
    group.setAttribute('visibility',Math.abs(dx)<1e-7?'hidden':'visible');
    group.setAttribute('transform','translate('+cx+' '+cy+')');
    const neck=dx-Math.sign(dx)*Math.min(19,Math.abs(dx)*.42);
    path.setAttribute('d','M0 -3H'+neck+'V-11L'+dx+' 0L'+neck+' 11V3H0Z');
    label.setAttribute('x',dx+Math.sign(dx)*30);
    label.setAttribute('y',12);
  }
  function draw(angle){
    phase=angle;
    range.value=Math.round(phase/rad);
    const {x,v,F}=state(angle);
    const cx=500+1600*x,fy=410-70*F;
    el('mass').setAttribute('transform','translate('+cx+' 112)');
    // Draw the turns on their respective sides of the rail.
    const pitch=(cx-136)/10;
    el('front').setAttribute('stroke-width',Math.min(6,pitch*.72));
    el('back').setAttribute('stroke-width',Math.min(5,pitch*.60));
    let back='',front='M72 112H82V139';
    for(let j=0;j<10;j++){
      const u=82+pitch*j;
      back+='M'+u+' 139 C'+(u+.25*pitch)+' 139 '+(u+.25*pitch)+' 85 '+(u+.5*pitch)+' 85';
      front+='M'+(u+.5*pitch)+' 85 C'+(u+.75*pitch)+' 85 '+(u+.75*pitch)+' 139 '+(u+pitch)+' 139';
    }
    el('front').setAttribute('d',front+'V112H'+(cx-45));
    el('back').setAttribute('d',back);
    arrow(arrows[0],cx,35,v*174);
    arrow(arrows[1],cx,180,F*114);
    el('point').setAttribute('cx',cx);el('point').setAttribute('cy',fy);
    el('guide').setAttribute('d','M'+cx+' 151V'+fy+'H500');
    const signed=(n,digits=2)=>(Math.abs(n)<.5*10**-digits?'':n>0?'+':'−')+Math.abs(n).toFixed(digits);
    el('x').value=signed(x,3)+' m';el('f').value=signed(F)+' N';
    if(swap.disabled!==(Math.abs(v)<1e-8))swap.disabled=Math.abs(v)<1e-8;
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='播放';
  }
  // Paint the first panel first. Prepare the rest during the first quiet
  // frame without blocking entry or delaying fast taps.
  let queued=false;
  function prepare(){
    queued=false;
    if(deck.getCurrentSlide()===slide)slide.classList.add('fl-ready');
  }
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    if(!queued && !slide.classList.contains('fl-ready')){
      queued=true;
      if(window.requestIdleCallback)requestIdleCallback(prepare,{timeout:300});
      else setTimeout(prepare,80);
    }
    const stage=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.stage=stage;
    draw([300,60,120,0][stage]*rad);
  }
  range.oninput=()=>{stop();draw(+range.value*rad)};
  swap.onclick=()=>{stop();draw(2*Math.PI-phase)};
  el('reset').onclick=sync;
  play.onclick=()=>{
    if(frame){stop();return}
    const initial=phase,start=performance.now();
    function tick(now){
      draw((initial+omega*Math.max(0,now-start)/4000)%(2*Math.PI));
      frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
