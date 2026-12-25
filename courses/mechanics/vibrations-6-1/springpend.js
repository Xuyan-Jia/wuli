// SI units, linearized motion. Energy fractions use the quadratic approximation.
export function oscillator(a,t,{m=1,l=1,g=9.8,k=9.8}={}){
  const stiffness=m*g*l+2*k*a*a;
  const omega=Math.sqrt(stiffness/(m*l*l)),phase=omega*t;
  const c=Math.cos(phase),theta=c*Math.PI/36;
  return {omega,theta,ke:Math.sin(phase)**2,gr:m*g*l*c*c/stiffness,el:2*k*a*a*c*c/stiffness};
}

function spring(x,y,u,v){
  const length=Math.hypot(u-x,v-y),cos=(u-x)/length,sin=(v-y)/length;
  const line=(along,across)=>'L'+(x+along*cos-across*sin)+' '+(y+along*sin+across*cos);
  let d='M'+x+' '+y+line(22,0);
  for(let i=0;i<16;i++)d+=line(22+(i+.5)*(length-44)/16,i%2?19:-19);
  return d+line(length-22,0)+line(length,0);
}
export function mountSpringPend(deck){
  const s=document.getElementById('mv-6-1-20'),el=id=>s.querySelector('#ep20-'+id);
  const play=el('play'),clock=el('time'),position=el('position');
  const attr=(id,key,val)=>el(id).setAttribute(key,val);
  let frame=0;
  function draw(t){
    const a=position.value/100,{theta,omega,ke,gr,el:elastic}=oscillator(a,t);
    const dx=390*Math.sin(theta),dy=390*Math.cos(theta);
    const x=415+a*dx,y=34+a*dy,base=34+390*a;
    attr('anchor','transform','translate(0 '+base+')');
    attr('guide','d','M693 '+base+'H753');
    attr('dim','d','M87 34V424M75 34H99M75 424H99M744 34V'+base+'M732 34H756M732 '+base+'H756');
    attr('a','y',34+195*a+12);
    for(const id of ['k1','k2'])attr(id,'y',base-36);
    attr('rod','d','M415 34L'+(415+dx)+' '+(34+dy));
    attr('coils','d',spring(137,base,x,y)+spring(x,y,693,base));
    attr('joint','cx',x);attr('joint','cy',y);
    attr('bob','cx',415+dx);attr('bob','cy',34+dy);
    attr('mass','x',470+dx);attr('mass','y',49+dy);
    for(const [id,f] of [['ke',ke],['gr',gr],['el',elastic]])el(id).style.width=100*f+'%';
    clock.value=Math.round(t*1000);
    el('read').textContent=t.toFixed(2)+' s';
    el('ratio').textContent='a = '+a.toFixed(2)+' ℓ';
    el('result').textContent='ν = '+(omega/(2*Math.PI)).toFixed(3)+' Hz　　 T = '+(2*Math.PI/omega).toFixed(3)+' s';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===0||+clock.value===6000?'释放':'继续';
  }
  function reset(){draw(0);stop()}
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===6000)reset();
    const start=performance.now()-clock.value;
    function tick(now){
      const ms=Math.max(0,Math.min(6000,Math.round(now-start)));
      draw(ms/1000);if(ms===6000)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  clock.oninput=()=>{draw(clock.value/1000);stop()};
  position.oninput=reset;el('reset').onclick=reset;
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;position.value=50;
    draw(step===1?Math.PI/(2*oscillator(.5,0).omega):0);stop();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
