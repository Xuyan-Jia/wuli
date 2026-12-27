// u is time in vertical periods. SVG has a downward positive y axis.
export function state(u,ratio,phi=0){
  const b=2*Math.PI*u,a=b*ratio+phi;
  return {x:310*Math.sin(a),y:-225*Math.sin(b),dx:310*ratio*Math.cos(a),dy:-225*Math.cos(b)};
}
function arrow({x,y,dx,dy}){
  const v=Math.hypot(dx,dy);
  if(v<1e-7)return '';
  const l=Math.min(104,373-Math.abs(x),289-Math.abs(y));
  const pt=(a,b)=>[x+(a*dx-b*dy)/v,y+(a*dy+b*dx)/v];
  return 'M'+[x,y]+'L'+pt(l,0)+'M'+pt(l-19,10)+'L'+pt(l,0)+'L'+pt(l-19,-10);
}
export function mountTrace(deck){
  const s=document.getElementById('mv-6-2-09'),el=id=>s.querySelector('#lt-'+id);
  const clock=el('time'),play=el('play'),buttons=el('phases').querySelectorAll('button');
  let beat,ratio,span,phi,frame=0,points;
  const sample=i=>state(i*span/1200,ratio,phi);
  function draw(i){
    clock.value=i;
    const p=sample(i),path=points.slice(0,4*i+1).join('');
    for(const id of ['ink','haze'])el(id).setAttribute('d',path);
    el('point').setAttribute('cx',p.x);el('point').setAttribute('cy',p.y);
    el('vector').setAttribute('d',arrow(p));
    el('read').innerHTML=(span*i/1200).toFixed(2)+' <i>T<sub>y</sub></i>';
    el('half').setAttribute('aria-pressed',String(i===600));
    el('all').setAttribute('aria-pressed',String(i===1200));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===1200?'重播':+clock.value?'继续':'播放';
  }
  function seek(i){draw(i);stop()}
  function configure(k){
    phi=k*Math.PI/8;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));
    points=Array.from({length:beat===0?9601:4801},(_,i)=>{
      const p=sample(i/4);
      return (i?'L':'M')+p.x.toFixed(2)+' '+p.y.toFixed(2);
    });
    el('guide').setAttribute('d',beat===3?'':points.join(''));
    el('start').setAttribute('d',beat<2?arrow(sample(0)):'');
    seek(1200);
  }
  buttons.forEach((b,i)=>b.onclick=()=>configure(i));
  el('half').onclick=()=>seek(600);el('all').onclick=()=>seek(1200);
  clock.oninput=()=>seek(+clock.value);el('back').onclick=()=>seek(0);
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===1200)draw(0);
    const rate=[4,7,8,15][beat],start=performance.now()-rate*clock.value;
    function tick(now){
      const i=Math.max(0,Math.min(1200,Math.round((now-start)/rate)));
      draw(i);
      if(i===1200)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    beat=s.querySelectorAll('.fragment.visible').length;s.dataset.beat=beat;
    span=[.5,1,2,12][beat];ratio=[2,2,1.5,Math.SQRT2][beat];
    configure(beat===2?1:0);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
