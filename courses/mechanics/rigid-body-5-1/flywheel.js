export function bindFlywheel(deck){
  const page=document.getElementById('rb-5-1-12'),el=id=>page.querySelector('#rb12-'+id);
  const slider=el('time'),play=el('play'),buttons=[...el('options').children],note=el('note'),prompt=note.innerHTML;
  function add(id,tag,attrs,label=''){
    const e=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
    e.textContent=label;el(id).append(e);
  }
  const angle=n=>135+270*n/4000;
  function polar(n,r){
    const a=angle(n)*Math.PI/180;
    return [r*Math.cos(a),r*Math.sin(a)];
  }
  for(let n=0;n<=4000;n+=50){
    const major=n%500===0,medium=n%100===0;
    add('ticks','path',{d:'M'+(major?247:medium?265:278)+' 0H291',stroke:major?'#ffe7b6':'#a9c3c7','stroke-width':major?7:medium?4:2,transform:'rotate('+angle(n)+')'});
    if(major){
      const [x,y]=polar(n,209);
      add('scale','text',{x,y:y+14},n/1000);
    }
  }
  el('range').setAttribute('d','M'+polar(1200,299).join(' ')+'A299 299 0 0 1 '+polar(3000,299).join(' '));
  let step=0,running=false,start,frame;
  function draw(v){
    slider.value=v;
    const t=v/10,rpm=1200+150*t,x=130+545*t/12,y=293-198*t/12;
    el('digits').textContent=rpm;
    el('pointer').setAttribute('transform','rotate('+angle(rpm)+')');
    el('fill').setAttribute('d','M130 425V293H'+x+'V425Z');
    el('cap').setAttribute('d','M130 293L'+x+' '+y+'V293Z');
    el('cursor').setAttribute('d','M'+x+' '+y+'V425');
    el('marker').setAttribute('cx',x);el('marker').setAttribute('cy',y);
    const total=20*t+1.25*t*t;
    el('live').textContent='累计转过 '+Number(total.toFixed(4))+' 圈';
    el('elapsed').textContent=t.toFixed(1)+' s';
    slider.setAttribute('aria-valuetext',t.toFixed(1)+' 秒');
    play.textContent=running?'暂停':v===120?'重放':'播放';
  }
  function stop(){cancelAnimationFrame(frame);running=false;draw(+slider.value);}
  function tick(now){
    const v=Math.min(120,Math.max(0,Math.round((now-start)/100)));
    if(v===120)running=false;
    draw(v);if(running)frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(running)return stop();
    if(+slider.value===120)draw(0);
    start=performance.now()-slider.value*100;
    running=true;frame=requestAnimationFrame(tick);
  };
  slider.oninput=stop;
  function answer(i){
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    note.innerHTML=['240 圈是始终保持初转速的结果。<br>实际转速在上升。','每分钟平均转 2100 圈。<br>12 秒正好是五分之一分钟。','600 圈是始终保持末转速的结果。<br>飞轮到最后才达到这个转速。'][i]||prompt;
  }
  buttons.forEach((b,i)=>b.onclick=()=>answer(i));
  el('reset').onclick=()=>{stop();answer(-1);draw(0);};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.rb12-cues .visible').length;
    page.dataset.step=step;answer(-1);draw(step?120:0);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
