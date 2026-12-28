// u=t/T, T=3 s, initial angular speed π rad/s. Energy and speed are normalized.
export function braking(u){
  const a=(1-u)**2,b=1-u*u;
  return [
    {moment:1-u,w:a,angle:180*(1-(1-u)**3),energy:a*a},
    {moment:u,w:b,angle:180*(3*u-u**3),energy:b*b}
  ];
}
export function bindBrake(deck){
  const page=document.getElementById('rb-5-4-26'),get=k=>page.querySelector('#br-'+k);
  const clock=get('time'),play=get('play');
  const attr=(k,key,v)=>get(k).setAttribute(key,v);
  let step=0,frame=0;
  get('spokes').innerHTML=Array.from({length:12},(_,i)=>'<path d="M-6-80L-1-35H16L6-80Z" fill="#ecdcb7" transform="rotate('+30*i+')"/>').join('');
  const prop=()=>step<2?'moment':step===4?'energy':'w';
  function curve(j){
    const points=[];
    for(let i=0;i<=120;i++){
      const value=braking(i/120)[j][prop()];
      points.push((582*i/120).toFixed(2)+' '+(168*(1-value)).toFixed(2));
    }
    return 'M'+points.join('L');
  }
  function graph(){
    const a=curve(0),b=curve(1);
    attr('ca','d',a);attr('cb','d',b);
    get('y').textContent=step<2?'M₀':step===4?'E₀':'ω₀';
    get('shade').innerHTML=step===1||step===3?
      '<path d="'+b+'V168H0Z" fill="#007474" opacity=".25"/><path d="'+a+'V168H0Z" fill="url(#br-hatch)" opacity=".75"/>':'';
    get('pointer').style.display=step<2?'none':'';
  }
  function draw(){
    const t=clock.value/1000,u=t/3;
    const val=braking(u);
    attr('pointer','transform','translate('+u*582+' 0)');
    if(step===3)attr('shade','clip-path','inset(0 '+(1-u)*582+'px 0 0) fill-box');
    for(const [j,k] of ['a','b'].entries()){
      const {angle,energy}=val[j],rad=angle*Math.PI/180;
      attr(k,'transform','rotate('+(-angle)+')');
      attr('d'+k,'cy',168*(1-val[j][prop()]));
      const arc='M0 -146A146 146 0 '+(angle>180?1:0)+' 0 '+(-146*Math.sin(rad))+' '+(-146*Math.cos(rad));
      attr('path-'+k,'d',angle===360?'M0 -146A146 146 0 1 0 0 146A146 146 0 1 0 0 -146':angle?arc:'');
      get('name-'+k).textContent=(j?'乙':'甲')+'　'+(step<2?(j?'先轻后重':'先重后轻'):step===4?'动能 '+Number((100*energy).toFixed(1))+'%':Number(angle.toFixed(1))+'°');
    }
    get('read').value=t.toFixed(2)+' s';
    play.textContent=frame?'暂停':t===3?'重放':t?'继续':'播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function run(){
    stop();if(clock.value==='3000')clock.value=0;
    const start=performance.now()-Number(clock.value);
    function tick(now){
      clock.value=now-start;frame=clock.value==='3000'?0:requestAnimationFrame(tick);draw();
    }
    frame=requestAnimationFrame(tick);draw();
  }
  play.onclick=()=>{if(frame){stop();draw();}else run();};
  clock.oninput=()=>{stop();draw();};
  clock.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.br-cues .visible').length;
    page.dataset.step=step;clock.value=step<2?0:step===2?1500:3000;
    get('shade').removeAttribute('clip-path');graph();draw();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){stop();draw();}});
  sync();
}
