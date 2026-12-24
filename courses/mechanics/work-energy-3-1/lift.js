// The same two seconds in three uniformly translating frames. Up is positive.
export function mountLift(deck) {
  const slide = document.getElementById('we-3-1-03');
  const el = key => slide.querySelector('#lf-'+key);
  const views = [...slide.querySelectorAll('[data-speed]')];
  const names = ['地面','货梯','快梯'];
  const descriptions = ['站在地面上，箱子向上运动。','随货梯上升，箱子相对静止。','乘快梯以 4 m/s 匀速上升。'];
  const notes = ['支持力与箱子位移同向，做正功。','箱子没有位移，支持力不做功。','支持力的功与参考系有关。'];
  // Art Deco skyline behind the lift. All stationary landmarks share one translation.
  let towers='';
  for (let i=0;i<38;i++) {
    const x=i*23-35, y=397+(i*43)%132;
    towers+='<path fill="#78495b" opacity=".8" d="M'+x+' 1100V'+y+'h10v-18h15v18h16V1100Z"/>';
  }
  for (let i=0;i<14;i++) {
    const x=i*64-22, y=470+(i*83)%156;
    towers+='<path fill="#37314b" d="M'+x+' 1100V'+y+'h58V1100Z"/><rect fill="url(#lf-windows)" x="'+(x+6)+'" y="'+(y+9)+'" width="46" height="500"/>';
  }
  el('city').innerHTML=towers;
  let stops='';
  for(let y=-400;y<=900;y+=100) {
    stops+='<path d="M214 '+y+'h63m312 0h76" stroke="#081e2c" stroke-width="13"/><path d="M219 '+y+'h42m349 0h43" stroke="#f9be79" stroke-width="3"/>';
  }
  el('stops').innerHTML=stops;
  let frame=0, speed=0, time=0, phase=-1;
  const signed = n => (n<0?'−':n>0?'+':'')+Math.abs(n);
  function render(t) {
    time=Math.round(Math.max(0,Math.min(2,t))*100)/100;
    const dy=Math.round((2-speed)*time*100)/100;
    const y=500-50*dy;
    const shift='translate(0 '+(speed*time*50)+')';
    el('world').setAttribute('transform',shift);
    el('tower').setAttribute('transform',shift);
    el('car').setAttribute('transform','translate(0 '+y+')');
    el('end').setAttribute('d',dy?'M592 '+y+'H775':'');
    const sign=Math.sign(dy), tip=Math.min(18,Math.abs(y-500)*.35);
    el('displacement').setAttribute('d',dy?
      'M722 500V'+y+'m-'+tip+' '+(sign*tip)+'L722 '+y+'l'+tip+' '+(sign*tip):'');
    el('time').value=time;
    el('clock').textContent=time.toFixed(2)+' s';
    el('distance').textContent='Δy = (2 − '+speed+') × '+time.toFixed(2)+' m = '+signed(dy)+' m';
    el('answer').textContent=' = 100 × ('+signed(dy)+') J = '+signed(Math.round(100*dy))+' J';
    el('cause').textContent=phase===3?notes[2]:time===0?'从初始时刻开始计时。':notes[speed/2];
  }
  function view(v) {
    speed=v;
    el('observer').textContent=names[v/2]+'参考系';
    el('context').textContent=descriptions[v/2];
    views.forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.speed)===v));
    render(time);
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    el('play').textContent='播放';
  }
  el('play').onclick=()=>{
    if(frame) return stop();
    if(time===2)render(0);
    const start=performance.now()-time*1000;
    const tick=now=>{
      render((now-start)/1000);
      if(time>=2)stop();else frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    el('play').textContent='暂停';
  };
  el('time').oninput=()=>{stop();render(el('time').valueAsNumber)};
  el('time').onpointerdown=stop;
  el('rewind').onclick=()=>{stop();render(0)};
  views.forEach(btn=>btn.onclick=()=>{stop();view(Number(btn.dataset.speed))});
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();phase=-1;return}
    const step=slide.querySelectorAll('.fragment.visible').length;
    if(step===phase)return;
    stop();
    phase=step;
    slide.dataset.phase=phase;
    time=step?2:0;
    view([0,0,2,4][step]);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
