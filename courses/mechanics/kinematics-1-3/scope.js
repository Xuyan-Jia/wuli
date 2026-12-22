export function initScope(deck){
  const slide=document.getElementById('mk-1-3-05');
  const get=id=>slide.querySelector('#sc-'+id);
  const range=slide.querySelector('input');
  const choices=slide.querySelectorAll('.sc-quiz button');
  const answer=slide.querySelector('output');
  let frame;
  function pause(){
    cancelAnimationFrame(frame);
    frame=null;
    get('play').textContent='播放';
  }
  get('play').onclick=()=>{
    get('play').blur();
    if(frame!=null){pause();return}
    const initial=range.valueAsNumber===360?0:range.valueAsNumber;
    const started=performance.now();
    function tick(now){
      const deg=initial+Math.max(0,now-started)*.18/Math.PI;
      range.value=Math.min(360,deg);
      draw();
      if(deg>=360)pause();
      else frame=requestAnimationFrame(tick);
    }
    get('play').textContent='暂停';
    tick(started);
  };
  for(let i=1;i<=75;i++){
    const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
    dot.setAttribute('cx',208);
    dot.setAttribute('transform','rotate('+i+')');
    dot.setAttribute('r',7-.08*i);
    dot.setAttribute('fill','#75ffbe');
    dot.setAttribute('opacity',(1-i/76)**2);
    get('tail').append(dot);
  }
  function draw(){
    const deg=Number(range.value),theta=deg*Math.PI/180;
    get("origin").setAttribute("x",deg>180&&deg<270?12:-43);
    const c=Math.cos(theta),s=Math.sin(theta);
    get('moving').setAttribute('transform','rotate('+(-deg)+')');
    get('x').setAttribute('d','M'+[208*c,-208*s]+'H'+62*c);
    get('y').setAttribute('d','M'+[62*c,-208*s]+'V'+(-62*s));
    const format=n=>(Math.abs(n)<.005?0:n).toFixed(2).replace('-','−');
    const values=get('values').children;
    values[0].textContent='aₓ = '+format(-2*c);
    values[1].textContent='aᵧ = '+format(-2*s);
    get('angle').textContent='转过 '+deg+'°';
    range.setAttribute('aria-valuetext',deg+' 度');
  }
  function update(){
    pause();
    if(deck.getCurrentSlide()!==slide)return;
    const n=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=n;
    slide.querySelectorAll('.sc-story>div').forEach((panel,i)=>panel.hidden=i!==n);
    slide.querySelector('.sc-controls').hidden=n<4;
    get('a').style.display=n===0?'none':'';
    get("key").lastElementChild.hidden=n===0;
    get('components').style.display=n>=4?'':'none';
    choices.forEach(b=>b.setAttribute('aria-pressed','false'));
    answer.textContent='';
    range.value=n===5?'45':'0';
    draw();
  }
  choices.forEach((button,i)=>button.onclick=()=>{
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    answer.textContent=['向上是速度方向。再看速度怎样变。','向左，指向圆心。用求导来验证。','速率不变，速度方向却在变。'][i];
    get('a').style.display=i===1?'':'none';
    get("key").lastElementChild.hidden=i!==1;
    button.blur();
  });
  range.oninput=()=>{pause();draw()};
  range.onpointerup=()=>range.blur();
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
