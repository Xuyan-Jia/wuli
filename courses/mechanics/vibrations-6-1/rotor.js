const tau=2*Math.PI,point=(angle,r)=>[351+r*Math.cos(angle),278-r*Math.sin(angle)];
// The signed horizontal projection and the graph ordinate have identical scale.
export function rotorAt(t,phi){
  const angle=tau*t+phi,[mx,my]=point(angle,210);
  return {angle,mx,my,gx:90+620*t,gy:278-(mx-351),value:Math.cos(angle)};
}
export function mountRotor(deck){
  const s=document.getElementById('mv-6-1-21'),el=id=>s.querySelector('#rv21-'+id);
  const attr=(id,key,val)=>el(id).setAttribute(key,val);
  const path=(id,d)=>attr(id,'d',d);
  const play=el('play'),clock=el('clock');
  let phi=Math.PI/3,frame=0,trace=[];
  let ticks='';
  for(let i=0;i<120;i++){
    const a=tau*i/120;
    ticks+='M'+point(a,216)+'L'+point(a,i%10?222:235);
  }
  path('ticks',ticks);
  path('initial','M351 278L'+point(Math.PI/3,210));
  function draw(n){
    clock.value=n;
    const t=n/1200,{angle,mx,my,gx,gy,value}=rotorAt(t,phi);
    if(s.dataset.beat==='3'&&el('prompt').dataset.state!==String(n===0)+phi){el('prompt').dataset.state=String(n===0)+phi;el('prompt').textContent=n===0?'同从 x = A/2 出发，往哪边走？':(phi>0?'初速度为负，先向左。':'初速度为正，先向右。');}
    attr('origin','x',my>278&&Math.abs(mx-351)<138?(mx>351?315:387):351);
    attr('hand','transform','translate(351 278) rotate('+(180-angle*360/tau)+')');
    attr('M','cx',mx);attr('M','cy',my);attr('P','cx',mx);
    attr('ml','x',mx+(mx>351?-67:-54));attr('ml','y',my+(mx>351?9:-20));
    attr('pl','x',mx-12);
    path('angle','M409 278A58 58 0 0 0 '+point(angle,58));
    path('guide','M'+mx+' '+my+'V278');
    path('span','M351 278H'+mx);
    attr('dot','cx',gx);attr('dot','cy',gy);
    path('height','M'+gx+' 278V'+gy);
    path('timebar','M'+gx+' 68V488');
    path('trace',trace.slice(0,Math.ceil(n/3)).join('')+(n?'L':'M')+gx+' '+gy);
    el('time').textContent='t / T = '+t.toFixed(3);
    el('value').textContent='x / A = '+(Math.abs(value)<.0005?0:value).toFixed(3).replace('-','−');
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===0||+clock.value===1200?'播放':'继续';
  }
  function select(sign,n=0){
    phi=sign*Math.PI/3;
    attr('pos','aria-pressed',String(sign>0));attr('neg','aria-pressed',String(sign<0));
    trace=Array.from({length:401},(_,i)=>{
      const {gx,gy}=rotorAt(i/400,phi);
      return (i?'L':'M')+gx+' '+gy.toFixed(3);
    });
    path('ref',trace.join(''));draw(n);stop();
  }
  el('pos').onclick=()=>select(1);el('neg').onclick=()=>select(-1);
  el('reset').onclick=()=>{draw(0);stop()};
  clock.oninput=()=>{draw(+clock.value);stop()};
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===1200)draw(0);
    const start=performance.now()-8000*clock.value/1200;
    function tick(now){
      const n=Math.min(1200,Math.max(0,Math.round((now-start)*.15)));
      draw(n);if(n===1200)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;select(1,[0,300,500,0][step]);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
