const tau=2*Math.PI;
export function pen(t,sign){
  const a=t*tau,b=a+sign*Math.PI/3;
  return {x:300*Math.sin(b),y:210*Math.sin(a),dx:300*Math.cos(b),dy:210*Math.cos(a)};
}
function arrow(t,sign){
  const {x,y,dx,dy}=pen(t,sign),r=Math.hypot(dx,dy);
  const p=(a,b)=>[x+(a*dx+b*dy)/r,-y+(-a*dy+b*dx)/r];
  return 'M'+[p(15,0),p(-13,11),p(-8,0),p(-13,-11)].join('L')+'Z';
}
export function mountPlotter(deck){
  const s=document.getElementById('mv-6-2-07');
  const get=id=>s.querySelector('#xy-'+id);
  const play=get('play'),clock=get('clock'),choices=s.querySelectorAll('[data-angle]');
  let frame=0,sign=1,trace=[];
  function draw(n){
    clock.value=n;get('time').value=(n/1000).toFixed(3)+' T';
    const {x,y}=pen(n/1000,sign);
    const shift=(id,u,v)=>get(id).setAttribute('transform','translate('+u+' '+v+')');
    shift('pen',x,-y);shift('top',x,-273);shift('side',-394,-y);
    get('vline').setAttribute('d','M'+x+' -252V'+(-y));
    get('hline').setAttribute('d','M-372 '+(-y)+'H'+x);
    const d=trace.slice(0,n+1).join('');
    get('track').setAttribute('d',d);get('shadow').setAttribute('d',d);
    const t=sign===1 ? .375 : .125;
    get('arrows').setAttribute('d',[t,t+.5].filter(f=>1000*f+20<n).map(f=>arrow(f,sign)).join(''));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===1000?'重绘':+clock.value?'继续':'绘制';
  }
  function select(direction){
    sign=direction;
    trace=Array.from({length:1001},(_,i)=>{
      const {x,y}=pen(i/1000,sign);
      return (i?'L':'M')+x.toFixed(3)+' '+(-y).toFixed(3);
    });
    for(const b of choices)b.setAttribute('aria-pressed',String(+b.dataset.angle===sign));
    get('direction').textContent=sign>0?'从原点右侧出发，逆时针绕行。':'从原点左侧出发，顺时针绕行。';
    draw(+s.dataset.beat===0?0:1000);stop();
  }
  for(const b of choices)b.onclick=()=>select(+b.dataset.angle);
  get('reset').onclick=()=>{draw(0);stop()};
  clock.oninput=()=>{draw(+clock.value);stop()};
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===1000)draw(0);
    const start=performance.now()-6*clock.value;
    function tick(now){
      const n=Math.max(0,Math.min(1000,Math.round((now-start)/6)));
      draw(n);
      if(n===1000)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    s.dataset.beat=s.querySelectorAll('.fragment.visible').length;select(1);
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
