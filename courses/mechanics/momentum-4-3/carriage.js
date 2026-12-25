export function bindCarriage(deck){
  const root=document.getElementById('keep-4-3-04');
  const get=id=>root.querySelector('#cg-'+id);
  const time=get('time'),play=get('play'),choices=root.querySelectorAll('[data-mass]');
  const L=300, pivot=390, halfPi=Math.PI/2, N=1200;
  let ratio,step,frame=0,elapsed=[];
  // Angle fallen from horizontal is a = pi/2 * u². The substitution removes
  // the release singularity in dt/da from energy and horizontal momentum.
  const angle=u=>halfPi*u*u;
  function select(mass){
    ratio=1/(1+mass);
    for(const b of choices)b.setAttribute('aria-pressed',Number(b.dataset.mass)===mass);
    elapsed=[0];
    for(let i=1;i<=N;i++){
      const u=(i-.5)/N,s=Math.sin(angle(u));
      elapsed.push(elapsed[i-1]+Math.PI*u*Math.sqrt((1-ratio*s*s)/(2*s))/N);
    }
    const width=L*(1-ratio);
    get('trace').setAttribute('d','M'+(pivot+width)+' 76 a'+width+' 300 0 0 1 '+(-width)+' 300');
  }
  function draw(n){
    time.value=n;
    const t=elapsed[N]*n/240;
    const i=Math.max(1,elapsed.findIndex(v=>v>=t));
    const u=(i-1+(t-elapsed[i-1])/(elapsed[i]-elapsed[i-1]))/N;
    const a=angle(u),dx=L*Math.cos(a),X=pivot-ratio*dx,x=X+dx,y=76+L*Math.sin(a);
    get('cart').setAttribute('transform','translate('+X+' 0)');
    get('pin').setAttribute('cx',X);
    get('ball').setAttribute('transform','translate('+x+' '+y+')');
    get('string').setAttribute('d','M'+X+' 76L'+x+' '+y);
    get('length').setAttribute('x',(X+x)/2+40*Math.sin(a));
    get('length').setAttribute('y',(76+y)/2-23*Math.cos(a));
    get('dx').value=(ratio*(1-Math.cos(a))).toFixed(3)+' L';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='播放';
  }
  play.onclick=()=>{
    if(frame)return stop();
    const start=performance.now(),offset=Number(time.value)%240;
    play.textContent='暂停';
    function tick(now){
      const n=Math.min(240,offset+Math.round(Math.max(0,now-start)*240/(2500*elapsed[N])));
      draw(n);
      if(n===240)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  for(const b of choices)b.onclick=()=>{stop();select(+b.dataset.mass);draw(0)};
  time.oninput=()=>{stop();draw(+time.value)};
  time.onchange=()=>time.blur();
  get('home').onclick=()=>{stop();draw(0)};
  get('end').onclick=()=>{stop();draw(240)};
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    for(const group of root.querySelectorAll('.cg-copy,.cg-foot')){
      [...group.children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    }
    get('arrows').style.display=step===2||step===3?'':'none';
    get('trace').style.display=step===0?'none':'';
    select(3);draw([0,179,240,240,0][step]);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
