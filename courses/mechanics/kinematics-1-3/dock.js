const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const H=3, rate=1, scale=70, min=1.5, max=6;
const lengthAt=s=>Math.hypot(s,H);

function harbour(){
  return `<defs>
    <linearGradient id="dk-sky" x2="0" y2="1"><stop stop-color="#4cb5c5"/><stop offset=".68" stop-color="#b9e1cd"/><stop offset="1" stop-color="#ffe0a1"/></linearGradient>
    <linearGradient id="dk-paper"><stop offset=".43" stop-color="#fff3d6"/><stop offset=".62" stop-color="#fff3d6" stop-opacity="0"/></linearGradient>
    <linearGradient id="dk-water" x2="0" y2="1"><stop stop-color="#198d92"/><stop offset="1" stop-color="#073e51"/></linearGradient>
    <path id="dk-gull" d="M-32 -10Q-9 -13 0 0Q12 -19 36 -16Q13 -11 1 6Z" fill="#164956"/>
  </defs>
  <rect width="1600" height="624" fill="url(#dk-sky)"/>
  <circle cx="1218" cy="185" r="119" fill="#ffdb79"/>
  <path fill="#fff6db" d="M863 228Q929 207 971 211Q1007 164 1069 196Q1130 193 1171 219H1293L1103 232ZM1251 124H1401Q1440 92 1495 110L1600 121V135Z"/>
  <use href="#dk-gull" x="1095" y="118"/><use href="#dk-gull" transform="translate(1030 155) scale(.6)"/><use href="#dk-gull" transform="translate(1150 148) scale(.52)"/>
  <path fill="#74afa3" d="M600 415L864 275 1054 366 1137 355 1243 395 1463 285H1600V526H600Z"/>
  <path fill="#397d79" d="M600 434L857 315 977 398 1071 413 1130 457 1250 470 1460 411H1600V535H600Z"/>
  ${repeat(16,i=>`<g transform="translate(${790+i*20} ${406+i*4+13*Math.sin(i*8)})"><path fill="#ffe4ad" d="M0 0V-26H29V0Z"/><path fill="#bb492e" d="M-3 -25L11 -39 31 -25Z"/><path stroke="#135063" stroke-width="6" d="M8 -17v6m11 -6v6"/></g>`)}
  <path fill="#16596a" d="M600 397L894 420 990 456 1122 475 1171 495H600Z"/>
  <path fill="#8dd3bc" d="M0 495H1600V625H0Z"/>
  ${repeat(59,i=>`<path d="M${680+i*167%856} ${499+i*23%123}l${22+i*47%103} -2 -23 4Z" fill="#ffedbe" opacity=".68"/>`)}
  <rect width="1600" height="623" fill="url(#dk-paper)"/>
  <g transform="translate(1517 348)">
    <path fill="#fff7db" d="M-54 0L-31 -179H31L54 0Z"/>
    <path fill="#df512c" d="M-42 -87L-36 -134H36L42 -87ZM-53 -8L-48 -48H48L53 -8Z"/>
    <path fill="#183b50" opacity=".25" d="M5 -179H31L54 0H8Z"/>
    <path fill="#0f4155" d="M-43 -168V-182H-27V-223H27V-182H43V-168Z"/>
    <path fill="#fbc764" d="M-19 -213H19V-187H-19Z"/>
    <path stroke="#153d4a" stroke-width="4" d="M0 -263V-225M-44 -176v-23h88v23M0 -148v19M0 -77v19"/>
    <path fill="#d74220" d="M-40 -222L0 -249 40 -222Z"/>
  </g>
  <path fill="#195563" d="M1600 313L1482 326 1441 367 1454 445 1410 478V641H1600Z"/>
  <path fill="#f4a552" d="M1600 357L1495 364 1460 397 1494 423 1454 496 1530 473 1565 424Z"/>
  <path fill="#0e3f4c" d="M1410 425H1600V623H1410Z"/>
  ${repeat(14,i=>`<path d="M${1416+i*14} 437v184" stroke="#286471" stroke-width="6"/>`)}
  <rect y="623" width="1600" height="277" fill="url(#dk-water)"/>
  ${repeat(134,i=>`<path d="M${i*157%1600} ${630+i*31%114}l${i*11%93+14} -3 -25 6Z" fill="#9ee3c8" opacity=".27"/>`)}
  <path d="M1410 413V623h-20v-20h20" fill="none" stroke="#f9f1c6" stroke-width="3"/>
  <text x="1434" y="540" fill="#fff1c4">h</text>
  <path d="M1410 413H1600" stroke="#173648" stroke-width="6"/>
  <path d="M1470 390h102m-17 -10 17 10 -17 10" fill="none" stroke="#fff3cb" stroke-width="5"/>
  <text x="1490" y="369" fill="#123949" stroke="#fff1cb" stroke-width="5" paint-order="stroke">v₀</text>
  <path id="dk-rope" stroke="#103747" stroke-width="6"/>
  <text id="dk-L" stroke="#fff4d0" stroke-width="8" paint-order="stroke">L</text>
  <circle cx="1410" cy="413" r="19" fill="#f6c752" stroke="#173e4c" stroke-width="7"/>
  <circle cx="1410" cy="413" r="6"/>
  <path id="dk-span" fill="none" stroke="#fffadc" stroke-width="3"/>
  <text id="dk-s" y="722" fill="#fffadc">s</text>
  <g id="dk-boat">
    <path fill="#113e4f" d="M-190 -47H8L0 0H-160Z"/>
    <path fill="#d94825" d="M-189 -45H8L5 -25H-176Z"/>
    <path fill="#ffedbb" d="M-196 -52H12V-42H-196ZM-151 -52V-95H-63L-43 -52Z"/>
    <path fill="#1b5663" d="M-141 -87H-116V-62H-141ZM-107 -87H-78L-67 -62H-107Z"/>
    <path stroke="#113e4f" stroke-width="8" d="M-160 -96H-54M-125 -96V-154"/>
    <path fill="#e94424" d="M-127 -152L-185 -141 -127 -126Z"/>
    <circle cx="-52" cy="-41" r="17" fill="#ed522c" stroke="#fff6d6" stroke-width="6"/>
    <path stroke="#fff3cb" stroke-width="4" d="M-194 1H10M-171 12h81M-66 9h46"/>
    <circle r="7" fill="#113e4f"/>
    <g id="dk-angle"><path d="M98 0A98 98 0 0 0 78.4 -58.8" fill="none" stroke="#154051" stroke-width="3"/><text x="111" y="-19">θ</text></g>
    <path id="dk-arrow" stroke="#b12f16" stroke-width="7" fill="none"/>
  </g>`;
}

