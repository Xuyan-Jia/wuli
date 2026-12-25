export function bindTrough(deck){
  const root=document.getElementById('keep-4-3-06');
  const get=id=>root.querySelector('#tr-'+id),dial=get('dial'),play=get('play');
  const rad=Math.PI/180,lambda=.5,R=260;
  let frame=0,step=0,current=0;
  function arrow(id,x,y,dx,dy){
    const el=get(id),length=Math.hypot(dx,dy);
    el.setAttribute('transform','translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)/rad+')');
    el.setAttribute('d','M0 -4H'+(length-21)+'V-11L'+length+' 0L'+(length-21)+' 11V4H0Z');
  }
  function draw(deg){
    current=deg;
    const a=deg*rad,s=Math.sin(a),c=Math.cos(a);
    const X=311+lambda*R*(1-c),x=X+R*c,y=98+R*s;
    const w=Math.sqrt(20*s/(1-lambda*s*s)),V=lambda*w*s,v=Math.hypot(V-w*s,w*c);
    get('bowl').setAttribute('transform','translate('+X+' 0)');
    get('point').setAttribute('cx',x);get('point').setAttribute('cy',y);
    get('radius').setAttribute('d','M0 98L'+(R*c)+' '+y);
    get('sector').setAttribute('d','M0 98H73A73 73 0 0 1 '+(73*c)+' '+(98+73*s)+'Z');
    get('theta').style.display=deg>=47?'':'none';
    get('sector').style.display=deg>0?'':'none';
    get('m').setAttribute('x',x-42);get('m').setAttribute('y',y-19);
    get('m').style.display=step===0?'':'none';
    if(step>0&&step<4){
      const dx=-w*s*42,dy=w*c*42;
      arrow('rel',x,y,dx,dy);arrow('car',x+dx,y+dy,V*42,0);
      arrow('ground',x,y,dx+V*42,dy);
    }
    for(const [name,value] of Object.entries({w,V,v}))get(name).value=value.toFixed(2)+' m/s';
    dial.value=deg;get('angle').value=Math.round(deg)+'°';
  }
  // Integrate dt = R dθ / w. Substitute θ = πu²/2 at release.
  const times=[0],N=900;
  for(let i=1;i<=N;i++){
    const u=(i-.5)/N,s=Math.sin(Math.PI*u*u/2);
    times[i]=times[i-1]+Math.PI*u*Math.sqrt((1-lambda*s*s)/(20*s))/N;
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  play.onclick=()=>{
    if(frame)return stop();
    const start=performance.now(),offset=times[Math.round(N*Math.sqrt((current%90)/90))];
    play.textContent='暂停';
    function tick(now){
      const t=Math.min(times[N],offset+Math.max(0,now-start)/7000);
      const i=Math.max(1,times.findIndex(v=>v>=t));
      const u=(i-1+(t-times[i-1])/(times[i]-times[i-1]))/N;
      draw(90*u*u);
      if(t===times[N])stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  dial.oninput=()=>{stop();draw(+dial.value)};
  dial.onchange=()=>dial.blur();
  get('low').onclick=()=>{stop();draw(90)};
  get('reset').onclick=()=>{stop();draw(0)};
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    for(const group of root.querySelectorAll('.tr-copy,.tr-foot')){
      [...group.children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    }
    get('arrows').style.display=step>0&&step<4?'':'none';
    get('track').style.display=step===4?'':'none';
    get('halo').style.display=step===4?'':'none';
    draw(step>0&&step<4?50:0);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
