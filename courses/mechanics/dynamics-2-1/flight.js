export function bindFlight(deck) {
  const slide = document.getElementById('dyn-2-1-05');
  const board = slide.querySelector('.fall-study');
  const el = id => slide.querySelector('#fall-'+id);
  const clock = el('clock'), play = el('play');
  // Uniform field, downward positive on the screen. SI units, 40 px per metre.
  const vx = 10, g = 10, scale = 40, x0 = 900, y0 = 253;
  const at = t => [x0+scale*vx*t, y0+scale*g*t*t/2];
  const end = at(1);
  el('curve').setAttribute('d',`M${x0} ${y0}Q${(x0+end[0])/2} ${y0} ${end[0]} ${end[1]}`);
  const dots = Array.from({length:5},(_,i)=>{
    const marker = document.createElementNS('http://www.w3.org/2000/svg','circle');
    const [x,y] = at(i/5);
    for(const [name,value] of Object.entries({cx:x,cy:y,r:8,fill:'#ffe5a4'}))marker.setAttribute(name,value);
    el('trace').append(marker);
    return marker;
  });
  function vector(name,x,y,dx,dy) {
    const group = el(name);
    const length = Math.hypot(dx,dy);
    group.setAttribute('transform',`translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})`);
    group.querySelector('path').setAttribute('d',`M0 -4H${length-25}v8H0Z`);
    group.querySelector('polygon').setAttribute('points',`${length},0 ${length-30},-13 ${length-30},13`);
  }
  function label(id,x,y) {
    const style = el(id).style;
    style.left=x+'px';
    style.top=y+'px';
  }
  function render(){
    const step = Number(board.dataset.step);
    const graphic = slide.querySelector('.fall-graphic');
    if(step===1){
      // Same origin and scale for p(0), p(1) and their difference.
      const px = vx*36, py = g*36;
      vector('initial',980,250,px,0);
      vector('tangent',980,250,px,py);
      vector('vertical',980+px,250,0,py);
      graphic.setAttribute('aria-label','初、末动量共起点，从初动量箭头尖端指向末动量箭头尖端，得到竖直向下的动量变化量');
      return;
    }
    const t = clock.valueAsNumber/100;
    const [x,y] = at(t);
    const dx = vx*18, dy = g*t*18;
    el('marker').setAttribute('transform',`translate(${x} ${y})`);
    dots.forEach((dot,i)=>dot.setAttribute('opacity', t>i/5 ? '.85':'0'));
    vector('tangent',x,y,dx,dy);
    vector('vertical',x,y,0,158);
    label('vlabel',x+dx*.78+26*t,y+dy*.78-52);
    for(const id of ['rlabel','alabel'])label(id,x-52,y+108);
    el('t').value = t.toFixed(2)+' s';
    clock.setAttribute('aria-valuetext',el('t').value);
    graphic.setAttribute('aria-label',el('t').value+'，速度沿轨迹切线，'+(step===3?'加速度':'合力')+'竖直向下');
  }
  let frame=0;
  function pause() {
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent=clock.valueAsNumber===100?'重放':'播放';
  }
  play.addEventListener('click',()=>{
    if(frame)return pause();
    const start = performance.now();
    const initial = clock.valueAsNumber===100?0:clock.valueAsNumber;
    play.textContent='暂停';
    function advance(now){
      // Quarter speed for classroom observation.
      clock.value=Math.min(100,initial+Math.max(0,now-start)/40);
      render();
      if(clock.valueAsNumber<100)frame=requestAnimationFrame(advance);
      else pause();
    }
    advance(start);
  });
  clock.addEventListener('input',()=>{pause();render();});
  el('reset').addEventListener('click',()=>{clock.value=0;pause();render();});
  function sync(){
    pause();
    if(deck.getCurrentSlide()!==slide)return;
    board.dataset.step=slide.querySelectorAll('.fragment.visible').length;
    clock.value=60;
    pause();
    render();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
