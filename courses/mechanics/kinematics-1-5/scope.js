const theta=t=>t*(4-t);
const omega=t=>4-2*t;
const mint='#75ffdb',orange='#ffac65',white='#fff5df';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const line=(x,y,u,v,color,width=2,dash='')=>
  `<path d="M${x} ${y}L${u} ${v}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
const label=(x,y,s,c=white,size=38)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}">${s}</text>`;
const x=t=>100+148*t;
const y=(t,speed)=>speed?656-34*omega(t):792-68*theta(t);

function instrument(speed){
  return `<defs>
    <radialGradient id="sc-metal">
      <stop stop-color="#e0c198"/><stop offset=".18" stop-color="#58636a"/>
      <stop offset=".76" stop-color="#183843"/><stop offset=".82" stop-color="#d8a377"/>
      <stop offset=".86" stop-color="#4e3429"/><stop offset=".96" stop-color="#be724c"/>
      <stop offset=".99" stop-color="#ffda98"/><stop offset="1" stop-color="#514842"/>
    </radialGradient>
    <pattern id="sc-grid" width="37" height="34" patternUnits="userSpaceOnUse" x="100" y="520">
      <path d="M37 0H0V34" stroke="#346771" fill="none" stroke-width="1.6"/>
    </pattern>
    <clipPath id="sc-window"><rect x="100" y="504" width="592" height="288"/></clipPath>
  </defs>
  <g transform="translate(273 235)">
    ${repeat(120,i=>`<path transform="rotate(${i*3})" d="M192 0h${i%5?7:17}" stroke="${i%5?'#447780':'#ace3cf'}" stroke-width="3"/>`)}
    <circle r="178" fill="url(#sc-metal)"/>
    <g id="sc-rotor">
      ${repeat(8,i=>`<g transform="rotate(${i*45})">
        <path d="M42 -4Q39 -15 51 -19L120 -43Q138 -47 138 -27V27Q138 47 120 43L51 19Q39 15 42 4Z" fill="#061925" stroke="#6d8583" stroke-width="3"/>
        <circle cx="156" r="6" fill="#452d22" stroke="#e4aa78" stroke-width="2"/></g>`)}
      ${line(0,0,170,0,orange,8)}<circle cx="170" r="13" fill="${orange}" stroke="${white}" stroke-width="4"/>
    </g>
    <circle r="26" fill="url(#sc-metal)"/><circle r="10" fill="#112b35"/>
    ${line(192,0,226,0,white,4)}${label(504-273,11,'0',white,30)}
    <g id="sc-arrow" fill="${mint}"><path d="M90 -132A160 160 0 0 0 -90 -132" stroke="${mint}" stroke-width="7" fill="none"/><path d="M-108 -118L-90 -148L-74 -124Z"/></g>
  </g>
  <g id="sc-read"></g>
  ${label(90,493,speed?'ω / (rad/s)':'θ / rad',mint)}
  <rect x="100" y="520" width="592" height="272" fill="#092f39"/>
  <rect x="100" y="520" width="592" height="272" fill="url(#sc-grid)"/>
  ${repeat(5,i=>line(x(i),520,x(i),792,'#37616a')+label(x(i)-10,838,i)
    +label(42,532+68*i,speed?4-2*i:4-i))}
  ${line(100,507,100,792,'#9ad7ca')+line(100,speed?656:792,708,speed?656:792,'#9ad7ca')}
  ${label(711,774,'t / s',white,34)}
  <path d="${speed?'M100 520L692 792':'M100 792Q396 248 692 792'}" fill="none" stroke="${mint}" stroke-width="6" style="filter:drop-shadow(0 0 6px #50ffca77)"/>
  <g id="sc-trace"></g>`;
}

export function bindScope(deck){
  const el=document.querySelector('#mk-1-5-02');
  const get=s=>el.querySelector(s);
  const time=get('#sc-time'),play=get('#sc-play');
  let step,t,dt,frame;
  function draw(){
    const speed=step>=3;
    const a=theta(t),w=omega(t);
    get('#sc-rotor').setAttribute('transform',`rotate(${-a*180/Math.PI})`);
    get('#sc-arrow').setAttribute('transform',`scale(${Math.sign(w)} 1)`);
    get('#sc-read').innerHTML=label(512,124,`${t.toFixed(2)} s`,white,48)
      +label(512,188,`${a.toFixed(2)} rad`,orange)
      +label(512,306,w>0?'逆时针':w<0?'顺时针':'瞬时静止',mint)
      +(step>=2?label(512,370,`${w.toFixed(2)} rad/s`):'');
    let trace='';
    if(step===0)trace=line(100,792,692,792,orange,4,'12 10');
    if(step===1||step===2){
      const slope=step===1?2-dt:2;
      const h=u=>y(1,false)-68*slope*(u-1);
      trace=`<g clip-path="url(#sc-window)">${line(x(0),h(0),x(4),h(4),orange,4)}</g>`;
      if(step===1)trace+=`<circle cx="${x(1+dt)}" cy="${h(1+dt)}" r="9" fill="${white}"/>`;
      get('#sc-avg').textContent=`${slope} rad/s`;
    }
    get('#sc-trace').innerHTML=trace+line(x(t),520,x(t),792,orange,3,'7 7')
      +`<circle cx="${x(t)}" cy="${y(t,speed)}" r="10" stroke="#071f2a" stroke-width="3" fill="${orange}"/>`
      +label(496,493,['起止角相同','　割线','　切线','斜率为负',''][step],orange);
    time.value=t;
    play.textContent=frame?'暂停':t===4?'重播':'播放';
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
  }
  function seek(value){stop();t=value;draw()}
  play.onclick=()=>{
    play.blur();
    if(frame)return seek(t);
    if(t===4)t=0;
    const start=performance.now()-t*1000;
    function tick(now){
      t=Math.min(4,Math.max(0,Math.round((now-start)/10)/100));
      frame=t<4?requestAnimationFrame(tick):0;
      draw();
    }
    frame=requestAnimationFrame(tick);
    draw();
  };
  time.oninput=()=>seek(+time.value);
  time.onpointerup=()=>time.blur();
  get('#sc-reset').onclick=e=>{e.target.blur();seek(0)};
  get('#sc-turn').onclick=e=>{e.target.blur();seek(2)};
  function select(key,value){
    el.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===value));
  }
  for(const b of el.querySelectorAll('[data-dt]'))b.onclick=()=>{
    b.blur();select('dt',b.dataset.dt);dt=+b.dataset.dt;draw();
  };
  for(const b of el.querySelectorAll('[data-still]'))b.onclick=()=>{
    b.blur();select('still',b.dataset.still);seek(2);
    get('#sc-reply').textContent=(b.dataset.still==='no'?'对。':'看图，')+'2 s 时，角坐标为 4 rad。';
  };
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.sc-story>div').forEach((node,i)=>node.hidden=i!==step);
    get('.sc-bar').hidden=step===1||step===2;
    get('.sc-view').innerHTML=instrument(step>=3);
    get('#sc-reply').textContent='';
    select('still',null);select('dt','1');dt=1;
    seek([0,1,1,1,2][step]);
  }
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
  update();
}

