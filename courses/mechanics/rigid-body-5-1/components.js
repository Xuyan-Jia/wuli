export function bindComponents(deck){
  const page=document.getElementById('rb-5-1-10'),el=id=>page.querySelector('#rb10-'+id);
  function add(id,tag,attrs,label=''){
    const e=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
    e.textContent=label;el(id).append(e);
    return e;
  }
  for(let r=93;r<300;r+=4)add('rings','circle',{r,opacity:.09+.052*Math.cos(r/10),'stroke-width':1.5});
  for(let i=-60;i<=60;i+=10)add('rays','path',{d:'M0 30V79',transform:'rotate('+i+')'});
  const slider=el('slider'),play=el('play'),note=el('note'),prompt=note.textContent;
  const quiz=[...el('quiz').children],modes=[...el('switch').children];
  let step=0,running=false,start,frame;
  function draw(value){
    const a=step===2?0:value-37,rad=a*Math.PI/180;
    slider.value=value;
    for(const id of ['label','moving'])el(id).setAttribute('transform','rotate('+a+')');
    for(const [id,x,y] of [['B',270,0],['vtext',280,165],['ntext',156,-43]]){
      el(id).setAttribute('x',x*Math.cos(rad)-y*Math.sin(rad));
      el(id).setAttribute('y',x*Math.sin(rad)+y*Math.cos(rad)+14);
    }
    play.textContent=running?'暂停':value===360?'重放':'播放';
  }
  function stop(){cancelAnimationFrame(frame);running=false;draw(+slider.value);}
  function tick(now){
    const value=Math.max(0,Math.min(360,(now-start)*.0675));
    if(value===360)running=false;
    draw(value);
    if(running)frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(running)return stop();
    if(+slider.value===360)draw(0);
    start=performance.now()-slider.value/.0675;
    running=true;frame=requestAnimationFrame(tick);
  };
  slider.oninput=stop;
  function answer(i){
    quiz.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    note.textContent=['方向在变，速度矢量就在变。','沿切线的是速度，速率没有变。','指向圆心，始终垂直于速度。'][i]||prompt;
  }
  quiz.forEach((b,i)=>b.onclick=()=>answer(i));
  el('reset').onclick=()=>{stop();draw(0);answer(-1);};
  // One scale for all three acceleration vectors, positive tangent points up at B.
  function arrow(id,x,y){
    const h=Math.hypot(x,y);
    el(id).setAttribute('transform','translate(240 0) rotate('+Math.atan2(y,x)*180/Math.PI+')');
    el(id).setAttribute('d',h?'M0 -5H'+(h-23)+'V-14L'+h+' 0l-23 14V5H0Z':'');
  }
  function select(i){
    const alpha=[-3,0,3][i],x=-300*.12*4,y=-300*.12*alpha;
    modes.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    arrow('vn',x,0);arrow('vt',0,y);arrow('va',y?x:0,y);
    el('nameN').setAttribute('y',y<0?48:-24);
    for(const [id,d] of [['nameA',145],['nameT',81]]){
      el(id).style.display=y?'':'none';
      el(id).setAttribute('y',Math.sign(y)*d+12);
    }
    el('box').setAttribute('d',y?'M'+(240+x)+' 0v'+y+'H240':'');
    el('alpha').textContent='α = '+['−3','0','+3'][i]+' rad/s²';
    for(const id of ['t','a']){
      const selected=id==='t'?i:Number(i===1);
      [...el(id).children].forEach((s,j)=>s.style.display=j===selected?'inline':'none');
    }
    el('caption').textContent=['切向加速度向下，与速度同向。','切向分量为零，合加速度指向圆心。','切向加速度向上，与速度反向。'][i];
  }
  modes.forEach((b,i)=>b.onclick=()=>select(i));
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.rb10-cues .visible').length;
    page.dataset.step=step;answer(-1);select(0);draw(0);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
