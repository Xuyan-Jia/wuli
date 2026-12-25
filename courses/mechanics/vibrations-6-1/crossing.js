export function state24(ms){
  return [45,180].map(phi=>{
    const angle=phi+360*ms/5000, a=angle*Math.PI/180;
    const v=-Math.sin(a);
    return {angle,x:225*Math.cos(a),y:225*v,dir:Math.abs(v)<1e-10?0:Math.sign(v)};
  });
}
export function mountCrossing(deck){
  const s=document.getElementById('mv-6-1-24');
  const get=id=>document.getElementById('cr24-'+id);
  const clock=get('clock'),play=get('play');
  let frame=0;
  for(let i=0;i<80;i++){
    const tick=document.createElementNS('http://www.w3.org/2000/svg','path');
    tick.setAttribute('d','M231 0H'+(i%10?237:248));
    tick.setAttribute('transform','rotate('+4.5*i+')');
    tick.setAttribute('stroke-width',i%10?2:4);
    get('ticks').append(tick);
  }
  function draw(ms){
    clock.value=ms;
    get('time').textContent=(ms/1000).toFixed(3)+' s';
    get('sector').setAttribute('transform','rotate('+(-360*ms/5000)+')');
    state24(ms).forEach(({angle,x,y,dir},i)=>{
      const g=get(i?'two':'one'),row=284+63*i;
      g.querySelector('.arm').setAttribute('transform','rotate('+(-angle)+')');
      g.querySelector('.drop').setAttribute('d','M'+x+' '+y+'V'+row);
      g.querySelector('circle').setAttribute('cx',x);
      const m=g.querySelector('.motion');
      m.setAttribute('transform','translate('+x+' '+row+') scale('+dir+' 1)');
      m.setAttribute('d','M16 -3H38V-10L55 0 38 10V3H16Z');
    });
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent='播放';
  }
  clock.oninput=()=>{stop();draw(+clock.value)};
  get('reset').onclick=()=>{stop();draw(0)};
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===5000)draw(0);
    const start=performance.now()-clock.value;
    const end=[625,1250,3125,5000].find(t=>t>+clock.value);
    function tick(now){
      const ms=Math.min(end,Math.max(0,Math.round(now-start)));
      draw(ms);
      if(ms===end)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;
    draw([0,0,625,1250][step]);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
