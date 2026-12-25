const rad=Math.PI/180;
const polar=(r,a)=>[r*Math.cos(a*rad),-r*Math.sin(a*rad)];
const add=([x,y],[u,v])=>[x+u,y+v];
const O=[0,0];
export function geometry(t,choice){
  const u=polar(choice?213:220,360*t+(choice?0:-20));
  const v=polar(choice?213:166,360*t+(choice||100));
  const w=choice===180?O:add(u,v);
  return {u,v,w};
}
function arrow(a,b){
  const dx=b[0]-a[0],dy=b[1]-a[1],r=Math.hypot(dx,dy);
  if(r<.01)return '';
  const h=Math.min(24,r*.45),s=Math.min(4,r*.12);
  const p=(x,y)=>add(a,[(dx*x-dy*y)/r,(dy*x+dx*y)/r]);
  return 'M'+[p(0,s),p(r-h,s),p(r-h,2.7*s),b,p(r-h,-2.7*s),p(r-h,-s),p(0,-s)].join('L')+'Z';
}
export function mountLoom(deck){
  const s=document.getElementById('mv-6-2-02');
  const el=id=>s.querySelector('#lm-'+id);
  const path=(id,d)=>el(id).setAttribute('d',d);
  const play=el('play'),clock=el('time');
  let beat=0,choice=0,frame=0;
  path('ticks',Array.from({length:72},(_,i)=>'M'+polar(245,i*5)+'L'+polar(i%6?239:229,i*5)).join(''));
  const threads=Array.from({length:36},(_,i)=>{
    const n=document.createElementNS('http://www.w3.org/2000/svg','path');
    n.setAttribute('stroke',i%2?'#ff9888':'#62ead7');
    n.setAttribute('opacity','.52');n.setAttribute('fill','none');n.setAttribute('stroke-width','1.6');
    el('weave').append(n);return n;
  });
  function draw(ms){
    clock.value=ms;el('out').value=(ms/1000).toFixed(3)+' T';
    const {u,v,w}=geometry(ms/1000,choice);
    path('legs','M'+w[0]+' 0V'+w[1]+'H0');
    path('u',arrow(O,u));path('v',arrow(O,v));path('w',beat?arrow(O,w):'');
    path('ghost',beat&&choice!==180?'M'+u+'L'+w+'L'+v:'');
    threads.forEach((n,i)=>{
      const t=(i+1)/37,a=u.map(k=>k*t),b=v.map(k=>k*(1-t));
      n.setAttribute('d',beat&&choice!==180?'M'+a+'L'+b+'M'+add(a,v)+'L'+add(b,u):'');
    });
    const angle=beat===2?choice:beat===3&&choice===120?60:0;
    path('angle',angle?'M0 0H75A75 75 0 0 0 '+polar(75,angle)+'Z':'');
    const x=u[0],z=w[0];
    path('guides','M0 0V330M'+u+'V295M'+w+'V330');
    path('x1',arrow([0,260],[x,260]));
    path('x2',arrow([x,295],[z,295]));
    path('x',arrow([0,330],[z,330]));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===1000?'重播':'播放';
  }
  function choose(deg){
    choice=deg;
    el('components').style.display=beat===3&&choice===120?'':'none';
    for(const d of [120,180])el(d).setAttribute('aria-pressed',String(d===deg));
    el('special').textContent=deg===120?'cos 120° = −½，合振幅恰好为 a。':'cos 180° = −1，两根矢量正好抵消。';
    el('phase').textContent=deg===120?'由两个分量判定象限，本图初相为 60°。':'合矢量为零，初相没有定义。';
    draw(0);stop();
  }
  for(const d of [120,180])el(d).onclick=()=>choose(d);
  clock.oninput=()=>{draw(+clock.value);stop()};
  el('reset').onclick=()=>choose(0);
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===1000)draw(0);
    const start=performance.now()-8*clock.value;
    function tick(now){
      const ms=Math.max(0,Math.min(1000,Math.round((now-start)/8)));
      draw(ms);
      if(ms===1000)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;
    choose(beat>=2?120:0);
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
