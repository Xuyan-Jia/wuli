const rad=Math.PI/180, tau=2*Math.PI;

// T/T0 from the complete elliptic integral via the arithmetic-geometric mean.
export function periodRatio(deg){
  let a=1,b=Math.cos(deg*rad/2);
  for(let i=0;i<6;i++) [a,b]=[(a+b)/2,Math.sqrt(a*b)];
  return 1/a;
}

// RK4 in dimensionless time ω₀t. One stored sample per 0.001 T₀.
export function trajectory(deg){
  const h=tau/1000, out=new Float64Array(3001);
  let x=deg*rad,v=0;
  out[0]=x;
  for(let i=1;i<out.length;i++){
    const a=-Math.sin(x);
    const v2=v+h*a/2,a2=-Math.sin(x+h*v/2);
    const v3=v+h*a2/2,a3=-Math.sin(x+h*v2/2);
    const v4=v+h*a3,a4=-Math.sin(x+h*v3);
    x+=h*(v+2*v2+2*v3+v4)/6;
    v+=h*(a+2*a2+2*a3+a4)/6;
    out[i]=x;
  }
  return out;
}
export function mountPendulum(deck){
  const s=document.getElementById('mv-6-1-18'), el=id=>s.querySelector('#pd-'+id);
  const clock=el('clock'),play=el('play'),point=(a,r=390)=>[425+r*Math.sin(a),66+r*Math.cos(a)];
  let track,deg,frame=0,step=0;
  const arc=(a,b,r)=>'M'+point(a,r)+'A'+r+' '+r+' 0 0 0 '+point(b,r);
  let ticks=arc(-60*rad,60*rad,434);
  for(let d=-60;d<=60;d++){
    ticks+='M'+point(d*rad,434)+'L'+point(d*rad,d%10===0?457:d%5===0?449:440);
    if(d%30===0){
      const label=document.createElementNS('http://www.w3.org/2000/svg','text');
      const [x,y]=Math.abs(d)===60?[425+Math.sign(d)*350,206]:point(d*rad,478);
      label.setAttribute('x',x);label.setAttribute('y',y+12);
      label.textContent=(d<0?'−':'')+Math.abs(d)+'°';
      el('degrees').append(label);
    }
  }
  el('scale').setAttribute('d',ticks);
  const release=point(35*rad);
  el('pull').setAttribute('transform','translate('+release+') rotate(-35)');
  el('weight').setAttribute('transform','translate('+release+')');
  function draw(n){
    clock.value=n;
    const angle=track[n],linear=deg*rad*Math.cos(tau*n/1000);
    const exact=point(angle),approx=point(linear);
    el('ball').setAttribute('cx',exact[0]);el('ball').setAttribute('cy',exact[1]);
    el('ring').setAttribute('cx',approx[0]);el('ring').setAttribute('cy',approx[1]);
    el('string').setAttribute('d','M425 66L'+exact);
    el('shadow').setAttribute('d','M425 66L'+approx);
    el('sector').setAttribute('d',step<2?arc(0,angle,118)+'L425 66Z':'');
    el('time').textContent='t / T₀ = '+(n/1000).toFixed(3);
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===0||+clock.value===3000?'释放':'继续';
  }
  function setup(value,n){
    deg=value;track=trajectory(deg);
    el('arc').setAttribute('d',arc(-deg*rad,deg*rad,390));
    el('five').setAttribute('aria-pressed',String(deg===5));
    el('sixty').setAttribute('aria-pressed',String(deg===60));
    el('diff').textContent='金球周期比 T₀ 长 '+((periodRatio(deg)-1)*100).toFixed(3)+'%。';
    el('conclusion').textContent=deg===5?'摆角小时，两者几乎同步。':'摆角增大，周期也随之变长。';
    draw(n);pause();
  }
  el('five').onclick=()=>setup(5,+clock.value);
  el('sixty').onclick=()=>setup(60,+clock.value);
  el('reset').onclick=()=>{draw(0);pause()};
  clock.oninput=()=>{draw(+clock.value);pause()};
  play.onclick=()=>{
    if(frame)return pause();
    if(+clock.value===3000)draw(0);
    const start=performance.now()-4*clock.value;
    function tick(now){
      const n=Math.max(0,Math.min(3000,Math.round((now-start)/4)));
      draw(n);
      if(n===3000)pause();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    pause();if(deck.getCurrentSlide()!==s)return;
    step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;setup([35,5,5,60][step],step===3?2250:0);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
