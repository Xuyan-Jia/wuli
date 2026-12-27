import {orbit} from './orbit.js';

// The interval is at most T/4. An unwrapped eccentric anomaly
// keeps the swept area continuous when the interval crosses perihelion.
export function sector(t,span){
  const a=orbit(t),b=orbit(t+span);
  const anomaly=q=>Math.atan2((330-q.y)/256,(q.x-420)/320);
  const u=anomaly(a),v=anomaly(b);
  const delta=(v-u+2*Math.PI)%(2*Math.PI);
  const fraction=(delta-.6*(Math.sin(v)-Math.sin(u)))/(2*Math.PI);
  return {a,b,fraction,delta};
}

export function bindSail(deck){
  const page=document.getElementById('rb-5-4-04'),el=id=>page.querySelector('#sail-'+id);
  const start=el('start'),span=el('span'),play=el('play');
  let frame=0,seed=544;
  function random(){seed=seed*16807%2147483647;return seed/2147483647;}
  let sky='',ticks='';
  for(let i=0;i<230;i++)sky+='<circle cx="'+random()*850+'" cy="'+random()*655+'" r="'+(.5+random()*1.4)+'" opacity="'+(.12+.55*random())+'"/>';
  for(let i=0;i<180;i++){
    const u=i*Math.PI/90,c=Math.cos(u),s=Math.sin(u),h=i%5?6:15;
    ticks+='<path d="M'+(420+336*c)+' '+(330+272*s)+'l'+h*c+' '+h*s+'"/>';
  }
  el('sky').innerHTML=sky;el('ticks').innerHTML=ticks;
  function fan(t,dt,name,fill,color){
    const {a,b,fraction,delta}=sector(t,dt);
    el(name).value=name+' = '+(100*fraction).toFixed(1)+'%';
    const arc='M'+a.x+' '+a.y+'A320 256 0 '+Number(delta>Math.PI)+' 0 '+b.x+' '+b.y;
    let lines='';
    for(let i=1;i<14;i++){
      const q=orbit(t+dt*i/14);
      lines+='M612 330L'+q.x+' '+q.y;
    }
    return '<path d="'+arc+'L612 330Z" stroke="'+color+'" stroke-width="2" fill="url(#sail-'+fill+')"/>'+
      '<path d="'+lines+'" stroke="#fff6d8" stroke-width="1.5" opacity=".33"/>'+
      '<path d="'+arc+'" stroke="'+color+'" stroke-width="6" fill="none"/>'+
      '<circle cx="'+a.x+'" cy="'+a.y+'" r="7" stroke="'+color+'" stroke-width="3" fill="#09172a"/>'+
      '<circle cx="'+b.x+'" cy="'+b.y+'" r="11" fill="'+color+'" stroke="#fffbe9" stroke-width="3"/>';
  }
  function draw(){
    const t=start.value/800,dt=span.value/40;
    el('phase').value=t.toFixed(4)+' T';
    el('duration').value=dt.toFixed(4)+' T';
    el('fans').innerHTML=fan(t,dt,'A','amber','#ffd081')+fan(t+.5,dt,'B','teal','#90eddb');
    play.textContent=frame?'暂停':'播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放';}
  function reset(){stop();start.value=750;span.value=5;draw();}
  play.onclick=()=>{
    if(frame)return stop();
    const initial=Number(start.value),begin=performance.now();
    function tick(t){
      const f=Math.max(0,(t-begin)/18000);
      start.value=f>=1?initial:(initial+800*f)%800;
      frame=f>=1?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  el('reset').onclick=reset;
  for(const slider of [start,span]){
    slider.oninput=()=>{stop();draw();};
    slider.addEventListener('keydown',e=>e.stopPropagation());
  }
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.sail-cues .visible').length;
    page.dataset.step=step;
    if(step===0||step===3)reset();else el('fans').replaceChildren();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
