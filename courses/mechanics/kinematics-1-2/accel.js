export function initAcceleration(deck){
  const slide=document.getElementById('mk-1-2-07');
  const get=id=>slide.querySelector('#ac-'+id);
  const slider=slide.querySelector('input');
  const omega=Math.PI/8;
  let frame;
  function draw(){
    const step=Number(slide.dataset.step);
    const average=step<2;
    const t=slider.valueAsNumber/10;
    const theta=omega*t;
    const x=1340-400*Math.cos(theta),y=515-400*Math.sin(theta);
    const origin=average?'940 515':x+' '+y;
    const pose='translate('+origin+')';
    get('car').setAttribute('transform','translate('+x+' '+y+') rotate('+(t*22.5-90)+')');
    get('arc').setAttribute('d','M940 515A400 400 0 0 1 '+x+' '+y);
    get('radius').setAttribute('d','M'+origin+'L1340 515');
    get('origin').setAttribute('transform',pose);
    get('velocity').setAttribute('transform',pose+' rotate('+(t*22.5-90)+')');
    // The chord in velocity space subtends omega*t. In screen coordinates
    // its direction bisects the initial and final inward radii.
    const magnitude=average?40*Math.sin(theta/2)/t:20*omega;
    const length=30*magnitude;
    get('vector').setAttribute('transform',pose+' rotate('+(average?t*11.25:t*22.5)+')');
    get('bar').setAttribute('d','M0 0H'+(length-25));
    get('tip').setAttribute('transform','translate('+length+' 0)');
    get('value').textContent=magnitude.toFixed(3)+' m/s²';
    get('time').textContent=t.toFixed(1)+' s';
    slider.setAttribute('aria-valuetext',t.toFixed(1)+' 秒');
  }
  function update(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.ac-story>div').forEach((el,i)=>el.hidden=i!==step);
    get('caption').textContent=step<2?'平均加速度大小':'瞬时加速度大小';
    get('label').textContent=step<2?'时间间隔':'经过时间';
    slider.min=step<2?1:0;
    slider.value=[40,10,0,20][step];
    draw();
    if((step!==1&&step!==3)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const start=performance.now();
    function tick(now){
      const t=Math.max(0,Math.min(1,(now-start)/1500));
      slider.value=Math.round(step===1?40-30*t:20*t);
      draw();
      if(t<1)frame=requestAnimationFrame(tick);
    }
    tick(start);
  }
  slider.oninput=()=>{cancelAnimationFrame(frame);draw();};
  slider.onpointerup=()=>slider.blur();
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
