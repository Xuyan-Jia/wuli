export function initTangent(deck){
  const slide=document.getElementById('mk-1-3-04');
  const get=id=>slide.querySelector('#tg-'+id);
  const choices=slide.querySelectorAll('button');
  const feedback=slide.querySelector('output');
  const show=(id,visible)=>get(id).style.display=visible?'':'none';
  const radius=266, offset=radius/Math.SQRT2;
  const svg=(parent,tag,attrs)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    get(parent).append(node);
  };
  for(let i=0;i<120;i++){
    const major=i%5===0;
    svg('ticks','path',{d:'M0 -275v-'+(major?20:8),stroke:major?'#c9ddff':'#627bb4',
      'stroke-width':major?3:2,transform:'rotate('+3*i+')'});
  }
  let frame;
  function stop(){
    cancelAnimationFrame(frame);
    show('travel',false);
    slide.dataset.motion='idle';
  }
  function play(sign){
    const x=sign*offset,y=-x;
    show('center',false);
    show('travel',true);
    show(sign===1?'a':'b',false);
    get('trail').replaceChildren();
    for(let i=1;i<=25;i++){
      svg('trail','circle',{cx:x,cy:y,r:10-i*.29,fill:'#ff774c',opacity:1-i/27,
        transform:'translate('+(-x)+' '+(-y)+') rotate('+(-sign*i*2.4)+')'});
    }
    const start=performance.now();
    function tick(now){
      const f=Math.min(1,Math.max(0,(now-start)/1250));
      // Rotate position and tangent together. In SVG positive angles turn clockwise.
      get('travel').setAttribute('transform','rotate('+(sign*65*(f-1))+') translate('+x+' '+y+')');
      slide.dataset.motion=f===1?'done':'running';
      if(f<1)frame=requestAnimationFrame(tick);
    }
    tick(matchMedia('(prefers-reduced-motion: reduce)').matches?start+1250:start);
  }
  choices.forEach((button,i)=>button.onclick=()=>{
    stop();
    const clockwise=slide.dataset.step==='3';
    const correct=clockwise===(i===0);
    choices.forEach(b=>b.setAttribute('aria-pressed',String(button===b)));
    show('a',true);show('b',true);show('center',true);
    feedback.textContent=correct?'正确。再点一次可重放。':'在这一点，速度会指向左上方。';
    if(correct)play(clockwise?1:-1);
    button.blur();
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    const n=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=n;
    slide.querySelectorAll('.tg-story>div').forEach((el,i)=>el.hidden=i!==n);
    slide.querySelector('.tg-options').hidden=n!==3&&n!==4;
    choices.forEach(b=>b.setAttribute('aria-pressed','false'));
    feedback.textContent='';
    show('angle',n===1);
    show('square',n===2);
    show('pair',n>=2);
    show('center',n<5);
    show('both',n===5);
    show('a',true);show('b',true);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
