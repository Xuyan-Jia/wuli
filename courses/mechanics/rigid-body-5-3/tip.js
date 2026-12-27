// ℓ = 1 m. Integrate dt = dθ / ω using θ = θ₀ + u² to regularize release.
function trial(degrees){
  const start=degrees*Math.PI/180;
  if(!degrees)return {duration:Infinity,angle:()=>0};
  const n=2048,du=Math.sqrt(Math.PI/2-start)/n,time=[0];
  for(let i=0;i<n;i++){
    const u=(i+.5)*du;
    const speed=Math.sqrt(29.4*(Math.cos(start)-Math.cos(start+u*u)));
    time.push(time[i]+2*u*du/speed);
  }
  return {duration:time[n],angle(f){
    const target=f*time[n];
    let a=0,b=n;
    while(b-a>1){
      const m=(a+b)>>1;
      if(time[m]<target)a=m;else b=m;
    }
    return start+((a+(target-time[a])/(time[b]-time[a]))*du)**2;
  }};
}

export function bindTip(deck){
  const page=document.getElementById('rb-5-3-06'),el=id=>page.querySelector('#tip-'+id);
  const play=el('play'),range=el('time'),buttons=[...el('choice').children];
  for(let i=1;i<90;i++){
    const len=i%10===0?27:i%5===0?16:7;
    el('ticks').insertAdjacentHTML('beforeend','<path transform="rotate('+i+')" stroke="#143344" stroke-width="2" d="M0 -469v-'+len+'"/>');
  }
  let frame=0,run;
  function pose(a){
    const x=Math.sin(a),y=-Math.cos(a);
    el('arm').setAttribute('transform','rotate('+a*180/Math.PI+')');
    el('sector').setAttribute('d','M0 0V-460A460 460 0 0 1 '+460*x+' '+460*y+'Z');
    el('C').setAttribute('x',177*x+53*y-15);
    el('C').setAttribute('y',177*y-53*x+13);
  }
  function draw(){
    const f=range.value/1000,a=run.angle(f);
    pose(a);
    el('status').value=range.disabled?'重力矩为零，保持静止':
      't = '+(run.duration*f).toFixed(3)+' s　　 θ = '+(a*180/Math.PI).toFixed(1)+'°';
    play.textContent=frame?'暂停':f===1?'重放':f?'继续':'释放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function pause(){stop();draw();}
  function select(d){
    stop();
    run=trial(d);
    buttons.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.angle)===d));
    range.value=0;range.disabled=play.disabled=d===0;
    draw();
  }
  buttons.forEach(b=>b.onclick=()=>select(Number(b.dataset.angle)));
  play.onclick=()=>{
    if(frame)return pause();
    if(range.value===range.max)range.value=0;
    const start=performance.now()-Number(range.value)*run.duration*4;
    function tick(t){
      range.value=(t-start)/(4*run.duration);
      frame=range.value===range.max?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  el('reset').onclick=()=>{range.value=0;pause();};
  range.addEventListener('input',pause);
  range.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.tip-cues .visible').length;
    page.dataset.step=step;
    if(step===3)select(1);
    else pose(step===0?0:Math.atan2(4,3));
    if(step===1||step===2){
      el('C').setAttribute('x',178);el('C').setAttribute('y',-181);
    }
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)pause();});
  sync();
}
