const levels=[-6,0,6], width=1600/3, scale=14, g=10;
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const initialAngle=Math.atan2(15,8)*180/Math.PI;

// The descending root is the impact time on the far side of each step.
export function flight(angle,height){
  const r=angle*Math.PI/180, vx=17*Math.cos(r), vy=17*Math.sin(r);
  const T=(vy+Math.sqrt(vy*vy-2*g*height))/g;
  return {T,vx,vy,at(t){
    return {x:55+scale*vx*t,y:605-scale*(vy*t-g*t*t/2),vertical:vy-g*t};
  }};
}

function landscape(){
  const ridge=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">
    <path fill="#c75a37" d="M-180 208L-84 121 -64 61 -42 44 -39 0 21 0 29 33 48 38 56 105 116 145 165 208Z"/>
    <path fill="#933d36" d="M-38 0H21L29 33 48 38 56 105 116 145 165 208 24 202 -12 81 3 30Z"/>
    <path fill="#f78b4a" d="M-38 0H-21L-27 62 -70 110 -42 44Z"/>
    <path fill="#62344a" d="M30 43L48 38 56 105 116 145 77 129 25 65Z"/>
  </g>`;
  return `<defs>
    <clipPath id="ld-panel"><rect width="${width}" y="364" height="536"/></clipPath>
    <g id="ld-ball"><circle r="14" fill="#fffbd8" stroke="#102f46" stroke-width="5"/><circle r="6" fill="#eb4928"/></g>
    <path id="ld-arrow" d="M0 -4H51V-12L72 0 51 12V4H0Z" fill="#01f6df" stroke="#143444" stroke-width="2"/>
  </defs>
  <circle cx="1230" cy="510" r="123" fill="#fff6c9"/>
  ${series(17,i=>`<path fill="#fffbe1" opacity=".53" d="M${i*271%1600} ${380+i*8}l${60+i*13} -5 -57 8Z"/>`)}
  <path fill="#ed9860" d="M0 502L131 454 176 460 186 489 308 530 444 466 510 476 640 525 781 484 892 498 927 455 973 455 1001 489 1117 520 1278 530 1499 438 1600 487V790H0Z"/>
  ${ridge(15,428,1.2)}${ridge(462,487,.73)}${ridge(540,420,1.4)}${ridge(910,510,.65)}${ridge(1075,461,1.25)}${ridge(1595,388,1.48)}
  <path fill="#a14c43" d="M0 570L187 516 365 576 487 544 693 577 882 512 1032 552 1242 493 1342 576 1600 488V900H0Z"/>
  <path fill="#59354a" d="M0 622L289 570 432 607 652 562 887 593 1139 564 1513 619 1600 559V900H0Z"/>
  ${levels.map((h,i)=>{
    const y=605-h*scale,edge=i===0?112:180;
    return `<g transform="translate(${i*width} 0)" clip-path="url(#ld-panel)">
      <path fill="#222c43" d="M0 605H${edge}V${y}H536V900H0Z"/>
      <path fill="#74404a" d="M0 606H${edge}l-15 10 -45 6 -38 14H0Z M${edge} ${y}h356v14l-93 7 -68 -3 -125 18Z"/>
      <path d="M0 605H${edge}V${y}H535" fill="none" stroke="#ffd58f" stroke-width="6"/>
      <path d="M55 605H524" fill="none" stroke="#ffedb4" stroke-dasharray="9 7" stroke-width="2"/>
      <g class="ld-paths" fill="none"><path stroke="#fff5da" stroke-width="10"/><path stroke="#133854" stroke-width="5"/></g>
      <use class="ld-start" href="#ld-arrow"/>
      <use class="ld-vector" href="#ld-arrow"/>
      <use class="ld-object" href="#ld-ball"/>
      <text x="33" y="757" fill="#ffca79" font-size="43">${['a　低处','b　同高','c　高处'][i]}</text>
      <text class="ld-metric" x="33" y="819"></text>
      ${i?'<path d="M0 375V900" stroke="#ffedc4" stroke-width="5"/>':''}
    </g>`;
  }).join('')}`;
}

export function initLedge(deck){
  const slide=document.getElementById('mk-1-3-16');
  const get=id=>slide.querySelector('#ld-'+id);
  const all=s=>[...slide.querySelectorAll(s)];
  slide.querySelector('.ld-art').innerHTML=landscape();
  const slider=slide.querySelector('input'), buttons=all('[data-rank]');
  const objects=all('.ld-object'), arrows=all('.ld-vector'),starts=all('.ld-start');
  const paths=all('.ld-paths'),metrics=all('.ld-metric');
  let step=0,frame=0,shots=[];
  const vector=(x,y,vx,vy)=>`translate(${x} ${y}) rotate(${-Math.atan2(vy,vx)*180/Math.PI}) scale(${Math.hypot(vx,vy)/17} 1)`;
  function draw(time){
    shots.forEach(({T,at,vx,vy},i)=>{
      const t=Math.min(T,time),{x,y,vertical}=at(t);
      objects[i].setAttribute('transform',`translate(${x} ${y})`);
      arrows[i].setAttribute('transform',vector(x,y,vx,vertical));
      starts[i].style.display=step===5&&i===1?'':'none';
      starts[i].setAttribute('transform',vector(55,605,vx,vy));
      const speed=Math.hypot(vx,vertical).toFixed(2)+' m/s';
      const height=['Δy < 0','Δy = 0','Δy > 0'][i];
      metrics[i].textContent=step===4?`${t.toFixed(2)} s   ${speed}`:step===1?(t===T?'已落地':t===0?'准备':'飞行中'):step>=3?speed:height;
    });
    get('clock').textContent='t = '+Math.min(time,shots[0].T).toFixed(2)+' s';
  }
  function setAngle(angle){
    get('angle').textContent='θ = '+angle+'°';
    shots=levels.map(h=>flight(angle,h));
    shots.forEach(({at,T},i)=>{
      const end=at(T),mid=at(T/2);
      const d=`M55 605Q${mid.x} ${2*mid.y-(605+end.y)/2} ${end.x} ${end.y}`;
      for(const p of paths[i].children)p.setAttribute('d',d);
    });
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    get('run').textContent='同步抛出';
    get('fire').textContent='抛出';
  }
  for(const button of [get('run'),get('fire')])button.onclick=()=>{
    button.blur();stop();
    const start=performance.now();
    button.textContent='重抛';
    function tick(now){
      const t=Math.max(0,(now-start)/1500);
      draw(t);
      if(t<shots[0].T)frame=requestAnimationFrame(tick);
      else stop();
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();setAngle(+slider.value);draw(Infinity)};
  slider.onpointerup=()=>slider.blur();
  buttons.forEach(b=>b.onclick=()=>{
    b.blur();
    buttons.forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
    get('hint').textContent={
      equal:'初速度相同，但三次落地时刻不同。',
      low:'正确。能用竖直方向的运动方程证明吗？',
      high:'高处落地时，向下加速的时间更短。'
    }[b.dataset.rank];
  });
  get('reveal').onclick=()=>{get('reveal').hidden=true;get('result').hidden=false};
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    all('.ld-story>div').forEach((item,i)=>item.hidden=i!==step);
    buttons.forEach(b=>b.removeAttribute('aria-pressed'));
    get('hint').textContent='';
    get('reveal').hidden=false;
    get('result').hidden=true;
    slider.value=63;
    setAngle(step===4?63:initialAngle);
    draw(step<2?0:Infinity);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
