const metrics=[['x',171,'A'],['v',124,'ωA'],['a',94,'ω²A']];
export function components(degrees){
  return metrics.map(([id,length,unit],i)=>{
    const angle=(degrees+90*i)*Math.PI/180;
    const value=Math.cos(angle);
    return {id,unit,value,dx:length*value,dy:-length*Math.sin(angle)};
  });
}
export function mountTangent(deck){
  const s=document.getElementById('mv-6-1-22'),el=id=>s.querySelector('#rt22-'+id);
  const set=(id,key,value)=>el(id).setAttribute(key,value);
  const slider=el('phase'),play=el('play');
  let angle=35,centered=false,frame=0;
  let ticks='';
  for(let i=0;i<72;i++){
    const a=i*Math.PI/36,r=i%6===0?189:180;
    ticks+='M'+(370+174*Math.cos(a))+' '+(240-174*Math.sin(a))+'L'+(370+r*Math.cos(a))+' '+(240-r*Math.sin(a));
  }
  set('ticks','d',ticks);
  function draw(deg){
    angle=deg;slider.value=deg;el('read').textContent='θ = '+deg+'°';
    const values=components(deg),x=370+values[0].dx,y=240+values[0].dy;
    const origin=centered?'translate(370 240)':'translate('+x+' '+y+')';
    set('radius','transform','translate(370 240) rotate('+(-deg)+')');
    set('m','cx',x);set('m','cy',y);
    set('v','transform',origin+' rotate('+(-deg-90)+')');
    set('a','transform',origin+' rotate('+(-deg-180)+')');
    set('square','transform',origin+' rotate('+(-deg)+') scale('+(centered?-1:1)+' 1)');
    values.forEach(({id,unit,value,dx,dy},i)=>{
      const baseline=478+i*67;
      set(id+'g','d','M'+(370+dx)+' '+(240+dy)+'V'+baseline);
      set(id+'bar','d','M370 '+baseline+'h'+dx);
      const v=Math.abs(value)<1e-9?0:value;
      el(id+'num').textContent=v.toFixed(2).replace('-','−')+' '+unit;
    });
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='播放';
  }
  function place(yes){
    centered=yes;s.dataset.mode=yes?'center':'tip';
    set('atO','aria-pressed',String(yes));set('atM','aria-pressed',String(!yes));
    draw(angle);
  }
  function answer(upper){
    s.dataset.choice=upper?'upper':'lower';
    set('upper','aria-pressed',String(upper));set('lower','aria-pressed',String(!upper));
    draw(upper?120:240);
    el('answer').textContent=upper?'甲的速度投影为负，初相可取 2π/3。':'乙的速度投影为正，投影点正向右走。';
  }
  el('upper').onclick=()=>answer(true);el('lower').onclick=()=>answer(false);
  el('atM').onclick=()=>place(false);el('atO').onclick=()=>place(true);
  slider.oninput=()=>{stop();draw(+slider.value)};
  el('reset').onclick=()=>{stop();angle=35;place(true)};
  play.onclick=()=>{
    if(frame)return stop();
    const begin=performance.now(),start=angle%360;
    function tick(now){
      const delta=Math.min(360,Math.max(0,Math.round((now-begin)*.045)));
      draw((start+delta)%360);
      if(delta===360)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;s.dataset.choice=step===3?'waiting':'';
    set('upper','aria-pressed','false');set('lower','aria-pressed','false');
    el('answer').textContent='';angle=step===3?120:35;place(step===2);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
