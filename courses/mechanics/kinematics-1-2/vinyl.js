export function initVinyl(deck){
  const slide=document.getElementById('mk-1-2-09');
  const get=id=>slide.querySelector('#lp-'+id);
  const buttons=slide.querySelectorAll('[data-turn]');
  for(let i=0;i<77;i++){
    const ring=document.createElementNS('http://www.w3.org/2000/svg','circle');
    ring.setAttribute('r',128+i*2.9);
    ring.setAttribute('stroke',i%4?'#8193a1':'#020b15');
    ring.setAttribute('opacity',i%4?.35:.85);
    ring.setAttribute('stroke-width',i%17?1:5);
    get('rings').append(ring);
  }
  let frame;
  function draw(turns,done){
    const angle=180*turns;
    get('disc').setAttribute('transform','rotate('+angle+')');
    get('dot').setAttribute('transform','rotate('+angle+')');
    get('trail').setAttribute('stroke-dasharray',Math.min(1,turns/2)+' 2');
    get("extra").setAttribute("stroke-dasharray",Math.max(0,turns/2-1)+" 2");
    slide.dataset.chord=String(done&&turns%2===1);
    slide.dataset.motion=done?'done':'playing';
  }
  function update(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.lp-story>div').forEach((el,i)=>el.hidden=i!==step);
    slide.querySelectorAll('.lp-note>span').forEach((el,i)=>el.hidden=i!==Number(step>0));
    buttons.forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.turn)===step)));
    if(!step||matchMedia('(prefers-reduced-motion: reduce)').matches)return draw(step,true);
    const start=performance.now();
    function tick(now){
      const progress=Math.max(0,Math.min(step,(now-start)/950));
      draw(progress,progress===step);
      if(progress<step)frame=requestAnimationFrame(tick);
    }
    tick(start);
  }
  buttons.forEach(el=>el.onclick=e=>{
    const step=Number(el.dataset.turn);
    if(e.detail)el.blur();
    if(Number(slide.dataset.step)===step)update();
    else deck.slide(deck.getIndices(slide).h,0,step-1);
  });
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
