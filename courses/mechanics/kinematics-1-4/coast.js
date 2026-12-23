const ink='#082f37',paper='#fff8df',gold='#ffda66',red='#ffa187',mint='#75eddd';
const center=[1200,106],radius=462,R=200;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const move=([x,y],dx,dy)=>[x+dx,y+dy];
const label=([x,y],s,c=paper)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
const line=(p,q,c,w=3,dash='9 7')=>`<path d="M${p}L${q}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" fill="none"/>`;
const dot=([x,y])=>`<circle cx="${x}" cy="${y}" r="9" stroke="${ink}" stroke-width="4" fill="${paper}"/>`;
function arrow([x,y],dx,dy,c){
  const l=Math.hypot(dx,dy),h=Math.min(l*.42,26);
  return `<path transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})" d="M0 -5H${l-h}V${-h/2}L${l} 0 ${l-h} ${h/2}V5H0Z" fill="${c}" stroke="${ink}" stroke-width="2"/>`;
}
function car(){
  return `<g id="cc-car">
    <rect x="-52" y="-21" width="108" height="51" rx="18" fill="#091e28" opacity=".75"/>
    ${[-37,27].map(x=>`<rect x="${x}" y="-26" width="17" height="52" rx="5" fill="#061b28"/>`).join('')}
    <path d="M-48 -22Q-15 -25 20 -22L44 -23Q56 -20 56 0T44 23L20 22Q-15 25 -48 22Q-56 20 -56 0T-48 -22" fill="#ec581e" stroke="#582e27" stroke-width="3"/>
    <path d="M-54 -5H55M-54 5H55" stroke="#fff0bb" stroke-width="6"/>
    <path d="M-36 -15L-12 -20 19 -18Q30 0 19 18L-12 20 -36 15Z" fill="#142b39" stroke="#ffe3a5" stroke-width="2"/>
    <path d="M-24 -16L7 -17V17L-24 16Z" fill="#fff5d8"/>
    <path d="M-24 -5H7M-24 5H7" stroke="#d44412" stroke-width="6"/>
    <path d="M14 -15L21 -8 21 7Z" fill="#77baba"/>
    <path d="M45 -15L51 -11M45 15L51 11" stroke="#fff7bb" stroke-width="6"/>
  </g>`;
}
function coast(){
  const ring=(r,c,w,dash='')=>`<circle cx="1200" cy="106" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  return `<defs>
    <linearGradient id="cc-sea" x1="0" y1="0" x2=".82" y2="1"><stop stop-color="#07506a"/><stop offset="1" stop-color="#159f9b"/></linearGradient>
    <linearGradient id="cc-edge"><stop offset=".50" stop-color="${ink}"/><stop offset=".61" stop-color="${ink}" stop-opacity="0"/></linearGradient>
    <linearGradient id="cc-veil" x1="0" x2="0" y1="0" y2="1"><stop offset=".65" stop-color="${ink}" stop-opacity="0"/><stop offset=".77" stop-color="${ink}"/></linearGradient>
    <path id="cc-rock" d="M700 67L921 175 954 267 1094 317 1140 395 1270 363 1330 392 1433 278 1493 264 1600 52 1620 910H700Z"/>
    ${car()}
  </defs>
  <rect width="1600" height="900" fill="url(#cc-sea)"/>
  ${repeat(105,i=>`<path d="M${840+(83*i)%775} ${(i*137)%392}l${12+i%7*7} -5" stroke="#93ead7" opacity="${.13+i%5*.065}" stroke-width="${1+i%3}"/>`)}
  ${['#2eaaa5','#77cfb6','#fff3cd','#d9b17a','#b16243','#7c4436'].map((c,i)=>`<use href="#cc-rock" fill="${c}" transform="translate(0 ${[-46,-27,-11,-4,15,39][i]})"/>`).join('')}
  <path d="M790 399L1010 448 1095 598 1270 558 1350 583 1504 373 1610 391V900H790Z" fill="#c08755"/>
  ${repeat(48,i=>`<path d="M${866+i*79%742} ${480+i*29%181}l-18 36 35 -15Z" fill="#6c412e" opacity=".68"/>`)}
  <g transform="translate(1485 112) rotate(21)">
    <path d="M-15 34L-10 118 1 47 9 121 19 34" fill="#acf1d9" opacity=".45"/>
    <path d="M0 -55Q25 -20 13 45H-13Q-25 -20 0 -55" fill="#fff3ce" stroke="#07697a" stroke-width="3"/>
    <path d="M0 -46L-11 18 3 8Z" fill="#f56133"/><path d="M4 -28L15 12 5 17Z" fill="#ffc36a"/>
  </g>
  ${ring(radius+6,'#492e2b',110)}${ring(radius,'#ffe0a1',103)}
  ${ring(radius,'#ca492b',101,'17 17')}${ring(radius,'#232f38',87)}
  ${ring(radius-36,'#f8cb7f',3)}${ring(radius+36,'#f8cb7f',3)}${ring(radius,'#fbefcb',4,'25 20')}
  <rect width="1600" height="900" fill="url(#cc-veil)"/>
  <rect width="1600" height="900" fill="url(#cc-edge)"/>
  <g id="cc-plot"></g><g id="cc-meter"></g>`;
}
function state(t){
  const s=20*t-.2*t*t,v=20-.4*t,an=v*v/R;
  // In screen coordinates the tangent rotates clockwise as its angle increases.
  const angle=.5-s/R;
  return {s,v,an,angle,p:move(center,-radius*Math.sin(angle),radius*Math.cos(angle))};
}
export function bindCoast(deck){
  const el=document.getElementById('mk-1-4-05');
  const get=q=>el.querySelector(q);
  get('.cc-map').innerHTML=coast();
  const slider=get('#cc-time'),play=get('#cc-play');
  let step,t,frame;
  function draw(){
    const {v,an,angle,p}=state(t),co=Math.cos(angle),si=Math.sin(angle);
    const local=(x,y)=>[co*x-si*y,si*x+co*y];
    const pos=(x,y)=>move(p,...local(x,y));
    const vec=(x,y,c)=>arrow(p,...local(x,y),c);
    const degrees=angle*180/Math.PI;
    const x=-.4*165,y=-an*165;
    let art=line(p,center,paper)+dot(center)+label(move(center,37,11),'O');
    let upper='R = 200 m',lower='圆弧公路俯视图';
    if(step===0)art+=label(pos(54,-236),'R');
    art+=`<use href="#cc-car" transform="translate(${p}) rotate(${degrees})"/>`;
    if(step>=1){
      art+=vec(10*v,0,paper)+label(pos(10*v,-24),'v');
      art+=vec(x,0,red)+label(pos(x-8,51),'a<tspan dy="10" font-size="31">τ</tspan>',red);
      upper='t = '+t.toFixed(1)+' s　　v = '+v.toFixed(1)+' m/s';
      lower='切向分量　−0.4 m/s²';
    }
    if(step>=2){
      art+=vec(0,y,mint)+label(pos(46,y+12),'aₙ',mint);
      lower='法向分量　'+an.toFixed(4)+' m/s²';
    }
    if(step>=3){
      art+=line(pos(x,0),pos(x,y),paper)+line(pos(0,y),pos(x,y),paper);
      art+=vec(x,y,gold)+label(pos(x-36,y),'a',gold);
      lower='合加速度大小　'+Math.hypot(.4,an).toFixed(2)+' m/s²';
    }
    get('#cc-plot').innerHTML=art+dot(p);
    get('#cc-meter').innerHTML=label([1220,715],upper)+label([1220,797],lower,step===2?mint:step===1?red:gold);
    if(step===4){
      slider.value=t;
      get('#cc-read').textContent='法向分量为 '+an.toFixed(2)+' m/s²。';
    }
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=t===10?'重播':'播放';
  }
  function toggle(){
    if(frame){stop();return}
    if(t>=10)t=0;
    const start=performance.now()-t*1000;
    play.textContent='暂停';
    function tick(now){
      const next=Math.min(10,Math.max(0,Math.round((now-start)/100)/10));
      if(next!==t){t=next;draw()}
      if(t<10)frame=requestAnimationFrame(tick);
      else stop();
    }
    draw();frame=requestAnimationFrame(tick);
  }
  function answer(key,value){
    el.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===value)));
  }
  slider.oninput=()=>{t=Number(slider.value);stop();draw()};
  slider.onpointerup=()=>slider.blur();
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    b.blur();
    const {pick,lean,sec}=b.dataset;
    if(pick){
      answer('pick',pick);
      get('#cc-hint').textContent=pick==='total'?'转弯引起的速度变化算进去了吗？':'对。还要考虑速度方向的变化。';
    }
    if(lean){
      answer('lean',lean);
      get('#cc-why').textContent=lean==='back'?'对，切向分量为负。':'看红箭头，它指向车后。';
    }
    if(sec){t=Number(sec);stop();draw()}
    if(b===play)toggle();
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.cc-story>div').forEach((x,i)=>x.hidden=i!==step);
    answer('pick',null);answer('lean',null);
    get('#cc-hint').textContent='';get('#cc-why').textContent='';
    t=1;stop();draw();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}
