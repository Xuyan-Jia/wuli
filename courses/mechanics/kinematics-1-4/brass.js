const ivory='#fff7de',gold='#ffcd6a',mint='#75eddd',red='#ff9982',ink='#0b2133';
const turn=4/3,returnTime=(1+Math.sqrt(5))/2;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const add=([x,y],dx,dy)=>[x+dx,y+dy];
const polar=(o,r,a)=>add(o,r*Math.cos(a),-r*Math.sin(a));
const label=([x,y],s,c=ivory)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
const dot=([x,y],r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ink}" stroke-width="3"/>`;
const line=(a,b,c,w=3,dash='')=>`<path d="M${a}L${b}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const ring=([x,y],r,c,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
function arc(o,r,a,b,c,w){
  return `<path d="M${polar(o,r,a)}A${r} ${r} 0 0 ${b>a?0:1} ${polar(o,r,b)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
}
function arrow([x,y],dx,dy,c,w=9){
  const l=Math.hypot(dx,dy),h=Math.min(l*.55,24);
  if(!l)return '';
  return `<path transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})" d="M0 ${-w/2}H${l-h}V${-h/2}L${l} 0 ${l-h} ${h/2}V${w/2}H0Z" fill="${c}" stroke="${ink}" stroke-width="3"/>`;
}
function instrument(o,r){
  const [x,y]=o;
  const brass='url(#bs-metal)';
  return `<defs>
    <linearGradient id="bs-metal" x1="0" x2="1" y1="0" y2=".6">
      <stop stop-color="#b97038"/><stop offset=".21" stop-color="#ffe3a2"/><stop offset=".47" stop-color="#bb7d42"/><stop offset=".68" stop-color="#f7cc83"/><stop offset="1" stop-color="#b26739"/>
    </linearGradient>
    <radialGradient id="bs-deep"><stop stop-color="#234864"/><stop offset="1" stop-color="#0b1c2b"/></radialGradient>
    <clipPath id="bs-face"><circle cx="${x}" cy="${y}" r="${r-13}"/></clipPath>
  </defs>
  ${repeat(104,i=>dot([858+(89*i)%730,36+(i*173)%790],1.2+i%3*.57,i%4?'#527282':'#a2906c'))}
  ${ring(o,r+52,'#535146',1)}${ring(o,r+43,'#97784b',2)}
  ${dot(o,r+37,ink)}${ring(o,r+32,brass,8)}${ring(o,r+24,'#997443',2)}
  ${repeat(120,i=>line(polar(o,r+6,i*Math.PI/60),polar(o,r+(i%5?13:22),i*Math.PI/60),i%5?'#bd9457':gold,i%5?2:4))}
  ${dot(o,r-9,'url(#bs-deep)')}${ring(o,r-11,brass,3)}
  <g clip-path="url(#bs-face)">
    <g opacity=".54" stroke="#60969c" fill="none" stroke-width="1.5">
    ${repeat(9,i=>`<ellipse cx="${x}" cy="${y}" rx="${(i+1)*r*.095}" ry="${r}" transform="rotate(32 ${x} ${y})"/>`)}
    ${repeat(9,i=>ring(polar(o,1.8*r,Math.PI*.32),r*(.93+i*.21),'#78a3a3',1))}
    </g>
    ${repeat(64,i=>{const [a,b]=polar(o,(.21+.011*(i*37%67))*r,i*2.39996),k=i%8===0?8:3;
      return `<path transform="translate(${a} ${b})" d="M0 -${k}L2 -1 ${k} 0 1 2 0 ${k} -1 1 -${k} 0 -1 -1Z" fill="#f7d797"/>`})}
    ${ring(polar(o,r*.32,3.8),r*.71,'#b38a54',3)}
    ${ring(polar(o,r*.32,3.8),r*.67,'#b38a54',1)}
  </g>
  ${ring(o,r,'#b4ddd9',4)}
  ${repeat(4,i=>dot(polar(o,r+32,Math.PI*(.25+.5*i)),6,ivory))}
  ${arc(o,r-48,.75,2.12,mint,5)}
  ${arrow(polar(o,r-48,2.1),-24,16,mint,7)}
  ${label(polar(o,r-98,1.5),'正向',mint)}
  ${dot(o,11,gold)}${label(add(o,-34,20),'O')}
  <g id="bs-moving"></g>`;
}
const sAt=t=>t*t*(t-2);
const rate=t=>t*(3*t-4);
const fmt=(n,precision=2)=>Math.abs(n)<1e-10?'0':n.toFixed(precision).replace('-','−');
const direction=v=>v<0?'顺时针':v>0?'逆时针':'瞬时静止';
function chart(t){
  const xy=(x,y)=>[980+249*x,550-154*y];
  const s=sAt(t),u=rate(t),p=xy(t,s);
  // Restrict the tangent to the plot, including at the steep right endpoint.
  const h=Math.min(.25,.27/Math.max(.01,Math.abs(u)));
  const tangent=d=>xy(t+d,s+u*d);
  return arrow(xy(0,-1.46),0,-292,ivory,5)+arrow(xy(0,0),574,0,ivory,5)+
    label([1050,492],'s (m)')+label([1526,617],'t (s)')+
    label([951,542],'0')+label([932,716],'−1')+
    label([1229,530],'1')+line(xy(2,0),xy(2,.07),ivory)+label([1478,497],'2')+
    line(xy(0,-1),xy(returnTime,-1),'#9baec2',2,'6 6')+
    line(xy(1,0),xy(1,-1),'#9baec2',2,'6 6')+
    line(xy(returnTime,0),xy(returnTime,-1),'#9baec2',2,'6 6')+
    `<path d="M${xy(0,0)}C${xy(2/3,0)} ${xy(4/3,-8/3)} ${xy(2,0)}" stroke="${gold}" stroke-width="6" fill="none"/>`+
    dot(xy(1,-1),8,ivory)+dot(xy(returnTime,-1),8,ivory)+
    line(tangent(-h),tangent(h),u<0?red:mint,7)+dot(p,11,ivory)+
    label([1230,813],'t = '+(t===turn?'4/3':t.toFixed(3))+' s　'+direction(u),u<0?red:mint);
}
export function bindBrass(deck){
  const el=document.getElementById('mk-1-4-08');
  const get=q=>el.querySelector(q),slider=get('#bs-time'),play=get('#bs-play');
  let step,o,r,t,sign,frame;
  function select(key,val){
    el.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===String(val))));
  }
  function draw(){
    const s=step<2?-1:sAt(t),u=step<2?2*sign:rate(t);
    const p=polar(o,r,s),start=polar(o,r,0);
    const length=u*(step===4?44:60);
    let art=(step===0?arrow(o,p[0]-o[0],p[1]-o[1],mint,6):line(o,p,ivory,3,'7 6'))+arc(o,r,0,s,gold,11)+
      dot(start,8,mint)+label(add(start,66,15),'O′')+
      arrow(p,-length*Math.sin(s),-length*Math.cos(s),ivory,10)+dot(p,12,gold);
    if(step===0){
      art+=label(add(o,83,68),'r',mint)+label([1200,735],'白箭头表示瞬时速度')+
        label([1200,800],'金色弧段从 O′ 量起',gold);
    }else if(step<4){
      art+=label([1200,733],'速度投影　'+fmt(u)+' m/s',u<0?red:mint)+
        label([1200,801],'速率　'+fmt(Math.abs(u))+' m/s');
    }else{
      slider.value=t;
      art+=chart(t);
      get('#bs-read').textContent='s = '+fmt(s,3)+' m　　斜率 '+fmt(u,3)+' m/s';
    }
    if(step===2)get('#bs-case').textContent=t===1?'s = −1 m，斜率为负，沿顺时针运动。':'s = 0，质点经过 O′，沿逆时针运动。';
    if(step===3)get('#bs-side').textContent=t===turn?'t = 4/3 s　速度为零':('t = '+t.toFixed(1)+' s　'+direction(u));
    get('#bs-moving').innerHTML=art;
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent='从头播放';
  }
  function toggle(){
    if(frame){stop();play.textContent='继续';return}
    if(play.textContent!=='继续')t=0;
    select('same',null);
    const start=performance.now()-4000*t;
    play.textContent='暂停';
    function tick(now){
      t=Math.min(2,Math.max(0,(now-start)/4000));draw();
      if(t<2)frame=requestAnimationFrame(tick);
      else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  slider.oninput=()=>{stop();select('same',null);t=Number(slider.value);draw()};
  slider.onpointerup=()=>slider.blur();
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    b.blur();
    if(b===play)return toggle();
    stop();
    const d=b.dataset;
    if(d.equal){
      select('equal',d.equal);
      get('#bs-hint').textContent=d.equal==='yes'?'对。位矢的导数是速度矢量。':'弧长和弦长不同，取极限后呢？';
    }
    if(d.sign){sign=Number(d.sign);select('sign',sign)}
    if(d.at){t=Number(d.at);select('at',t)}
    if(d.side){t=[1.2,turn,1.5][Number(d.side)+1];select('side',d.side)}
    if(d.same){t=d.same==='early'?1:returnTime;select('same',d.same)}
    if(b.id==='bs-zero'){t=turn;select('same',null)}
    draw();
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.bs-story>div').forEach((x,i)=>x.hidden=i!==step);
    o=step===4?[1195,231]:[1195,364];r=step===4?168:248;
    get('.bs-map').innerHTML=instrument(o,r);
    t=step===3?turn:1;sign=-1;
    select('sign',sign);select('at',1);select('side',0);select('same','early');select('equal',null);
    get('#bs-hint').textContent='';
    draw();
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
  update();
}
