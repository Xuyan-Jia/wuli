const ink='#192d32',rust='#b33614',teal='#006862',paper='#f7f1d9';
const colors=[rust,teal],bright=['#ff743c','#4bdfc5'];
const line=(x,y,u,v,c=ink,w=2,dash='')=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const label=(x,y,s,c=ink,size=38)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${size}">${s}</text>`;
const ring=(r,stroke,w)=>`<circle r="${r}" stroke="${stroke}" stroke-width="${w}" fill="none"/>`;
const x=t=>123+290*t,y=v=>790-76*v;
const speed=(i,t)=>i?1+t*t/2:1+t;
const distance=(i,t)=>i?t+t**3/6:t+t*t/2;

function track(i){
  return `<g transform="translate(${i?592:209} 221)">
    <circle r="178" fill="#e1dfbd"/>
    ${ring(143,ink,57)}${ring(165,paper,2)}${ring(120,paper,2)}
    <circle r="143" stroke="#fcf1cf" stroke-width="2" stroke-dasharray="12 13" fill="none"/>
    <circle r="110" stroke="${colors[i]}" stroke-width="9" stroke-dasharray="13.82 13.82" fill="none"/>
    <rect x="-10" y="-171" width="20" height="56" fill="url(#pc-flag)"/>
    ${label(0,-24,i?'乙':'甲',colors[i],56)}
    <g id="pc-info${i}"></g>
    <path id="pc-arc${i}" stroke="${bright[i]}" stroke-width="9" fill="none"/>
    <g id="pc-car${i}">
      <g transform="translate(0 -143)">
        <rect x="-19" y="-18" width="10" height="36" rx="3" fill="#07131a"/>
        <rect x="9" y="-18" width="12" height="36" rx="3" fill="#07131a"/>
        <path d="M-27 -7L-21 -13H14L25 -9V9L14 13H-21L-27 7Z" fill="${bright[i]}" stroke="${paper}" stroke-width="2"/>
        <path d="M-12 -10L-2 -8H7L12 -10V10L7 8H-2L-12 10Z" fill="#172c39"/>
        ${line(-19,-11,-19,11,paper,4)+line(22,-14,22,14,ink,4)}
        <g id="pc-arrow${i}"></g>
      </g>
    </g>
  </g>`;
}

function diagram(step){
  const axis=[0,1,2,3].map(v=>line(123,y(v),703,y(v),'#b9b99f')+label(87,y(v)+12,v,ink,34)).join('');
  return `<defs>
    <pattern id="pc-flag" width="20" height="20" patternUnits="userSpaceOnUse">
      <rect width="20" height="20" fill="${ink}"/><path fill="white" d="M0 0H10V10H0ZM10 10H20V20H10Z"/>
    </pattern>
    <pattern id="pc-extra" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
      <rect width="10" height="10" fill="#ffd48b"/><path d="M0 0V10" stroke="${rust}" stroke-width="4"/>
    </pattern>
  </defs>
  ${track(0)+track(1)}
  <g id="pc-time-label"></g>
  ${label(136,510,'v / (m/s)')}
  ${label(548,509,['只看起点与终点','速率随时间变化','虚线为乙的切线','斜纹为路程差','斜纹为路程差'][step],ink,34)}
  ${axis}
  ${[0,1,2].map(t=>line(x(t),545,x(t),790,'#b9b99f',2,'6 6')+label(x(t),834,t,ink,35)).join('')}
  ${line(123,790,720,790,ink,3)+line(123,790,123,533,ink,3)+label(747,782,'t / s',ink,33)}
  ${step>=3?'<path d="M123 790V714Q413 714 703 562V790Z" fill="#65b8a5" opacity=".42"/><path d="M123 714L703 562Q413 714 123 714Z" fill="url(#pc-extra)"/>':''}
  ${step?`<path d="M123 714Q413 714 703 562" fill="none" stroke="${teal}" stroke-width="6"/>`+line(123,714,703,562,rust,6):
    label(413,662,'?',ink,80)+line(123,714,703,714,ink,2,'6 8')+line(123,562,703,562,ink,2,'6 8')}
  <g id="pc-cursor"></g>`;
}

export function bindPace(deck){
  const el=document.querySelector('#mk-1-5-06'),get=s=>el.querySelector(s);
  const run=get('#pc-run'),time=get('#pc-time');
  let t,step,frame;
  function draw(){
    let marks=step?line(x(t),545,x(t),790,ink,2,'8 6'):'';
    if(step===2){
      const tangent=u=>y(speed(1,t)+t*(u-t));
      const a=Math.max(0,t-.53),b=Math.min(2,t+.53);
      marks+=line(x(a),tangent(a),x(b),tangent(b),ink,4,'10 6');
    }
    for(const i of [0,1]){
      const a=distance(i,t),v=speed(i,t);
      get('#pc-car'+i).setAttribute('transform',`rotate(${-a*180/Math.PI})`);
      get('#pc-arc'+i).setAttribute('d',a===0?'':`M0 -143A143 143 0 ${a>Math.PI?1:0} 0 ${-143*Math.sin(a)} ${-143*Math.cos(a)}`);
      get('#pc-info'+i).innerHTML=step===0?label(0,35,'起点',ink,34):
        label(0,25,(step>=3?a:v).toFixed(2),ink,43)+label(0,67,step>=3?'m':'m/s',ink,30);
      const accel=i?t:1;
      get('#pc-arrow'+i).innerHTML=step===2&&accel>0?
        `<g transform="translate(-28 0) scale(${accel} 1)">
          <path d="M0 -4H-42V-12L-59 0L-42 12V4H0Z" fill="${colors[i]}" stroke="${paper}" stroke-width="2"/>
        </g>`:'';
      const u=step?t:2*i;
      marks+=`<circle cx="${x(u)}" cy="${y(speed(i,u))}" r="10" fill="${step?colors[i]:ink}" stroke="${paper}" stroke-width="3"/>`;
    }
    get('#pc-cursor').innerHTML=marks;
    get('#pc-time-label').innerHTML=label(400,446,step===0?'同一起点　 /　 逆时针':step===2?'切向加速度　 t = '+t.toFixed(2)+' s':`t = ${t.toFixed(2)} s`,ink,36);
    time.value=t;
    run.textContent=frame?'暂停':t===2?'重播':'播放';
  }
  function pause(){cancelAnimationFrame(frame);frame=0}
  function seek(value){pause();t=value;draw()}
  run.onclick=()=>{
    run.blur();
    if(frame)return seek(t);
    if(t===2)t=0;
    const start=performance.now()-t*2000;
    function tick(now){
      t=Math.max(0,Math.min(2,(now-start)/2000));
      frame=t<2?requestAnimationFrame(tick):0;
      draw();
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>seek(+time.value);
  time.onpointerup=()=>time.blur();
  get('#pc-start').onclick=e=>{e.target.blur();seek(0)};
  const choices=el.querySelectorAll('[data-predict]');
  for(const b of choices)b.onclick=()=>{
    b.blur();
    choices.forEach(node=>node.setAttribute('aria-pressed',node===b));
    get('#pc-hint').textContent=b.dataset.predict==='yes'?'如果乙在后半程才明显提速呢？':'对，还要看中途的速率如何变化。';
  };
  function update(){
    pause();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.pc-story>div').forEach((node,i)=>node.hidden=i!==step);
    get('.pc-bar').hidden=step!==1&&step!==2;
    get('.pc-scene').innerHTML=diagram(step);
    get('#pc-hint').textContent='';
    choices.forEach(node=>node.setAttribute('aria-pressed','false'));
    seek([0,1,1.5,2,2][step]);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
