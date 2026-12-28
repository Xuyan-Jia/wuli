export function sample(t){
  // Independent systems. m=2 kg, F=2 N, J=1.5 kg m², M=1.5 N m.
  return {x:t*t/2,theta:t*t/2,v:t,w:t,p:2*t,L:1.5*t,K:t*t,T:.75*t*t};
}
export function bindDuet(deck){
  const page=document.getElementById('rb-5-4-14'),get=k=>page.querySelector('#du-'+k);
  const play=get('play'),clock=get('clock');
  let frame=0,step=0;
  const fmt=x=>Number(x.toFixed(2));
  function draw(){
    const t=clock.value/100,s=sample(t);
    get('block').setAttribute('transform','translate('+s.x*105+' 0)');
    get('line').setAttribute('x2',143+s.x*105);
    get('wheel').setAttribute('transform','rotate('+(-s.theta*180/Math.PI)+' 1185 312)');
    get('sweep').setAttribute('d',t?'M1292 312 A107 107 0 '+Number(s.theta>Math.PI)+' 0 '+(1185+107*Math.cos(s.theta))+' '+(312-107*Math.sin(s.theta)):'');
    get('time').value=t.toFixed(2)+' s';
    get('left').value=['x = '+fmt(s.x)+' m','F = 2 N','p = '+fmt(s.p)+' kg·m/s','K = '+fmt(s.K)+' J'][step];
    get('right').value=['θ = '+fmt(s.theta)+' rad','M = 1.5 N·m','L = '+fmt(s.L)+' kg·m²/s','K = '+fmt(s.T)+' J'][step];
    play.textContent=frame?'暂停':t===3?'重放':t?'继续':'播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;draw();}
  play.onclick=()=>{
    if(frame)return stop();
    if(clock.value===clock.max)clock.value=0;
    const start=performance.now()-clock.value*10;
    function tick(now){
      clock.value=(now-start)/10;
      frame=clock.value===clock.max?0:requestAnimationFrame(tick);draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  clock.oninput=stop;
  clock.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.du-cues .visible').length;
    page.dataset.step=step;draw();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
