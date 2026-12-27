const tau=2*Math.PI;
export const target=10015; // hundredths of a hertz
export function sample(t,u,fx,fy,phi=0){
  const y=tau*(fy*t+u);
  return [270*Math.sin(y+phi+tau*(fx-fy)*(t+u/fy)),-207*Math.sin(y)];
}
export function extrema(){
  const p=Math.PI/8;
  return [
    ...[0,1,2].map(i=>sample(0,(.25+i-p/tau)*2/3,150,100,p)),
    ...[0,1].map(i=>sample(0,.25+i,150,100,p))
  ];
}
export function mountDrift(deck){
  const s=document.getElementById('mv-6-2-10'),el=id=>s.querySelector('#df-'+id);
  const run=el('run'),clock=el('clock'),gaps=s.querySelectorAll('[data-gap]'),times=s.querySelectorAll('[data-sec]');
  let beat,frame=0,ref,gap;
  let ticks='';
  for(let i=-29;i<=29;i++){
    const a=i*11.6,b=i%5?4:9;
    ticks+='M'+a+' '+(-b)+'v'+2*b;
    if(Math.abs(i)<20)ticks+='M'+(-b)+' '+a+'h'+2*b;
  }
  el('ticks').setAttribute('d',ticks);
  el('count').innerHTML='<path d="M-303 -207H300M270 -228V225" stroke-dasharray="7 7"/>'+
    extrema().map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="10" stroke="#102a2d"/>').join('');
  function draw(i){
    const t=i/100,fx=beat===3?150:beat===2?ref/100:100+gap/100;
    const fy=beat===2?target/100:100;
    const phi=[0,0,Math.PI/3,Math.PI/8][beat];
    let path='';
    for(let j=0;j<=600;j++){
      const [x,y]=sample(t,j/600*(beat===3?2:1),fx,fy,phi);
      path+=(j?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);
    }
    for(const id of ['glow','line'])el(id).setAttribute('d',path);
    clock.value=i;el('time').value=t.toFixed(2)+' s';
    el('phase').value='当前相位差　'+(2*gap*t/100).toFixed(3)+' π';
    times.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.sec===t)));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    run.textContent=+clock.value===800?'重播':+clock.value?'继续':'播放';
  }
  function seek(i){draw(i);stop()}
  function play(){
    if(frame)return stop();
    if(+clock.value===800)draw(0);
    const start=performance.now()-10*clock.value;
    function tick(now){
      const i=Math.min(800,Math.max(0,Math.round((now-start)/10)));
      draw(i);
      if(i===800)stop();else frame=requestAnimationFrame(tick);
    }
    run.textContent='暂停';frame=requestAnimationFrame(tick);
  }
  function setGap(g){
    gap=g;
    gaps.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.gap===g)));
    el('period').value=' = '+100/gap+' s';
    seek(50);
  }
  function tune(n){
    ref=n;el('freq').value=(ref/100).toFixed(2)+' Hz';
    el('up').disabled=n>=10025;el('down').disabled=n<=9975;
    el('feedback').textContent='';
    seek(0);
  }
  el('judge').onclick=()=>{
    el('feedback').textContent=ref===target?'相位差恒定。待测频率为 100.15 Hz。':'相位差仍在变化。再试一个读数。';
  };
  el('down').onclick=()=>{tune(ref-5);play()};
  el('up').onclick=()=>{tune(ref+5);play()};
  times.forEach(b=>b.onclick=()=>seek(100*b.dataset.sec));
  gaps.forEach(b=>b.onclick=()=>setGap(+b.dataset.gap));
  clock.oninput=()=>seek(+clock.value);el('zero').onclick=()=>seek(0);run.onclick=play;
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    beat=s.querySelectorAll('.fragment.visible').length;s.dataset.beat=beat;
    el('count').style.display=beat===3?'':'none';
    gap=25;
    if(beat===2)tune(10000);
    else if(beat===1){setGap(25);seek(100)}
    else seek(beat===3?0:50);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
