// Small-angle model: time is measured in disk periods, angles in degrees.
export const periodRatio=Math.sqrt(2/1.5);
export function angles(t){
  return [5*Math.cos(2*Math.PI*t),5*Math.cos(2*Math.PI*t/periodRatio)];
}
export function mountCompound(deck){
  const s=document.getElementById('mv-6-1-19'),el=id=>s.querySelector('#cp-'+id);
  const play=el('play'),clock=el('time'),votes=el('vote').querySelectorAll('button');
  let frame=0;
  function choose(i){
    votes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    el('hint').textContent=['圆盘有一部分质量靠近圆心。','质心位置相同，转动惯量也相同吗？','质量集中在边缘，转动起来更容易吗？'][i]||'想一想，质量分布会影响什么？';
  }
  votes.forEach((b,i)=>b.onclick=()=>choose(i));
  function draw(n){
    const t=n/1000,[a,b]=angles(t);
    clock.value=n;
    el('disk').setAttribute('transform','translate(225 69) rotate('+(-a)+')');
    el('hoop').setAttribute('transform','translate(640 69) rotate('+(-b)+')');
    el('read').textContent='t / T₁ = '+t.toFixed(3);
    const format=x=>(Math.abs(x)<.005?0:x).toFixed(2).replace('-','−')+'°';
    el('a').textContent=s.dataset.beat==='3'?format(a):'';
    el('b').textContent=s.dataset.beat==='3'?format(b):'';
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===0||+clock.value===3000?'释放':'继续';
  }
  play.onclick=()=>{
    if(frame)return pause();
    if(+clock.value===3000)draw(0);
    const start=performance.now()-4*clock.value,limit=+clock.value<1000?1000:3000;
    function tick(now){
      const n=Math.max(0,Math.min(limit,Math.round((now-start)/4)));
      draw(n);if(n===limit)pause();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  clock.oninput=()=>{draw(+clock.value);pause()};
  el('reset').onclick=()=>{draw(0);pause()};
  function sync(){
    pause();if(deck.getCurrentSlide()!==s)return;
    s.dataset.beat=s.querySelectorAll('.fragment.visible').length;
    choose(-1);draw(0);pause();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
