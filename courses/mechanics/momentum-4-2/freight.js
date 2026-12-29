const ink='#102a38', slate='#345665', paper='#fff5d8', mint='#8af0d4', gold='#ffbc5a';
const path=(d,c,w=0,dash='none')=>'<path d="'+d+'" '+(w?'stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" fill="none"':'fill="'+c+'"')+'/>';
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const text=(x,y,t,c=paper,f=44)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+f+'">'+t+'</text>';
const velocity=i=>'<tspan font-style="italic">v</tspan><tspan dy="9" font-size="70%">'+i+'</tspan>';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function arrow(x,y,dx,dy,c){
  const d=Math.hypot(dx,dy);
  return '<g transform="translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')">'+
    path('M0 0H'+(d-15),c,7)+path('M'+d+' 0l-23 -11v22Z',c)+'</g>';
}
function car(x,y,scale=1){
  let s=path('M-170 -83L-140 -91L-99 -88L-54 -109L-33 -102L11 -124L84 -96L106 -100L171 -83Z','#12202a');
  s+=rect(-217,-20,434,10,ink)+rect(-180,-29,360,21,'#091c27');
  for(const p of [-143,-95,95,143]){
    s+=circle(p,0,23,ink)+circle(p,0,17,'#99a4a0')+circle(p,0,13,slate)+circle(p,0,6,ink);
  }
  s+=path('M-185 -87H185L165 -24H-165Z','#c6502e')+
     path('M-185 -87L-165 -24H165L172 -42H-142Z','#953527')+
     repeat(9,i=>rect(-155+i*38,-85,6,56,'#792f23')+rect(-155+i*38,-85,2,56,'#ffb563'))+
     rect(-189,-91,378,8,'#ed9660')+rect(-165,-30,330,5,'#562721')+
     repeat(6,i=>rect(-148,-77+i*7,23,3,paper));
  return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+s+'</g>';
}
function stream(x,y,h){
  return repeat(85,i=>{
    const u=(i*43%89)/89,dx=(((i*17+i*i*13)%31)-15)*(1+.4*u);
    return path('M'+(x+dx)+' '+(y+h*u)+'l6 -2l4 7l-7 4l-5 -3Z',i%3?ink:slate);
  });
}
function panorama(){
  const truss=repeat(18,i=>path('M'+(i*84)+' 308l42 -36 42 36',slate,7));
  return '<defs><linearGradient id="fr-haze" x2="0" y2="1"><stop stop-color="#82a8ad"/><stop offset="1" stop-color="#ffdb9a"/></linearGradient></defs>'+
    rect(0,0,1440,310,'url(#fr-haze)')+circle(286,96,78,'#ffe097')+
    path('M0 136L162 90L345 163L474 113L710 198L941 131L1104 181L1394 81L1440 94V235H0Z','#799398')+
    repeat(9,i=>path('M'+(i*186-80)+' 203v-45l118 -40v39l68 -11v57Z','#526f77'))+
    repeat(4,i=>rect(1030+i*95,53+i*9,20,130,slate)+rect(1027+i*95,53+i*9,26,7,ink))+
    path('M0 222V154L199 120V200L402 173V225L875 154V230L1240 155L1440 127V260H0Z',slate)+
    path('M0 116L506 -13M0 148L551 9',ink,7)+repeat(12,i=>path('M'+(i*47)+' '+(142-i*12)+'l23 -35 24 23',ink,4))+
    path('M530 250L599 -7H874L940 251M560 121H907M590 34L680 120M881 55L840 120',ink,11)+
    path('M618 0H844L754 67H711Z',ink)+path('M735 0H844L754 67H735Z','#385661')+rect(707,62,52,12,ink)+
    stream(731,75,66)+rect(0,268,1440,42,ink)+truss+rect(0,262,1440,7,'#0b1e29')+
    repeat(5,i=>car(737+421*(i-2),239,.99))+
    arrow(487,102,-145,0,ink)+text(461,80,velocity(2),ink,47)+arrow(781,43,0,72,ink)+text(824,66,velocity(1),ink,47);
}
function diagram(step,joined){
  let s=rect(0,0,588,534,ink)+repeat(12,i=>path('M0 '+(i*47)+'h588','#203c48',1));
  if(step===1){
    s+=text(294,63,joined?'装入后':'装入前')+car(joined?250:295,408)+
      path('M26 431H563','#b2c6bb',5)+arrow(231,240,-128,0,mint)+text(163,209,velocity(2),mint,48);
    if(!joined)s+=circle(335,134,24,gold)+text(419,146,'dm',gold)+arrow(335,170,0,99,gold)+text(385,230,velocity(1),gold,48);
    else s+=circle(250,292,24,gold);
    return s+text(294,502,joined?'M + dm':'M');
  }

  s+=text(294,63,step===2?'竖直方向':'水平方向');
  if(step===2)s+=car(294,312,.82)+
    arrow(294,302,0,104,paper)+text(224,397,'Mg')+
    arrow(294,234,0,-142,gold)+text(345,157,'N',gold)+text(294,505,'向下为正',paper,40);
  if(step===3)s+=car(294,321,.77)+arrow(273,179,-205,0,gold)+text(167,149,'F',gold,52)+
    arrow(282,395,139,0,mint)+text(470,407,'f',mint,52)+text(294,500,'向左为正',paper,40);
  return s;
}
function comparison(f){
  const width=n=>n*.2;
  return rect(0,0,588,534,ink)+text(294,67,'牵引力的两部分')+
    text(294,161,'给煤加速　α'+velocity(2),mint,42)+text(294,225,'1000 N',mint,49)+
    rect(74,262,width(1000),42,mint)+rect(274,262,width(f),42,gold)+
    path('M74 312H514',paper,2)+text(294,397,'克服阻力',gold,42)+text(294,466,f+' N',gold,49);
}
export function bindFreight(deck){
  const root=document.getElementById('sys-4-2-08'),get=s=>root.querySelector(s),svg=get('svg');
  const speed=get('#fr-speed'),swap=get('#fr-switch');
  let step=0,mu=.02;
  function adjust(v){
    const N=50000+1000*v,f=Math.round(mu*N),F=1000+f;
    speed.value=v;
    get('#fr-display').value=v+' m/s';
    get('#fr-load').value=N/1000+' kN';
    get('#fr-drag').value=f+' N';
    get('#fr-pull').value=F+' N';
    for(const b of root.querySelectorAll('[data-fr-mu]'))b.setAttribute('aria-pressed',+b.dataset.frMu===mu);
    svg.innerHTML=comparison(f);
    svg.setAttribute('aria-label','水平动量变化率为一千牛，阻力为'+f+'牛');
  }
  function render(joined=false){
    svg.setAttribute('viewBox',step===0?'0 0 1440 310':'0 0 588 534');
    if(step===4){mu=.02;adjust(5);return}
    svg.setAttribute('aria-label',['煤流竖直下落，车向左匀速行驶',joined?'煤和车一起向左':'煤向下，车向左','重力向下，支持力向上','牵引力向左，阻力向右'][step]);
    svg.innerHTML=step?diagram(step,joined):panorama();
    swap.textContent=joined?'看装入前':'看装入后';
    swap.setAttribute('aria-pressed',joined);
  }
  swap.onclick=()=>render(swap.getAttribute('aria-pressed')!=='true');
  const choices=root.querySelectorAll('[data-fr-guess]');
  for(const b of choices)b.onclick=()=>{for(const c of choices)c.setAttribute('aria-pressed',c===b)};
  speed.oninput=()=>adjust(+speed.value);
  speed.onpointerup=()=>speed.blur();
  for(const b of root.querySelectorAll('[data-fr-mu]'))b.onclick=()=>{mu=+b.dataset.frMu;adjust(+speed.value)};
  get('#fr-reset').onclick=()=>render();
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    render();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
