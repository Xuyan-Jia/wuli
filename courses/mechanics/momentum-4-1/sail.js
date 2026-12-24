const gold='#ffca7d', ice='#7deddf', paper='#f9f5df';
const line=(d,c,w=2,attr='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${attr}/>`;
const label=(x,y,t,c=paper)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${t}</text>`;
function arrow(x,y,dx,dy,c,w=6){
  const length=Math.hypot(dx,dy), size=Math.min(4*w,length*.28);
  return `<g transform="translate(${x} ${y}) rotate(${180*Math.atan2(dy,dx)/Math.PI})">
    ${line('M0 0H'+(length-size*.8),c,w)}
    <path d="M${length} 0l${-size} ${-size*.42}v${size*.84}Z" fill="${c}"/></g>`;
}
const defs=`<defs>
  <radialGradient id="sl-light"><stop stop-color="#fff0ad"/><stop offset=".18" stop-color="#ffcc65" stop-opacity=".67"/><stop offset="1" stop-color="#ffbd62" stop-opacity="0"/></radialGradient>
  <linearGradient id="sl-cloth" x2="1" y2=".3"><stop stop-color="#86babc"/><stop offset=".48" stop-color="#fffbee"/><stop offset="1" stop-color="#f3cf91"/></linearGradient>
  <linearGradient id="sl-beam"><stop stop-color="#ffda86" stop-opacity=".62"/><stop offset="1" stop-color="#ffdf7a" stop-opacity="0"/></linearGradient>
</defs>`;

function yacht(x,y,a,k,side){
  return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">
    <path d="M0 -133Q-58 -39 -35 100Q0 115 35 100Q58 -39 0 -133Z" fill="#102e3a" stroke="#e5c791" stroke-width="4"/>
    <path d="M0 -116Q-48 -8 -28 94H28Q48 -8 0 -116Z" fill="#ac6d42" stroke="#f9e9c3" stroke-width="2"/>
    ${line('M0 -112V96M-17 2V93M17 2V93','#6e422d',2)}
    <rect x="-23" y="-27" width="46" height="86" rx="9" fill="#f6edcc"/>
    <rect x="-17" y="-20" width="34" height="18" rx="4" fill="#305765"/>
    <g transform="scale(${side} 1)">
      <path d="M0 -120Q-4 -64 -39 -11L0 -26Z" fill="url(#sl-cloth)" stroke="#ffefd0" stroke-width="2"/>
      <path d="M0 -27Q-7 27 -68 83L0 58Z" fill="url(#sl-cloth)" stroke="#ffefd0" stroke-width="2"/>
      ${line('M0 -27L-68 83M0 -120L-39 -11','#927348',1.7)}
      <circle cy="-27" r="5" fill="#402c28"/>
    </g>
  </g>`;
}

// Shore frame. Each leg advances 90 chart units upwind and 90 across.
function chart(legs,side){
  let sea='',track='M370 505';
  for(let j=0;j<9;j++){
    sea+=line(`M${16+j*11} 50Q${170+j*13} 115 ${87+j*11} 243T${62+j*12} 548`,'#64b2b6',1,'opacity=".24"');
    sea+=line(`M${694-j*13} 48Q${550-j*14} 190 ${667-j*12} 281T${678-j*10} 555`,'#64b2b6',1,'opacity=".24"');
  }
  for(let i=0;i<72;i++){
    const a=i*Math.PI/36;
    sea+=line(`M${370+267*Math.cos(a)} ${293+267*Math.sin(a)}l${(i%3?7:16)*Math.cos(a)} ${(i%3?7:16)*Math.sin(a)}`,'#78aab0',i%3?1:2);
  }
  for(const x of [174,566])for(let y=150;y<450;y+=130)sea+=arrow(x,y,0,82,ice,4);
  for(let j=1;j<=legs;j++)track+='L'+(370+(j%2)*side*90)+' '+(505-j*90);
  const x=370+(legs%2)*side*90,y=505-legs*90;
  return `${sea}
    ${line('M370 107V505','#b3e5df',2,'stroke-dasharray="5 10" opacity=".5"')}
    <g transform="translate(370 51)">
      <path d="M0 0L300 -45V54Z" fill="url(#sl-beam)"/>
      <circle r="59" fill="url(#sl-light)"/>
      <path d="M-13 6L-21 43H21L13 6Z" fill="#ffedcf"/>
      <path d="M-16 17H16L19 28H-19Z" fill="#db5939"/>
      <path d="M-19 -8L0 -23L19 -8Z" fill="#e9744f"/>
      <rect x="-13" y="-8" width="26" height="14" fill="#fffdd1"/>
    </g>
    ${label(244,83,'灯塔',gold)}
    ${line(track,gold,5,'stroke-linejoin="round"')}
    ${legs?'<circle cx="370" cy="505" r="7" fill="'+gold+'"/>':''}
    ${yacht(x,y,legs?side*(legs%2?45:-45):0,legs===4?.32:.38,legs%2?-side:side)}`;
}

