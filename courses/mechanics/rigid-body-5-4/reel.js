// Prescribe a smooth increase in angular speed. Endpoints have zero radial speed.
export function motion(t){
  const u=t/4,q=1+3*u*u*(3-2*u);
  const r=1/Math.sqrt(q),w=1.6*q;
  const theta=.72+6.4*(u+3*u**3-1.5*u**4);
  return {r,w,theta,v:r*w,x:266*r*Math.cos(theta),y:-266*r*Math.sin(theta)};
}

export function bindReel(deck){
  const page=document.getElementById('rb-5-4-05'),el=id=>page.querySelector('#reel-'+id);
  const slider=el('time'),play=el('play');
  let frame=0,rings='';
  for(let i=1;i<=11;i++)rings+='<circle r="'+i*26.6+'" opacity=".13"/>';
  for(let i=0;i<180;i++)rings+='<path transform="rotate('+i*2+')" d="M302 0H'+(i%5?308:318)+'" stroke-width="2" opacity=".65"/>';
  el('rings').innerHTML=rings;
  function draw(){
    const t=slider.value/100,{r,v,theta}=motion(t),x=266*r;
    let prints='';
    const intro=Number(page.dataset.step)<2;
    for(let i=0;i<(intro?7:20);i++){
      const p=intro?{x:266*Math.cos(.72-(7-i)*.32),y:-266*Math.sin(.72-(7-i)*.32)}:motion(i/5);
      if(!intro&&i/5>=t)break;
      prints+='<circle cx="'+p.x+'" cy="'+p.y+'" r="14" fill="url(#reel-ball)" stroke="#bffdf4" opacity="'+(intro ? .18+.09*i : .46+.025*i)+'"/>';
    }
    if(!intro){
      let path='';
      for(let i=0;i<=Number(slider.value);i++){
        const q=motion(i/100);
        path+=(i?'L':'M')+q.x+' '+q.y;
      }
      prints='<path d="'+path+'" fill="none" stroke="#90eddb" stroke-width="3" opacity=".74"/>'+prints;
    }
    el('prints').innerHTML=prints;
    el('arm').setAttribute('transform','rotate('+(-theta*180/Math.PI)+')');
    el('thread').setAttribute('d','M0 0H'+x);
    el('force').setAttribute('d','M'+(x-20)+' 0h-'+(x*.53));
    el('puck').setAttribute('cx',x);
    el('o').setAttribute('x',Math.cos(theta)<0?19:-49);
    el('o').setAttribute('y',Math.sin(theta)<0?-17:48);
    el('r').value=r.toFixed(3)+' m';
    el('v').value=v.toFixed(3)+' m/s';
    el('l').value=(r*v).toFixed(2)+' kg·m²/s';
    el('t').value=t.toFixed(2)+' s';
    play.textContent=frame?'暂停':t===4?'重放':t?'继续':'播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function set(value){stop();slider.value=value;draw();}
  play.onclick=()=>{
    if(frame)return set(slider.value);
    if(slider.value===slider.max)slider.value=0;
    const start=performance.now()-slider.value*10;
    function tick(now){
      slider.value=(now-start)/10;
      frame=slider.value===slider.max?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  el('reset').onclick=()=>set(0);
  slider.oninput=()=>set(slider.value);
  slider.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.reel-cues .visible').length;
    page.dataset.step=step;
    set(step<2?0:400);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)set(slider.value);});
  sync();
}
