// Constant inertia and thrust, positive rotation is CCW. SI units.
const J=2000,w0=.2,r=1.5,flow=2,u=50;
export const torque=r*flow*u,cutoff=J*w0/torque;
export function motion(t,burn){
  const s=Math.min(t,burn),w=w0-torque*s/J;
  return {w,theta:(w0+w)*s/2+w*(t-s),gas:torque*s,on:t<burn};
}
export function bindDespin(deck){
  const page=document.getElementById('rb-5-4-21'),get=k=>page.querySelector('#ds-'+k);
  const play=get('play'),clock=get('time'),modes=[...get('options').children];
  let frame=0,step=0,burn=cutoff;
  let seed=125;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<410;i++){
    const star=document.createElementNS('http://www.w3.org/2000/svg','circle');
    star.setAttribute('cx',rand()*760);star.setAttribute('cy',155+rand()*584);
    star.setAttribute('r',.45+rand()**5*1.45);star.setAttribute('opacity',.23+.72*rand());
    get('stars').append(star);
  }
  function draw(){
    const lab=step===4,t=lab?clock.value/100:step===3?cutoff:0;
    const {theta,on,w}=motion(t,burn);
    get('ship').setAttribute('transform','rotate('+(-theta*180/Math.PI)+')');
    get('jets').style.display=(lab?on:step===1||step===2)?'':'none';
    get('force').style.display=step===1?'':'none';
    get('read').value='ω = '+(w<0?'−':w>0?'+':'')+Math.abs(w).toFixed(4)+' rad/s';
    get('result').textContent=on?'正在喷气':w===0?'已关机，恰好停转':w>0?'已关机，仍逆时针转':'已关机，改为顺时针转';
    get('sec').value=t.toFixed(2)+' s';
    play.textContent=frame?'暂停':t===6?'重放':t?'继续':'播放';
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',burn===[2,cutoff,3.5][i]));
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function set(v){stop();clock.value=v;draw();}
  function run(){
    stop();
    if(clock.value===clock.max)clock.value=0;
    const start=performance.now()-clock.value*10;
    function tick(now){
      clock.value=(now-start)/10;
      frame=clock.value===clock.max?0:requestAnimationFrame(tick);draw();
    }
    frame=requestAnimationFrame(tick);draw();
  }
  play.onclick=()=>frame?set(clock.value):run();
  modes.forEach((b,i)=>b.onclick=()=>{burn=[2,cutoff,3.5][i];set(0);run();});
  clock.oninput=()=>set(clock.value);
  clock.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.ds-cues .visible').length;
    page.dataset.step=step;burn=cutoff;set(600);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)set(clock.value);});
  sync();
}
