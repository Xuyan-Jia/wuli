// Length a = GM/v0², speed v0, time a/v0. Positive y is up.
export function orbitAt(B,H){
  const e=Math.hypot(1,B),c=Math.cosh(H),s=Math.sinh(H);
  return {x:(e-c+B*B*s)/e,y:B*(1-Math.exp(H)/e),time:e*s-H};
}
export function atTime(B,t){
  const e=Math.hypot(1,B);
  let h=Math.asinh(t/e);
  for(let i=0;i<7;i++)h-=(e*Math.sinh(h)-h-t)/(e*Math.cosh(h)-1);
  return orbitAt(B,h);
}
export function bindFlyby(deck){
  const page=document.getElementById('rb-5-4-07'),el=id=>page.querySelector('#fly-'+id);
  const slider=el('slider'),play=el('play');
  let frame=0,time=-2.4,seed=547;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  let stars='',rays='';
  for(let i=0;i<450;i++)stars+='<circle cx="'+830*rand()+'" cy="'+650*rand()+'" r="'+(.45+1.9*rand()**4)+'" opacity="'+(.14+.62*rand())+'"/>';
  for(let i=0;i<170;i++)rays+='<path transform="rotate('+360*rand()+')" d="M22 0H'+(25+34*rand()**3)+'" opacity="'+(.16+.52*rand())+'"/>';
  el('sky').innerHTML=stars;el('rays').innerHTML=rays;
  const screen=p=>[416+p.x*106,395-p.y*106];
  function dot(){
    const B=slider.value/100,[x,y]=screen(atTime(B,time));
    el('glint').setAttribute('cx',x);el('glint').setAttribute('cy',y);
    el('rock').setAttribute('cx',x);el('rock').setAttribute('cy',y);
    let d='';
    for(let i=0;i<=10;i++)d+=(i?'L':'M')+screen(atTime(B,time-.013*(10-i)));
    el('trace').setAttribute('d',d);
    play.textContent=frame?'暂停':time>=2?'重放':time===-2.4?'播放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function draw(){
    stop();
    const B=slider.value/100,e=Math.hypot(1,B),[x,y]=screen(orbitAt(B,0));
    const top=395-106*B;
    el('entry').setAttribute('transform','translate(0 '+top+')');
    el('offset').setAttribute('d','M416 395V'+top);
    el('b').setAttribute('y',395-106*B*.42);
    el('radius').setAttribute('d','M416 395L'+x+' '+y);
    el('tangent').setAttribute('d','M0 0H'+106*B/(e-1));
    el('axis').setAttribute('transform','translate('+x+' '+y+') rotate('+Math.atan2(1,B)*180/Math.PI+')');
    el('closest').setAttribute('cx',x);el('closest').setAttribute('cy',y);
    el('r').setAttribute('x',(x+416)/2+28);el('r').setAttribute('y',(y+395)/2+24);
    el('v').setAttribute('x',x+128);el('v').setAttribute('y',y+100/e-21);
    let path='';
    for(let i=-240;i<=240;i++)path+=(i===-240?'M':'L')+screen(orbitAt(B,i/100));
    el('path').setAttribute('d',path);
    el('value').value='b = '+B.toFixed(2)+' a';
    el('distance').value=(e-1).toFixed(2)+' a';
    el('velocity').value=(B/(e-1)).toFixed(2)+' v₀';
    time=-2.4;dot();
  }
  slider.oninput=draw;
  slider.addEventListener('keydown',e=>e.stopPropagation());
  el('reset').onclick=()=>{slider.value=240;draw();};
  play.onclick=()=>{
    if(frame){stop();dot();return;}
    if(time>=2)time=-2.4;
    const begin=performance.now()-time*1000;
    function tick(now){
      time=Math.min(2,(now-begin)/1000);
      frame=time<2?requestAnimationFrame(tick):0;dot();
    }
    frame=requestAnimationFrame(tick);dot();
  };
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fly-cues .visible').length;
    slider.value=240;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){stop();dot();}});
  sync();
}
