// Two 1 kg point masses, J0=1 kg m², Lz=3 kg m²/s.
export function rotor(r){
  const J=1+2*r*r,w=3/J;
  return {J,w,L:J*w,E:.5*J*w*w};
}
export function travel(from,to,t){
  const u=Math.min(1,t/2);
  return from+(to-from)*u*u*(3-2*u);
}
export function bindIris(deck){
  const page=document.getElementById('rb-5-4-11'),el=id=>page.querySelector('#ir-'+id);
  const play=el('play'),move=el('move'),slider=el('radius');
  let ticks='',lace='';
  for(let i=0;i<180;i++)ticks+='<path transform="rotate('+2*i+')" d="M286 0H'+(i%5?295:305)+'" stroke-width="'+(i%5?1.6:3)+'"/>';
  for(let i=0;i<24;i++)lace+='<ellipse cx="153" rx="110" ry="41" transform="rotate('+15*i+')"/>';
  el('ticks').innerHTML=ticks;el('filigree').innerHTML=lace;
  let r=1,angle=.43,frame=0,last=0,slide=null;
  function draw(){
    const {J,w,L}=rotor(r);
    el('turn').setAttribute('transform','rotate('+(-angle*180/Math.PI)+')');
    for(const [id,sign] of [['left',-1],['right',1]]){
      el(id).setAttribute('x',sign*221*r*Math.cos(angle));
      el(id).setAttribute('y',-sign*221*r*Math.sin(angle));
    }
    slider.value=Math.round(r*100);
    el('r').value=r.toFixed(2)+' m';
    el('j').value=J.toFixed(2)+' kg·m²';
    el('w').value=w.toFixed(2)+' rad/s';
    el('l').value=L.toFixed(2)+' kg·m²/s';
    play.textContent=frame?'暂停':'播放';
    move.textContent=(slide?slide.to===.5:r<=.5)?'展开':'收拢';
  }
  function tick(now){
    let dt=Math.max(0,(now-last)/1000);
    last=now;
    while(dt>0){
      const h=Math.min(.01,dt);
      if(slide){
        angle+=h*rotor(travel(slide.from,slide.to,slide.t+h/2)).w;
        slide.t+=h;
        r=travel(slide.from,slide.to,slide.t);
        if(slide.t>=2)slide=null;
      }else angle+=h*rotor(r).w;
      dt-=h;
    }
    frame=requestAnimationFrame(tick);draw();
  }
  function start(){if(!frame){last=performance.now();frame=requestAnimationFrame(tick);}draw();}
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function reset(){stop();slide=null;r=1;angle=.43;draw();}
  play.onclick=()=>{if(frame){stop();draw();}else start();};
  move.onclick=()=>{slide={from:r,to:move.textContent==='收拢' ? 0.5 : 1,t:0};start();};
  el('reset').onclick=reset;
  slider.oninput=()=>{slide=null;r=slider.value/100;draw();};
  slider.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.ir-cues .visible').length;
    page.dataset.step=step;
    slide=null;r=step===4 ? 0.5 : 1;angle=step===2?0:.43;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){stop();draw();}});
  sync();
}
