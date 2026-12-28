// Ground-frame angles, CCW positive. I/J = 1/55, rear acceleration ±20 rad/s².
export function flight(t,drive){
  const a=20*drive;
  return {x:220+1160*t/1.4,y:488-64*4.9*t*(1.4-t),
    pitch:a*t*t/110,front:-36*t,rear:-36*t-a*t*t/2};
}
export function bindFlight(deck){
  const page=document.getElementById('rb-5-4-13'),el=id=>page.querySelector('#ft-'+id);
  const play=el('play'),time=el('time'),choices=page.querySelectorAll('#ft-options button'),votes=page.querySelectorAll('#ft-vote button');
  const deg=180/Math.PI;
  let frame=0,drive=1,step=0;
  let spokes='';
  for(let i=0;i<20;i++){
    const a=i*Math.PI/10;
    spokes+='M'+(56*Math.cos(a))+' '+(56*Math.sin(a))+'L'+(18*Math.cos(a+.53))+' '+(18*Math.sin(a+.53));
  }
  el('spokes').setAttribute('d',spokes);
  function draw(){
    const lab=step===4,t=time.value/100;
    const p=lab?flight(t,drive):{x:417,y:440,pitch:0,rear:0,front:0};
    el('bike').setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+(-p.pitch*deg)+') scale('+(lab ? .65 : 1.19)+')');
    for(const [id,x,a] of [['back',-151,p.rear],['front',151,p.front]]){
      el(id).setAttribute('transform','translate('+x+' 75) rotate('+((p.pitch-a)*deg)+')');
    }
    el('sun').setAttribute('transform',lab?'translate(1220 385) scale(.83)':'translate(388 396) scale(1.08)');
    el('arc').setAttribute('d',lab?'M220 488Q800 180.672 1380 488':'');
    el('sec').value=t.toFixed(2)+' s';
    el('angle').value='俯仰角　'+(p.pitch>0?'+':'')+(p.pitch*deg).toFixed(1)+'°';
    play.textContent=frame?'暂停':t>=1.4?'重放':t?'继续':'播放';
    choices.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.drive)===drive));
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function set(v){stop();time.value=v;draw();}
  play.onclick=()=>{
    if(frame)return set(time.value);
    if(time.value===time.max)time.value=0;
    const start=performance.now()-time.value*40;
    function tick(now){
      time.value=(now-start)/40;
      frame=time.value===time.max?0:requestAnimationFrame(tick);draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  choices.forEach(b=>b.onclick=()=>{drive=Number(b.dataset.drive);set(time.value);});
  votes.forEach(b=>b.onclick=()=>votes.forEach(k=>k.setAttribute('aria-pressed',k===b)));
  time.oninput=()=>set(time.value);
  time.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.ft-cues .visible').length;
    page.dataset.step=step;
    votes.forEach(b=>b.setAttribute('aria-pressed','false'));
    drive=1;set(140);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)set(time.value);});
  sync();
}
