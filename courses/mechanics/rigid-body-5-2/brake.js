export function bindBrake(deck){
  const page=document.getElementById('rb-5-2-13');
  const el=id=>page.querySelector('#brake-'+id);
  const time=el('t'),play=el('play'),choices=page.querySelectorAll('#brake-controls div:first-child button');
  const gold='#ffce7d',ice='#8ddaca',red='#ff775e';
  const line=(d,c,w)=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="'+w+'"/>';
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>';
  const circle=(r,c,w=0,fill='none')=>'<circle r="'+r+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'"/>';
  let step=0,mu=.1,frame=0;
  function paint(){
    let s='<defs><radialGradient id="brake-lacquer" cx=".32" cy=".2" r=".84"><stop stop-color="#266267"/><stop offset=".62" stop-color="#0d383f"/><stop offset="1" stop-color="#071a24"/></radialGradient></defs><g transform="translate(370 354)">';
    s+=circle(276,gold,3,'url(#brake-lacquer)')+circle(267,'#ba834b',2);
    s+='<g id="brake-rotor">';
    // The inlaid curves and the tracking point are fixed to the same rigid body.
    for(let k=0;k<3;k++){
      s+='<g transform="rotate('+120*k+')" opacity="'+(step===1||step===2 ? .16 : .84)+'">';
      for(let i=0;i<19;i++){
        const r=36+i*5;
        s+=line('M'+r+' 0C'+r+' '+(-42-i*5)+' '+(166+i*4)+' -35 224 95',i%6?'#8bd3bf':'#f7cc85',i%6?1.4:3);
      }
      s+='</g>';
    }
    s+='<circle cx="0" cy="-242" r="15" fill="'+gold+'" stroke="#422918" stroke-width="3"/></g>';
    if(step<4){
      s+=line('M298 0A298 298 0 0 0 0 -298',ice,5)+'<path d="M-17 -298l31 -13v26Z" fill="'+ice+'"/>'+label(238,-210,'ω');
    }
    if(step===1||step===2){
      const pair=step===1,count=pair?2:12;
      if(!pair)s+=circle(174,'#a77a39',19)+circle(165,gold,2)+circle(183,gold,2);
      s+=line(pair?'M-174 0H174':'M0 0H174',gold,4)+label(83,-21,'r');
      for(let j=0;j<count;j++){
        const h=pair?130:64;
        s+='<g transform="rotate('+360*j/count+') translate(174 0)">';
        s+=line('M0 0V'+(h-10),'#10202a',12)+line('M0 0V'+(h-10),red,7)+'<path d="M0 '+h+'l-12 -24h24Z" stroke="#10202a" stroke-width="3" paint-order="stroke" fill="'+red+'"/>'+circle(9,'#10202a',3,red)+'</g>';
      }
      if(pair)s+=label(105,98,'dF₂')+label(-105,-98,'dF₁');
    }else if(step===0||step===3){
      s+=line('M0 0H275',gold,4)+label(119,57,'R');
    }
    el('disc').innerHTML=s+circle(15,gold,2,'#10222b')+circle(5,gold,0,gold)+'</g>';
  }
  function draw(){
    const t=Number(time.value),beta=4*mu*10/(3*.4),end=10/beta,u=Math.min(t,end);
    const angle=10*u-beta*u*u/2;
    el('rotor').setAttribute('transform','rotate('+(-angle*180/Math.PI)+')');
    el('number').textContent='ω = '+Math.max(0,10-beta*u).toFixed(2)+' rad/s　 tₛ = '+end.toFixed(2)+' s';
    el('clock').textContent=t.toFixed(2)+' s';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='播放';
  }
  function setMu(i){
    stop();mu=i ? .2 : .1;time.value=0;
    choices.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));draw();
  }
  choices.forEach((b,i)=>b.onclick=()=>setMu(i));
  time.oninput=()=>{stop();draw();};
  play.onclick=()=>{
    if(frame){stop();return;}
    if(+time.value>=3)time.value=0;
    const start=performance.now()-1000*time.value;
    function tick(now){
      time.value=(now-start)/1000;draw();
      if(+time.value>=3)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.brake-cues .visible').length;
    page.dataset.step=step;paint();setMu(0);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
