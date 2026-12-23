const gold='#ffcc62', mint='#76e5dc';
const series=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');

function diagram(){
  return `<defs>
    <radialGradient id="ph-glow"><stop stop-color="#ffcd72" stop-opacity=".5"/><stop offset="1" stop-color="#ffcd72" stop-opacity="0"/></radialGradient>
    <pattern id="ph-hatch" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10L10 0" stroke="#ceaff2" opacity=".4"/></pattern>
  </defs>
  <g transform="translate(414 323)">
    <circle cx="179" cy="-116" r="129" fill="url(#ph-hatch)"/>
    <circle cx="-205" cy="126" r="113" fill="#534188" opacity=".57"/>
    <circle cx="-205" cy="126" r="89" fill="none" stroke="#b698ea" opacity=".45"/>
    <circle cx="-267" cy="-164" r="26" fill="#ff805d"/>
    <circle cx="-228" cy="-183" r="9" fill="#ffce66"/>
    <circle cx="237" cy="176" r="19" fill="#a08bd9"/>
    ${series(72,i=>`<path d="M0 -1V-1.04" transform="scale(303 226) rotate(${i*5})" stroke="#dfccff" stroke-width=".005" opacity=".55"/>`)}
    <path d="M-323 0H325l-14 -7m14 7 -14 7M0 246V-267l-7 14m7 -14 7 14" fill="none" stroke="#e2d6fa" stroke-width="2"/>
    <text x="24" y="-253">v / (m/s)</text><text x="221" y="-213">x / m</text>
    <text x="-66" y="-225">4</text><text x="-65" y="253">−4</text><text x="-39" y="40">0</text>
    <g id="ph-orbit">
      <path d="M-284 0A284 208 0 0 1 284 0" fill="#ffd35a" fill-opacity=".09" stroke="${gold}" stroke-width="6"/>
      <path d="M284 0A284 208 0 0 1 -284 0" fill="#71ede5" fill-opacity=".09" stroke="${mint}" stroke-width="6"/>
      <path d="M-158 -185l29 0 -18 22Z" fill="${gold}"/>
      <path d="M158 185l-29 0 18 -22Z" fill="${mint}"/>
    </g>
    <g id="ph-limits" text-anchor="middle">
      <text x="-284" y="309">−2√2</text><text x="284" y="309">2√2</text>
    </g>
    <g id="ph-pair" transform="translate(${284/Math.SQRT2} 0)">
      <path d="M0 -182V365" stroke="#eee4ff" stroke-width="2"/>
      <circle cy="${-208/Math.SQRT2}" r="12" fill="${gold}"/>
      <circle cy="${208/Math.SQRT2}" r="12" fill="${mint}"/>
      <text x="-30" y="39">2</text>
    </g>
    <path id="ph-guide" fill="none" stroke="#fff3de" stroke-width="2" stroke-dasharray="7 7"/>
    <g id="ph-state"><circle r="49" fill="url(#ph-glow)"/><circle r="18" fill="#171630" stroke="white" stroke-width="3"/><circle id="ph-core" r="11"/></g>
    <path d="M-326 365H326M-284 350v30M284 350v30M0 349v32" stroke="#c2b6e2" stroke-width="4"/>
    ${series(39,i=>`<path d="M${(i-19)*14.2} 374v7" stroke="#a498c7" stroke-width="2"/>`)}
    <text x="300" y="409">x</text>
    <path id="ph-arrow"/>
    <g id="ph-ball"><circle r="29" fill="#ff7956" stroke="#fff1cb" stroke-width="3"/><circle cx="-8" cy="-10" r="8" fill="#ffd694"/></g>
  </g>`;
}

export function initPhase(deck){
  const slide=document.getElementById('mk-1-3-12');
  const get=id=>slide.querySelector('#ph-'+id);
  slide.querySelector('.ph-art').innerHTML=diagram();
  const slider=slide.querySelector('input'), play=get('play');
  const signs=slide.querySelectorAll('[data-sign]'), passes=slide.querySelectorAll('[data-pass]');
  let step=0, frame=0;
  function show(id,on){get(id).style.display=on?'':'none'}
  function draw(angle){
    slider.value=angle;
    const rad=angle*Math.PI/180;
    const s=Math.sin(rad), c=Math.cos(rad);
    const x=284*s, y=-208*c, color=c>=0?gold:mint;
    get('state').setAttribute('transform',`translate(${x} ${y})`);
    get('core').setAttribute('fill',color);
    get('guide').setAttribute('d',`M0 ${y}H${x}V365`);
    get('ball').setAttribute('transform',`translate(${x} 365)`);
    const arrow=get('arrow');
    arrow.setAttribute('fill',color);
    arrow.setAttribute('transform',`translate(${x} 365) scale(${Math.sign(c)} 1) translate(29 0) scale(${Math.abs(c)} 1)`);
    arrow.setAttribute('d','M0 -4H87V-14L115 0 87 14V4H0Z');
    const fmt=n=>Math.abs(n)<1e-8?'0.00':n.toFixed(2);
    get('values').textContent=`x = ${fmt(2*Math.SQRT2*s)} m     v = ${fmt(4*c)} m/s`;
    play.textContent=frame?'暂停':angle===360?'重播':'播放';
    get('feedback').textContent=angle%180===0?'经过原点，速率最大。':angle%90===0?'到达端点，速度为零，方向即将改变。':c>0?'向右运动，速度为正。':'向左运动，速度为负。';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(angle){stop();draw(angle)}
  function pass(out){
    passes.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.pass==='out')===out)));
    get('direction').textContent=out?'上半圈取正号，速度向右。':'下半圈取负号，速度向左。';
    seek(out?45:135);
  }
  passes.forEach(b=>b.onclick=()=>{b.blur();pass(b.dataset.pass==='out')});
  signs.forEach(b=>b.onclick=()=>{
    b.blur();
    signs.forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
    get('hint').textContent=b.dataset.sign==='no'?'对。折返之后，质点会向左经过这里。':'在原点右侧，加速度指向哪里？';
  });
  slider.oninput=()=>seek(+slider.value);
  slider.onpointerup=()=>slider.blur();
  get('end').onclick=()=>{get('end').blur();seek(90)};
  get('zero').onclick=()=>{get('zero').blur();seek(180)};
  play.onclick=()=>{
    play.blur();
    if(frame)return seek(+slider.value);
    const rate=180*Math.SQRT2/(2000*Math.PI);
    const start=performance.now()-(+slider.value%360)/rate;
    function tick(now){
      const angle=Math.max(0,Math.round((now-start)*rate));
      if(angle>=360)return seek(360);
      draw(angle);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.ph-story>div').forEach((item,i)=>item.hidden=i!==step);
    signs.forEach(b=>b.removeAttribute('aria-pressed'));
    get('hint').textContent='';
    show('orbit',step>=2);
    show('pair',step===4);
    show('limits',step===3);
    if(step===4)pass(true);
    else seek([0,0,45,90,45,0][step]);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
