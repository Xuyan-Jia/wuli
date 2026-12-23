const ink='#103b40',paper='#fff2d5',red='#a4331c',green='#00665e',ice='#73f1d3',sun='#ffb55d';
const R=120,theta=55;
const deg=a=>a*Math.PI/180;
const at=([x,y],a,r)=>[x+r*Math.cos(deg(a)),y+r*Math.sin(deg(a))];
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const label=([x,y],t,c=ink,bg=paper)=>`<text text-anchor="middle" x="${x}" y="${y}" fill="${c}" stroke="${bg}">${t}</text>`;
const dark=(p,t,c=paper)=>label(p,t,c,ink);
const dot=([x,y],c=ink)=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`;
function line(p,q,c,w=5,dash=''){
  return `<path d="M${p}L${q}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
}
function arrow([x,y],[u,v],c,w=8){
  const l=Math.hypot(u-x,v-y),h=Math.min(l*.42,23);
  return `<path transform="translate(${x} ${y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" fill="${c}" d="M0 ${-w/2}H${l-h}V${-h/2}L${l} 0 ${l-h} ${h/2}V${w/2}H0Z"/>`;
}
function sunrise(){
  return `<defs>
    <linearGradient id="sm-sky" x2="0" y2="1"><stop stop-color="#ee9668"/><stop offset=".42" stop-color="#ffe6a9"/></linearGradient>
    <linearGradient id="sm-paper"><stop offset=".53" stop-color="${paper}"/><stop offset=".61" stop-color="${paper}" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#sm-sky)"/>
  <circle cx="1440" cy="150" r="109" fill="#fff4c3"/>
  ${repeat(5,i=>`<circle cx="1440" cy="150" r="${121+13*i}" stroke="#ffefc4" fill="none" opacity=".58" stroke-width="2"/>`)}
  <path d="M800 351L1060 211 1180 285 1280 193 1330 211 1482 75 1640 260V900H800Z" fill="#c37555"/>
  <path d="M1349 195L1482 75 1580 186 1512 149 1491 174 1465 138 1433 173 1421 152Z" fill="#ffe3b3"/>
  <path d="M1482 75L1454 194 1491 174 1405 301 1620 215V900H1280L1220 340Z" fill="#86504a"/>
  <path d="M790 220L1130 390 1282 278 1380 339 1610 179V900H790Z" fill="#526864"/>
  <g id="sm-back"></g>
  <path d="M760 369Q1210 567 1610 330V915H760Z" fill="${ink}"/>
  ${repeat(18,i=>`<path d="M820 ${798+10*i}Q1210 ${966+10*i} 1610 ${735+10*i}" fill="none" stroke="#2b5956" stroke-width="2"/>`)}
  <rect width="1600" height="900" fill="url(#sm-paper)"/>
  <g id="sm-front"></g>`;
}
function railway(step){
  const origin=step===4?[1240,493]:[1090,418];
  const r=step===4?360:302;
  const point=a=>at(origin,a-90,r);
  const start=step===4?-55:-36,end=step===4?55:84;
  const d=`M${point(start)}A${r} ${r} 0 0 1 ${point(end)}`;
  let back=repeat(10,i=>{
    const p=point(start+(end-start)*i/9);
    return line(p,[p[0],590],'#502e2b',18)+line(p,[p[0],590],'#cc8253',7);
  });
  back+=['#522f28','#e8ae6e','#6b4332','#ffcf8d','#452f2f'].map((c,i)=>
    `<path d="${d}" stroke="${c}" fill="none" stroke-width="${[37,27,22,14,8][i]}" stroke-dasharray="${i===2?'4 5':''}"/>`).join('');
  if(step===1||step===2||step===4){
    back+=`<path d="M${point(start)}A${r} ${r} 0 0 1 ${point(end)}V500H${point(start)[0]}Z" fill="${paper}" opacity=".78" transform="translate(0 18)"/>`;
  }
  return {origin,point,back};
}
function train(point,a){
  return repeat(3,i=>{
    const t=a-5.5-i*11,p=point(t);
    return `<g transform="translate(${p}) rotate(${t})"><rect x="-28" y="-17" width="56" height="34" fill="#c93523" stroke="#4d2920" stroke-width="3" rx="6"/>
      <path d="M-23 -4H24" stroke="#ffeca9" stroke-width="13" stroke-dasharray="8 4"/><path d="M-23 11H23" stroke="#ff9256" stroke-width="4"/></g>`;
  })+dot(point(a),paper);
}
function triangles({point,origin},a){
  const p=point(0),q=point(a),o=[1060,556],u=at(o,0,250),e=at(o,a,250);
  const arc=(b,start,r,c)=>`<path d="M${at(b,start,r)}A${r} ${r} 0 0 1 ${at(b,start+a,r)}" fill="none" stroke="${c}" stroke-width="4"/>`;
  const mid=(b,f,r)=>at(b,f+a/2,r);
  return `<path d="M${origin}L${p}L${q}Z" fill="#ffeac4" opacity=".88"/>`+
    line(origin,p,ink)+line(origin,q,ink)+arrow(p,q,green,10)+arc(origin,-90,65,red)+
    dot(origin)+label([1050,427],'O')+label([1072,74],'P')+label([q[0]+25,q[1]-30],'Q')+
    label([1050,277],'R')+label(a<22?[1270,80]:mid(origin,-90,377),'Δr',green)+
    arrow(o,u,paper)+arrow(o,e,paper)+arrow(u,e,ice,10)+arc(o,0,64,sun)+
    dot(o,paper)+dark([1180,526],'v')+dark([e[0]-24,e[1]+48],'E')+
    line([(u[0]+e[0])/2+12,(u[1]+e[1])/2],[1370,631],ice,2,'6 5')+
    dark([1440,647],'Δvₙ',ice)+dark([1412,743],'θ = '+a.toFixed(1)+'°',sun);
}
function slopeGraph(slope){
  const base=[1000,798],p=[1240,618];
  const graph=t=>[1000+120*t,798-15*(12+slope*(t-2))];
  return arrow(base,[1510,798],paper,4)+arrow(base,[1000,488],paper,4)+
    dark([1103,494],'v (m/s)')+dark([1504,769],'t (s)')+
    line([1480,798],[1480,807],paper,4)+line([1000,618],p,paper,2,'7 7')+line(p,[1240,798],paper,2,'7 7')+
    dark([958,632],'12')+dark([1240,840],'2')+dark([1480,840],'4')+dark([972,838],'0')+
    line(graph(0),graph(4),sun,9)+dot(p,paper)+
    dark([1335,531],'斜率 '+fmt(slope)+' m/s²',sun);
}
function fmt(x){return x.toFixed(1).replace('-','−')}
function result(point,v,t){
  const n=v*v/R,p=point(0),end=[p[0]+60*t,p[1]+60*n],normal=[p[0],end[1]],tangent=[end[0],p[1]];
  let s=line(p,[p[0],458],paper,3,'8 6')+arrow(p,normal,green,12);
  if(t){
    s+=line(normal,end,ink,3,'7 6')+line(tangent,end,ink,3,'7 6')+arrow(p,tangent,paper,19)+arrow(p,tangent,red,11)+arrow(p,end,'#64285c',12);
  }
  return s+dot(p)+label([p[0],p[1]-35],'P')+label([p[0]+61,normal[1]],'aₙ',green)+
    (t?label([tangent[0]-26,p[1]-30],'a<tspan dy="9" font-size="31">τ</tspan>',red)+label([end[0]-32,end[1]+10],'a','#64285c'):'')+
    dark([1240,560],'法向　'+fmt(n)+' m/s²',ice)+dark([1240,651],'切向　'+fmt(t)+' m/s²',sun)+
    dark([1240,754],'合加速度大小　'+Math.hypot(n,t).toFixed(2)+' m/s²');
}
export function bindSummit(deck){
  const el=document.getElementById('mk-1-4-03');
  const get=s=>el.querySelector(s);
  get('.sm-art').innerHTML=sunrise();
  let step,map,frame,angle,v,t,playing=false;
  function select(key,val){
    el.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===String(val))));
  }
  function render(){
    const p=map.point;
    let s;
    if(step===0){
      s=train(p,angle)+arrow(p(angle),at(p(angle),angle,8*v),paper,16)+arrow(p(angle),at(p(angle),angle,8*v),ink,9)+
        dark([1245,572],'弯道半径　120 m')+dark([1245,686],'速率　'+v+' m/s',sun);
    }else if(step<3)s=triangles(map,angle);
    else if(step===3)s=train(p,0)+arrow(p(0),[1285,116],ink,10)+label([1090,66],'P')+slopeGraph(t);
    else s=result(p,v,t);
    get('#sm-front').innerHTML=s;
  }
  function animate(start,end,ms){
    cancelAnimationFrame(frame);
    const time=performance.now();
    playing=true;
    if(step===0)get('#sm-pause').textContent='暂停';
    function tick(now){
      const f=Math.min(1,Math.max(0,(now-time)/ms));
      angle=start+(end-start)*f;render();
      if(f<1)frame=requestAnimationFrame(tick);
      else{
        playing=false;
        if(step===0)get('#sm-pause').textContent='重播';
      }
    }
    frame=requestAnimationFrame(tick);
  }
  get('.sm-angle').oninput=e=>{angle=Number(e.target.value);render()};
  get('.sm-angle').onpointerup=e=>e.target.blur();
  el.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    b.blur();
    const data=b.dataset;
    if(data.speed){
      v=+data.speed;select('speed',v);animate(0,theta,500*R*deg(theta)/v);
    }
    if(b.id==='sm-pause'){
      if(playing){cancelAnimationFrame(frame);playing=false;b.textContent='继续'}
      else{
        const from=angle>=theta?0:angle;
        animate(from,theta,500*R*deg(theta-from)/v);
      }
    }
    if(data.bet){
      select('bet',data.bet);
      get('#sm-hint').textContent={
        1:'半径没变。列车通过同一段弯道，所用时间也没变吗？',
        2:'箭头长度加倍了。想一想，箭头转向的快慢变了吗？',
        4:'试着找出两个倍数。箭头长度和单位时间转过的角度各变为几倍？'
      }[data.bet];
    }
    if(data.slope){t=+data.slope;select('slope',t)}
    if(data.test){v=+data.test;select('test',v)}
    if(data.brake){t=+data.brake;select('brake',t)}
    if(b.id==='sm-close')animate(theta,3,3000);
    if(b.id==='sm-apart'){cancelAnimationFrame(frame);angle=theta}
    render();
  }));
  function update(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.sm-story>div').forEach((x,i)=>x.hidden=i!==step);
    map=railway(step);get('#sm-back').innerHTML=map.back;
    playing=false;get('#sm-pause').textContent='播放';
    v=12;t=step===3?1.6:0;angle=step===0?0:theta;
    get('#sm-hint').textContent='';get('.sm-angle').value=theta;
    select('speed',v);select('bet',null);select('slope',t);select('test',v);select('brake',t);
    render();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
