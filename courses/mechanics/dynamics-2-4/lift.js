
const el=id=>document.getElementById('lf-'+id);
const mint='#97f4de',gold='#ffd290',rose='#ffa98b',ink='#11172f';
const path=(d,c,w=2,dash='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const text=(x,y,t,cls='')=>`<text x="${x}" y="${y}" class="${cls}">${t}</text>`;
function skyline(){
  let seed=41,city='';
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let j=0;j<110;j++)city+=rect(790*rnd(),430*rnd(),2,2,'#fff7d8');
  for(let level=0;level<3;level++){
    const color=['#895e79','#483d61','#232440'][level];
    for(let x=-20;x<800;){
      const w=48+Math.floor(rnd()*53),y=275+118*level+Math.floor(rnd()*226);
      city+=rect(x,y,w,900-y,color)+rect(x+w*.2,y-18,w*.6,20,color);
      if(rnd()>.45)city+=path(`M${x+w/2} ${y}v-63`,color,3);
      for(let i=x+9;i<x+w-6;i+=13)for(let k=y+10;k<890;k+=19){
        if(rnd()>.68)city+=rect(i,k,5,9,rnd()>.5?'#ffcf88':'#b79185');
      }
      x+=w+6;
    }
  }
  return city;
}
function cabin(){
  return `<defs>
    <linearGradient id="lf-sky" x2="0" y2="1"><stop stop-color="#161e49"/><stop offset=".31" stop-color="#755b8c"/><stop offset=".54" stop-color="#ffab7a"/><stop offset="1" stop-color="#251e46"/></linearGradient>
    <linearGradient id="lf-edge"><stop stop-color="#11172f" stop-opacity="0"/><stop offset="1" stop-color="#11172f"/></linearGradient>
    <linearGradient id="lf-glass" x2="0" y2="1"><stop stop-color="#232347"/><stop offset=".54" stop-color="#64415e"/><stop offset="1" stop-color="#161934"/></linearGradient>
    <radialGradient id="lf-glow"><stop stop-color="#ffe6a5" stop-opacity=".8"/><stop offset="1" stop-color="#ffd594" stop-opacity="0"/></radialGradient>
  </defs>
  ${rect(0,0,800,900,'url(#lf-sky)')}
  <circle cx="107" cy="214" r="99" fill="url(#lf-glow)"/><circle cx="107" cy="214" r="44" fill="#fff1bf"/>
  <g id="lf-city">${skyline()}</g>
  ${rect(590,0,211,900,'url(#lf-edge)')}
  ${path('M338 0V100M358 0V100M378 0V100M398 0V100M418 0V100M438 0V100',ink,7)}
  ${rect(175,85,426,738,ink)}${rect(197,183,382,502,'url(#lf-glass)')}
  ${path('M186 813V96H590V813ZM197 684V108H579V684ZM176 697H600M176 173H600',gold,3)}
  ${path('M212 672V198H565V672M229 672V213H548V672','#e2abc7',1.4)}
  <path d="M252 184H525L579 684H197Z" fill="#ffe2ac" opacity=".07"/>
  ${path('M257 184H520','#fff2bf',9)}
  <g id="lf-rider" transform="translate(388 0)">
    <path fill="#16182e" d="M-32 333Q-64 344 -66 385L-69 489L-54 491L-43 409L-37 473L-43 537L-37 646H-4L2 497L17 646H48L42 525L39 464L40 392L54 478L70 475L60 367Q56 339 20 330Z"/>
    <path fill="#f4b483" d="M-23 301L-22 338L12 352L16 320L29 318L32 297L40 294L31 279Q29 243 -9 245L-31 268Z M-68 489L-65 511Q-57 522 -54 508L-54 489ZM54 478L60 499Q72 507 72 490L69 475Z"/>
    <path fill="#12172f" d="M-24 315Q-67 276 -30 246Q-14 227 18 243Q40 249 35 269L6 269L-3 292L-13 285L-11 300Z M-37 630V650H-1Q15 648 7 641L-8 632ZM17 632V650H76Q73 639 46 632Z"/>
    <path fill="#257581" d="M-29 326Q-60 335 -66 362L-75 483L-51 487L-41 402L-52 474L42 478L45 399L52 474L75 469L59 360Q52 333 15 328L6 355Z"/>
    <path fill="#153953" d="M-41 401L-29 367L-30 448L-4 472L-52 474Z M10 354L27 373L12 394L6 470Z"/>
    <path fill="#ff9966" d="M-34 322L18 326L24 344L8 351L29 419L11 425L-4 350L-35 340Z"/>
    ${path('M32 270L40 294L32 297L29 318L16 320M45 399L52 474L75 469L59 360Q52 333 20 328',gold,2)}
  </g>
  ${rect(273,650,230,23,'#8694b2')}${rect(273,650,230,5,mint)}
  <g id="lf-display"></g>`;
}
function vector(x,y,L,c,dashed=false){
  const s=Math.sign(L);
  return path(`M${x} ${y}v${L-s*16}`,c,6,dashed?'12 9':'')+`<path d="M${x} ${y+L}l-11 ${-22*s}h22Z" fill="${c}"/>`;
}
function plot(t,n){
  let grid='';
  [618,588,558].forEach((v,i)=>{
    const y=34+53*i;
    grid+=text(58,y+11,v+' N')+path(`M135 ${y}H645`,'#555c79');
  });
  for(let j=0;j<=3;j++)grid+=text(135+j*170,195,2*j+' s');
  el('plot').innerHTML=grid+path('M135 34H305M305 87H475M475 140H645',mint,6)
    +path('M305 34V87M475 87V140M645 140V87',mint,2,'5 6')
    +path(`M${135+85*t} 10V158`,gold,2)
    +`<circle cx="${135+85*t}" cy="${87+(588-n)*53/30}" r="10" fill="${gold}"/>`;
}
function draw(step,t){
  const phase=t<2?0:t<4?1:t<6?2:3;
  const a=step===4?-9.8:step===3?[.5,0,-.5,0][phase]:.5;
  const n=Math.round(60*(9.8+a));
  const h=t<2?t*t/4:t<4?t-1:4-(6-t)**2/4;
  el('city').setAttribute('transform',`translate(0 ${step===3?h*45:0})`);
  const title=step===4?'自由下落':step===3?['加速上行','匀速上行','减速上行','到站静止'][phase]:'加速上行';
  let info=text(388,153,title)+text(388,780,step<2?'?  N':n+' N','lf-number');
  if(step===1||step===4){
    info+=vector(293,431,127,gold)+text(291,602,'mg','lf-symbol')
      +vector(489,431,step===4?-127:85,mint,true)+text(500,step===4?290:568,'Fᵢ','lf-symbol');
    if(step===1)info+=vector(293,431,-134,rose)+text(291,282,'N','lf-symbol');
  }
  el('display').innerHTML=info;
  if(step===3){
    plot(t,n);
    el('conclusion').textContent=[
      '起步向上加速，示数大于重力。',
      '匀速上行，示数等于重力。',
      '制动时，速度向上，加速度向下。',
      '到站停稳，示数回到 588 N。'
    ][phase];
    el('now').textContent=`${['超重','正常','失重','正常'][phase]}　 a = ${['+0.5','0','−0.5','0'][phase]} m/s²　 N = ${n} N`;
  }
}
export function bindLift(deck){
  const lab=document.querySelector('.lift-lab'),range=el('time'),play=el('play');
  el('art').innerHTML=cabin();
  const choices=[...el('choices').children];
  choices.forEach(b=>b.onclick=()=>{
    choices.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
    b.blur();
  });
  let frame=0,preview=true;
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='播放';
  }
  function show(value){
    preview=false;
    range.value=value;
    draw(3,Number(range.value)/100);
  }
  range.oninput=()=>{stop();show(range.value)};
  el('reset').onclick=()=>{stop();show(0);el('reset').blur()};
  play.onclick=()=>{
    play.blur();
    if(frame){stop();return}
    const start=performance.now()-(preview||range.value==='600'?0:10*Number(range.value));
    function tick(now){
      show(Math.round((now-start)/10));
      if(now-start>=6000)stop();
      else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';
    frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    preview=true;
    range.value=500;
    draw(step,5);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}

