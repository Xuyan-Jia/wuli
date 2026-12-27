export function orbit(t,k,r){
  const a=2*Math.PI*t,b=a+k*Math.PI/4;
  return {x:220*Math.sin(b),y:220*r*Math.sin(a),dx:220*Math.cos(b),dy:220*r*Math.cos(a)};
}
function curve(k,r){
  return Array.from({length:361},(_,i)=>{
    const {x,y}=orbit(i/360,k,r);
    return (i?'L':'M')+x.toFixed(3)+' '+(-y).toFixed(3);
  }).join('');
}
function tip(t,k,r){
  const {x,y,dx,dy}=orbit(t,k,r),v=Math.hypot(dx,dy);
  const point=(u,w)=>[x+(u*dx+w*dy)/v,-y+(-u*dy+w*dx)/v];
  return 'M'+[point(18,0),point(-14,12),point(-8,0),point(-14,-12)].join('L')+'Z';
}
export function mountOrbit(deck){
  const s=document.getElementById('mv-6-2-08');
  const el=id=>s.querySelector('#or-'+id);
  const clock=el('time'),play=el('play'),size=el('size');
  const labels=['0','π/4','π/2','3π/4','π','5π/4','3π/2','7π/4','2π'];
  labels.forEach((label,k)=>{
    const b=document.createElement('button');
    b.dataset.orbit=k;
    b.innerHTML='<svg viewBox="-260 -260 520 520" aria-hidden="true"><path d="M-255 0H255M0 -255V255" stroke="currentColor" opacity=".4" stroke-width="5"/><path d="'+curve(k,1)+'" stroke-width="14" stroke="currentColor" fill="none"/></svg>'+label;
    el('gallery').append(b);
  });
  let phase=0,ratio=.7,frame=0;
  const choices=s.querySelectorAll('[data-orbit]');
  function draw(ms){
    const {x,y}=orbit(ms/1000,phase,ratio);
    el('dot').setAttribute('transform','translate('+x+' '+(-y)+')');
    el('read').value=(ms/1000).toFixed(3)+' T';clock.value=ms;
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===1000?'重播':+clock.value?'继续':'播放';
  }
  function set(k,r){
    phase=k;ratio=r;s.dataset.phase=k;
    const h=220*r,d=curve(k,r);
    el('bounds').setAttribute('y',-h);el('bounds').setAttribute('height',2*h);
    el('top').setAttribute('y',-h-10);el('bottom').setAttribute('y',h+39);
    for(const id of ['halo','path'])el(id).setAttribute('d',d);
    const line=k%4===0,round=k%4===2&&r===1;
    const t=line ? .1 : (k===1 || k===7) ? .32 : .18;
    el('tips').setAttribute('d',tip(t,k,r)+tip(t+.5,k,r));
    const direction=k<4?'逆时针':'顺时针';
    el('caption').textContent=(line?'线段，沿原路往返':(round?'圆':'斜椭圆')+'，'+direction+'绕行')+'。';
    el('turn').textContent=k===2?'从最右端向上，逆时针。':'从最左端向上，顺时针。';
    el('number').value=r.toFixed(2);
    el('answer').textContent=round?'两振幅相等，轨迹成为圆。':'两振幅不等，轨迹是长轴水平的椭圆。';
    for(const b of choices)b.setAttribute('aria-pressed',String(+b.dataset.orbit===k));
    draw(0);stop();
  }
  for(const b of choices)b.onclick=()=>set(+b.dataset.orbit,ratio);
  size.oninput=()=>set(2,+size.value/100);
  clock.oninput=()=>{draw(+clock.value);stop()};
  el('reset').onclick=()=>{draw(0);stop()};
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===1000)draw(0);
    const start=performance.now()-6*clock.value;
    function tick(now){
      const ms=Math.min(1000,Math.max(0,Math.round((now-start)/6)));
      draw(ms);
      if(ms===1000)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;size.value=70;
    set([0,2,2,1][step],step<2 ? .7 : 1);
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
