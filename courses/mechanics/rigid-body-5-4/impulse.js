// Unit inertia, positive rotation counterclockwise, time in seconds.
export function state(t){
  const u=Math.max(0,t-2);
  const positive=2*Math.min(t,2),negative=-2*u;
  return {positive,negative,omega:1+positive+negative,angle:t+t*t-2*u*u};
}
export function bindImpulse(deck){
  const page=document.getElementById('rb-5-4-09'),el=id=>page.querySelector('#im-'+id);
  const range=el('range'),play=el('play');
  let frame=0,dial='',spokes='';
  for(let i=0;i<72;i++)dial+='<path transform="rotate('+i*5+')" d="M138 0H'+(i%6?144:153)+'" stroke-width="2"/>';
  for(let i=0;i<6;i++)spokes+='<path transform="rotate('+i*60+')" d="M-12 -35Q0 -27 12 -35L34 -75Q38 -90 0 -90T-34 -75Z"/>';
  el('dial').innerHTML=dial;el('spokes').innerHTML=spokes;
  for(const [id,base] of [['topTicks',180],['bottomTicks',611]]){
    let marks='';
    for(let i=1;i<=4;i++){
      const x=104+150*i;
      marks+='<path d="M'+x+' '+base+'v10" stroke="#203441" stroke-width="3"/><text text-anchor="middle" x="'+x+'" y="'+(base===180?332:664)+'">'+i+'</text>';
    }
    el(id).innerHTML=marks;
  }
  function draw(){
    const t=range.value/100,{positive,negative,angle,omega}=state(t),x=104+150*t;
    for(const r of el('positive').children)r.setAttribute('width',75*positive);
    for(const r of el('negative').children)r.setAttribute('width',-75*negative);
    el('cursor').setAttribute('d','M'+x+' 60V294M'+x+' 401V611');
    el('now').setAttribute('cx',x);el('now').setAttribute('cy',611-39*omega);
    el('wheel').setAttribute('transform','rotate('+(-angle*180/Math.PI)+')');
    el('time').value='t = '+t.toFixed(2)+' s';
    el('speed').value='ω = '+omega.toFixed(2)+' rad/s';
    play.textContent=frame?'暂停':t===4?'重放':t?'继续':'播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function set(v){stop();range.value=v;draw();}
  play.onclick=()=>{
    if(frame)return set(range.value);
    if(range.value===range.max)range.value=0;
    const start=performance.now()-range.value*10;
    function tick(now){
      range.value=(now-start)/10;
      frame=range.value===range.max?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  el('reset').onclick=()=>set(0);
  range.oninput=()=>set(range.value);
  range.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.im-cues .visible').length;
    page.dataset.step=step;
    set(step===0?0:400);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)set(range.value);});
  sync();
}
