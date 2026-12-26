export function bindPulse(deck){
  const page=document.getElementById('rb-5-3-03');
  const el=id=>page.querySelector('#pulse-'+id),time=el('time'),play=el('play');
  const gold='#ffd181',ice='#8de1cf',ink='#0b2332';
  // J = 0.50, Fr = 2. Integrate dt = dθ / ω by midpoint quadrature.
  const N=4096,h=Math.PI/N,clock=[0];
  const speed=a=>Math.sqrt(4+8*Math.sin(a));
  for(let i=0;i<N;i++)clock.push(clock[i]+h/speed((i+.5)*h));
  const duration=clock[N];
  function angle(f){
    const t=f*duration;
    let i=0,j=N;
    while(j-i>1){
      const k=(i+j)>>1;
      if(clock[k]<=t)i=k;else j=k;
    }
    return h*(i+(t-clock[i])/(clock[j]-clock[i]));
  }
  const pt=(a,r=319)=>[400+r*Math.cos(a),419-r*Math.sin(a)];
  const line=(p,q,c,w)=>'<path d="M'+p.join(' ')+'L'+q.join(' ')+'" stroke="'+c+'" stroke-width="'+w+'"/>';
  const dot=([x,y],r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  function draw(){
    const moving=page.dataset.step==='3';
    let s='<defs><radialGradient id="pulse-light"><stop stop-color="#ffdf94" stop-opacity=".58"/><stop offset="1" stop-color="#ffb452" stop-opacity="0"/></radialGradient></defs>';
    for(const r of [115,230,319,350])s+='<path d="M'+(400-r)+' 419a'+r+' '+r+' 0 0 1 '+(2*r)+' 0" stroke="#53848c" fill="none" stroke-width="1.6"/>';
    for(let i=0;i<=90;i++){
      const a=Math.PI*i/90;
      s+=line(pt(a,350),pt(a,i%5?356:366),ice,1.5);
    }
    for(let i=0;i<=16;i++){
      const a=angle(i/16),p=pt(a);
      s+=line(pt(a,24),p,'#55828b',2);
      s+=dot(p,32,'url(#pulse-light)')+dot(p,moving?6:10,gold);
    }
    s+='<path d="M463 366A82 82 0 0 0 337 366" fill="none" stroke="'+ice+'" stroke-width="4"/><path d="M329 378l6 -25 15 12Z" fill="'+ice+'"/>';
    s+='<g id="pulse-arm">'+line([400,419],[719,419],gold,7)+dot([719,419],21,ink)+dot([719,419],15,gold)+'</g>';
    s+=dot([400,419],22,ice)+dot([400,419],16,ink)+dot([400,419],6,gold);
    s+='<g fill="#fff2d9" text-anchor="middle" style="font:40px KaTeX_Main,serif"><text x="719" y="489">0</text><text x="81" y="489">π</text><text x="400" y="40">π/2</text><text x="400" y="489">O</text></g>';
    el('field').innerHTML=s;
    el('arm').style.display=moving?'':'none';
  }
  let frame=0;
  function update(){
    const f=Number(time.value)/1000,a=angle(f),work=2*Math.sin(a);
    el('arm').setAttribute('transform','rotate('+(-a*180/Math.PI)+' 400 419)');
    el('energy').textContent='A = '+work.toFixed(2)+' J　 Eₖ = '+(1+work).toFixed(2)+' J';
    el('gain').style.width=(100*work/3)+'%';
    el('speed').textContent='t = '+(duration*f).toFixed(2)+' s　 ω = '+speed(a).toFixed(2)+' rad/s';
    time.setAttribute('aria-valuetext',(duration*f).toFixed(2)+' 秒');
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放';}
  function seek(n){stop();time.value=n;update();}
  time.oninput=()=>seek(time.value);
  el('top').onclick=()=>seek(500);
  el('start').onclick=()=>seek(0);
  play.onclick=()=>{
    if(frame){stop();return;}
    if(+time.value===1000)time.value=0;
    const start=performance.now()-duration*time.value;
    function tick(now){
      time.value=(now-start)/duration;update();
      if(+time.value>=1000)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.pulse-cues .visible').length;
    draw();seek(500);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
