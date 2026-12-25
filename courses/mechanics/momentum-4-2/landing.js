const ivory='#fff9e4',ice='#96e8df',gold='#ffbe72',ink='#17363d',red='#a23813',green='#06645d';
const line=(d,c,w=3,dash='none')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
const text=(x,y,t,c=ivory,f=44)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+f+'" text-anchor="middle">'+t+'</text>';
const disk=(x,y,r,c,b=c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="4"/>';
function measure(x,a,b,t,c=ivory){
  return line('M'+x+' '+a+'V'+b+'M'+(x-12)+' '+a+'h24M'+(x-12)+' '+b+'h24',c)+text(x-43,(a+b)/2+14,t,c);
}
const base='<defs><linearGradient id="ld-steel"><stop stop-color="#96acaf"/><stop offset=".3" stop-color="#fffbe9"/><stop offset=".75" stop-color="#91a8ab"/><stop offset="1" stop-color="#e7e8d4"/></linearGradient>'+
  '<clipPath id="ld-air"><rect width="535" height="382"/></clipPath></defs>'+
  '<rect x="42" y="398" width="451" height="118" rx="22" fill="#ede5d4"/>'+
  '<rect x="21" y="382" width="493" height="19" rx="8" fill="#bdc7bd"/>'+
  '<rect x="90" y="418" width="355" height="79" rx="10" fill="#112e37"/>'+
  disk(66,458,6,ink)+disk(469,458,6,ink);
function link(x,y,i,angle,accent){
  const w=i%2?6:22;
  return '<g transform="translate('+x+' '+y+') rotate('+angle+')"><rect x="'+(-w/2)+'" y="-13" width="'+w+'" height="26" rx="'+w/2+'" fill="none" stroke="#112631" stroke-width="12"/><rect x="'+(-w/2)+'" y="-13" width="'+w+'" height="26" rx="'+w/2+'" fill="none" stroke="'+(accent?gold:'url(#ld-steel)')+'" stroke-width="8"/></g>';
}
function apparatus(step,q,h,rest,ghost){
  const release=step===0,top=382-224*(release?1+h:1-q);
  let s='<defs><radialGradient id="ld-back"><stop stop-color="#395560"/><stop offset="1" stop-color="#102732"/></radialGradient></defs><rect width="535" height="535" fill="url(#ld-back)"/>'+base;
  if(ghost){
    s+=line('M158 46H232V270',ice,3,'8 7')+
       line('M158 46V270M146 46h24M146 270h24',ice)+text(86,171,'h + ℓ',ice);
  }
  s+='<g clip-path="url(#ld-air)">';
  // Fourteen links, pitch 16, outer half-height 19: 13 × 16 + 38 = 246.
  s+='<g transform="translate(0 '+top+') scale(1 '+(224/246)+') translate(0 '+(-top)+')">';
  for(let i=0;i<14;i++){
    const y=top+19+16*i;
    if(top+(16*i)*224/246>=382)break;
    s+=link(232,y,i,0,!release&&top+(16*i+19)*224/246>354);
  }
  s+='</g></g>';
  if(!release)for(let i=0;i<Math.round(14*q);i++){
    s+=link(252+27*(i%8),362-16*Math.floor(i/8),i,90+(i%3-1)*13,i===0&&!rest&&q<1);
  }
  if(release){
    s+=measure(118,top,270,'L')+measure(118,270,382,'h',gold)+
      line('M130 270H232',gold,2,'7 6')+text(389,175,'释放前');
  }else if(step===1){
    s+=text(340,103,'L − ℓ')+line('M458 270H492V382H458',ivory)+
      line('M338 115H492V270',ivory,2,'6 7')+
      line('M388 185V249',ice,6)+'<path d="M377 244h22l-11 24Z" fill="'+ice+'"/>'+text(425,235,'v',ice);
  }else if(step===2){
    s+=line('M148 197V305',ivory,6)+'<path d="M137 300h22l-11 23Z" fill="'+ivory+'"/>'+text(87,260,'mg')+
      line('M370 330V194',gold,6)+'<path d="M359 199h22l-11-23Z" fill="'+gold+'"/>'+text(415,262,'F',gold)+text(269,79,'整条链受力');
  }else{
    s+=text(268,64,'h = '+(h?'L / 2':'0'),ice);
    if(q===1)s+=text(268,206,rest?'全部静止':'落完前极限',gold);
  }
  const value=release?'0 N':step<3?'F = ?':rest?'mg':(3*q+2*h).toFixed(2)+' mg';
  return s+text(267,476,value,gold,54);
}
function plot(q,h,rest){
  const X=z=>106+552*z,Y=z=>350-74*z;
  let s='';
  for(let i=0;i<=4;i++){
    s+=line('M106 '+Y(i)+'H772','#bbc6bc',2)+text(68,Y(i)+12,i,ink,38);
  }
  s+=line('M106 30V350H783',ink,3)+text(183,38,'F / mg',ink,40)+text(760,403,'ℓ / L',ink,42);
  for(const k of [.5,1])s+=line('M'+X(k)+' 350v10',ink)+text(X(k),403,k,ink,39);
  s+=line('M106 '+Y(2*h)+'L658 '+Y(3+2*h),red,6)+
     line('M658 '+Y(3+2*h)+'V276',ink,2,'8 8')+disk(658,Y(3+2*h),10,'#f7f3e9',red)+disk(658,276,9,green);
  if(!rest){
    const x=X(q),y=Y(3*q+2*h);
    s+=line('M'+x+' 350V'+y,green,3,'8 7')+disk(x,y,q===1?17:10,q===1?'none':red,red);
  }else s+=disk(658,276,18,'none',green);
  return s;
}
export function bindLanding(deck){
  const root=document.getElementById('sys-4-2-07'),get=s=>root.querySelector(s);
  const screen=get('.ld-stage svg'),chart=get('#ld-chart'),pos=get('#ld-pos'),run=get('#ld-run');
  let step=0,h=.5,k=50,rest=false,ghost=false,frame=0;
  function draw(){
    const q=k/100;
    screen.innerHTML=apparatus(step,q,h,rest,ghost);
    screen.setAttribute('aria-label',step===0?'链条下端距秤面 h':step===2?'整条链受向下重力和向上支持力':rest?'链条静止，压力为自重':k===100?'即将落完，取左极限':'已落百分之'+k);
    get('#ld-origin').setAttribute('aria-pressed',ghost);
    get('#ld-end').textContent=rest?'看落完前':'看静止后';
    if(step!==4)return;
    pos.value=k;
    chart.innerHTML=plot(q,h,rest);
    get('#ld-ratio').value=k===100&&!rest?'→100%':k+'%';
    get('#ld-phase').textContent=rest?'静止后':k===100?'落完前极限':k===0?'刚接触后':'正在落下';
    for(const b of root.querySelectorAll('[data-gap]'))b.setAttribute('aria-pressed',+b.dataset.gap===h);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    run.textContent=k===100?'重播':'慢放';
  }
  function seek(n,done=false){
    k=n;rest=done;stop();draw();
  }
  run.onclick=()=>{
    if(frame)return stop();
    if(k===100)seek(0);
    const start=performance.now(),offset=Math.sqrt(h+k/100);
    run.textContent='暂停';
    function tick(now){
      const q=(offset+(now-start)/6000)**2-h;
      const next=q>=1?100:Math.min(99,Math.floor(100*q+1e-9));
      if(next!==k){k=next;draw()}
      if(k===100)return stop();
      frame=requestAnimationFrame(tick);
    }
    tick(start);
  };
  pos.oninput=()=>seek(+pos.value);
  pos.onpointerup=()=>pos.blur();
  for(const b of root.querySelectorAll('[data-gap]'))b.onclick=()=>{h=+b.dataset.gap;seek(k,rest)};
  const guesses=root.querySelectorAll('[data-guess]');
  for(const b of guesses)b.onclick=()=>{for(const p of guesses)p.setAttribute('aria-pressed',p===b)};
  get('#ld-origin').onclick=()=>{ghost=!ghost;draw()};
  get('#ld-end').onclick=()=>seek(100,!rest);
  get('#ld-start').onclick=()=>seek(0);
  get('#ld-limit').onclick=()=>seek(100);
  get('#ld-still').onclick=()=>seek(100,true);
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    h=step===4?0:.5;ghost=false;seek(step===3?100:50);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
