export function bindSkate(deck){
  const root=document.getElementById('mass-4-4-11');
  const get=id=>root.querySelector('#sk-'+id),time=get('time'),play=get('play'),guess=get('guess');
  const ratios=[...root.querySelectorAll('[data-ratio]')];
  let step=0,ratio=1,frame=0;
  const fractions=['','L/12','L/6','L/4','L/3','5L/12','L/2','7L/12','2L/3','3L/4','5L/6','11L/12'];
  const at=i=>144+96*i;
  const move=(id,x)=>get(id).setAttribute('transform','translate('+x+' 0)');
  get('ticks').setAttribute('d',Array.from({length:13},(_,i)=>'M'+at(i)+' 305v22').join(''));
  function predict(){
    move('pred',at(+guess.value));
    get('read').textContent='距左端 '+fractions[+guess.value];
  }
  function draw(n){
    time.value=n;
    // For constant tension, the fraction of separation closed is (t/T)^2.
    const u=(n/400)**2,c=at(10-2*ratio),a=144+(c-144)*u,b=1296+(c-1296)*u;
    get('left').setAttribute('transform','translate('+a+' 264)');
    get('right').setAttribute('transform','translate('+b+' 264) scale(-1 1)');
    get('scene').setAttribute('opacity',Math.max(0,Math.min(1,(b-a-132)/120)));
    get('rope').setAttribute('d','M'+(a+48)+' 179H'+(b-48));
    get('braid').setAttribute('d',get('rope').getAttribute('d'));
    get('a').setAttribute('cx',a);
    get('b').setAttribute('cx',b);
    get('travel').setAttribute('d','M144 316H'+a);
    get('return').setAttribute('d','M1296 316H'+b);
    get('meet').setAttribute('cx',c);
    get('meet').setAttribute('opacity',n===400?1:0);
    move('center',c);
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='播放';
  }
  function setRatio(k,n){
    stop();
    ratio=k;
    ratios.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.ratio)===k));
    get('result').textContent='距左端 '+fractions[10-2*k];
    get('hint').textContent=step===2?'你的预测　'+fractions[+guess.value]+'　　 相遇点　2L/3':'观察刻度上的两个色点';
    draw(n);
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
  for(const b of ratios)b.onclick=()=>setRatio(Number(b.dataset.ratio),0);
  guess.oninput=predict;
  guess.onchange=()=>guess.blur();
  time.oninput=()=>{stop();draw(+time.value)};
  time.onchange=()=>time.blur();
  get('reset').onclick=()=>{stop();draw(0)};
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    [...root.querySelector('.sk-copy').children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    predict();
    setRatio(step===4?3:1,[0,170,400,310,190][step]);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
