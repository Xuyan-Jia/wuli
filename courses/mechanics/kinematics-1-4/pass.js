const cream='#fff4dc',mint='#87e6d5',orange='#ffad64',ink='#112c37';
const text=(x,y,s,c=cream)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${s}</text>`;
const line=(x,y,u,v,c,w=3,d='')=>`<path d="M${x} ${y}L${u} ${v}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="11" stroke="${ink}" stroke-width="4" fill="${c}"/>`;
const num=x=>Number(x.toFixed(3)).toString().replace('-','−');
function scene(){
  const trees=Array.from({length:92},(_,i)=>{
    const x=825+9*i,y=290+115*Math.cos((x-1210)/230)+15*Math.sin(i*.4),h=29+27*Math.sin(16*i);
    return `<path d="M${x-15} ${y}l15 -${h} 15 ${h}v130h-30Z" fill="#112c37"/>`;
  }).join('');
  return `<defs>
    <linearGradient id="ps-dawn" x2="0" y2="1"><stop stop-color="#b65f58"/><stop offset=".48" stop-color="#ffb66d"/><stop offset="1" stop-color="#ffc794"/></linearGradient>
    <clipPath id="ps-window"><path d="M850 0H1600V422H850Z"/></clipPath>
    <path id="ps-road" d="M890 525a330 330 0 0 1 660 0"/>
  </defs>
  <g clip-path="url(#ps-window)">
    <path fill="url(#ps-dawn)" d="M850 0H1600V422H850Z"/>
    <circle cx="1360" cy="95" r="76" fill="#ffe3a2"/>
    <path fill="#fac599" d="M850 70l192 5-97 6H850ZM1230 67l217 7-186 2ZM1264 91l320 6-216 3Z"/>
    <path fill="#ac5650" d="M850 142L1020 36l128 99 94-63 118 106 167-132 90 80v310H850Z"/>
    <path fill="#ffcc95" d="M954 77l66-41 80 62-67-34-14 9-2-18ZM1420 131l107-85-48 64 5-20Z"/>
    <path fill="#584856" d="M850 82l101 82 35-28 124 91 178-118 112 91 57-42 186 103v201H850Z"/>
    <path fill="#30535a" d="M850 178l260 119 59-47 121 41 190-123 121-62v330H850Z"/>
    <path fill="#1c4047" d="M850 235l221 94 223-15 306-98v235H850Z"/>
    ${trees}
    <g fill="none"><use href="#ps-road" stroke="#d69f69" stroke-width="84"/><use href="#ps-road" stroke="#243239" stroke-width="75"/><use href="#ps-road" stroke="#f7d8aa" stroke-width="3" stroke-dasharray="20 16"/></g>
  </g>
  ${text(1030,466,'速度 v',mint)}${text(1375,466,'切向加速度',orange)}
  <g class="ps-live"></g>`;
}
function arrow(y,length,c,id){
  if(!length)return '';
  const w=Math.abs(length);
  return `<path data-dir="${id}" transform="translate(0 ${y}) scale(${Math.sign(length)} 1)" d="M0 -5H${w-23}v-10l23 15-23 15v-10H0Z" fill="${c}" stroke="${ink}" stroke-width="5" paint-order="stroke"/>`;
}
function car(t,v){
  const a=-.2*(t-50)**2/200;
  return `<g class="ps-car" transform="translate(${1220+330*Math.sin(a)} ${525-330*Math.cos(a)}) rotate(${a*180/Math.PI})">
    <rect x="-46" y="-22" width="92" height="46" rx="14" fill="#071d27"/>
    <rect x="-44" y="-21" width="88" height="41" rx="12" fill="#f47843"/>
    <path fill="#193545" d="M-29 -16H20L29 -11V11L20 16H-29Z"/>
    <rect x="-18" y="-15" width="29" height="30" rx="4" fill="#e86032"/>
    <path stroke="#ffe08a" stroke-width="6" d="M40 -15v10M40 5v10"/>
    ${dot(0,0,cream)}${arrow(-57,v?Math.sign(v)*(39+4*Math.abs(v)):0,mint,'v')}${arrow(55,-81,orange,'a')}
  </g>`;
}
function graph(t,v,step){
  const x=920+10*(t-20),y=676-8*v;
  return text(1025,542,'v<tspan dy="10" font-size="32">τ</tspan><tspan dy="-10"> (m/s)</tspan>',mint)+(step===4?text(1370,542,'速率 (m/s)',cream):'')+
    line(920,565,920,795,cream)+line(891,676,1564,676,cream)+
    '<path fill="#fff4dc" d="M910 570l10-22 10 22ZM1550 666l22 10-22 10Z"/>'+
    text(877,593,'12')+text(885,689,'0')+text(874,785,'−12')+
    [20,50,80].map((u,i)=>text(920+i*300,824,u)).join('')+text(1415,824,'t (s)')+
    line(1220,565,1220,781,'#749299',2,'8 8')+
    (step===4?line(920,580,1220,676,cream,14)+line(1220,676,1520,580,cream,7,'14 8'):'')+
    line(920,580,1520,772,mint,6)+line(x,676,x,y,orange,6)+
    (step===4&&v<0?line(x,676,x,1352-y,cream,3,'6 5')+dot(x,1352-y,cream):'')+dot(x,y,mint);
}
export function bindPass(deck){
  const el=document.querySelector('#mk-1-4-10'),get=s=>el.querySelector(s),clock=get('#ps-clock'),play=get('#ps-play');
  get('.ps-scene').innerHTML=scene();
  let step=0,t=30,frame=0;
  function draw(){
    const v=.4*(50-t),s=500-.2*(t-50)**2;
    get('.ps-live').innerHTML=car(t,v)+(step?graph(t,v,step):
      text(1220,625,'30 s　·　向右行驶')+text(1220,718,'50 s 后　？',orange));
    el.querySelectorAll('[data-time]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.time)===t));
    const read=get('.ps-story>div:not([hidden]) .ps-read');
    if(read)read.innerHTML=(step===4?num(t)+' s　': 's = '+num(s)+' m　')+'v<sub>τ</sub> = '+num(v)+' m/s'+(step===4?'　速率 '+num(Math.abs(v))+' m/s':'');
    clock.value=t;
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='播放';
  }
  function start(){
    if(t>=80)t=20;
    const initial=t,begin=performance.now();
    play.textContent='暂停';
    function tick(now){
      t=Math.min(80,Math.round(initial*10+Math.max(0,now-begin)/20)/10);
      draw();
      if(t<80)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  clock.oninput=()=>{stop();t=Number(clock.value);draw()};
  clock.onpointerup=()=>clock.blur();
  el.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    b.blur();
    if(b===play){if(frame)stop();else start();return}
    if(b.dataset.guess){
      el.querySelectorAll('[data-guess]').forEach(x=>x.setAttribute('aria-pressed',x===b));
      get('#ps-hint').textContent={up:'对。换向后，车沿负方向越走越快。',down:'切向分量为负，速度也为负时呢？',still:'只在换向的那一刻，速度为零。'}[b.dataset.guess];
    }
    if(b.dataset.time){stop();t=Number(b.dataset.time);draw()}
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.ps-story>div').forEach((x,i)=>x.hidden=i!==step);
    get('#ps-hint').textContent='';
    el.querySelectorAll('[data-guess]').forEach(x=>x.setAttribute('aria-pressed','false'));
    t=[30,30,50,70,30][step];draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
