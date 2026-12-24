export function bindBearing(deck){
  const page=document.getElementById('rb-5-1-06');
  const el=id=>page.querySelector('#rb6-'+id);
  function engrave(id,d,angle,width){
    const p=document.createElementNS('http://www.w3.org/2000/svg','path');
    p.setAttribute('d',d);
    p.setAttribute('transform','rotate('+angle+')');
    p.setAttribute('stroke-width',width);
    el(id).append(p);
  }
  for(let i=0;i<180;i++)engrave('ticks','M'+(i%15===0?245:i%5===0?254:267)+' 0H280',2*i,i%15===0?5:2);
  for(let i=0;i<16;i++)engrave('rose','M30 0L76 -12L'+(i%2?118:157)+' 0L76 12Z',22.5*i,1.4);
  const slider=el('progress'),play=el('play'),buttons=[...el('routes').children];
  const routes=[60,-300,420];
  let step=0,route=0,frame,running=false,start;
  const format=n=>(n<0?'−':'')+Math.abs(n)+'°';
  // SVG y increases downwards. Split long arcs so a complete turn stays visible.
  function arc(id,r,from,delta,color){
    const path=el(id),sign=Math.sign(delta);
    const xy=a=>[r*Math.cos(a*Math.PI/180),-r*Math.sin(a*Math.PI/180)].join(' ');
    let d='M'+xy(from);
    for(let n=Math.abs(delta);n>0;n-=120){
      from+=sign*Math.min(n,120);
      d+='A'+r+' '+r+' 0 0 '+(sign<0?1:0)+' '+xy(from);
    }
    path.setAttribute('d',d);
    path.setAttribute('stroke',color);
    path.setAttribute('marker-end',Math.abs(delta)>9?'url(#rb6-arrow)':'none');
  }
  function draw(t){
    slider.value=Math.round(1000*t);
    const delta=step===0?30:Math.round(t*routes[route]);
    const angle=step===0?30:30+delta;
    const color=delta<0?'#ff9c78':'#83e8db';
    el('pointer').setAttribute('transform','rotate('+(-angle)+')');
    arc('lap',211,step===0?0:30,Math.min(delta,360),color);
    arc('path',174,30,Math.max(delta-360,0),'#ffdc88');
    el('value').textContent=step===2?'':'θ = '+format(angle);
    el('readout').textContent='θ = '+format(angle)+'　 Δθ = '+(delta>0?'+':'')+format(delta);
    play.textContent=running?'暂停':t===1?'重放':'播放';
  }
  function stop(){cancelAnimationFrame(frame);running=false;draw(+slider.value/1000);}
  function duration(){return 1300+Math.abs(routes[route])*13;}
  function tick(now){
    const t=Math.min(1,Math.max(0,(now-start)/duration()));
    if(t===1)running=false;
    draw(t);
    if(running)frame=requestAnimationFrame(tick);
  }
  function run(){
    if(+slider.value===1000)draw(0);
    start=performance.now()-duration()*slider.value/1000;
    running=true;
    frame=requestAnimationFrame(tick);
  }
  function select(n){
    stop();route=n;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    draw(1);
  }
  buttons.forEach((b,i)=>b.onclick=()=>{select(i);run();});
  play.onclick=()=>running?stop():run();
  slider.oninput=stop;
  el('reset').onclick=()=>{stop();draw(0);};
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.rb6-cues .visible').length;
    page.dataset.step=step;
    select(0);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