export function initDock(deck){
  const slide=document.getElementById('mk-1-3-13');
  const get=id=>slide.querySelector('#dk-'+id);
  slide.querySelector('.dk-art').innerHTML=harbour();
  const range=slide.querySelector('input'), play=get('play');
  const choices=slide.querySelectorAll('[data-trend]');
  let frame=0,step=0;
  function draw(s){
    const L=lengthAt(s), v=rate*L/s, a=rate**2*H**2/s**3;
    const x=1410-scale*s;
    range.value=s;
    get('boat').setAttribute('transform',`translate(${x} 623)`);
    get('rope').setAttribute('d',`M${x} 623L1410 413`);
    get('L').setAttribute('x',(1410+x)/2-40);
    get('L').setAttribute('y',500);
    get('span').setAttribute('d',`M${x} 644V684M${x} 665H1410M1410 644V684`);
    get('s').setAttribute('x',(x+1410)/2-9);
    get('angle').style.display=step===3?'':'none';
    get('arrow').setAttribute('d',step>=2?`M0 0h${43*v}m-12 -9 12 9 -12 9`:'');
    const readings=["斜绳长 L　　水平距离 s　　滑轮高度 h","船向岸边运动，离岸距离 s 在减小。","斜绳比水平距离长，船速大于收绳速率。","沿绳分量保持不变，船速就要增大。","船距越小，加速度越大，方向始终指向岸边。"];
    if(step===5)get('readings').textContent=`s = ${s.toFixed(2)} m    v = ${v.toFixed(2)} m/s    a = ${a.toFixed(3)} m/s²`;
    else get("readings").textContent=readings[step];
    play.textContent=frame?'暂停':s<=min?'重播':'收绳';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(s){stop();draw(s)}
  range.oninput=()=>seek(+range.value);
  range.onpointerup=()=>range.blur();
  play.onclick=()=>{
    play.blur();
    if(frame)return seek(+range.value);
    const start=performance.now(),initial=lengthAt(+range.value<=min?max:+range.value);
    function tick(now){
      const L=initial-rate*Math.max(0,now-start)/1000;
      if(L<=lengthAt(min))return seek(min);
      draw(Math.sqrt(L*L-H*H));
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  slide.querySelectorAll('[data-distance]').forEach(btn=>btn.onclick=()=>{btn.blur();seek(+btn.dataset.distance)});
  get('answer').onclick=()=>{get('answer').blur();get('reason').hidden=false};
  choices.forEach(btn=>btn.onclick=()=>{
    btn.blur();
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    get('hint').textContent={
      same:'匀速缩短的是斜绳。水平距离也匀速减小吗？',
      slow:'船越靠岸，绳子越陡。再看船速沿绳的分量。',
      fast:'对。试着用斜绳与水平距离的关系证明。'
    }[btn.dataset.trend];
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.dk-story>div').forEach((item,i)=>item.hidden=i!==step);
    choices.forEach(btn=>btn.removeAttribute('aria-pressed'));
    get('hint').textContent='';
    get('reason').hidden=true;
    get('controls').hidden=step!==5;
    seek(step===5?max:4);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