// In the boat frame the two momenta have equal length. Screen y is aft.
function momentum(delta,reverse){
  const x=485,y=reverse?165:117, unit=58;
  const ax=x-3*unit,ay=y+4*unit,by=y+5*unit;
  return `${line(`M${ax} ${ay}A290 290 0 0 0 ${x} ${by}`,'#8bb8bc',2,'stroke-dasharray="4 8"')}
    ${arrow(x,y,-174,232,paper)}${arrow(x,y,0,290,paper)}
    ${delta?arrow(ax,ay,174,58,ice):''}
    ${reverse?arrow(x,y,-174,-58,gold):''}
    <circle cx="${x}" cy="${y}" r="7" fill="${paper}"/>
    ${arrow(669,302,0,-142,'#a0c3c8',4)}${label(669,361,'船头')}
    ${label(375,570,'空气的初、末动量')}`;
}

function forces(water){
  return `${yacht(434,306,0,1.36,1)}
    ${line('M434 306H182V222H434','#a0c6cc',2,'stroke-dasharray="7 7"')}
    ${line('M182 306H434V222M434 306L182 222','#0c2835',12)}
    <path d="M420 249L434 214L448 249Z" fill="#0c2835"/>
    ${water?line('M434 306H677','#0c2835',12):''}
    ${arrow(434,306,-252,-84,gold,7)}
    ${arrow(434,306,0,-84,ice,5)}
    ${arrow(434,306,-252,0,ice,5)}
    ${label(192,182,'风对帆的力',gold)}
    ${label(548,227,'向前',ice)}${label(219,366,'横向',ice)}
    ${water?arrow(434,306,252,0,paper,5)+label(602,366,'水的侧向力'):''}
    <circle cx="434" cy="306" r="7" fill="#102b39"/>
    ${label(375,563,'俯视图 · 未画阻力','#bdd6d7')}`;
}

export function bindSail(deck){
  const page=document.getElementById('imp-4-1-06'), get=s=>page.querySelector(s);
  const svg=get('.sl-art > svg'), reveal=get('#sl-reveal'), water=get('#sl-water');
  const left=get('#sl-left'),right=get('#sl-right'),again=get('#sl-again');
  let legs=0,side=1,step=0;
  function draw(){
    const delta=page.dataset.delta==='true', visible=water.getAttribute('aria-pressed')==='true';
    reveal.textContent=delta?'隐藏动量变化':'显示动量变化';
    reveal.setAttribute('aria-pressed',delta);
    water.textContent=visible?'隐藏水的侧向力':'显示水的侧向力';
    svg.innerHTML=defs+([0,4].includes(step)?chart(legs,side):step===3?forces(visible):momentum(delta,step===2));
    svg.setAttribute('aria-label',['真风从上向下，灯塔位于船的正上风','空气的初动量向左后，末动量向后','反向冲量指向左前方','风对帆的力分成前向和横向两个分力','向上风航线，已航行'+legs+'段'][step]);
    again.textContent=legs===4?'分段试航':'重来';
    left.hidden=legs===4||!!(legs&&side*(legs%2?-1:1)>0);
    right.hidden=legs===4||!!(legs&&side*(legs%2?-1:1)<0);
    get('#sl-status').textContent=['任选一侧出发。','换舷，驶向另一侧。','回到中线，已向上风走了一半。','再换一次舷。','抵达灯塔附近，共换舷三次。'][legs];
  }
  reveal.onclick=()=>{page.dataset.delta=page.dataset.delta!=='true';draw()};
  water.onclick=()=>{water.setAttribute('aria-pressed',water.getAttribute('aria-pressed')!=='true');draw()};
  for(const b of [left,right])b.onclick=()=>{
    if(!legs)side=b===left?-1:1;
    legs=Math.min(4,legs+1);draw();
  };
  again.onclick=()=>{legs=0;side=1;draw()};
  for(const b of [left,right,again,reveal,water])b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;
    page.dataset.delta=step===2;
    water.setAttribute('aria-pressed','false');
    legs=step===4?4:0;side=1;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
