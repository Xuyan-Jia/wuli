const ink='#193843', sea='#006960', rust='#ac401e';
const rad=a=>Math.PI*a/180;
const line=(d,c=ink,w=2,extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${extra}/>`;
const text=(x,y,t,c=ink,f=40)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${f}">${t}</text>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
function arrow(x,y,dx,dy,c,w=6){
  const l=Math.hypot(dx,dy), head=4*w;
  return `<g transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})">
   ${line('M0 0H'+(l-head*.75),c,w)}<path d="M${l} 0l${-head} ${head*.42}v${-head*.84}Z" fill="${c}"/></g>`;
}
const wall=`<defs>
  <pattern id="bm-grain" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="3" height="12" fill="#91a09e"/></pattern>
  <radialGradient id="bm-glint"><stop stop-color="#ffca63"/><stop offset="1" stop-color="#ffa13a" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="9" y="391" width="712" height="28" fill="url(#bm-grain)"/>
  ${line('M9 390H721',ink,5)}`;
const sin=Math.sin(rad(60)),cos=.5;

function reflection(bundle,parts){
  const x=365,y=390,L=330,dx=L*sin,dy=L*cos;
  let s=wall;
  if(bundle){
    for(let j=-9;j<=9;j++){
      const a=x+7*j;
      s+=line(`M${a-dx} ${y-dy}L${a} 390`,sea,2,'opacity=".27"')+
         line(`M${a} 390l${dx} ${-dy}`,rust,2,'opacity=".27"');
      for(let k=0;k<5;k++){
        const t=((j*13+k*19+300)%101)/101;
        s+=dot(a-t*dx,y-t*dy,3.1,sea)+dot(a+(1-t)*dx,y-(1-t)*dy,3.1,rust);
      }
    }
    s+=dot(x,y,72,'url(#bm-glint)');
  }
  s+=arrow(x,y,0,-325,ink,4)+text(x,45,'法线');
  s+=line(`M365 286A104 104 0 0 0 ${365-104*sin} 338`,sea,3)+text(290,266,'α',sea,46);
  if(parts){
    s+=arrow(x-dx,y-dy,0,dy,sea,5)+arrow(x,y,dx,0,rust,5);
    s+=arrow(x-dx,y,dx,0,sea,5)+arrow(x+dx,y,0,-dy,rust,5);
  }
  s+=arrow(x-dx,y-dy,dx,dy,sea,7)+arrow(x,y,dx,-dy,rust,7);
  s+=text(130,182,'入射',sea)+text(600,182,'反射',rust);
  return s+text(365,477,'光滑壁面');
}

// Cross-section of the oblique prism. A particle reaching x=q at time u
// moves with constant tangential velocity on both sides of its impact.
const length=286, dx=length*sin, dy=length*cos;
function prism(){
  return wall+`
   <path d="M275 390H475l${-dx} ${-dy}H${275-dx}Z" fill="#158a81" opacity=".12"/>
   ${line(`M275 390H475l${-dx} ${-dy}H${275-dx}Z`,sea,3)}
   ${line('M275 390H475',rust,11)}
   ${line('M228 247H716M475 390H716',ink,2,'stroke-dasharray="6 7"')}
   ${line('M712 247V390M705 261L712 247L719 261M705 376L712 390L719 376',ink,3)}
   ${text(698,225,'h',sea,47)}
   ${arrow(256,90,dx,dy,sea,5)}
   ${text(408,117,'v Δt',sea,43)}
   ${text(375,474,'S',rust,48)}
   <g id="bm-cloud"></g>`;
}
function cloud(t){
  let s='';
  for(let i=0;i<8;i++)for(let j=0;j<6;j++){
    const q=275+(i+.5)*25, u=(j+.26+.48*((i*5+j*3)%11)/10)/6;
    s+=dot(q+(t-u)*dx,390-Math.abs(t-u)*dy,6,t<u?sea:rust);
  }
  return s;
}

function area(angle){
  const c=angle===90?0:Math.cos(rad(angle)), side=324*c;
  const pct=z=>Number((100*z).toFixed(2))+'%';
  let grid='';
  for(let i=0;i<=10;i++){
    const u=32.4*i;
    grid+=line(`M${65+u} 65V389M65 ${65+u}H389`,ink,i%5?1:2,'opacity=".24"');
  }
  return `<rect x="65" y="65" width="324" height="324" fill="#eee7d7"/>
    <rect id="bm-pressure" x="65" y="${389-side}" width="${side}" height="${side}" fill="#e6ab44"/>
    ${grid}
    ${line('M65 65V389H389',ink,2)}
    ${side?line('M65 389h'+side,sea,8)+line('M65 389v'+(-side),rust,8):''}
    ${text(227,447,'单次冲量比',sea)}
    <g transform="translate(38 227) rotate(-90)">${text(0,0,'碰壁频率比',rust)}</g>
    ${text(573,100,'α = '+angle+'°',ink,46)}
    ${text(573,205,pct(c)+' × '+pct(c),ink,37)}
    ${text(573,303,'压强比',ink)}
    ${text(573,380,pct(c*c),rust,55)}`;
}

export function bindBeam(deck){
  const root=document.getElementById('sys-4-2-03'),get=s=>root.querySelector(s);
  const svg=get('.bm-art > svg'),parts=get('#bm-parts'),clock=get('#bm-clock'),play=get('#bm-play'),angle=get('#bm-angle');
  let frame=0;
  function showAngle(a){
    angle.value=a;
    get('#bm-deg').value=a+'°';
    svg.innerHTML=area(a);
    svg.setAttribute('aria-label','入射角为'+a+'度，黄色面积表示压强与正入射压强之比');
  }
  function seek(k){
    clock.value=k;
    get('#bm-time').value=(k/100).toFixed(2)+' Δt';
    get('#bm-cloud').innerHTML=cloud(k/100);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===100?'重播':'慢放';
  }
  play.onclick=()=>{
    if(frame)return stop();
    const start=+clock.value===100?0:+clock.value, t0=performance.now();
    play.textContent='暂停';
    function tick(now){
      const k=Math.min(100,start+Math.round((now-t0)/45));
      if(k!==+clock.value)seek(k);
      if(k===100)return stop();
      frame=requestAnimationFrame(tick);
    }
    tick(t0);
  };
  clock.oninput=()=>{seek(+clock.value);stop()};
  get('#bm-start').onclick=()=>{seek(0);stop()};
  angle.oninput=()=>showAngle(+angle.value);
  get('#bm-normal').onclick=()=>showAngle(0);
  get('#bm-sixty').onclick=()=>showAngle(60);
  for(const range of [clock,angle])range.onpointerup=()=>range.blur();
  function decompose(on){
    svg.innerHTML=reflection(false,on);
    parts.setAttribute('aria-pressed',on);
    parts.textContent=on?'隐藏分量':'分解速度';
  }
  parts.onclick=()=>decompose(parts.getAttribute('aria-pressed')!=='true');
  const votes=root.querySelectorAll('[data-ratio]');
  for(const b of votes)b.onclick=()=>{for(const v of votes)v.setAttribute('aria-pressed',v===b)};
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    svg.setAttribute('aria-label','分子以六十度入射并镜面反射');
    if(step===0)svg.innerHTML=reflection(true,false);
    if(step===1)decompose(false);
    if(step===2){
      svg.innerHTML=prism();seek(0);stop();
      svg.setAttribute('aria-label','能在指定时间内碰壁的入射分子所在的斜柱体截面');
    }
    if(step>=3)showAngle(60);
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,sync);
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
