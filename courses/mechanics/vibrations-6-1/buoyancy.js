const g=9.8,h=.8,area=10,rho=1000;
export const period=2*Math.PI*Math.sqrt(h/g);
export function boat(cycles){
  const y=.24*Math.cos(2*Math.PI*cycles);
  return {y,depth:h+y,force:-rho*g*area*y};
}
export function mountBuoyancy(deck){
  const slide=document.getElementById('mv-6-1-25'),el=id=>document.getElementById('bu-'+id);
  const run=el('play'),clock=el('clock');
  let frame=0,beat;
  el('ripples').innerHTML=Array.from({length:85},(_,i)=>{
    const x=(i*193)%820,y=289+(i*71)%244;
    return '<path stroke="#c4ede5" opacity=".32" stroke-width="2" d="M'+x+' '+y+'h'+(14+i%9*7)+'"/>';
  }).join('');
  function draw(i){
    const {y,depth,force}=boat(i/400),dy=150*y;
    clock.value=i;
    el("right").textContent=beat===0?"h":"h+y";
    el("change").setAttribute("opacity",dy<0?".14":".92");
    el('hull').setAttribute('transform','translate(0 '+dy+')');
    el('sub').setAttribute('height',150*depth);
    for(const id of ['change','stripes']){
      el(id).setAttribute('y',405+Math.min(0,dy));
      el(id).setAttribute('height',Math.abs(dy));
    }
    el('bottom').setAttribute('d','M674 285V'+(405+dy)+'M659 285h30M638 '+(405+dy)+'H689');
    el('depth').textContent='吃水深度　'+depth.toFixed(2)+' m';
    el('time').value='t = '+(period*i/400).toFixed(2)+' s　y = '+(Math.abs(y)<.0005?0:y).toFixed(3).replace('-','−')+' m';
    el('force').value=Math.abs(force)<1?'合力为零':'合力'+(force>0?'向下 ':'向上 ')+(Math.abs(force)/1000).toFixed(1)+' kN';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    run.textContent=+clock.value===400?'重播':+clock.value?'继续':'播放';
  }
  function seek(i){draw(i);stop()}
  clock.oninput=()=>seek(+clock.value);
  el('reset').onclick=()=>seek(0);
  run.onclick=()=>{
    if(frame)return stop();
    const start=performance.now()-period*1000*(clock.value%400)/400;
    function tick(now){
      const i=Math.max(0,Math.min(400,Math.round((now-start)*.4/period)));
      draw(i);
      if(i===400)stop();else frame=requestAnimationFrame(tick);
    }
    run.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==slide)return;
    beat=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=beat;seek([100,0,200,400][beat]);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
