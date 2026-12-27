// Integrate the 1 m rod once. For length L in metres, time scales by √L.
function fallTable(){
  const dt=.0005,angles=[Math.PI/36];
  let a=angles[0],w=0;
  while(a<Math.PI/2){
    w+=7.35*Math.sin(a)*dt;
    a+=w*dt;
    w+=7.35*Math.sin(a)*dt;
    angles.push(a);
  }
  const n=angles.length-2;
  const duration=dt*(n+(Math.PI/2-angles[n])/(angles[n+1]-angles[n]));
  return {duration,angle(t){
    if(t>=duration)return 90;
    const i=Math.floor(t/dt);
    return (angles[i]+(angles[i+1]-angles[i])*(t/dt-i))*180/Math.PI;
  }};
}

export function bindRim(deck){
  const page=document.getElementById('rb-5-3-08'),el=id=>page.querySelector('#rim-'+id);
  const cut=el('cut'),range=el('time'),play=el('play'),table=fallTable();
  let frame=0;
  for(let i=0;i<120;i++){
    el('marks').insertAdjacentHTML('beforeend','<path transform="rotate('+3*i+')" d="M0 -298v'+(i%5?6:13)+'" stroke-width="2"/>');
  }
  function model(q){
    const r=280*q;
    el('hole').setAttribute('r',r);
    el('inner').setAttribute('d','M0 0V'+r+'m-10 0h20');
    el('r').setAttribute('y',Math.max(58,r/2+15));
    el('r').style.display=q?'':'none';
  }
  function compare(work){
    page.dataset.work=work;
    el('fixed-work').setAttribute('aria-pressed',work);
    el('fixed-speed').setAttribute('aria-pressed',!work);
    const q=cut.value/100,J=.5*(1+q*q),omega=work?Math.sqrt(50/J):10,E=work?25:50*J;
    model(q);
    el('percent').value=cut.value+'%';
    el('data').value='ω = '+omega.toFixed(2)+' rad/s　　 E = '+E.toFixed(2)+' J';
    el('meter').firstElementChild.style.width=2*E+'%';
  }
  el('fixed-speed').onclick=()=>compare(false);
  el('fixed-work').onclick=()=>compare(true);
  cut.oninput=()=>compare(page.dataset.work==='true');
  const rods=[[el('short'),1,'#8de1cf'],[el('long'),2,'#ffd181']];
  for(const [g,L,color] of rods){
    const r=L*198;
    g.innerHTML='<path d="M0 -'+r+'A'+r+' '+r+' 0 0 1 '+r+' 0H0Z" fill="'+color+'" fill-opacity=".07" stroke="'+color+'" stroke-dasharray="5 8"/>'+
      '<path stroke="'+color+'" stroke-width="14" d="M0 0V-'+r+'"/><circle r="13" fill="#0b2332" stroke="#fff2d9" stroke-width="4"/>'+
      '<text x="'+r/2+'" y="64" text-anchor="middle" fill="'+color+'">'+L+' m</text>'+
      '<text x="'+r/2+'" y="-31" text-anchor="middle" fill="'+color+'"></text>';
  }
  function draw(){
    const t=range.value/1000*table.duration*Math.SQRT2;
    for(const [g,L] of rods)g.children[1].setAttribute('transform','rotate('+table.angle(t/Math.sqrt(L))+')');
    page.dataset.landed=t>=table.duration;
    for(const [g,L] of rods){
      const end=table.duration*Math.sqrt(L);
      g.lastElementChild.textContent=t+1e-9>=end?end.toFixed(3)+' s':'';
    }
    el('clock').value='t = '+t.toFixed(3)+' s';
    play.textContent=frame?'暂停':range.value===range.max?'重放':range.value==='0'?'释放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function pause(){stop();draw();}
  play.onclick=()=>{
    if(frame)return pause();
    if(range.value===range.max)range.value=0;
    const scale=table.duration*Math.SQRT2*4,start=performance.now()-range.value*scale;
    function tick(t){
      range.value=(t-start)/scale;
      frame=range.value===range.max?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  el('reset').onclick=()=>{range.value=0;pause();};
  range.oninput=pause;
  for(const control of [cut,range])control.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.rim-cues .visible').length;
    page.dataset.step=step;
    if(step===1)model(.68);
    if(step===2){cut.value=80;compare(false);}
    if(step===3){range.value=0;draw();}
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)pause();});
  sync();
}
