const mass=3000, g=9.8, height=1.5, fall=Math.sqrt(2*height/g);
const mint='#86eee2', fire='#ffb565';
const text=(x,y,s,color='#fff1d7',size=40)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="${size}">${s}</text>`;
const line=(d,c,w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
const metal=(id,colors,vertical=false)=>`<linearGradient id="fg-${id}" x2="${vertical?0:1}" y2="${vertical?1:0}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const defs=`<defs>
 ${metal('steel',['#172732','#576873','#aec2c3','#64747c','#35424f','#14212c','#667c84'])}
 ${metal('face',['#a0b7ba','#607783','#334855','#26343e','#172630','#332b28','#ac5731'],true)}
 ${metal('heat',['#ad3114','#ff641d','#ffb232','#fff1b7','#ffc446','#ff6b16','#bb3315'])}
 ${metal('bed',['#ec9856','#553a35','#26282b','#121c25'],true)}
 <radialGradient id="fg-glow"><stop stop-color="#ffb334" stop-opacity=".96"/><stop offset=".43" stop-color="#ff5d13" stop-opacity=".4"/><stop offset="1" stop-color="#ff5100" stop-opacity="0"/></radialGradient>
 <pattern id="fg-grain" width="9" height="6" patternUnits="userSpaceOnUse"><path d="M0 2H9" stroke="#ffe5c4" opacity=".12"/></pattern>
 </defs>`;

function hammer(y){
  return `<g data-hammer="" transform="translate(0 ${y})">
    <path d="M304 -490H426V-111H304Z" fill="url(#fg-steel)"/>
    <path d="M279 -155H451L466 -127H264Z" fill="url(#fg-face)" stroke="#89989c"/>
    <path d="M228 -127H502L520 -109V-38H210V-109Z" fill="url(#fg-face)" stroke="#849399" stroke-width="2"/>
    <rect x="211" y="-113" width="307" height="74" fill="url(#fg-grain)"/>
    ${[218,475].map(x=>`<rect x="${x}" y="-112" width="37" height="72" fill="url(#fg-steel)"/>`).join('')}
    ${[278,452].map(x=>`<circle cx="${x}" cy="-82" r="12" fill="#1a2931" stroke="#73838b" stroke-width="3"/><circle cx="${x}" cy="-83" r="7" fill="url(#fg-steel)"/>`).join('')}
    ${text(365,-69,'3 t')}
    <path d="M235 -37H495L466 -12H264Z" fill="url(#fg-bed)"/>
    <rect x="264" y="-13" width="202" height="13" fill="#59342a"/>
    ${line('M264 -1H466','#ffaf60',3)}
  </g>`;
}

function press(step){
  const tracks=[170,523].map(x=>`<g transform="translate(${x} 0)">
    <rect y="14" width="37" height="514" fill="url(#fg-steel)"/>
    <path d="M9 18V496" stroke="#d1d9cc" opacity=".43" stroke-width="3"/>
    ${Array.from({length:11},(_,j)=>`<circle cx="23" cy="${39+43*j}" r="4" fill="#0a1820"/>`).join('')}
  </g>`).join('');
  return `${tracks}
   <rect x="146" y="4" width="438" height="40" fill="url(#fg-face)"/>
   <ellipse cx="365" cy="476" rx="305" ry="185" fill="url(#fg-glow)"/>
   <path d="M184 498H546L582 542H148Z" fill="url(#fg-bed)"/>
   <rect x="100" y="541" width="530" height="43" fill="url(#fg-face)"/>
   <rect x="107" y="550" width="516" height="27" fill="url(#fg-grain)"/>
   <rect x="207" y="458" width="316" height="40" rx="6" fill="url(#fg-heat)"/>
   ${line('M215 459H515','#ffdd87',4)}
   ${line('M220 470h73m22 14h60m45 -6h86m-196 -12h72m-133 22h45','#ffeb9c',2)}
   ${hammer(step===3?458:206)}
   ${step===3?'':`<g stroke="#bbd0d4" fill="none" stroke-width="2">
     <path d="M74 206H262M74 458H207" stroke-dasharray="7 7"/>
     <path d="M87 206V293M87 367V458M80 224L87 206L94 224M80 440L87 458L94 440"/>
     </g>${text(83,344,'1.5 m')}`}`;
}

// Direction diagram for the hammer only. Arrows are not scaled to magnitude.
function forces(){
  return `${text(345,75,'锤的受力',mint)}
    <rect x="243" y="274" width="204" height="103" rx="9" fill="url(#fg-face)" stroke="#8199a1" stroke-width="2"/>
    <rect x="244" y="277" width="202" height="96" fill="url(#fg-grain)"/>
    ${line('M345 326V149',mint,7)}<path d="M331 155L345 121L359 155Z" fill="${mint}"/>
    ${line('M345 326V453',fire,7)}<path d="M331 450L345 482L359 450Z" fill="${fire}"/>
    <circle cx="345" cy="326" r="10" fill="#fff6dc"/>
    ${text(405,212,'N',mint,48)}${line('M386 164H424',mint,3)}
    ${text(421,442,'Mg',fire,46)}
    ${text(345,566,'箭长仅示意', '#c5d5d9')}`;
}

function timeline(){
  const x=64+546*fall/(fall+.1);
  return `${text(338,92,'两段时间', '#fff1d7',45)}
    ${text(338,166,'τ = 0.10 s',fire)}
    ${[64,x,610].map(a=>line(`M${a} 242V478`,'#627984')).join('')}
    ${line('M64 314H610',fire,13)}
    ${line(`M${x} 439H610`,mint,13)}
    ${text(252,284,'重力',fire)}${text(374,452,'支持力',mint)}
    ${text(64,221,'释放')}${text(x-42,221,'接触')}${text(610,221,'停止')}
    ${text((64+x)/2,531,'自由下落')}${text((x+610)/2,531,'τ',mint,46)}`;
}

export function bindForge(deck){
  const page=document.getElementById('imp-4-1-05'), get=s=>page.querySelector(s);
  const svg=get('svg'),slider=get('#fg-time'),play=get('#fg-play'),reset=get('#fg-reset');
  const options=[...page.querySelectorAll('[data-ms]')];
  let frame=0;
  function seek(p){
    slider.value=p;
    const u=p/100, t=u*fall;
    get('[data-hammer]').setAttribute('transform',`translate(0 ${206+252*u*u})`);
    get('#fg-t').value='t = '+t.toFixed(3)+' s';
    get('#fg-v').value='v = '+(p?'−':'')+(g*t).toFixed(2)+' m/s';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+slider.value===100?'重播':'慢放';
  }
  slider.oninput=()=>{seek(+slider.value);stop()};
  slider.onpointerup=()=>slider.blur();
  reset.onclick=()=>{seek(0);stop()};
  play.onclick=()=>{
    if(frame)return stop();
    const start=+slider.value===100?0:+slider.value, origin=performance.now();
    play.textContent='暂停';
    function tick(now){
      const p=Math.min(100,start+Math.round((now-origin)/36));
      seek(p);
      if(p===100)return stop();
      frame=requestAnimationFrame(tick);
    }
    tick(origin);
  };
  function select(ms){
    const net=mass*g*fall/ms; // kg·m/s divided by ms gives kN
    get('#fg-duration').value=(ms/1000).toFixed(2)+' s';
    get('#fg-net').value=net.toFixed(1)+' kN';
    get('#fg-load').value=(net+mass*g/1000).toFixed(1)+' kN';
    for(const b of options)b.setAttribute('aria-pressed',+b.dataset.ms===ms);
  }
  for(const b of options)b.onclick=()=>select(+b.dataset.ms);
  for(const b of [...options,play,reset])b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;
    svg.innerHTML=defs+(step===2?forces():step===4?timeline():press(step));
    svg.setAttribute('aria-label',['落锤距工件一点五米','落锤自由下落至接触工件','锤受向上的平均支持力和向下的重力','锤与工件接触','重力作用全程，支持力只作用于接触阶段'][step]);
    if(step===1){seek(0);stop()}
    if(step===3)select(100);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  sync();
}
