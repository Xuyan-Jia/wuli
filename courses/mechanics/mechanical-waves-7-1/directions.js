export function bindDirections(deck){
  const slide=document.getElementById('mw-7-1-03');
  const ctx=slide.querySelector('canvas').getContext('2d');
  const time=slide.querySelector('input'), play=slide.querySelector('#dir-play');
  const tags=[...slide.querySelectorAll('.dir-tags span')];
  const mid=615, period=480, tau=2*Math.PI;
  const gold='#ffd38a';
  let step=0, raf=0, frame=0;
  ctx.scale(2,2);
  function path(points,ink,width){
    ctx.beginPath();
    for(const [x,y] of points)ctx.lineTo(x,y);
    ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.stroke();
  }
  function dot(x,y){
    ctx.save();ctx.translate(x,y);
    const g=ctx.createRadialGradient(-5,-6,1,0,0,17);
    g.addColorStop(0,'#fff9d0');g.addColorStop(.62,'#ffbc45');g.addColorStop(1,'#aa4a12');
    ctx.shadowColor='#ffa132';ctx.shadowBlur=26;
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,17,0,tau);ctx.fill();
    ctx.shadowBlur=0;ctx.strokeStyle='#061725';ctx.lineWidth=5;ctx.stroke();
    ctx.beginPath();ctx.arc(0,0,21,0,tau);ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.stroke();
    ctx.restore();
  }
  function axis(x,y,angle,length){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    path([[-length,0],[length,0]],gold,3);
    for(const a of [-1,1])path([[a*(length-16),-8],[a*length,0],[a*(length-16),8]],gold,4);
    ctx.restore();
  }
  function draw(n){
    frame=n;time.value=n;
    time.setAttribute('aria-valuetext',n/10+'% 周期');
    const travel=period*n/1000;
    // X is the undisturbed material coordinate. dx/dX stays positive.
    const phase=X=>tau*(X-mid-travel)/period;
    const y=X=>116-55*Math.sin(phase(X));
    const x=X=>X-48*Math.sin(phase(X));
    ctx.clearRect(0,0,1230,476);
    ctx.setLineDash([5,9]);
    for(const h of [116,345])path([[0,h],[1230,h]],'#7cabab',1.5);
    ctx.setLineDash([]);
    // The fine parallel strokes texture one string.
    for(let j=-6;j<=6;j++){
      const points=[];
      for(let X=0;X<=1230;X+=2)points.push([X,y(X)+j*1.9]);
      path(points,j===-5?'#effffa':j===-2?'#a8fff4':j<0?'#66c8c9':'#277c89',1.3);
    }
    // One continuous helix, viewed slightly obliquely. The marker is on its front.
    for(const side of [-1,1]){
      const points=[];
      for(let j=-42;j<=42;j++){
        points.length=0;
        for(let k=-16;k<=16;k++){
          const a=k*tau/64+(side===1?0:Math.PI);
          points.push([x(mid+16*(j+a/tau))+9*Math.cos(a)-9,345+53*Math.sin(a)]);
        }
        path(points,side===1?'#97e5de':'#35798a',side===1?3.7:2.5);
      }
    }
    if(step){
      axis(mid,116,Math.PI/2,91);
      axis(mid,262,0,75);
    }
    dot(mid,y(mid));dot(x(mid),345);
    // Follow a nearby extremum on each side; avoid crossing the central guides.
    [120,-120,0,240].forEach((offset,i)=>{
      const X=mid+offset+travel;
      const target=i%2?925:305;
      tags[i].style.left=(X+period*Math.round((target-X)/period))+'px';
    });
  }
  function stop(){
    cancelAnimationFrame(raf);raf=0;
    play.textContent=frame===1000?'重播':'播放';
  }
  function seek(n){draw(n);stop()}
  function reset(){seek(step===2?500:0)}
  slide.querySelector('#dir-reset').onclick=reset;
  time.oninput=()=>seek(+time.value);
  play.onclick=()=>{
    if(raf){stop();return}
    if(frame===1000)draw(0);
    const start=performance.now()-frame*8;
    play.textContent='暂停';
    function tick(now){
      draw(Math.max(0,Math.min(1000,Math.round((now-start)/8))));
      if(frame===1000)stop();
      else raf=requestAnimationFrame(tick);
    }
    raf=requestAnimationFrame(tick);
  };
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;reset();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
