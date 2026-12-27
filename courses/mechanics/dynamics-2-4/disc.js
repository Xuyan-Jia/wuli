const el=id=>document.getElementById('dc-'+id);
const mint='#75f6de',gold='#ffd079',white='#fff6d6';
const line=(x,y,u,v,c,w=3,d='')=>
  `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const label=(x,y,t,cls='')=>`<text x="${x}" y="${y}" class="${cls}">${t}</text>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const R=155,span=1.6;
function arrow(x,y,a,length,c,dashed=false){
  return `<g transform="translate(${x} ${y}) rotate(${a})">${line(0,0,length-20,0,c,7,dashed?'14 8':'')}
    <path d="M${length} 0l-26 -12v24Z" fill="${c}"/></g>`;
}
function instrument(){
  let base='',disc='';
  for(let i=0;i<120;i++){
    base+=`<g transform="rotate(${3*i})">${line(0,-346,0,i%5?-338:-332,'#543c28',i%5?1.6:3)}</g>`;
  }
  base+='<path d="M-17 -371H17L0 -343Z" fill="#a33b23"/>';
  for(let i=0;i<12;i++){
    disc+=`<g transform="rotate(${30*i})">
      <path d="M0 -317Q-62 -201 0 -52Q-108 -209 0 -317Z" fill="#97cfb8" opacity=".105"/>
      ${line(0,-310,0,-276,'#c8b184',2)}
      ${dot(0,-302,6,'url(#dc-stud)')}</g>`;
  }
  for(const r of [51,155,269,319])disc+=`<circle r="${r}" fill="none" stroke="#b7e6d3" opacity=".41" stroke-width="2"/>`;
  disc+='<path d="M-15 -296L0 -318 15 -296 0 -274Z" fill="#fed07b"/>';
  el('base').innerHTML=base;
  el('disc').innerHTML=disc;
}
// q = omega * t. Rotate each past position by its own date's change of coordinates.
function released(q,rotating){
  if(!rotating)return [R,-R*q];
  return [R*(Math.cos(q)+q*Math.sin(q)),R*(Math.sin(q)-q*Math.cos(q))];
}
function trace(q,rotating){
  let s=line(0,0,R,0,'#ffda91',3,'6 8');
  const points=Array.from({length:65},(_,i)=>released(i*q/64,rotating).join(','));
  s+=`<polyline points="${points.join(' ')}" fill="none" stroke="${mint}" stroke-width="5"/>`;
  for(let i=0;i<=8&&i*.2<=q+1e-9;i++)s+=dot(...released(i*.2,rotating),7,white);
  return s;
}
export function bindDisc(deck){
  const lab=document.querySelector('.disc-lab'),play=el('play'),time=el('time');
  const views=[...el('views').children],votes=[...el('vote').children];
  let step=0,rotating=false,u=0,origin=0,frame=0;
  instrument();
  function draw(){
    const q=u*(step===4?span:2*Math.PI),degrees=q*180/Math.PI;
    const a=rotating?0:-q,x=R*Math.cos(a),y=R*Math.sin(a);
    el('base').setAttribute('transform',`rotate(${rotating?degrees:0})`);
    el('disc').setAttribute('transform',`rotate(${rotating?0:-degrees})`);
    let wire=line(0,0,x,y,white,4),arrows='',pos=[x,y];
    if(step===0){
      wire+=label(.5*x-36*Math.sin(a),.5*y+36*Math.cos(a)+12,'R');
      arrows='<path d="M-197 -101A221 221 0 0 1 -83 -205" stroke="#ffd079" fill="none" stroke-width="6" transform="scale(-1 1)"/>';
      arrows+=arrow(106,-195,-157,29,gold)+label(133,-128,'ω');
    }else if(step<=2){
      const angle=rotating?0:-degrees;
      arrows=arrow(x,y,angle+180,124,mint)+label(.58*x+43*Math.sin(a),.58*y-43*Math.cos(a)+12,'T');
      if(rotating){
        arrows+=arrow(x,y,0,124,gold,true)+label(230,-34,'F<tspan dy="10" font-size="32">i</tspan>');
      }else{
        arrows+=arrow(x,y,angle-90,132,gold)
          +label(x+51*Math.cos(a)+79*Math.sin(a),y+51*Math.sin(a)-79*Math.cos(a)+10,'v');
      }
    }else if(step===3){
      pos=[166,0];
      wire=line(-237,0,-89,0,white,7);
      arrows=arrow(-89,0,0,119,gold)+arrow(166,0,180,119,mint)
        +label(-120,-83,'球对绳','dc-name')+label(133,-83,'绳对球','dc-name')
        +label(0,136,'接触处拆开示意','dc-name');
    }else{
      pos=released(q,rotating);wire=trace(q,rotating);
    }
    el('ball').setAttribute('transform',`translate(${pos.join(' ')})`);
    el('strings').innerHTML=wire;
    el('arrows').innerHTML=arrows;
    time.value=Math.round(1000*u);
  }
  function explain(){
    views.forEach((b,i)=>b.setAttribute('aria-pressed',String(rotating===(i===1))));
    el('track').textContent=rotating?'随盘看，球沿曲线离开。':'球沿剪断瞬间的切线匀速直行。';
    el('key').textContent=step===4&&rotating?'球相对盘运动，还要计入科里奥利力。':['俯视　·　逆时针匀速转动','青色为拉力，金色为速度。','实线为拉力，虚线为惯性离心力。','两力等大反向，受力物体不同。','虚线标出剪绳时的半径。'][step];
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=u===1?'重放':u>0?'继续':step===4?'剪绳':'转动';
  }
  const duration=()=>step===4?3600:7200;
  function tick(now){
    u=Math.min(1,(now-origin)/duration());draw();
    if(u===1)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame)return stop();
    if(u===1)u=0;
    origin=performance.now()-duration()*u;
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{u=time.value/1000;stop();draw()};
  time.onpointerup=()=>time.blur();
  el('reset').onclick=e=>{if(e.detail)e.target.blur();u=0;stop();draw()};
  for(const b of votes)b.onclick=e=>{
    if(e.detail)b.blur();
    votes.forEach(v=>v.setAttribute('aria-pressed',String(v===b)));
  };
  views.forEach((b,i)=>b.onclick=e=>{
    if(e.detail)b.blur();
    if(rotating===(i===1))return;
    if(step===4){stop();rotating=i===1;explain();draw()}
    else if(i)deck.nextFragment();
    else deck.prevFragment();
  });
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const previous=step;
    step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;rotating=step===2;
    if(step===0||step===3)u=0;
    else if(step===4)u=1;
    else if(previous===0||previous===3)u=.125;
    stop();explain();draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
