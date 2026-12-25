export function bindDrift(deck){
  const root=document.getElementById('mass-4-4-08');
  const get=id=>root.querySelector('#df-'+id),time=get('time'),play=get('play');
  const choices=[...root.querySelectorAll('[data-k]')];
  let k=3,frame=0;
  // Over one run A travels +540 px and B travels −180 px.
  const pose=t=>{
    const a=175+540*t,b=1240-180*t;
    return {a,b,x:(a+k*b)/(1+k),y:(60+310*k)/(1+k)};
  };
  const move=(id,x,y)=>get(id).setAttribute('transform','translate('+x+' '+y+')');
  const echoes=Array.from({length:12},(_,i)=>{
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');
    const {a,b}=pose(i/12);
    g.innerHTML='<circle cx="'+a+'" cy="60" r="29" stroke="#ffb76b" fill="#ff9651"/><circle cx="'+b+'" cy="310" r="37" stroke="#80ecff" fill="#57d9f4"/>';
    g.setAttribute('stroke-width','2');
    g.setAttribute('fill-opacity','.1');
    get('echo').append(g);
    return g;
  });
  function draw(n){
    time.value=n;
    const t=n/400,{a,b,x,y}=pose(t);
    move('upper',a,60);
    move('lower',b,310);
    move('center',x,y);
    get('link').setAttribute('x1',a);
    get('link').setAttribute('x2',b);
    get('trail').setAttribute('d','M'+pose(0).x+' '+y+'H'+x);
    echoes.forEach((g,i)=>g.setAttribute('opacity',t>i/12?Math.max(.14,.8-(t-i/12)*.7):0));
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='播放';
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(+time.value===400)draw(0);
    const start=performance.now()-10*Number(time.value);
    function tick(now){
      const n=Math.min(400,Math.max(0,Math.round((now-start)/10)));
      draw(n);
      if(n===400)stop();
      else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{stop();draw(Number(time.value))};
  time.onchange=()=>time.blur();
  get('reset').onclick=()=>{stop();draw(0)};
  function experiment(mass,n){
    stop();
    k=mass;
    const radius=k===1?32:39;
    get('lower').querySelector('circle').setAttribute('r',radius);
    for(const g of echoes)g.lastElementChild.setAttribute('r',radius-3);
    get('mass').textContent=k===1?'m':k+'m';
    get('answer').textContent=({1:'向右，速率为 v',3:'质心静止',5:'向左，速率为 v/3'})[k];
    choices.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.k)===k));
    draw(n);
  }
  for(const b of choices)b.onclick=()=>experiment(Number(b.dataset.k),0);
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    [...root.querySelector('.df-head').children].forEach((el,i)=>el.style.display=i===step?'block':'none');
    [...root.querySelector('.df-copy').children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    experiment(3,[150,400,250,350,200][step]);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
