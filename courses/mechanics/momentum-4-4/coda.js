// Equal smooth discs. The normal component of the relative velocity
// reverses with restitution e. The tangential component is unchanged.
function position(t,e){
  const d=14*(1+e)*Math.max(0,t);
  return {a:[419+56*t-d,357+d],b:[493+d,283-d]};
}
export function bindCoda(deck){
  const root=document.getElementById('mass-4-4-12');
  const get=id=>root.querySelector('#cd-'+id),time=get('time'),play=get('play');
  const move=(id,x,y)=>get(id).setAttribute('transform','translate('+x+' '+y+')');
  const samples=Array.from({length:13},(_,i)=>i-6);
  let frame=0,e=1;
  get('samples').innerHTML=samples.map(t=>'<circle cx="'+(456+28*t)+'" cy="320" r="5"/>').join('');
  function draw(n){
    time.value=n;
    const t=(n-300)/50,{a,b}=position(t,e);
    move('a',...a);
    move('b',...b);
    move('mid',(a[0]+b[0])/2,(a[1]+b[1])/2);
    const inset=25/Math.hypot(b[0]-a[0],b[1]-a[1]);
    for(const [i,key] of ['x','y'].entries()){
      get('link').setAttribute(key+'1',a[i]+inset*(b[i]-a[i]));
      get('link').setAttribute(key+'2',b[i]-inset*(b[i]-a[i]));
    }
    get('phase').textContent=t<0?'碰前':t>0?'碰后':'接触';
  }
  function scene(value,n){
    e=value;
    get('hard').setAttribute('aria-pressed',e===1);
    get('soft').setAttribute('aria-pressed',e<1);
    const end=position(6,e);
    get('white').setAttribute('d','M83 357H419L'+end.a);
    get('orange').setAttribute('d','M493 283L'+end.b);
    get('ghosts').innerHTML=samples.map(t=>{
      const p=position(t,e);
      return (t>0?['a','b']:['a']).map(key=>{
        const [x,y]=p[key],color=key==='a'?'#c5efff':'#ff9565';
        return '<circle cx="'+x+'" cy="'+y+'" r="52.326" stroke="'+color+'" opacity=".47"/>';
      }).join('');
    }).join('');
    draw(n);
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='播放';
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(+time.value===600)draw(0);
    const start=performance.now()-8*Number(time.value);
    function tick(now){
      const n=Math.min(600,Math.max(0,Math.round((now-start)/8)));
      draw(n);
      if(n===600)stop();
      else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';
    frame=requestAnimationFrame(tick);
  };
  for(const [id,v] of [['hard',1],['soft',.4]])get(id).onclick=()=>{stop();scene(v,+time.value)};
  time.oninput=()=>{stop();draw(+time.value)};
  time.onchange=()=>time.blur();
  get('reset').onclick=()=>{stop();draw(0)};
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',ev=>{if(ev.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    [...root.querySelector('.cd-copy').children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    scene(1,[600,300,300,500,600][step]);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
