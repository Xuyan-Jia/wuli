const ink='#132e37',red='#bb3518',blue='#154bb1',jade='#006d5e',paper='#faf3df';
const R=246,scale=235;
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const line=(p,q,c,w=3,dash='')=>`<path d="M${p}L${q}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const label=(x,y,s,c=ink,size=40)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}">${s}</text>`;
const unit=' m/s²';
const add=([x,y],[u,v],k=1)=>[x+k*u,y+k*v];
function arrow(p,q,color,id){
  const dx=q[0]-p[0],dy=q[1]-p[1],length=Math.hypot(dx,dy);
  const tip=Math.min(22,length*.45);
  if(length<0.5)return '';
  return `<g id="${id}" transform="translate(${p}) rotate(${Math.atan2(dy,dx)*180/Math.PI})">
    <path d="M0 0H${length-tip+1}" stroke="${paper}" stroke-width="13"/>
    <path d="M0 0H${length-tip+1}" stroke="${color}" stroke-width="8"/>
    <path d="M${length} 0l-${tip} -${tip*.54}v${tip*1.08}Z" fill="${color}"/></g>`;
}

function wheel(){
  return `<defs>
    <pattern id="rm-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
      <path d="M0 0V9" stroke="#2a5359" stroke-width="3"/>
    </pattern>
  </defs>
  <path d="M429 94A332 332 0 0 1 429 758Z" fill="#e9d9b8"/>
  <g transform="translate(429 426)">
    <circle r="295" fill="${paper}" stroke="#b4a98c" stroke-width="2"/>
    ${repeat(120,i=>`<path transform="rotate(${3*i})" d="M277 0h${i%5?7:18}" stroke="${i%5?'#aa9e82':ink}" stroke-width="3"/>`)}
    <g id="rm-rotor">
      <circle r="246" fill="#f4ebd5" stroke="${ink}" stroke-width="23"/>
      <circle r="223" fill="none" stroke="${ink}" stroke-width="3"/>
      ${repeat(8,i=>`<path transform="rotate(${45*i})" d="M32 -18L225 -10V10L32 18Z" fill="#d3c6a8"/>`)}
      <path d="M0 220A220 220 0 0 1 0 -220L0 -158A158 158 0 0 0 0 158Z" fill="url(#rm-hatch)"/>
      <path d="M0 246A246 246 0 0 1 0 -246" stroke="${red}" stroke-width="24" fill="none"/>
      <circle r="72" fill="#daa741"/>
      <circle r="50" fill="${ink}"/>
      ${repeat(8,i=>`<circle transform="rotate(${45*i})" cx="60" r="5" fill="${ink}"/>`)}
    </g>
    <circle r="12" fill="${paper}"/>
    ${label(17,13,'O',paper,34)}
    <g id="rm-vectors"></g>
  </g>
  <g id="rm-read"></g>`;
}

export function bindRim(deck){
  const el=document.querySelector('#mk-1-5-03');
  const get=s=>el.querySelector(s);
  const clock=get('#rm-clock'),run=get('#rm-run');
  let step,t,frame;
  function render(){
    const theta=t*(4-t),w=4-2*t;
    const tangent=-0.4,normal=0.2*w*w;
    // Positive tangent is counterclockwise in physical space. SVG y points down.
    const radial=[Math.cos(theta),-Math.sin(theta)],tau=[radial[1],-radial[0]];
    const m=add([0,0],radial,R),u=add(m,tau,tangent*scale),n=add(m,radial,-normal*scale);
    const total=add(n,tau,tangent*scale);
    get('#rm-rotor').setAttribute('transform',`rotate(${-theta*180/Math.PI})`);
    let marks=line(add(m,tau,-198),add(m,tau,198),ink,3,'10 9')
      +line(m,add([0,0],radial,51),'#83765d',3,'7 8');
    let read=label(116,74,`t = ${t.toFixed(2)} s`)+label(389,74,`ω = ${w.toFixed(2)} rad/s`);
    if(step===0){
      marks+=label(-144,-46,'r');
      read+=label(145,818,'逆时针为正　　半径 0.20 m');
    }
    if(step===1){
      marks+=arrow(m,add(m,tau,172),jade,'rm-v');
      read+=label(185,818,'切向速度　0.40 m/s',jade);
    }
    if(step===4&&normal>0){
      marks+=line(u,total,ink,3,'7 7')+line(n,total,ink,3,'7 7');
    }
    if(step>=2){
      marks+=arrow(m,u,red,'rm-at');
      read+=label(95,780,'切向　−0.40'+unit,red,38);
    }
    if(step>=3){
      marks+=arrow(m,n,blue,'rm-an');
      read+=label(95,835,`法向　${normal.toFixed(2)}${unit}`,blue,38);
    }
    if(step===4){
      if(normal>0)marks+=arrow(m,total,ink,'rm-a');
      read+=label(492,780,'合加速度',ink,37)+label(492,835,Math.hypot(normal,tangent).toFixed(2)+unit);
      get('#rm-note').textContent=t===2?'法向分量为零，只剩切向分量。':
        t<2?'换向前，切向加速度与速度反向。':'换向后，切向加速度与速度同向。';
    }
    const [mx,my]=add(m,radial,340-R);
    get('#rm-vectors').innerHTML=marks+`<circle cx="${m[0]}" cy="${m[1]}" r="12" fill="#ffc647" stroke="${ink}" stroke-width="4"/>`
      +label(mx-21,my+15,'M',ink,46);
    get('#rm-read').innerHTML=read;
    clock.value=t;
    run.textContent=frame?'暂停':t===3?'重播':'播放';
  }
  function pause(){cancelAnimationFrame(frame);frame=0}
  function seek(value){pause();t=value;render()}
  run.onclick=()=>{
    run.blur();
    if(frame)return seek(t);
    if(t===3)t=1;
    // Half-speed replay, holding the reversal briefly for classroom projection.
    const start=performance.now()-(t-1)*2000-(t>=2?900:0);
    function tick(now){
      const ms=Math.max(0,now-start);
      t=Math.min(300,100+Math.round((ms<2000?ms:Math.max(2000,ms-900))/20))/100;
      frame=t<3?requestAnimationFrame(tick):0;
      render();
    }
    frame=requestAnimationFrame(tick);
  };
  clock.oninput=()=>seek(+clock.value);
  clock.onpointerup=()=>clock.blur();
  get('#rm-stop').onclick=e=>{e.target.blur();seek(2)};
  const choices=el.querySelectorAll('[data-guess]');
  for(const b of choices)b.onclick=()=>{
    b.blur();
    choices.forEach(node=>node.setAttribute('aria-pressed',node===b));
    get('#rm-reply').textContent={
      n:'还要考虑速率正在减小。',
      t:'还要考虑速度方向正在改变。',
      both:'对，速率和速度方向都在改变。'
    }[b.dataset.guess];
  };
  function update(){
    pause();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.rm-story>div').forEach((node,i)=>node.hidden=i!==step);
    choices.forEach(node=>node.setAttribute('aria-pressed','false'));
    get('#rm-reply').textContent='';
    get('.rm-view').innerHTML=wheel();
    seek(1);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}
