const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function scope(){
  return `<defs>
    <radialGradient id="rg-lens"><stop stop-color="#155044"/><stop offset=".85" stop-color="#0b3934"/><stop offset="1" stop-color="#071e24"/></radialGradient>
    <radialGradient id="rg-glow"><stop stop-color="#fffed7"/><stop offset="1" stop-color="#c9ff90" stop-opacity="0"/></radialGradient>
  </defs>
  <g transform="translate(400 368)">
    <circle r="331" fill="url(#rg-lens)" stroke="#699f8f" stroke-width="2"/>
    ${repeat(120,i=>`<path transform="rotate(${i*3})" d="M0 -328v${i%5?7:17}" stroke="#a1e4be" stroke-width="${i%5?1:3}"/>`)}
    ${repeat(6,i=>`<path transform="rotate(${i*30})" d="M0 -309V309" stroke="#71d1ab" opacity=".24"/>`)}
    <g id="rg-rings"></g>
    <g id="rg-beam">${repeat(38,i=>`<path d="M0 0L-5 -306H5Z" fill="#91ffc1" opacity="${.0038*i}" transform="rotate(${i-37})"/>`)}</g>
    <path d="M-309 0H309M0 309V-309" stroke="#9ddac1" opacity=".74" stroke-width="2"/>
    <text x="282" y="35">x</text><text x="-32" y="-280">y</text>
    <circle id="rg-range" stroke="#bde999" stroke-width="2" stroke-dasharray="7 7" fill="none"/>
    <path id="rg-track" stroke="#f6ffdc" stroke-width="4" fill="none"/>
    <path id="rg-radius" stroke="#c8ef96" stroke-width="4" fill="none"/>
    <circle r="6" fill="#fff6c8"/><text x="-38" y="39">O</text>
    <path id="rg-guide" stroke="#ffeeab" stroke-width="2" stroke-dasharray="5 5" fill="none"/>
    <path id="rg-v" fill="#66ffdf"/><path id="rg-u" fill="#ffce62"/><path id="rg-a" fill="#ff8758"/>
    <g id="rg-object"><circle r="31" fill="url(#rg-glow)" opacity=".55"/><circle r="10" fill="#fff7c8" stroke="#14483c" stroke-width="3"/></g>
  </g>`;
}
export function initRadar(deck){
  const slide=document.getElementById('mk-1-3-15');
  const get=id=>slide.querySelector('#rg-'+id);
  slide.querySelector('.rg-art').innerHTML=scope();
  const slider=slide.querySelector('input'),play=get('play');
  const choices=slide.querySelectorAll('[data-rate]'), times=slide.querySelectorAll('[data-time]');
  let frame=0,step=0;
  function arrow(id,x,y,dx,dy){
    const length=Math.hypot(dx,dy),tip=Math.min(19,length*.42);
    const node=get(id);
    node.setAttribute('transform',`translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})`);
    node.setAttribute('d',length<1?'':`M0 -4H${length-tip}V-11L${length} 0 ${length-tip} 11V4H0Z`);
  }
  function draw(t){
    const vole=step===5, scale=vole?2.8:7;
    const x=vole?66.25:2*t, y=vole?-57:19+2*t*t;
    const vx=vole?-2.1:2, vy=vole?-2.5:4*t;
    const r=Math.hypot(x,y),v=Math.hypot(vx,vy),u=(x*vx+y*vy)/r;
    const X=x*scale,Y=-y*scale,k=vole?36:step===4?12:step===2?31:39;
    const px=k*u*x/r,py=-k*u*y/r;
    get('object').setAttribute('transform',`translate(${X} ${Y})`);
    get("beam").setAttribute("transform",`rotate(${Math.atan2(X,-Y)*180/Math.PI})`);
    get('radius').setAttribute('d',`M0 0L${X} ${Y}`);
    get('range').setAttribute('r',r*scale);
    const reveal=step>0||get('hint').textContent!=='';
    const projection=step===2||step===4;
    arrow('v',X,Y,reveal?k*vx:0,reveal?-k*vy:0);
    arrow('u',X,Y,projection?px:0,projection?py:0);
    arrow('a',X,Y,0,step===3?-102:0);
    get('guide').setAttribute('d',projection?`M${X+k*vx} ${Y-k*vy}L${X+px} ${Y+py}`:'');
    slider.value=vole?0:t;
    times.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.time===t)));
    play.textContent=frame?'暂停':t===2?'重播':'播放';
    const readout=`t = ${t.toFixed(2)} s     r = ${r.toFixed(2)} m`;
    get('display').textContent=readout+'\n'+(!reveal?'虚线圆上的点到 O 等距':step===3?'青色为速度，橙色为加速度':
      `径向速度 ${u.toFixed(2)} m/s    速率 ${v.toFixed(2)} m/s`);
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(t){stop();draw(t)}
  choices.forEach(b=>b.onclick=()=>{
    b.blur();
    choices.forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
    get('hint').textContent={
      0:'看青色箭头。此刻的速度沿等距圆的切线。',
      2:'对。纵向速度为零，横向速度仍为 2 m/s。',
      4:'4 是纵向加速度的数值。试着对横坐标求导。'
    }[b.dataset.rate];
    draw(0);
  });
  times.forEach(b=>b.onclick=()=>{b.blur();seek(+b.dataset.time)});
  slider.oninput=()=>seek(+slider.value);
  slider.onpointerup=()=>slider.blur();
  get('reset').onclick=()=>{get('reset').blur();seek(0)};
  play.onclick=()=>{
    play.blur();
    if(frame)return seek(+slider.value);
    const start=performance.now()-(+slider.value%2)*3000;
    function tick(now){
      const t=Math.max(0,Math.round((now-start)/30)/100);
      if(t>=2)return seek(2);
      draw(t);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.rg-story>div').forEach((item,i)=>item.hidden=i!==step);
    get('hint').textContent='';
    choices.forEach(b=>b.removeAttribute('aria-pressed'));
    const vole=step===5, scale=vole?2.8:7;
    get('rings').innerHTML=repeat(vole?5:8,i=>`<circle r="${(i+1)*(vole?56:35)}" stroke="#77cda9" fill="none" opacity=".35"/>`);
    get('track').setAttribute('d','M'+repeat(121,i=>{
      const q=vole?i/5:i/50;
      const x=vole?-.31*q*q+7.2*q+28:2*q;
      const y=vole ? .22*q*q-9.1*q+30:19+2*q*q;
      return `${x*scale} ${-y*scale} `;
    }));
    seek(vole?15:0);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
