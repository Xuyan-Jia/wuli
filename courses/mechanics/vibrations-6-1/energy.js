export function energyAt(t) {
  const x=Math.cos(2*Math.PI*t);
  return {x,p:x*x,k:1-x*x};
}
export function mountEnergy(deck){
  const s=document.getElementById('mv-6-1-15'), el=name=>s.querySelector('#en-'+name);
  const ball=el('ball'),clock=el('time'),play=el('play');
  let t=0,frame=0,drag=null;
  function draw(time){
    t=time;
    const {x,p}=energyAt(t),cx=480+340*x,y=360-300*p;
    clock.value=t*1200;el("ratio").textContent="t / T = "+t.toFixed(3);
    ball.setAttribute('cx',cx);
    el('track').setAttribute('transform','translate('+cx+' 0)');
    el('point').setAttribute('cy',y);
    el('u').setAttribute('d','M0 360V'+y);
    el('k').setAttribute('d','M0 60V'+y);
    let coil='M20 478h12';
    const pitch=(cx-78)/8;
    for(let i=0;i<8;i++)coil+='l'+pitch/4+' -22 '+pitch/2+' 44 '+pitch/4+' -22';
    el('coil').setAttribute('d',coil+'H'+(cx-33));
    el('pos').textContent='x / A  =  '+(Math.abs(x)<.0005?0:x).toFixed(3).replace('-','−');
    const percent=Math.round(p*1000);
    el('pct').textContent=(percent/10).toFixed(1)+'%';
    el('kct').textContent=((1000-percent)/10).toFixed(1)+'%';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent=t===0||t===1?'释放':'继续';
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(t===1)draw(0);
    const start=performance.now()-8000*t;
    function tick(now){
      draw(Math.min(1,Math.max(0,(now-start)/8000)));
      if(t===1)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  clock.oninput=()=>{draw(clock.value/1200);stop()};
  el('reset').onclick=()=>{draw(0);stop()};
  ball.onpointerdown=e=>{
    if(!e.isPrimary)return;
    e.stopPropagation();stop();ball.setPointerCapture(e.pointerId);
    const r=ball.getBoundingClientRect();
    drag={offset:e.clientX-r.left-r.width/2,back:t>.5&&t<1};
  };
  ball.onpointermove=e=>{
    if(!drag||!ball.hasPointerCapture(e.pointerId))return;
    const r=ball.ownerSVGElement.getBoundingClientRect();
    const x=((e.clientX-drag.offset-r.left)*900/r.width-480)/340;
    const a=Math.acos(Math.max(-1,Math.min(1,x)))/(2*Math.PI);
    draw(drag.back?1-a:a);stop();
  };
  ball.onlostpointercapture=()=>{drag=null};
  function sync(){
    stop();drag=null;
    if(deck.getCurrentSlide()!==s)return;
    const step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;draw([0,3/8,1/4,1/6][step]);stop();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
