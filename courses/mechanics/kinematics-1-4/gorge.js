const ink='#0b343e',white='#fffbea',gold='#ffcb51',aqua='#71f3de',coral='#ff977e';
const focal=120,scale=1.42,unit=focal*scale;
const origin=[1230,570];
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const offset=([x,y],dx,dy)=>[x+dx,y+dy];
const xy=(x,y)=>offset(origin,x*unit,-y*unit);
const label=([x,y],text,c=white)=>`<text x="${x}" y="${y}" fill="${c}" stroke="${ink}" text-anchor="middle">${text}</text>`;
const line=(p,q,c,w=4,dash='')=>`<path d="M${p}L${q}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const dot=([x,y],c)=>`<circle cx="${x}" cy="${y}" r="9" stroke="${ink}" stroke-width="4" fill="${c}"/>`;
function arrow([x,y],dx,dy,c,w=11){
  const l=Math.hypot(dx,dy),h=Math.min(27,l*.45);
  return `<path transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})" d="M0 ${-w/2}H${l-h}V${-h/2}L${l} 0 ${l-h} ${h/2}V${w/2}H0Z" stroke="${ink}" stroke-width="2" fill="${c}"/>`;
}
function valley(){
  return `<defs>
    <linearGradient id="kg-edge"><stop offset=".54" stop-color="#eaf3ed"/><stop offset=".60" stop-color="#eaf3ed" stop-opacity="0"/></linearGradient>
    <linearGradient id="kg-water" x2="0" y2="1"><stop stop-color="#1d6774"/><stop offset="1" stop-color="#0b343e"/></linearGradient>
    <path id="kg-river" d="M1020 -70C1500 210 887 275 1220 467S1660 506 1430 935"/>
    <clipPath id="kg-window"><rect x="896" width="704" height="662"/></clipPath>
    <g id="kg-fir"><path d="M-18 18L-8 -9H-14L0 -49 14 -9H8L18 18Z" fill="#092f3b"/><path d="M0 -49L-14 -9 -7 -13 -15 8 0 -4Z" fill="#bbe0d9"/></g>
  </defs>
  <rect width="1600" height="900" fill="#437c80"/>
  ${repeat(22,i=>`<path d="M${770+43*i} -90q-220 210 0 413t-60 420" fill="none" stroke="#73a59e" stroke-width="2"/>`)}
  <path fill="#bcd9cb" d="M842 0H1150L938 190 1072 343 807 595ZM1489 0L1410 161 1518 352 1410 585 1600 681V0Z"/>
  <path fill="#66908c" d="M1540 0L1451 156 1555 325 1600 310V0ZM842 65L976 0 867 185 1022 335 800 520Z"/>
  ${repeat(185,i=>`<use href="#kg-fir" transform="translate(${845+i*97%770} ${i*137%705}) scale(${.35+i%7*.11})"/>`)}
  <g fill="none">${['#133e48','#789d96','#dbeee4','#2d7e89','url(#kg-water)','#91cdd0'].map((c,i)=>`<use href="#kg-river" stroke="${c}" stroke-width="${[276,248,210,170,142,3][i]}" stroke-dasharray="${i===5?'36 12 78 40':''}"/>`).join('')}</g>
  <rect width="1600" height="900" fill="#062e39" opacity=".43"/>
  <path d="M790 610Q1260 715 1610 601V900H790Z" fill="${ink}"/>
  <g id="kg-rails"></g><g id="kg-plot" clip-path="url(#kg-window)"></g>
  <rect width="1600" height="900" fill="url(#kg-edge)"/><g id="kg-meter"></g>`;
}
function rails(round){
  const d=round?'M900 240A330 330 0 0 0 1560 240':`M${xy(-2.25,2.25**2/2)}Q${xy(0,-(2.25**2)/2)} ${xy(2.25,2.25**2/2)}`;
  return ['#061e28','#f3deb5','#6c4739','#2c3237','#ddbb82','#4a3836'].map((c,i)=>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${[46,36,29,21,16,10][i]}" stroke-dasharray="${i===2?'6 6':''}" transform="translate(0 ${i?0:9})"/>`).join('');
}
function train(){
  return repeat(4,i=>{
    const a=(i+.5)*.19;
    return `<g transform="translate(${1230-330*Math.sin(a)} ${240+330*Math.cos(a)}) rotate(${a*180/Math.PI})">
      <rect x="-29" y="-16" width="58" height="32" rx="6" fill="#dc422a" stroke="#4d2423" stroke-width="3"/>
      <path d="M-22 -3H22" stroke="#ffe8b3" stroke-width="13" stroke-dasharray="8 4"/>
      <path d="M-21 10H21" stroke="#ff9261" stroke-width="4"/></g>`;
  });
}
function direction(t,show){
  const rad=Math.atan2(1.2,t),theta=rad*180/Math.PI;
  const x=140*t,y=-168,p=origin;
  let art=train();
  if(show&&t){
    art+=line(offset(p,x,0),offset(p,x,y),white,3,'9 7')+line(offset(p,0,y),offset(p,x,y),white,3,'9 7');
    art+=arrow(p,0,y,aqua)+label(offset(p,t<0?50:-50,y),'aₙ',aqua);
    if(t<0)art+=arrow(p,x,0,coral);
  }
  art+=arrow(p,296,0,white)+label(offset(p,301,-25),'v');
  if(show&&t>0)art+=arrow(p,x,0,coral);
  art+=arrow(p,x,y,gold,13)+label(offset(p,x,y-25),'a',gold)+dot(p,white)+label(offset(p,0,59),'P');
  if(show){
    const end=offset(p,108*Math.cos(rad),-108*Math.sin(rad));
    art+=`<path d="M${offset(p,108,0)}A108 108 0 0 0 ${end}" fill="none" stroke="${white}" stroke-width="4"/>`;
    art+=label(offset(p,73*Math.cos(rad/2),-73*Math.sin(rad/2)+10),'θ');
  }
  return [art,show?label([1230,717],'θ = '+theta.toFixed(1)+'°',gold)+label([1230,794],'切向分量　'+t.toFixed(1).replace('-','−')+' m/s²',coral):
    label([1230,720],'v = 12 m/s　　R = 120 m')+label([1230,797],'俯视图　／　列车向右行驶')];
}
function localCircle(u,step,choice){
  // y = x²/(2p), x = pu. Both the track and its normal use world coordinates.
  const p=xy(u,u*u/2),rho=focal*(1+u*u)**1.5;
  const r=step===2?choice:rho;
  const center=step===2?offset(p,0,-r*scale):xy(-u*u*u,1+1.5*u*u);
  const tangent=[1/Math.hypot(1,u),-u/Math.hypot(1,u)];
  const normal=[tangent[1],-tangent[0]];
  const speed=step===4?18:12,n=speed*speed/rho;
  const c=step===2&&r!==rho?coral:aqua;
  let art=`<circle cx="${center[0]}" cy="${center[1]}" r="${r*scale}" stroke="${c}" stroke-width="6" fill="${ink}" fill-opacity=".25"/>`;
  art+=line(p,center,c,4,'10 7')+dot(center,c)+label(offset(center,39,-12),'C',c);
  if(step===2){
    art+=line(offset(p,-245,0),offset(p,245,0),white,3,'9 7');
  }else{
    art+=arrow(p,150*tangent[0],150*tangent[1],white);
    art+=arrow(p,59*n*normal[0],59*n*normal[1],gold);
  }
  art+=dot(p,gold)+label(offset(p,0,61),'P');
  const meter=step===2?label([1230,731],'候选圆半径　'+r+' m',c):
    label([1230,713],'ρ = '+rho.toFixed(1)+' m　v = '+speed+' m/s',aqua)+label([1230,791],'法向加速度　'+n.toFixed(2)+' m/s²',gold);
  return [art,meter];
}
export function bindGorge(deck){
  const slide=document.getElementById('mk-1-4-04');
  const get=q=>slide.querySelector(q);
  get('.kg-map').innerHTML=valley();
  let step,t,u,choice;
  function select(key,value){
    slide.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===String(value))));
  }
  function draw(){
    const [plot,meter]=step<2?direction(t,step===1):localCircle(u,step,choice);
    get('#kg-plot').innerHTML=plot;
    get('#kg-meter').innerHTML=meter;
  }
  function position(x){
    u=x/100;get('#kg-pos').value=x;select('place',x);select('limit',x);draw();
  }
  get('#kg-pos').oninput=e=>position(Number(e.target.value));
  get('#kg-pos').onpointerup=e=>e.target.blur();
  slide.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    b.blur();
    const d=b.dataset;
    if(d.vote){
      select('vote',d.vote);
      get('#kg-feedback').textContent={
        down:'对。合加速度斜向左上方，沿速度方向的投影为负。',
        even:'若速率不变，合加速度应与速度垂直。图中的夹角是直角吗？',
        up:'提速时，加速度沿行驶方向的投影应为正。黄箭头偏向哪边？'
      }[d.vote];
    }
    if(d.mode){t=Number(d.mode);select('mode',t)}
    if(d.fit){
      choice=Number(d.fit);select('fit',choice);
      get('#kg-match').textContent=choice<120?'圆比轨道弯得更急，试试更大的半径。':choice>120?'圆比轨道平缓，试试更小的半径。':'正好。这个圆与轨道在 P 点一样弯。';
    }
    if(d.place||d.limit)return position(Number(d.place||d.limit));
    if(b.id==='kg-solve'){
      position(0);
      get('#kg-answer').textContent='顶点半径最小，整段限速为 12 m/s。';
    }
    draw();
  });
  function update(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.kg-story>div').forEach((e,i)=>e.hidden=i!==step);
    get('#kg-rails').innerHTML=rails(step<2);
    for(const id of ['feedback','match','answer'])get('#kg-'+id).textContent='';
    t=-1.6;choice=60;select('vote',null);select('mode',t);select('fit',choice);
    position(step===4?100:0);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}
