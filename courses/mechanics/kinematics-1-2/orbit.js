export function initOrbit(deck){
  const slide=document.getElementById('mk-1-2-03');
  const get=id=>slide.querySelector('#o-'+id);
  const slider=slide.querySelector('input');
  // Seeded star trails, concentric about the same pole as the orbit.
  let seed=1926;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<270;i++){
    const r=55+random()*485;
    const ring=document.createElementNS('http://www.w3.org/2000/svg','circle');
    ring.setAttribute('r',r);
    ring.setAttribute('stroke',['#84e8de','#ffc997','#aecffa'][i%3]);
    ring.setAttribute('stroke-width',.6+random()*2);
    ring.setAttribute('opacity',(.08+random()*.46)*(r<300?.48:1));
    ring.setAttribute('stroke-dasharray',r*(.04+random()*.84)+' 4000');
    ring.setAttribute('transform','rotate('+random()*360+')');
    get('stars').append(ring);
  }
  function draw(degrees,showChord){
    const a=degrees*Math.PI/180,x=1150-300*Math.cos(a),y=432-300*Math.sin(a);
    const end=x+' '+y;
    get('arc').setAttribute('d','M850 432A300 300 0 0 1 '+end);
    get('rq').setAttribute('d','M1150 432L'+end);
    get('point').setAttribute('cx',x);
    get('point').setAttribute('cy',y);
    get('q').setAttribute('x',x-18);
    get('q').setAttribute('y',y-36);
    get('q').style.visibility=degrees?'visible':'hidden';
    get('radii').style.opacity=Math.min(1,(180-degrees)/12);
    const length=10*Math.sin(a/2);
    get('delta').setAttribute('d',showChord&&degrees?'M850 432L'+end:'');
    get('delta').style.markerEnd=length<1?'none':'url(#o-tip)';
    get('length').textContent=Number(length.toFixed(2))+' m';
    slide.querySelector('output').textContent=Math.round(degrees)+'°';
  }
  let frame,angle=0;
  function update(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.orbit-story>div').forEach((el,i)=>el.hidden=i!==step);
    const from=angle,to=[0,90,180,180][step];
    slider.value=to;
    const start=performance.now();
    function tick(now){
      const t=Math.max(0,Math.min(1,(now-start)/1100));
      angle=from+(to-from)*(.5-.5*Math.cos(Math.PI*t));
      draw(angle,step>=2);
      if(t<1)frame=requestAnimationFrame(tick);
    }
    if(step<3&&to>from&&!matchMedia('(prefers-reduced-motion: reduce)').matches)tick(start);
    else draw(angle=to,step>=2);
  }
  slider.oninput=()=>draw(angle=slider.valueAsNumber,true);
  slider.onpointerup=()=>slider.blur();
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
