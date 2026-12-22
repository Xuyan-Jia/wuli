export function initBend(deck){
  const slide=document.getElementById('mk-1-2-06');
  const get=id=>slide.querySelector('#b-'+id);
  const choices=slide.querySelectorAll('[data-dir]');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let frame;
  function animate(duration,draw){
    cancelAnimationFrame(frame);
    if(reduced.matches)return draw(1);
    const start=performance.now();
    function tick(now){
      const t=Math.max(0,Math.min(1,(now-start)/duration));
      draw(t);
      if(t<1)frame=requestAnimationFrame(tick);
    }
    tick(start);
  }
  function car(t){
    const a=t*Math.PI/2;
    get('car').setAttribute('transform','translate('+(1275-345*Math.cos(a))+' '+(585-345*Math.sin(a))+') rotate('+(90*t-90)+')');
    get('base').style.opacity=t<.2?'0':'.32';
  }
  function move(t){
    get('second').setAttribute('transform','translate('+(1275-345*t)+' '+(240+345*t)+')');
  }
  function update(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.b-story>div').forEach((el,i)=>el.hidden=i!==step);
    slide.dataset.answer='';
    get('feedback').textContent='';
    choices.forEach(el=>el.setAttribute('aria-pressed','false'));
    car(1);move(step>=2?1:0);
    if(step===0)animate(2200,car);
    if(step===2)animate(900,t=>move((1-Math.cos(Math.PI*t))/2));
  }
  get('replay').onclick=e=>{animate(2200,car);if(e.detail)e.currentTarget.blur();};
  choices.forEach(el=>el.onclick=e=>{
    cancelAnimationFrame(frame);move(1);
    const dir=el.dataset.dir;
    slide.dataset.answer=dir;
    choices.forEach(button=>button.setAttribute('aria-pressed',String(el===button)));
    get('feedback').textContent={nw:'顺序反了，请从初速度出发。',ne:'右上是两个速度相加的方向。',se:'正确！红箭头表示速度增量。'}[dir];
    if(e.detail)el.blur();
  });
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
