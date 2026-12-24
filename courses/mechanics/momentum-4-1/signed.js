const X=t=>82+132*t;
const F=t=>4-2*t, I=t=>t*(4-t), P=t=>I(t)-3;
const mint='#76e9df', coral='#ff9d82', gold='#ffce83';
const number=v=>v.toFixed(2).replace('-','−');
const label=(x,y,s,c='#d9e7e8',size=32)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle">${s}</text>`;
const line=(d,c,width=2,attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${width}" fill="none" ${attr}/>`;
const pin=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="#071c28" stroke-width="3"/>`;

function chart(svg,force){
  const Y=v=>force?220-39*v:154-68*v, zero=Y(0);
  let grid='', ticks='';
  for(let i=0;i<=4;i++){
    grid+=line(`M${X(i)} 54V376`,'#375461',1.5,'stroke-dasharray="5 6"');
    ticks+=label(i?X(i):54,zero+(force&&i>2?-14:36),i);
  }
  for(const v of force?[-4,-2,2,4]:[-3,-2,-1,1]){
    grid+=line(`M76 ${Y(v)}H610`,'#385564',1.5,'stroke-dasharray="5 6"');
    ticks+=label(45,Y(v)+10,String(v).replace('-','−'));
  }
  const unit=force?'F':'p';
  svg.innerHTML=`<defs>
   <pattern id="sa-hatch-${unit}" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M0 13L13 0" stroke="${coral}" stroke-width="3"/></pattern>
   </defs>${grid}<g class="shade"></g><g class="guide"></g>
   ${line('M82 388V24M74 41L82 24L90 41M72 '+zero+'H674m-16 -8l16 8l-16 8','#b6ced3',2.5)}
   ${ticks}${label( force?203:277,39,'<tspan font-style="italic">'+unit+'</tspan><tspan dy="7" font-size="26" font-style="italic">x</tspan><tspan dy="-7">'+(force?' / N':' / (kg·m/s)')+'</tspan>','#eef7f6',37)}
   ${label(644,zero+(force?45:-18),'<tspan font-style="italic">t</tspan> / s','#eef7f6',34)}
   <g class="plot"></g>`;
  return (t,step)=>{
    const x=X(t), y=Y(force?F(t):P(t)), live=step===2;
    let shade='', plot='';
    if(force){
      if(step){
        const a=Math.min(2,t);
        shade=`<path d="M82 220V64L${X(a)} ${Y(F(a))}V220Z" fill="${mint}" opacity=".34"/>`;
        if(t>2){
          const d=`M346 220H${x}V${y}Z`;
          shade+=`<path d="${d}" fill="${coral}" opacity=".23"/><path d="${d}" fill="url(#sa-hatch-F)" opacity=".74"/>`;
        }
        if(t>=1)shade+=label(152,193,'+',mint,60);
        if(t>=3.8)shade+=label(550,290,'−','#fff3dd',60);
      }
      plot=line('M82 64L346 220',mint,6)+line('M346 220L610 376',coral,6)+pin(346,220,gold);
      if(step===3)plot+=label(451,143,'合力变号',gold,40);
    }else{
      // The quadratic Bézier control ordinate follows from p'(0)=4.
      plot=line(`M82 358Q${X(t/2)} ${Y(-3+2*t)} ${x} ${y}`,gold,6);
      if(step===3){
        for(const a of [1,3])plot+=pin(X(a),zero,mint)+label(X(a)+(a===1?-47:46),101,'掉头',mint,40);
        plot+=pin(346,Y(1),gold);
      }
    }
    svg.querySelector(".guide").innerHTML=live?line(`M${x} 54V380`,'#fff8df',2.5,'stroke-dasharray="7 6"'):'';
    if(live)plot+=pin(x,y,'#fff8df');
    svg.querySelector('.shade').innerHTML=shade;
    svg.querySelector('.plot').innerHTML=plot;
  };
}

export function bindSigned(deck){
  const page=document.getElementById('imp-4-1-03'), get=s=>page.querySelector(s);
  const force=chart(get('.force'),true), momentum=chart(get('.momentum'),false);
  const time=get('#sa-time'), run=get('#sa-run'), reset=get('#sa-zero');
  let step=0,frame=0;
  function show(t){
    time.value=t;
    force(t,step);
    momentum(t,step);
    get('#sa-t').value=t.toFixed(1)+' s';
    get('#sa-i').value=number(I(t));
    get('#sa-p').value=number(P(t));
    get('#sa-dir').textContent=P(t)>0?'向右运动':P(t)<0?'向左运动':'瞬时静止';
  }
  function pause(){
    cancelAnimationFrame(frame);
    frame=0;
    run.textContent=Number(time.value)===4?'重播':'播放';
  }
  time.oninput=()=>{pause();show(+time.value)};
  time.onpointerup=()=>time.blur();
  reset.onclick=()=>{show(0);pause()};
  run.onclick=()=>{
    if(frame)return pause();
    const start=+time.value===4?0:+time.value, origin=performance.now();
    run.textContent='暂停';
    function tick(now){
      const t=Math.min(4,start+Math.round((now-origin)/200)/10);
      if(t!==+time.value)show(t);
      if(t>=4)return pause();
      frame=requestAnimationFrame(tick);
    }
    tick(origin);
  };
  for(const b of [reset,run])b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    pause();
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;
    show(step===2?2:4);
    pause();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  window.addEventListener('pagehide',pause);
  sync();
}
