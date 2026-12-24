// f in periods, initial and theta in units of π, x and v in units of A and Aω.
export function phase(f,initial){
  const theta=initial+2*f,angle=Math.PI*theta;
  return {theta,x:Math.cos(angle),v:-Math.sin(angle)};
}
export function mountPhase(deck){
  const s=document.getElementById('mv-6-1-06'),el=id=>s.querySelector('#ph-'+id);
  const time=el('time'),run=el('run');
  for(let i=0;i<120;i++){
    const tick=document.createElementNS('http://www.w3.org/2000/svg','path');
    tick.setAttribute('d','M375 86v-'+(i%10?9:24));
    tick.setAttribute('transform','rotate('+i*3+' 375 350)');
    tick.setAttribute('stroke',i%10?'#7196ab':'#ffda92');
    tick.setAttribute('stroke-width',i%10?2:4);
    el('marks').append(tick);
  }
  let beat=0,f=0,frame=0;
  function draw(value){
    f=value;time.value=Math.round(400*f);
    const {x,v,theta}=phase(f,beat===3?1.5:0);
    const X=375+256*x,Y=350+256*v;
    const path=(id,d)=>el(id).setAttribute('d',d);
    path('sector',theta%2===0?'':'M375 350H631A256 256 0 '+(theta%2>1?1:0)+' 0 '+X+' '+Y+'Z');
    path('hand','M375 350L'+X+' '+Y);
    path('project','M'+X+' '+Y+'V638M'+X+' 692V728');
    el('star').setAttribute('transform','translate('+X+' '+Y+')');
    el('body').setAttribute('cx',X);
    const len=145*Math.abs(v);
    el('arrow').setAttribute('transform','translate('+X+' 728) scale('+Math.sign(v)+' 1)');
    path('arrow',len<18?'':'M0 -5H'+(len-18)+'V-14L'+len+' 0l-18 14V5H0Z');
    el('read').value='t / T = '+f.toFixed(3)+'      θ = '+theta.toFixed(3)+' π';
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;
    run.textContent=f===1?'重播':'播放';
  }
  function sync(){
    pause();if(deck.getCurrentSlide()!==s)return;
    beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;draw([.25,.25,.75,0][beat]);pause();
  }
  time.oninput=()=>{draw(+time.value/400);pause()};
  el('reset').onclick=sync;
  run.onclick=()=>{
    if(frame){pause();return}
    if(f===1)draw(0);
    const start=performance.now()-8000*f;
    function tick(now){
      draw(Math.min(1,Math.max(0,(now-start)/8000)));
      if(f===1)pause();else frame=requestAnimationFrame(tick);
    }
    run.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
