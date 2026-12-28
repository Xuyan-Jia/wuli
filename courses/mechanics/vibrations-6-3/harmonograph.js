// n measures elapsed time in periods of the horizontal motion.
export function tip(n,r,d){
  const a=Math.exp(-d*n),theta=2*Math.PI*n;
  return [a*Math.sin(theta),a*Math.sin(r*theta+.28)];
}
export function mountHarmonograph(deck){
  const slide=document.getElementById('mv-6-3-13');
  const el=id=>document.getElementById('hg-'+id);
  const ctx=el('paper').getContext('2d'),range=el('range'),play=el('play');
  const ink=ctx.createLinearGradient(250,300,1300,1050);
  for(const [x,c] of [[0,'#ffa45b'],[.42,'#ffd99a'],[.58,'#88e8d4'],[1,'#40acfc']])ink.addColorStop(x,c);
  let beat,frame=0,r,d,n;
  function draw(value){
    n=value;range.value=Math.round(n*100);
    el('step').textContent=n>=42?'首个周期':'再画一周';
    el('time').value='横向 '+n.toFixed(2)+' 周期';
    ctx.clearRect(0,0,1600,1360);
    ctx.lineJoin='round';ctx.strokeStyle=ink;
    // When both controls are off a closed ellipse is retraced exactly.
    const end=r===1&&!d&&n>1?1+n%1:n;
    let x,y;
    function trace(start,width,alpha){
      ctx.beginPath();
      const count=Math.ceil((end-start)*320);
      for(let i=0;i<=count;i++){
        const [u,v]=tip(Math.min(end,start+i/320),r,d);
        x=800+724*u;y=680-608*v;ctx.lineTo(x,y);
      }
      ctx.globalAlpha=alpha;ctx.lineWidth=width;ctx.stroke();
    }
    trace(0,3.1,beat===0?.94:.7);
    if(beat!==0)trace(Math.max(0,end-1),6,1);
    ctx.globalAlpha=1;
    if(beat===1){
      // Mark successive horizontal maxima of the sine factor (n = k + 1/4).
      ctx.strokeStyle='#101727';ctx.lineWidth=2;ctx.fillStyle='#fff4cb';
      for(let k=.25;k<=n;k++){
        const [u,v]=tip(k,r,d);
        ctx.beginPath();ctx.arc(800+724*u,680-608*v,5,0,2*Math.PI);
        ctx.fill();ctx.stroke();
      }
    }
    ctx.shadowColor='#ffb551';ctx.shadowBlur=24;
    ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,y,11,0,2*Math.PI);ctx.fill();
    ctx.shadowBlur=0;
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=n>=42?'重绘':n?'继续':'绘制';
  }
  function seek(value){draw(value);stop()}
  function configure(ratio,decay,value){
    r=ratio;d=decay;
    el('r').textContent='频率比 r = '+r;
    el('d').textContent='衰减 d = '+d;
    el('r').setAttribute('aria-pressed',String(r!==1));
    el('d').setAttribute('aria-pressed',String(d!==0));
    el('finding').textContent=r===1?(d?'逐圈收缩，相位差不变。':'每过一周，重描同一条椭圆。'):
      (d?'频差改变形状，阻尼使笔迹收缩。':'相位差在变，两轴振幅不变。');
    seek(value);
  }
  el('r').onclick=()=>configure(r===1?1.018:1,d,n);
  el('d').onclick=()=>configure(r,d?0:.028,n);
  range.oninput=()=>seek(+range.value/100);
  el('step').onclick=()=>seek(n>=42?1:Math.min(n+1,42));
  el('all').onclick=()=>seek(42);
  play.onclick=()=>{
    if(frame)return stop();
    if(n>=42)draw(0);
    const start=performance.now(),initial=n;
    function tick(now){
      draw(Math.min(42,initial+Math.max(0,now-start)/700));
      if(n>=42)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==slide)return;
    beat=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=beat;
    configure(beat===1?1:1.018,beat===2?0:.028,42);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
