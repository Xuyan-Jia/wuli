const tau=2*Math.PI;
export function forkState(phi,f){
  const angle=phi+tau*f;
  return {angle,x:Math.cos(angle),v:-.628*Math.sin(angle),ms:1000*f*tau/628};
}
// Opposite bending of the two tines. The clamped-end slope and free-end
// curvature vanish. Only the highlighted tip is used for quantitative readings.
export function forkShape(x){
  const d=34*x;
  return 'M'+(97-d)+' 140C'+(97-d/2)+' 200 97 260 97 320Q97 394 175 394Q253 394 253 320C253 260 '+(253+d/2)+' 200 '+(253+d)+' 140';
}
export function mountFork(deck){
  const s=document.getElementById('mv-6-1-23'),el=id=>s.querySelector('#fk23-'+id);
  const set=(id,k,v)=>el(id).setAttribute(k,v);
  const play=el('play'),clock=el('clock');
  let phi=0,frame=0;
  let ticks='';
  for(let i=0;i<72;i++){
    const a=i*tau/72,r=i%6?171:180;
    ticks+='M'+(583+166*Math.cos(a))+' '+(244-166*Math.sin(a))+'L'+(583+r*Math.cos(a))+' '+(244-r*Math.sin(a));
  }
  set('dial','d',ticks);
  function draw(n){
    clock.value=n;
    const {angle,x,v,ms}=forkState(phi,n/1200),px=583+161*x,tip=253+34*x;
    const shape=forkShape(x);
    for(const id of ['body','face','edge','groove'])set(id,'d',shape);
    for(const id of ['tip','marker'])set(id,'cx',tip);
    set('tipline','d','M'+tip+' 86V140');
    set('drop','d','M'+px+' 244V'+(244-161*Math.sin(angle)));
    set('hand','transform','translate(583 244) rotate('+(-angle*360/tau)+')');
    set('span','d','M583 244H'+px);
    set('proj','cx',px);
    const signed=q=>Math.abs(q)<.0005?'0.000':(q>0?'+':'−')+Math.abs(q).toFixed(3);
    el('x').textContent='x = '+signed(x)+' mm';
    el('v').textContent='v = '+signed(v)+' m/s';
    el('time').textContent=ms.toFixed(3)+' ms';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===0||+clock.value===1200?'播放':'继续';
  }
  function select(pick){
    s.dataset.pick=pick;
    for(const id of ['plus','minus'])set(id,'aria-pressed',String(id===pick));
    if(pick)phi=pick==='minus'?-Math.PI/3:Math.PI/3;
    el('comment').textContent=pick==='plus'?'初速度为负，符合题意。':pick==='minus'?'初速度为正，尖端起初向右。':'';
    draw(0);stop();
  }
  el('plus').onclick=()=>select('plus');el('minus').onclick=()=>select('minus');
  clock.oninput=()=>{draw(+clock.value);stop()};
  el('reset').onclick=()=>{draw(0);stop()};
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===1200)draw(0);
    const start=performance.now()-clock.value/.15;
    function tick(now){
      const n=Math.max(0,Math.min(1200,Math.round((now-start)*.15)));
      draw(n);if(n===1200)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;phi=[0,3*Math.PI/2,Math.PI,Math.PI/3][step];
    select(step===3?'wait':'');
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
