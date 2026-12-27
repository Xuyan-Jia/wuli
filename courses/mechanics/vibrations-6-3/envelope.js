export const natural=Math.hypot(Math.PI,.25);
export function signal(t,n=.25){
  const w=Math.sqrt(natural**2-n**2),limit=Math.exp(-n*t);
  const x=limit*Math.sin(w*t);
  return {x,limit,v:w*limit*Math.cos(w*t)-n*x,period:2*Math.PI/w};
}
const X=t=>104+165*t,Y=x=>210-152*x;
export function mountEnvelope(deck){
  const slide=document.getElementById('mv-6-3-03');
  const el=id=>slide.querySelector('#ev-'+id);
  const measure=el('measure'),clock=el('time'),play=el('play'),ratio=el('ratio');
  const choices=slide.querySelectorAll('[data-cross]');
  const gold='#ffd48e',mint='#84efd9';
  const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+c+'" stroke="#102739" stroke-width="3"/>';
  const line=(path,c,width=2)=>'<path d="'+path+'" stroke="'+c+'" stroke-width="'+width+'" fill="none"/>';
  const label=(x,y,text,c)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'">'+text+'</text>';
  let beat,frame=0;
  for(let i=0;i<=8;i++){
    el('ticks').innerHTML+=label(X(i),420,i,'#cee2e9');
    el('grid').setAttribute('d',(el('grid').getAttribute('d')||'')+'M'+X(i)+' 57V369');
  }
  function plot(n){
    const upper=[],lower=[],curve=[];
    for(let i=0;i<=800;i++){
      const t=i/100,{x,limit}=signal(t,n);
      const point=y=>X(t).toFixed(2)+' '+Y(y).toFixed(2);
      upper.push(point(limit));lower.push(point(-limit));curve.push(point(x));
    }
    const path=pts=>'M'+pts.join('L');
    for(const id of ['line','halo'])el(id).setAttribute('d',path(curve));
    const reference=beat===3?path(curve.map((_,i)=>X(i/100).toFixed(2)+' '+Y(Math.sin(natural*i/100)).toFixed(2))):'';
    el('bounds').setAttribute('d',beat===3?reference:beat?path(upper)+path(lower):'');
    el('area').setAttribute('d',beat===1||beat===2?path(upper.concat(lower.reverse()))+'Z':'');
  }
  function probe(i){
    const t=i/100,{x,limit}=signal(t);
    clock.value=i;
    el('at').textContent='观察时刻　'+t.toFixed(2)+' s';
    el('value').textContent='位移　'+(Math.abs(x)<.0005?0:x).toFixed(3).replace('-','−')+' A';
    el('limit').textContent='上界　'+limit.toFixed(3)+' A';
    measure.innerHTML=line('M'+X(t)+' 45V375','#b6cdd6')+
      dot(X(t),Y(limit),mint)+dot(X(t),Y(-limit),mint)+dot(X(t),Y(x),gold);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===800?'重播':+clock.value?'继续':'播放';
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===800)probe(0);
    const start=performance.now()-10*clock.value;
    function tick(now){
      const i=Math.max(0,Math.min(800,Math.round((now-start)/10)));
      probe(i);
      if(i===800)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  clock.oninput=()=>{probe(+clock.value);stop()};
  el('reset').onclick=()=>{probe(0);stop()};
  function bracket(t,title){
    const end=X(t);
    const center=(104+end)/2,gap=t===1?48:30;
    return line('M104 44V26H'+(center-gap)+'M'+(center+gap)+' 26H'+end+'V44',mint,3)+label(center,39,title,mint);
  }
  function cross(i){
    const full=i===2;
    for(const b of choices)b.setAttribute('aria-pressed',String(+b.dataset.cross===i));
    el('reply').textContent=full?'同向过零，恰好一周。':'反向过零，只过了半周。';
    el('speed').textContent=full?'速率剩约 61%，运动并不严格重复。':'出发时向上过零，此刻向下过零。';
    measure.innerHTML=bracket(i,full?'T′':'T′/2')+[0,i].map(t=>{
      const x=X(t),dir=Math.sign(signal(t).v);
      return line('M'+x+' 210v'+(-56*dir)+'m-10 '+(15*dir)+'l10 '+(-15*dir)+' 10 '+(15*dir),gold,6)+dot(x,210,gold);
    }).join('');
  }
  choices.forEach(b=>b.onclick=()=>cross(+b.dataset.cross));
  function adjust(){
    const r=ratio.value/100,n=r*natural,t=signal(0,n).period;
    plot(n);el('n').value=r.toFixed(2);
    el('period').textContent='T′ = '+t.toFixed(3)+' s　　 T = '+(2*Math.PI/natural).toFixed(3)+' s';
    measure.innerHTML=bracket(t,'T′')+line('M'+X(t)+' 44V210',mint)+dot(X(t),210,gold)+dot(X(0),210,gold);
  }
  ratio.oninput=adjust;
  function sync(){
    stop();if(deck.getCurrentSlide()!==slide)return;
    beat=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=beat;measure.innerHTML='';
    if(beat===3){ratio.value=30;adjust();return}
    plot(.25);
    if(beat===1){probe(400);stop()}
    if(beat===2)cross(2);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
