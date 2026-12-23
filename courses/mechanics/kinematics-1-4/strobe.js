const names=['匀速直线','匀速率曲线','变速直线','变速曲线'];
const colors=['#75ede6','#ffc46e','#ffa7a4','#beafff'];
const fields=['切向分量','法向分量','合加速度大小'];
const values=i=>[i>=2,i%2===1,i!==0];
const length=500,radius=540,half=length/(2*radius);
function sample(i,t){
  // Equal path lengths. For the accelerating examples v / mean speed = 0.4 + 1.2t.
  const s=length*(i<2?t:0.4*t+0.6*t*t);
  const speed=i<2?1:0.4+1.2*t;
  const angle=i%2?s/radius-half:0;
  const x=i%2?300+radius*Math.sin(angle):50+s;
  const y=i%2?25+radius*(1-Math.cos(angle)):62;
  return {x,y,angle,speed};
}
function track(i){
  const c=colors[i],start=sample(i,0),end=sample(i,1);
  const d='M'+start.x+' '+start.y+(i%2?'A'+radius+' '+radius+' 0 0 1 ':'L')+end.x+' '+end.y;
  const dots=Array.from({length:11},(_,j)=>{
    const {x,y}=sample(i,j/10);
    return `<g transform="translate(${x} ${y})"><circle r="15" opacity=".11"/><circle r="10" opacity=".33"/><circle r="7"/><circle r="3" fill="#fff"/></g>`;
  }).join('');
  return `<svg viewBox="0 0 670 125" role="img" aria-label="${names[i]}运动的等时位置和当前速度">
    <g fill="none" stroke="${c}">
      <path d="${d}" stroke-width="21" opacity=".08"/>
      <path d="${d}" stroke-width="2" opacity=".64"/>
      <path d="${d}" stroke-width="2" transform="translate(0 14)" opacity=".23"/>
      <path d="${d}" stroke-width="2" transform="translate(0 -14)" opacity=".23"/>
    </g><g fill="${c}">${dots}</g>
    <g class="sb-marker"><path fill="#fff9db" stroke="#101a33" stroke-width="5" paint-order="stroke"/>
    <circle r="11" fill="#101a33" stroke="white" stroke-width="4"/></g>
  </svg>`;
}
export function bindStrobe(deck){
  const el=document.querySelector('#mk-1-4-12'),get=s=>el.querySelector(s),all=s=>Array.from(el.querySelectorAll(s));
  const clock=get('#sb-time'),run=get('#sb-run'),note=get('#sb-note');
  get('.sb-rows').innerHTML=names.map((name,i)=>`
    <div class="sb-row" style="--track:${colors[i]}">
      <button class="sb-kind" data-kind="${i}">${name}</button>${track(i)}
      ${fields.map((field,j)=>`<button class="sb-cell" data-col="${j}" data-row="${i}" aria-label="${name}运动的${field}"></button>`).join('')}
    </div>`).join('');
  const markers=all('.sb-marker'),cells=all('.sb-cell'),kinds=all('.sb-kind');
  let step=0,frame=0,question=0;
  const order=[1,2,3,0];
  function draw(){
    markers.forEach((g,i)=>{
      const {x,y,angle,speed}=sample(i,Number(clock.value));
      const tip=48*speed;
      g.setAttribute('transform',`translate(${x} ${y}) rotate(${angle*180/Math.PI})`);
      g.firstElementChild.setAttribute('d',`M0 -4H${tip-13}V-11L${tip} 0l-13 11V4H0Z`);
    });
  }
  function arrows(on){
    el.dataset.arrows=on?'on':'off';
    if(step===0)note.textContent=on?'白箭头表示速度。':'显示箭头，比较速度。';
    get('#sb-toggle').textContent=on?'隐藏箭头':'显示箭头';
    get('#sb-toggle').setAttribute('aria-pressed',String(on));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;run.textContent=Number(clock.value)===1?'重播':'播放';
  }
  function play(){
    arrows(true);
    const start=performance.now(),initial=Number(clock.value)===1?0:Number(clock.value);
    run.textContent='暂停';
    function tick(now){
      clock.value=Math.min(1,initial+Math.max(0,now-start)/6000);
      draw();
      if(Number(clock.value)<1)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  function fill(cell,shown,active=false){
    const i=Number(cell.dataset.row),j=Number(cell.dataset.col);
    const value=values(i)[j]?'≠ 0':'0';
    cell.disabled=step===4||j<step;
    cell.dataset.active=active;
    cell.dataset.open=shown&&!cell.disabled;
    cell.textContent=shown?value:step===4?'·':'?';
    cell.setAttribute('aria-label',names[i]+'运动的'+fields[j]+(shown?value:'待判断'));
  }
  function reset(){
    clock.value=0.5;stop();arrows(step!==0);draw();
    kinds.forEach(b=>{b.disabled=step!==4;b.removeAttribute('aria-pressed')});
    cells.forEach(b=>fill(b,step!==4&&Number(b.dataset.col)<step,Number(b.dataset.col)===step-1&&step!==4));
    note.textContent=['显示箭头，比较速度。','后两排的速率持续增大。','曲线上，速度方向持续改变。','本例中仅第一排合加速度为零。','点击左侧的运动类型。'][step];
    if(step===4){
      const [t,n]=values(order[question]);
      get('#sb-clue').innerHTML='a<sub>τ</sub> '+(t?'≠':'=')+' 0　　 a<sub>n</sub> '+(n?'>':'=')+' 0';
    }
  }
  clock.oninput=()=>{stop();arrows(true);draw()};
  clock.onpointerup=()=>clock.blur();
  el.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    b.blur();
    if(b.id==='sb-toggle'){
      if(el.dataset.arrows==='on')stop();
      arrows(el.dataset.arrows!=='on');
    }
    if(b===run){if(frame)stop();else play()}
    if(b.id==='sb-reset')reset();
    if(b.id==='sb-next'){question=(question+1)%4;reset()}
    if(b.classList.contains('sb-cell'))fill(b,b.dataset.open!=='true');
    if(b.classList.contains('sb-kind')){
      const guess=Number(b.dataset.kind),answer=order[question];
      kinds.forEach(x=>x.setAttribute('aria-pressed',x===b));
      cells.forEach(x=>fill(x,Number(x.dataset.row)===guess));
      note.textContent=guess===answer?'正确！再试一组。':values(guess)[0]!==values(answer)[0]?'再看速率是否改变。':'再看运动方向是否改变。';
    }
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=all('.fragment.visible').length;el.dataset.step=step;
    all('.sb-guide>div').forEach((e,i)=>e.hidden=i!==step);
    get('#sb-next').hidden=step!==4;question=0;reset();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
