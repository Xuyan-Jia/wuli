// dθ/dt = sqrt(3g/ℓ) sqrt(sin θ). Substitute θ = u² at the release point.
function trajectory(){
  const n=2048, du=Math.sqrt(Math.PI/2)/n, time=[0];
  for(let i=0;i<n;i++){
    const u=(i+.5)*du;
    time.push(time[i]+2*u*du/Math.sqrt(Math.sin(u*u)));
  }
  return fraction=>{
    const t=fraction*time[n];
    let a=0,b=n;
    while(b-a>1){
      const m=(a+b)>>1;
      if(time[m]<t)a=m;else b=m;
    }
    return ((a+(t-time[a])/(time[b]-time[a]))*du)**2;
  };
}

export function bindFall(deck){
  const page=document.getElementById('rb-5-3-05');
  const el=id=>page.querySelector('#fall-'+id);
  const at=trajectory(),range=el('time'),play=el('play');
  let frame=0;
  const tracks=[[233,'#8be4d1','C'],[466,'#ffd181','A']];
  for(let i=1;i<=12;i++){
    const a=at(i/12),x=Math.cos(a),y=Math.sin(a);
    let trace='<path stroke="#aadddf" stroke-opacity=".16" stroke-width="2" d="M0 0L'+466*x+' '+466*y+'"/>';
    for(const [r,color] of tracks){
      trace+='<circle cx="'+r*x+'" cy="'+r*y+'" r="6" fill="'+color+'"/>';
    }
    el('flashes').insertAdjacentHTML('beforeend',trace);
  }
  function draw(){
    const step=Number(page.dataset.step);
    const angle=[0,40*Math.PI/180,Math.PI/2,at(range.value/1000)][step];
    el('flashes').style.opacity=step===0?1:step===3 ? .36 : 0;
    el('arm').setAttribute('transform','rotate('+angle*180/Math.PI+')');
    let arrows='';
    for(const [r,color,name] of tracks){
      const dx=Math.cos(angle),dy=Math.sin(angle);
      const labelR=step===0?r:step===1?r+40:r-40;
      el(name).setAttribute('x',labelR*dx+50*dy-15);
      el(name).setAttribute('y',labelR*dy-50*dx+14);
      const length=210*r/466*Math.sqrt(dy),head=Math.min(23,length*.45);
      if(length>0)arrows+='<g transform="translate('+r+' 0)" fill="'+color+'"><path d="M0 0V'+(length-head*.7)+'" stroke="'+color+'" stroke-width="6"/><path d="M0 '+length+'l'+head/2+' '+(-head)+'h'+(-head)+'Z"/></g>';
    }
    el('vectors').innerHTML=arrows;
    play.textContent=frame?'暂停':range.value===range.max?'重放':'播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function pause(){stop();draw();}
  play.onclick=()=>{
    if(frame)return pause();
    if(range.value===range.max)range.value=0;
    const start=performance.now()-range.value*4;
    function tick(t){
      range.value=(t-start)/4;
      frame=range.value===range.max?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  el('reset').onclick=()=>{range.value=0;pause();};
  range.addEventListener('input',pause);
  range.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fall-cues .visible').length;
    range.value=1000;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)pause();});
  sync();
}
