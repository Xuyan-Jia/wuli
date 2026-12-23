const cream='#fff3d9',apricot='#ffac5b',mint='#91efdb',dark='#21151f';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const line=(x,y,u,v,c,w=2,dash='')=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const label=(x,y,s,c=cream,size=38)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}">${s}</text>`;
const circle=(r,c,stroke='none',w=2)=>`<circle r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;

// Angular speed in turns/s and acceleration magnitude in turns/s².
function motion(t,initial,brake){
  return {rate:Math.max(0,initial-brake*t/4),turns:t*(initial-brake*t/8)};
}
function projector(){
  return `<defs>
    <linearGradient id="rl-steel" x2="1" y2=".7">
      <stop stop-color="#b17555"/><stop offset=".25" stop-color="#ffdfa9"/>
      <stop offset=".48" stop-color="#cc875e"/><stop offset=".78" stop-color="#fbcf93"/><stop offset="1" stop-color="#9c5a4c"/>
    </linearGradient>
    <pattern id="rl-area" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
      <rect width="12" height="12" fill="#8c482f"/><path d="M0 0V12" stroke="#ed9857" stroke-width="5"/>
    </pattern>
    <mask id="rl-mask" maskUnits="userSpaceOnUse" x="-210" y="-210" width="420" height="420">
      <circle r="207" fill="white"/>
      ${repeat(6,i=>`<circle transform="rotate(${i*60})" cy="-123" r="50" fill="black"/>`)}
    </mask>
  </defs>
  <g transform="translate(275 249)">
    ${circle(218,'#130e16','#966249',3)}
    ${repeat(31,i=>circle(67+i*3.55,'none',i%4?'#492a2a':'#89523b',1.6))}
    <g id="rl-disc">
      <g mask="url(#rl-mask)">${circle(207,'url(#rl-steel)')}</g>
      ${repeat(6,i=>`<g transform="rotate(${i*60})">
        <circle cy="-123" r="51" fill="none" stroke="#734129" stroke-width="4"/>
        <circle cy="-123" r="55" fill="none" stroke="#ffe2af" stroke-width="2"/>
        <circle cx="55" cy="-95" r="7" fill="${dark}"/>
      </g>`)}
      ${circle(195,'none','#86543b',3)}${circle(186,'none','#fff1c1')}
      ${circle(61,'#693d31','#fff2c1',4)}${circle(48,dark,'#bd7c55',6)}
      ${repeat(3,i=>`<circle transform="rotate(${120*i})" cy="-35" r="6" fill="#f9d5a0"/>`)}
      <path d="M-19 -207H19L12 -175H-12Z" fill="#f44d16" stroke="${dark}" stroke-width="3"/>
    </g>
    ${circle(21,'url(#rl-steel)','#120e16',4)}${circle(9,dark)}
    <path d="M-13 -240H13L0 -220Z" fill="${mint}"/>
  </g>
  <g id="rl-meter"></g><g id="rl-chart"></g>`;
}
function strip(){
  return `${label(72,546,'每隔 0.25 s 记录一次',apricot,40)}
    <g transform="translate(65 585)">
      <rect width="666" height="211" fill="#100d15" stroke="#654138" stroke-width="3"/>
      ${repeat(20,i=>`<rect x="${10+33*i}" y="9" width="18" height="12" rx="3" fill="#d89b6b"/>
        <rect x="${10+33*i}" y="190" width="18" height="12" rx="3" fill="#d89b6b"/>`)}
      ${repeat(4,i=>{
        const t=i/4,a=motion(t,1,1).turns*360;
        return `<g transform="translate(${87+i*164} 105)">
          <rect x="-77" y="-75" width="154" height="150" fill="#472933"/>
          ${circle(57,'none','#d6a26e',4)}
          <g transform="rotate(${-a})">${line(0,0,0,-57,apricot,5)}
            <circle cy="-57" r="10" fill="${mint}"/></g>
          ${label(-47,144,t.toFixed(2)+' s',cream,32)}
        </g>`;
      })}
    </g>`;
}
function chart(step,t,initial,brake){
  const wide=step===4,max=wide?8:4;
  const x=s=>115+562*s/max,y=v=>785-210*v/initial;
  const end=4*initial/brake;
  const {rate}=motion(t,initial,brake);
  return `${label(72,533,'ω / (rad/s)',cream,36)}
    ${label(445,529,wide?'虚线为原实验':step===1?'斜率为 α':'面积为角位移',apricot,35)}
    ${repeat(5,i=>line(x(i*max/4),565,x(i*max/4),785,'#684146')
        +label(x(i*max/4)-10,830,i*max/4))}
    ${line(115,575,677,575,'#82504f',2,'6 7')}
    ${line(115,680,677,680,'#82504f',2,'6 7')}
    ${step>=2?`<path d="M115 785V575L${x(t)} ${y(rate)}V785Z" fill="url(#rl-area)"/>`:''}
    ${line(115,785,699,785,cream,3)+line(115,785,115,550,cream,3)}
    ${label(44,586,wide?'4π':'2π')+label(wide?44:64,692,wide?'2π':'π')+label(703,801,'t / s',cream,34)}
    ${wide?line(115,680,x(4),785,cream,4,'10 8'):''}
    ${line(115,575,x(end),785,apricot,6)}
    ${line(x(t),y(rate),x(t),785,mint,3,'7 5')}
    <circle cx="${x(t)}" cy="${y(rate)}" r="10" fill="${mint}" stroke="${dark}" stroke-width="3"/>`;
}

export function bindReel(deck){
  const el=document.querySelector('#mk-1-5-05'),get=s=>el.querySelector(s);
  const play=get('#rl-play'),clock=get('#rl-time');
  let step,t,initial,brake,end,raf;
  function draw(){
    const {rate,turns}=motion(t,initial,brake);
    get('#rl-disc').setAttribute('transform',`rotate(${-360*turns})`);
    get('#rl-meter').innerHTML=label(538,101,'时间',apricot,33)+label(538,157,t.toFixed(2)+' s',cream,46)
      +label(538,233,'角速度',apricot,33)+label(538,284,rate===0?'0 rad/s':(2*rate).toFixed(2)+'π rad/s',cream,36)
      +label(538,364,'累计圈数',apricot,33)+label(538,429,turns.toFixed(2),mint,57);
    get('#rl-chart').innerHTML=step===0?strip():chart(step,t,initial,brake);
    clock.value=t;
    play.textContent=raf?'暂停':t===end?'重播':'播放';
  }
  function pause(){cancelAnimationFrame(raf);raf=0}
  function seek(value){pause();t=value;draw()}
  function select(key,value){
    el.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===value));
  }
  function configure(factor){
    initial=step===4?2:1;brake=factor;
    end=4*initial/brake;
    clock.max=end;
    seek(step===1?0:end);
  }
  play.onclick=()=>{
    play.blur();
    if(raf)return seek(t);
    if(t===end)t=0;
    const start=performance.now()-1000*t;
    function tick(now){
      t=Math.max(0,Math.min(end,(now-start)/1000));
      raf=t<end?requestAnimationFrame(tick):0;
      draw();
    }
    raf=requestAnimationFrame(tick);
    draw();
  };
  clock.oninput=()=>seek(+clock.value);
  clock.onpointerup=()=>clock.blur();
  get('#rl-reset').onclick=e=>{e.target.blur();seek(0)};
  el.querySelectorAll('[data-turns]').forEach(b=>b.onclick=()=>{
    b.blur();select('turns',b.dataset.turns);
    get('#rl-hint').textContent={
      1:'再想想，制动持续了几秒？',
      2:'试着用角速度图下的面积验证。',
      4:'每秒一圈是初始转速，后来呢？'
    }[b.dataset.turns];
  });
  el.querySelectorAll('[data-brake]').forEach(b=>b.onclick=()=>{
    b.blur();select('brake',b.dataset.brake);
    configure(+b.dataset.brake);
    get('#rl-result').textContent=`${end} 秒后停下，共转 ${motion(end,initial,brake).turns} 圈。`+
      (brake===4?'恰好达标！':'还要加强制动。');
  });
  function update(){
    pause();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.rl-story>div').forEach((node,i)=>node.hidden=i!==step);
    get('.rl-bar').hidden=step===0||step===3;
    get('.rl-scene').innerHTML=projector();
    get('#rl-hint').textContent='';
    get('#rl-result').textContent='选择制动强度，比较停止前的圈数。';
    select('turns',null);select('brake',null);
    configure(1);
    if(step===0||step===4)seek(0);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
