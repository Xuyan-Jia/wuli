export function bindFriction(deck){
  const slide=document.getElementById('dyn-2-2-07');
  const lab=slide.querySelector('.fr-lab');
  const el=id=>document.getElementById('fr-'+id);
  const slider=el('range'),play=el('play');
  const choices=lab.querySelectorAll('.fr-choices button');
  function add(parent,tag,attrs,label){
    const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))n.setAttribute(key,value);
    if(label!==undefined)n.textContent=label;
    el(parent).append(n);
  }
  for(let i=0;i<50;i++){
    const y=166+i*3.8;
    let d='M-164 '+y;
    for(let x=-160;x<=134;x+=3){
      const knot=Math.exp(-((x+36)**2/3400+(y-256)**2/1900));
      d+='L'+x+' '+(y+(y-256)*knot*1.9+2*Math.sin(x*.037+i*.14)+.6*Math.sin(x*.17+i));
    }
    add('grain','path',{d,opacity:.12+.13*(1+Math.sin(i*4.2)),'stroke-width':.6+i%4*.36});
  }
  for(let i=0;i<5;i++){
    const x=128*i,y=-78*i;
    if(i)add('grid','path',{d:'M'+x+' 0V-253'+(i<4?'M0 '+y+'H512':''),stroke:'#32535d','stroke-width':2});
    add('grid','text',{x,y:39},i*2);
    if(i&&i<4)add('grid','text',{x:-30,y:y+10},i*2);
  }
  function arrow(id,magnitude){
    const len=60*magnitude,h=Math.min(len*.5,28),w=Math.min(7,len*.18);
    el(id).setAttribute('d',len?'M0 '+(-w)+'H'+(len-h)+'V'+(-2.4*w)+'L'+len+' 0L'+(len-h)+' '+2.4*w+'V'+w+'H0Z':'');
  }
  // Replay the same monotone ramp F=2t. For t>3, m=1 kg and a=2+2(t−3).
  // Scrubbing backward selects an earlier frame, never a new unloading experiment.
  function draw(){
    const F=slider.valueAsNumber;
    const moving=F>6;
    const f=moving?4:F;
    const dt=Math.max(0,F/2-3);
    const x=650+108*(dt*dt+dt**3/3);
    el('block').setAttribute('transform','translate('+x+' 0)');
    el('trace').style.visibility=moving?'visible':'hidden';
    el('state').textContent=moving?'向右滑动':F===6?'静止 · 临界':'静止';
    arrow('pull',F);
    arrow('drag',f);
    el('F').value='= '+F+' N';
    el('f').value='= '+f+' N';
    el('force').style.left=(x+210)+'px';
    el('friction').style.left=(x-30*f)+'px';
    el('rise').setAttribute('d','M0 0L'+64*Math.min(6,F)+' '+(-39*Math.min(6,F)));
    el('flat').setAttribute('d',moving?'M384 -156H'+64*F:'');
    el('peak').style.visibility=F>=6?'visible':'hidden';
    el('open').style.visibility=moving?'visible':'hidden';
    el('guides').setAttribute('d','M0 '+(-39*f)+'H'+64*F+'V0');
    el('point').setAttribute('cx',64*F);
    el('point').setAttribute('cy',-39*f);
    slider.setAttribute('aria-valuetext','拉力 '+F+' 牛，摩擦力 '+f+' 牛');
  }
  let frame=0;
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent=slider.valueAsNumber>0&&slider.valueAsNumber<8?'继续':'重播';
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame){stop();return;}
    const now=performance.now();
    const start=now-(slider.valueAsNumber===8?0:slider.valueAsNumber*500);
    play.textContent='暂停';
    function tick(now){
      const n=Math.min(80,Math.max(0,Math.floor((now-start)/50)));
      slider.value=n/10;
      draw();
      if(n<80)frame=requestAnimationFrame(tick);
      else stop();
    }
    tick(now);
  };
  slider.oninput=()=>{stop();draw();};
  slider.onpointerup=()=>slider.blur();
  function vote(i){
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    el('hint').value=['若没有摩擦力，谁来平衡向右的拉力？','向左的静摩擦力恰好平衡拉力。','两个力都向右，木块还能静止吗？'][i]??'先判断，再看水平受力图。';
  }
  choices.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();vote(i);});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    slider.max=step===3?8:6;
    slider.value=[3,3,6,8][step];
    play.textContent='重播';
    el('caption').textContent=step===3?'实验回放':'调节拉力';
    if(!step)vote(-1);
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
