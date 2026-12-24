export function bindRecord(deck){
  const page=document.getElementById('rb-5-1-09'),get=id=>page.querySelector('#rb9-'+id);
  function add(id,tag,attrs){
    const e=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))e.setAttribute(key,value);
    get(id).append(e);
  }
  for(let r=103;r<313;r+=2.6)
    add('grooves','circle',{r,stroke:'#9cb8be',opacity:.11+.1*Math.cos(r/6),'stroke-width':r%43<4?2:1});
  for(const a of [0,180]){
    for(let i=0;i<22;i++){
      const d=314*Math.tan((i+1)*Math.PI/240);
      add('glints','path',{d:'M0 0L314 '+d+'A'+Math.hypot(314,d)+' '+Math.hypot(314,d)+' 0 0 0 314 '+(-d)+'Z',transform:'rotate('+(a-56)+')',fill:'url(#rb9-light)',opacity:.068});
    }
  }
  for(let i=-60;i<=60;i+=10)
    add('rays','path',{d:'M0 34V88',transform:'rotate('+i+')'});
  const slider=get('progress'),play=get('play'),rates=[100/3,45];
  const choices=[...get('quiz').children],speeds=[...get('speeds').children],note=get('note'),prompt=note.textContent;
  let frame,start,running=false,rate=45;
  function draw(deg){
    slider.value=deg;
    const angle=deg-38,rad=angle*Math.PI/180;
    for(const id of ['axis','paper'])get(id).setAttribute('transform','rotate('+angle+')');
    for(const [id,r] of [['a',132],['b',264]]){
      get(id).setAttribute('transform','translate('+r*Math.cos(rad)+' '+r*Math.sin(rad)+')');
      // Move the type behind the velocity vector to expose its origin.
      const offset=page.dataset.step==='2'?45:0;
      get(id).querySelector('text').setAttribute('transform','translate('+offset*Math.sin(rad)+' '+(-offset*Math.cos(rad))+')');
    }
    play.textContent=running?'暂停':deg===360?'重放':'播放';
  }
  function stop(){cancelAnimationFrame(frame);running=false;draw(+slider.value);}
  function setRate(i){
    stop();rate=rates[i];
    speeds.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));

    for(const [id,r] of [['va',132],['vb',264]]){
      const h=r*rate/72;
      get(id).setAttribute('d','M'+(r-4)+' 0v'+(h-21)+'h-8l12 21 12 -21h-8V0Z');
    }
    [...get('values').children].forEach((s,j)=>s.style.display=j===i?'inline':'none');
  }
  // One revolution takes four times its physical period in the preview.
  function tick(now){
    const deg=Math.max(0,Math.min(360,(now-start)*rate*.0015));
    if(deg===360)running=false;
    draw(deg);
    if(running)frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(running)return stop();
    if(+slider.value===360)draw(0);
    start=performance.now()-slider.value/(rate*.0015);
    running=true;frame=requestAnimationFrame(tick);
  };
  slider.oninput=stop;
  speeds.forEach((b,i)=>b.onclick=()=>setRate(i));
  function answer(i){
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    note.textContent=['同样的时间，内圈走得更短。','B 点绕一圈走的路程是 A 点的两倍。','两点周期相同，一圈的路程不同。'][i]||prompt;
  }
  choices.forEach((b,i)=>b.onclick=()=>answer(i));
  get('reset').onclick=()=>{stop();draw(0);answer(-1);};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.rb9-cues .visible').length;
    setRate(1);draw(0);answer(-1);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
