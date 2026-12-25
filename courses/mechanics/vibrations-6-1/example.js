const pi=Math.PI;
export const zero=5/6;
export function motion(t,phi=-pi/3){
  const angle=pi*t+phi,x=12*Math.cos(angle);
  return {x,v:-12*pi*Math.sin(angle),a:-pi*pi*x};
}
export function mountExample(deck){
  const s=document.getElementById('mv-6-1-13'),el=id=>s.querySelector('#ex-'+id);
  const run=el('run'),clock=el('clock'),buttons=[el('plus'),el('minus')];
  let frame=0,time=0,beat=0;
  function plot(option){
    el('feedback').value=option===0?'曲线起点向下，初速度为负，与题设相反。':option===1?'曲线起点向上，与题设的正初速度一致。':'';
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(option===j)));
    const path=option===-1?'':Array.from({length:481},(_,i)=>{
      const {x}=motion(i/240,option===0?pi/3:-pi/3);
      return (i?'L':'M')+(88+1.5*i)+' '+(286-10*x);
    }).join('');
    el('curve').setAttribute('d',path);
    el('area').setAttribute('d',path?path+'V286H88Z':'');
  }
  buttons.forEach((b,i)=>b.onclick=()=>plot(i));
  function draw(t){
    time=t;clock.value=t*120;
    const {x,v}=motion(t),u=88+360*t,b=448+30*x;
    el('cursor').setAttribute('d','M'+u+' 154V413');
    el('dot').setAttribute('cx',u);el('dot').setAttribute('cy',286-10*x);
    el('bead').setAttribute('cx',b);
    const length=106*Math.abs(v)/(12*pi);
    el('vector').setAttribute('transform','translate('+b+' 27) scale('+Math.sign(v)+' 1)');
    el('vector').setAttribute('d',length<15?'':'M0 -4H'+(length-15)+'V-11L'+length+' 0l-15 11V4H0Z');
    el('read').value='t = '+t.toFixed(3)+' s'+(beat===3?'    τ = '+(t-zero).toFixed(3).replace('-','−')+' s':'');
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;run.textContent=time===2?'重播':'播放';
  }
  function sync(){
    pause();if(deck.getCurrentSlide()!==s)return;
    beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;plot(beat?2:-1);draw([0,0,.5,zero][beat]);pause();
  }
  el('reset').onclick=sync;
  clock.oninput=()=>{draw(+clock.value/120);pause()};
  run.onclick=()=>{
    if(frame){pause();return}
    if(time===2)draw(0);
    const start=performance.now()-4000*time;
    function tick(now){
      draw(Math.min(2,Math.max(0,(now-start)/4000)));
      if(time===2)pause();else frame=requestAnimationFrame(tick);
    }
    run.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
