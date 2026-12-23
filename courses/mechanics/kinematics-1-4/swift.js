const ink='#0c373e',cream='#fff3d6',blue='#66e0ff',red='#ff836c',gold='#ffdb59';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const add=([x,y],[a,b])=>[x+a,y+b];
const label=(x,y,text,c=cream)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" stroke="${ink}">${text}</text>`;
const dot=([x,y],r,c=cream)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ink}" stroke-width="3"/>`;
const line=(p,q)=>`<path d="M${p}L${q}" stroke="${cream}" stroke-width="3" stroke-dasharray="6 5"/>`;
function arrow([x,y],[dx,dy],c){
  const l=Math.hypot(dx,dy),head=Math.min(l*.46,25);
  if(l===0)return '';
  return `<path transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})" d="M0 -5H${l-head}V${-head/2}L${l} 0 ${l-head} ${head/2}V5H0Z" fill="${c}" stroke="${ink}" stroke-width="2"/>`;
}
function marsh(){
  return `<defs>
    <linearGradient id="sw-sky" x2="0" y2="1"><stop stop-color="#39858b"/><stop offset=".65" stop-color="#f4c580"/></linearGradient>
    <linearGradient id="sw-edge"><stop offset=".531" stop-color="#fff2d9"/><stop offset=".59" stop-color="#fff2d9" stop-opacity="0"/></linearGradient>
    <linearGradient id="sw-sun" x2="0" y2="1"><stop stop-color="#fff1ae"/><stop offset="1" stop-color="#f46240"/></linearGradient>
    <g id="sw-bird">
      <path d="M-13 0Q-24 -8 -33 -28Q-47 -58 -71 -77Q-24 -66 4 -18L15 -6Q29 -12 35 -4L47 0 34 4Q28 10 13 8Q-1 23 -13 45Q-36 75 -63 85Q-30 41 -31 25L-17 6 -61 21 -42 1 -63 -18Z" fill="#082b37" stroke="#fff1c3" stroke-width="2"/>
      <path d="M-53 -66Q-8 -46 6 -13L-6 -16ZM-39 63L-18 23 0 17Z" fill="#2d6570"/>
      <path d="M-41 1L17 -6 33 1 19 6Z" fill="#fde3aa"/><path d="M16 -4L31 0 17 6Z" fill="#f06a38"/>
      <circle cx="31" cy="-4" r="2" fill="#fff5b6"/>
    </g>
  </defs>
  <rect width="1600" height="900" fill="url(#sw-sky)"/>
  <circle cx="1358" cy="211" r="167" fill="url(#sw-sun)"/>
  ${repeat(10,i=>`<path d="M1190 ${216+i*16}h340" stroke="#8ea399" stroke-width="${1+i*.52}"/>`)}
  <path d="M786 144L1075 283 1235 248 1344 322 1610 170V900H786Z" fill="#638f86"/>
  <path d="M750 360L935 247 1230 411 1400 365 1600 418V900H750Z" fill="#33797a"/>
  <path d="M790 352Q1120 585 1600 306V900H790Z" fill="#19545a"/>
  <path d="M810 477Q1210 675 1620 460V900H810Z" fill="${ink}"/>
  ${repeat(25,i=>`<path d="M880 ${567+i*14}q285 138 760 -22" fill="none" stroke="#458487" stroke-width="2" opacity=".32"/>`)}
  <g class="sw-flock">${repeat(4,i=>`<use href="#sw-bird" transform="translate(${971+i*85} ${85+i*24}) rotate(-22) scale(${.16+i*.069})"/>`)}</g>
  <rect width="1600" height="900" fill="url(#sw-edge)"/><g id="sw-plot"></g>`;
}
// y = x²/(2k). Invert signed arc length measured from the vertex at s = 3 m.
const k=10/3;
function xAt(s){
  let x=s-3;
  for(let i=0;i<6;i++){
    const g=Math.hypot(1,x/k);
    x-=(.5*(x*g+k*Math.asinh(x/k))-(s-3))/g;
  }
  return x;
}
function sample(route,t){
  const curved=route==='C'||route==='D';
  const tangential=(route==='B'||route==='D') ? .5 : 0;
  const initial=tangential?1:2;
  const s=initial*t+tangential*t*t/2,v=initial+tangential*t;
  const x=curved?xAt(s):s-3;
  const slope=curved?x/k:0,g=Math.hypot(1,slope);
  const rho=curved?k*g**3:Infinity;
  return {x,y:x*slope/2,v,tangential,normal:v*v/rho,rho,cos:1/g,sin:slope/g};
}
function track(route,small){
  const curved='CD'.includes(route);
  const scale=small?65:curved?68:54;
  const cx=small?1190:curved?1140:1095;
  const cy=small?{A:111,B:247,C:485,D:740}[route]:curved?514:406;
  const project=({x,y})=>[cx+scale*x,cy-scale*y];
  const start=project(sample(route,0)),end=project(sample(route,4));
  const control=project({x:(xAt(0)+xAt(8))/2,y:xAt(0)*xAt(8)/(2*k)});
  const d=curved?`M${start}Q${control} ${end}`:`M${start}L${end}`;
  const path=`<path d="${d}" fill="none" stroke="${ink}" stroke-width="12" opacity=".7"/>
    <path d="${d}" fill="none" stroke="${cream}" stroke-width="3"/>`;
  return {project,path,cy};
}
function strips(pick){
  return ['A','B','C','D'].map(route=>{
    const {project,path,cy}=track(route,true);
    const color=pick===route?gold:cream;
    const last=sample(route,4),[x,y]=project(last);
    return label(941,project(sample(route,0))[1]+12,route,color)+path+repeat(9,i=>dot(project(sample(route,i/2)),10,color))+
      `<use href="#sw-bird" transform="translate(${x+39} ${y-15}) rotate(${-Math.atan2(last.sin,last.cos)*180/Math.PI}) scale(.42)"/>`;
  }).join('');
}
function flight(route,t,step,solved){
  const {project,path}=track(route,false);
  const state=sample(route,t),p=project(state);
  const {v,tangential,normal,cos,sin}=state;
  const velocity=[v*70*cos,-v*70*sin];
  const aT=[tangential*80*cos,-tangential*80*sin];
  const aN=[-normal*80*sin,-normal*80*cos];
  const a=add(aT,aN);
  const angle=-Math.atan2(sin,cos)*180/Math.PI;
  let s=label(1195,225,'白箭头表示速度')+path+repeat(9,i=>dot(project(sample(route,i/2)),8))+
    `<use href="#sw-bird" transform="translate(${p}) rotate(${angle}) scale(.82)"/>`;
  s+=arrow(p,velocity,cream);
  if(tangential&&normal)s+=line(add(p,aT),add(p,a))+line(add(p,aN),add(p,a));
  s+=arrow(p,aT,red)+arrow(p,aN,blue);
  if(normal&&tangential)s+=arrow(p,a,gold);
  s+=dot(p,10)+label(1215,653,route+'　　t = '+t.toFixed(2)+' s　　v = '+v.toFixed(2)+' m/s');
  if(step===4&&!solved)return s+label(1215,751,'法向分量是多少？',blue);
  return s+label(1215,729,'切向　'+tangential.toFixed(2)+' m/s²',red)+label(1215,802,'法向　'+normal.toFixed(2)+' m/s²',blue);
}
export function bindSwift(deck){
  const slide=document.getElementById('mk-1-4-07');
  const get=q=>slide.querySelector(q);
  get('.sw-map').innerHTML=marsh();
  const slider=get('#sw-time'),play=get('#sw-play');
  let step,route,pick,t,frame,solved;
  function draw(){
    slider.value=t;
    get('#sw-plot').innerHTML=step?flight(route,t,step,solved):strips(pick);
  }
  function select(key,value){
    slide.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===value)));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=t===4?'重播':'播放';
  }
  function toggle(){
    if(frame){stop();return}
    if(t===4)t=0;
    const start=performance.now()-t*1000;
    play.textContent='暂停';
    function tick(now){
      t=Math.min(4,Math.max(0,Math.round((now-start)/10)/100));
      draw();
      if(t<4)frame=requestAnimationFrame(tick);
      else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  function describe(){
    get('#sw-line').textContent=route==='A'?'A 的点距相等，两个分量都为零。':'B 的点距逐渐增大，切向分量为正。';
    select('route',route);
  }
  slider.oninput=()=>{t=Number(slider.value);stop();draw()};
  slider.onpointerup=()=>slider.blur();
  slide.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    b.blur();
    if(b===play)return toggle();
    stop();
    const d=b.dataset;
    if(d.bird){
      pick=d.bird;select('bird',pick);
      get('#sw-hint').textContent={
        A:'A 的速率不变，但它沿直线飞行。',
        B:'B 沿直线飞行，点距还在增大。',
        C:'对。C 每半秒飞过的弧长相等。',
        D:'D 在转弯，每半秒飞过的弧长也在增大。'
      }[pick];
    }
    if(d.route){route=d.route;describe()}
    if(b.id==='sw-home'){t=0;stop()}
    if(d.den){
      select('den',d.den);solved=d.den==='normal';
      get('#sw-result').hidden=!solved;
      get('#sw-answer').textContent=solved?'对。先算出法向分量为 1.2 m/s²。':'合加速度还包含改变速率的切向分量。';
    }
    draw();
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.sw-story>div').forEach((e,i)=>e.hidden=i!==step);
    get('.sw-controls').hidden=step===0||step===4;
    route=['','A','C','D','D'][step];t=2;pick=null;solved=false;
    select('den',null);select('bird',null);describe();
    get('#sw-answer').textContent='';get('#sw-hint').textContent='';get('#sw-result').hidden=true;
    stop();draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
