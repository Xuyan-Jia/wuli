import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindElastic(deck){
  const slide=document.getElementById('mw-7-1-11');
  const canvas=slide.querySelector('canvas'),ctx=canvas.getContext('2d');
  const play=slide.querySelector('#em-play'),time=slide.querySelector('input');
  const output=slide.querySelector('output');
  scaleCanvas(ctx);
  let frame=0,step=0;
  const k=2*Math.PI/504;
  function path(points,ink,width,fill){
    ctx.beginPath();
    for(const [x,y] of points)ctx.lineTo(x,y);
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.stroke();
  }
  function draw(ms){
    time.value=ms;
    const phase=2*Math.PI*ms/1000;
    output.textContent='t = '+(ms/1000).toFixed(3)+' T';
    time.setAttribute('aria-valuetext',ms/1000+' 个周期');
    ctx.clearRect(0,0,1000,420);
    const rod=step===1, size=rod?36:87;
    // Reference coordinates x along the wave, y upward, z toward the viewer.
    function point(x,y,z){
      const angle=k*x-phase;
      const u=-(step===0?49:39)*Math.sin(angle);
      const factor=rod?1+.30*39*k*Math.cos(angle):1;
      const Y=size*y*factor, Z=size*z*factor;
      return [495+.93*(x+(step===0?0:u))-(step===2 ? .18 : .31)*Z,210-Y+.30*Z-(step===0?u:0)];
    }
    function rail(y,z,ink,w){
      const points=[];
      for(let x=-378;x<=378;x+=3)points.push(point(x,y,z));
      path(points,ink,w);
    }
    const n=rod?2:4;
    for(let j=0;j<=n;j++){
      const v=2*j/n-1;
      rail(v,-1,'#649bad80',1.6);
      rail(-1,v,'#649bad80',1.6);
    }
    for(let i=-9;i<=9;i++){
      const x=i*42;
      const corners=[[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([y,z])=>point(x,y,z));
      path(corners,'#77ddd961',1.5,'#59eee309');
      path([corners[1],corners[0],corners[3]],'#92e3debb',2);
    }
    for(let j=0;j<=n;j++){
      const v=2*j/n-1,edge=j===0||j===n;
      rail(v,1,edge?'#adfff4':'#75cbd9aa',edge?3.4:1.7);
      if(j<n)rail(1,v,edge?'#adfff4':'#75cbd9aa',edge?3.4:1.7);
    }
    for(const x of [-42,42]){
      const corners=[[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([y,z])=>point(x,y,z));
      ctx.save();ctx.shadowColor='#ffb45499';ctx.shadowBlur=18;
      path(corners,'#ffdb90',3.6,'#ffa32c40');
      ctx.restore();
      for(let i=0;i<4;i++){
        const [a,b]=corners[i];
        ctx.beginPath();ctx.arc(a,b,4.3,0,2*Math.PI);ctx.fillStyle='#fff5ce';ctx.fill();
      }
    }
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+time.value===1000?'重播':'慢放';
  }
  function seek(value){draw(value);stop()}
  play.onclick=()=>{
    if(frame){stop();return}
    if(+time.value===1000)draw(0);
    const start=performance.now()-6*Number(time.value);
    play.textContent='暂停';
    function tick(now){
      const value=Math.max(0,Math.min(1000,Math.round((now-start)/6)));
      draw(value);
      if(value===1000)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  slide.querySelector('#em-reset').onclick=()=>seek(0);
  time.oninput=()=>seek(+time.value);
  time.onpointerup=()=>time.blur();
  slide.addEventListener('click',e=>{if(e.detail&&e.target.matches('button'))e.target.blur()});
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;seek(0);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
