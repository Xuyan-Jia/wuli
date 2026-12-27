// SI. m = 1 kg, k = 16 N/m, mu = 1 N s/m. Solve each interval analytically.
const w=Math.PI,b=.5,d=Math.sqrt(16-b*b);
const detuning=16-w*w,den=detuning**2+w*w;
function steady(t){
  const c=Math.cos(w*t),s=Math.sin(w*t);
  return {x:(detuning*c+w*s)/den,v:w*(w*c-detuning*s)/den};
}
function free(t,x0,v0){
  const s=Math.sin(d*t),c=Math.cos(d*t),e=Math.exp(-b*t);
  return {x:e*(x0*c+(v0+b*x0)*s/d),v:e*(v0*c-(16*x0+b*v0)*s/d)};
}
const initial=steady(0);
function driven(t){
  const a=steady(t),r=free(t,.08-initial.x,-initial.v);
  return {x:a.x+r.x,v:a.v+r.v};
}
const cut=driven(6);
export function record(t,mode){
  const off=mode==='cut'&&t>=6;
  const {x,v}=off?free(t-6,cut.x,cut.v):mode==='free'?free(t,.08,0):driven(t);
  const force=off||mode==='free'?0:Math.cos(w*t);
  return {x,v,force,a:force-16*x-v};
}
const X=t=>126+60*t,F=f=>318-50*f,Y=x=>478-360*x;
function coil(end){
  let path='M54 124H73V153';
  for(let i=0;i<=288;i++){
    const a=i*Math.PI/12;
    path+='L'+(73+(end-95)*i/288+6*Math.sin(a)).toFixed(2)+' '+(124+29*Math.cos(a)).toFixed(2);
  }
  return path+'V124H'+end;
}
function arrow(f){
  const length=Math.abs(f)*154;
  if(length<.1)return '';
  const h=Math.min(22,length*.52);
  return 'M0 -4H'+(length-h)+'V'+(-h*.65)+'L'+length+' 0L'+(length-h)+' '+h*.65+'V4H0Z';
}
const signed=v=>(Math.abs(v)<.005?0:v).toFixed(2).replace('-','−');
export function mountDriver(deck){
  const s=document.getElementById('mv-6-3-05'),el=id=>s.querySelector('#dr-'+id);
  const clock=el('time'),play=el('play');
  const modes=s.querySelectorAll('[data-mode]'),times=s.querySelectorAll('[data-ms]');
  let frame=0,mode;
  el('ticks').innerHTML=Array.from({length:7},(_,j)=>'<text x="'+X(j*2)+'" y="571">'+j*2+'</text>').join('')+'<text x="67" y="571">t/s</text>';
  function draw(i){
    const t=i/100,{force,x}=record(t,mode),center=428+1060*x;
    clock.value=i;el('at').value=t.toFixed(2)+' s';
    el('block').setAttribute('transform','translate('+center+' 0)');
    el('coil').setAttribute('d',coil(center-64));
    el('arrow').setAttribute('transform','translate(0 60) scale('+Math.sign(force)+' 1)');
    el('arrow').setAttribute('d',arrow(force));
    el('pos').textContent='x = '+signed(x*100)+' cm';
    el('force').textContent='F = '+signed(force)+' N';
    el('cursor').setAttribute('d','M'+X(t)+' 259V540');
    for(const [id,y] of [['fdot',F(force)],['xdot',Y(x)]]){
      el(id).setAttribute('cx',X(t));el(id).setAttribute('cy',y);
    }
    times.forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.ms===i)));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===1200?'重播':+clock.value?'继续':'播放';
  }
  function seek(i){draw(i);stop()}
  const effect=el('effect').innerHTML,after=el('after').innerHTML;
  function select(value,i){
    el('effect').innerHTML=value==='cut'?effect:'第 6 秒时驱动力仍为 1 N，<br>随后继续周期性变化。';
    el('after').innerHTML=value==='cut'?after:'继续观察后半段，滑块的振动<br>并没有逐渐消失。';
    mode=value;
    let fp='',xp='';
    for(let j=0;j<=1200;j++){
      const t=j/100,{force,x}=record(t,mode),start=(j?'L':'M')+X(t).toFixed(1)+' ';
      if(j===600&&mode==='cut')fp+=start+F(1);
      fp+=start+F(force).toFixed(2);xp+=start+Y(x).toFixed(2);
    }
    el('f').setAttribute('d',fp);el('x').setAttribute('d',xp);
    modes.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.mode===mode)));
    seek(i);
  }
  modes.forEach(btn=>btn.onclick=()=>select(btn.dataset.mode,+clock.value));
  times.forEach(btn=>btn.onclick=()=>seek(+btn.dataset.ms));
  el('reset').onclick=()=>seek(0);clock.oninput=()=>seek(+clock.value);
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===1200)draw(0);
    const start=performance.now()-10*clock.value;
    function tick(now){
      const i=Math.min(1200,Math.max(0,Math.round((now-start)/10)));
      draw(i);
      if(i===1200)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;select(step===3?'cut':'on',[400,100,225,600][step]);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
