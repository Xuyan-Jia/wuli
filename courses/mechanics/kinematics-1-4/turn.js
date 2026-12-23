const white='#fff6de',mint='#69e8df',gold='#ffbb61',rose='#ff8797';
const rad=a=>a*Math.PI/180;
const go=([x,y],a,r)=>[x+r*Math.cos(rad(a)),y+r*Math.sin(rad(a))];
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const line=(p,q,c=white,w=3,dash='')=>`<path d="M${p}L${q}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const dot=([x,y],c=white)=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}" stroke="#092632" stroke-width="3"/>`;
const label=([x,y],s,c=white)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${s}</text>`;
function arrow([x,y],[u,v],c,w=8){
  const length=Math.hypot(u-x,v-y);
  if(length<1)return '';
  const h=Math.min(24,length*.42);
  return `<path transform="translate(${x} ${y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" d="M0 ${-w/2}H${length-h}V${-h*.52}L${length} 0 ${length-h} ${h*.52}V${w/2}H0Z" fill="${c}" stroke="#092632" stroke-width="2"/>`;
}
function night(){
  return `<defs>
    <linearGradient id="tn-sky" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#091d31"/><stop offset=".52" stop-color="#226476"/><stop offset="1" stop-color="#0b303d"/></linearGradient>
    <linearGradient id="tn-edge"><stop offset=".48" stop-color="#092632"/><stop offset=".62" stop-color="#092632" stop-opacity="0"/></linearGradient>
    <radialGradient id="tn-halo"><stop stop-color="#ffe6aa" stop-opacity=".52"/><stop offset="1" stop-color="#ffc178" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#tn-sky)"/>
  ${repeat(95,i=>`<circle cx="${790+i*313%840}" cy="${i*79%405}" r="${i%4*.53+.5}" fill="#fff3ce" opacity=".7"/>`)}
  <circle cx="1489" cy="101" r="125" fill="url(#tn-halo)"/><circle cx="1489" cy="101" r="49" fill="#ffe7b2"/>
  <path fill="#49858b" d="M670 547L946 245 1100 398 1260 300 1312 343 1517 167 1640 303V900H670Z"/>
  <path fill="#c0d7c6" d="M1396 272L1517 167 1630 292 1535 226 1520 246 1488 218Z"/>
  <path fill="#215368" d="M800 555L961 305 1000 385 1064 349 1190 485 1517 167 1462 278 1500 255 1610 462V900H800Z"/>
  <path fill="#12394a" d="M750 330L1100 478 1220 439 1302 516 1610 311V900H750Z"/>
  <path fill="#07212e" d="M700 430Q1110 755 1610 474V915H700Z"/>
  ${repeat(74,i=>{
    const x=1270+i*93%350,y=820-(x-1270)*.55+i*17%70;
    return `<rect x="${x}" y="${y}" width="${4+i%5}" height="5" fill="#ffcf83" opacity=".8"/>`;
  })}
  <path fill="#051922" d="M780 729L1260 869 1610 679V910H780Z"/>
  <rect width="1600" height="900" fill="url(#tn-edge)"/><g id="tn-plot"></g>`;
}
function bridge(at,r,start,end){
  const path=`M${at(start)}A${r} ${r} 0 0 1 ${at(end)}`;
  return `<g fill="none">${repeat(9,i=>{
    const p=at(start+(end-start)*i/8);
    return line(p,[p[0],630],'#102e39',17);
  })}${['#082634','#477380','#102f3d','#fac679','#172b33'].map((c,i)=>
    `<path d="${path}" transform="translate(0 ${[20,9,5,0,0][i]})" stroke="${c}" stroke-width="${[39,37,35,22,15][i]}"/>`).join('')}</g>`;
}
function cars(at,a,n){
  return repeat(n,i=>`<g transform="translate(${at(a-4.6-i*9.5)}) rotate(${a-4.6-i*9.5})">
    <rect x="-33" y="-17" width="66" height="34" rx="6" fill="#d84932" stroke="#082733" stroke-width="3"/>
    <path d="M-26 4H27" stroke="#ffecab" stroke-width="12" stroke-dasharray="9 3"/>
    <path d="M-28 -10H28" stroke="#ff9561" stroke-width="5"/></g>`);
}
function diagram(step,angle,rate,drive,progress){
  const last=step===4,r=420,p=[last?1170:1020,last?214:151],center=[p[0],p[1]+r];
  const at=a=>go(center,a-90,r);
  let s=bridge(at,r,last?-45:-25,last?48:65);
  s+='<path fill="#092633" d="M820 315Q1190 530 1600 390V688L1310 793 820 697Z"/>';
  if(last){
    const n=go(p,90,210),t=go(p,0,drive*280),a=[t[0],n[1]];
    s+=line(p,center,white,3,'9 8')+dot(center)+label(go(center,90,57),'O');
    s+=arrow(p,n,mint,12)+label([p[0]+(drive>0?-56:56),n[1]],'aₙ',mint);
    if(drive){
      s+=line(t,a,white,3,'9 7')+line(n,a,white,3,'9 7')+arrow(p,t,gold,12)+arrow(p,a,rose,12);
      s+=label([t[0],t[1]-32],'a<tspan dy="10" font-size="30">τ</tspan>',gold)+label([a[0],a[1]+50],'a',rose);
    }
    s+=arrow([1170,110],[1380,110],white)+label([1135,122],'v')+dot(p);
    return s+label([1190,743],drive===0?'合加速度指向圆心':drive>0?'合加速度偏向前方':'合加速度偏向后方',drive?rose:mint);
  }
  const q=at(angle),a=step===0?angle*progress:angle;
  s+=cars(at,a,step===0||step===3?2:4);
  if(step!==3){
    s+=arrow(p,go(p,0,198),step===0&&progress<1?'#9abfba':white)+label([p[0]-8,p[1]-35],'P');
    if(step===0&&progress<1)s+=dot(q);
    s+=label([q[0]+6,q[1]+66],'Q');
  }
  if(step===3)s+=label([p[0]-20,p[1]-30],'P')+label([q[0]+14,q[1]+74],'Q');
  s+=arrow(at(a),go(at(a),a,198*rate/12),white)+dot(p)+dot(at(a));
  if(step===0){
    return s+label([1190,564],'速率　12 m/s')+label([1190,638],'圆弧半径　120 m');
  }
  const near=step===3,base=[917,527],scale=20;
  const u=near?[1070,518]:go(base,0,12*scale);
  // Use a common magnification for both increments as the time interval shrinks.
  const k=near?150/Math.sin(rad(angle)):12*scale;
  const e=go([u[0]-k,u[1]],angle,k),v=go(e,angle,k*(rate/12-1));
  if(!near){
    s+=arrow(base,u,white)+arrow(base,v,white)+dot(base);
    s+=label([1037,498],'12 m/s')+label([965,660],rate+' m/s');
  }else{
    s+=line([895,u[1]],u,white,3,'8 7')+label([1320,505],'增量放大图');
  }
  if(step===1)s+=arrow(u,v,rose,11)+label([rate===6?1160:1270,604],'Δv',rose);
  else{
    if(rate!==12)s+=line(u,v,rose,4,'8 6');
    s+=arrow(u,e,mint,11)+dot(e,mint)+label([e[0]-40,e[1]+39],'E',mint);
    if(rate!==12)s+=arrow(e,v,gold,near?12:14);
    if(!near&&rate<12)s+=dot(v);
    if(near){
      // Translate the direction of the first increment to E before measuring.
      const right=go(e,angle,72),down=go(e,90+angle/2,72);
      s+=line(e,go(e,90+angle/2,99),mint,3,'7 6');
      s+=`<path d="M${right}A72 72 0 0 1 ${down}" stroke="${white}" fill="none" stroke-width="3"/>`;
    }
    if(near)s+=label([1350,618],(90+angle/2).toFixed(1)+'°',mint)+label([1350,683],'两矢量夹角');
  }
  return s;
}
export function bindTurn(deck){
  const slide=document.getElementById('mk-1-4-02');
  const find=s=>slide.querySelector(s);
  find('.tn-scene').innerHTML=night();
  let step,angle,rate,drive,frame,progress;
  function draw(){find('#tn-plot').innerHTML=diagram(step,angle,rate,drive,progress)}
  function select(key,value){
    slide.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===String(value))));
  }
  function approach(f){
    angle=36-34*f;
    rate=Math.sqrt(144+(324-144)*angle/36);
    find('#tn-slider').value=Math.round(f*100);
  }
  find('#tn-slider').oninput=e=>{
    cancelAnimationFrame(frame);
    approach(Number(e.target.value)/100);draw();
  };
  find('#tn-slider').onpointerup=e=>e.target.blur();
  function animate(fn){
    cancelAnimationFrame(frame);
    const start=performance.now();
    function tick(t){
      const f=Math.max(0,Math.min(1,(t-start)/3100));
      fn(f);draw();
      if(f<1)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  slide.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    b.blur();
    const data=b.dataset;
    if(data.guess){
      select('guess',data.guess);
      find('#tn-feedback').textContent=data.guess==='yes'?'对。速率不变，速度方向却在改变。':'再看箭头的方向。速率相同，速度就一定相同吗？';
    }
    if(data.rate){rate=Number(data.rate);select('rate',rate)}
    if(data.drive){drive=Number(data.drive);select('drive',drive)}
    if(b.id==='tn-run')animate(f=>progress=f);
    if(b.id==='tn-near')animate(approach);
    if(b.id==='tn-reset'){cancelAnimationFrame(frame);approach(0)}
    draw();
  }));
  function update(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.tn-story>div').forEach((el,i)=>el.hidden=i!==step);
    find('#tn-slider').value=0;
    angle=36;rate=step===2||step===3?18:12;drive=0;progress=1;
    select('guess',null);select('rate',rate);select('drive',drive);
    find('#tn-feedback').textContent='';
    draw();
  }
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
  update();
}
