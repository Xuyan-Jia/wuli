export function bindRecoil(deck){
  const root=document.getElementById('mass-4-4-09');
  const get=id=>root.querySelector('#rc-'+id),time=get('time'),play=get('play');
  let field=false,compressed=true,frame=0;
  // t spans half a period. In screen units a_y = 400 and |a_x| <= 90π².
  function pose(t){
    const compression=compressed?90*Math.cos(Math.PI*t):0;
    return {d:326-compression,y:73+(field?200*t*t:0),force:72*compression*Math.PI**2/400};
  }
  const ghosts=Array.from({length:8},()=>{
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');
    g.innerHTML='<circle r="36"/><circle r="36"/>';
    get('stills').append(g);
    return g;
  });
  function arrow(length){
    const h=Math.min(19,length*.6),w=Math.min(10,h*.55);
    return length<.01?'':'M0 -3H'+(length-h)+'V-'+w+'L'+length+' 0 '+(length-h)+' '+w+'V3H0Z';
  }
  function draw(n){
    time.value=n;
    const t=n/400,{d,y,force}=pose(t);
    get('now').setAttribute('transform','translate(0 '+y+')');
    get('track').setAttribute('d','M720 73V'+y);
    for(const side of [-1,1]){
      const ball=get(side<0?'a':'b'),f=ball.querySelector('.rc-f');
      ball.setAttribute('transform','translate('+(720+side*d)+' 0)');
      f.setAttribute('d',arrow(Math.abs(force)));
      f.setAttribute('transform','scale('+(side*Math.sign(force))+' 1)');
    }
    const a=720-d+42,b=720+d-42;
    // Project a helical wire onto the drawing plane, with a small axial tilt.
    const turns=Array.from({length:22},(_,i)=>{
      const dx=(b-a)/22,x=a+i*dx;
      return 'C'+[x+dx/6-10,-31,x+dx/3-10,-31,x+dx/2,0,
        x+dx*2/3+10,31,x+dx*5/6+10,31,x+dx,0].join(' ');
    });
    get('coil').setAttribute('d','M'+(a-10)+' 0H'+a+turns.join('')+'H'+(b+10));
    ghosts.forEach((g,i)=>{
      const p=pose(i/8);
      g.setAttribute('opacity',t>i/8 && (field||compressed) ? .14+i*.045 : 0);
      g.setAttribute('transform','translate(720 '+p.y+')');
      g.firstElementChild.setAttribute('cx',-p.d);
      g.lastElementChild.setAttribute('cx',p.d);
    });
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='播放';
  }
  function scene(n){
    stop();
    root.dataset.field=field;
    root.dataset.compress=compressed;
    get('field').setAttribute('aria-pressed',field);
    get('compress').setAttribute('aria-pressed',compressed);
    get('read').textContent=(compressed?'球间距增大':'球间距不变')+'　　 '+(field?'质心自由下落':'质心保持静止');
    draw(n);
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(+time.value===400)draw(0);
    const start=performance.now()-10*Number(time.value);
    function tick(now){
      const n=Math.min(400,Math.max(0,Math.round((now-start)/10)));
      draw(n);
      if(n===400)stop();
      else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';
    frame=requestAnimationFrame(tick);
  };
  get('field').onclick=()=>{field=!field;scene(+time.value)};
  get('compress').onclick=()=>{compressed=!compressed;scene(+time.value)};
  time.oninput=()=>{stop();draw(+time.value)};
  time.onchange=()=>time.blur();
  get('reset').onclick=()=>{stop();draw(0)};
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    [...root.querySelector('.rc-head').children].forEach((el,i)=>el.style.display=i===step?'block':'none');
    [...root.querySelector('.rc-copy').children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    compressed=true;
    field=step>0;
    scene([100,105,325,400,350][step]);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
