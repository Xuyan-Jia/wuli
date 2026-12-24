const gold='#ffcf81', mint='#8ce6d7', paper='#fff6de', coral='#ff996e';
const path=(d,c=paper,w=3,dash='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}"/>`;
const label=(x,y,t,c=paper,f=44)=>`<text x="${x}" y="${y}" font-size="${f}" fill="${c}" text-anchor="middle">${t}</text>`;
const ring=(r,c,w)=>`<circle cx="290" cy="155" r="${r}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
function vector(x,y,h,t,c,offset){
  const s=Math.sign(h),end=y+h;
  return path(`M${x} ${y}V${end-s*15}`,c,6)+
    `<path fill="${c}" d="M${x} ${end}l-10 ${-22*s}h20Z"/>`+
    label(x+offset,y+h/2+12,t,c);
}
const wheel=`<defs>
  <linearGradient id="pu-brass"><stop stop-color="#ad6940"/><stop offset=".3" stop-color="#ffde95"/><stop offset=".8" stop-color="#ce8d50"/><stop offset="1" stop-color="#fff1b6"/></linearGradient>
  <pattern id="pu-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M0 36V0H36" fill="none" stroke="#aed2c1" stroke-opacity=".13"/></pattern>
  </defs><rect width="610" height="730" fill="url(#pu-grid)"/>
  ${ring(98,'url(#pu-brass)',11)}${ring(85,gold,2)}
  ${Array.from({length:48},(_,i)=>`<g transform="rotate(${i*7.5} 290 155)">${path(i%8?'M290 62v6':'M290 69V150',i%8?'#775039':gold,i%8?2:8)}</g>`).join('')}
  ${path('M290 15V155','#0b2833',26)}${path('M290 15V155',gold,4)}
  ${ring(15,'#102d37',18)}${ring(16,gold,5)}${ring(4,gold,7)}
  ${path('M215 15H365',gold,6)}${path('M38 640H572','#b9d6cc',3)}
  ${Array.from({length:29},(_,i)=>path('M'+(50+i*18)+' 642l-12 13','#85a49e',2)).join('')}`;
function mass(x,y,w,c,name){
  return `<g transform="translate(${x} ${y})">
   <rect x="${-w/2}" y="-40" width="${w}" height="80" rx="6" fill="${c}"/>
   <rect x="${5-w/2}" y="-35" width="${w-10}" height="70" rx="3" fill="none" stroke="#112e36" stroke-width="2"/>
   ${label(0,15,name,'#112e36',42)}</g>`;
}
function draw(step,alternate,k){
  const peak=step===4, initial=step===0&&!alternate;
  const rise=peak?210/(k*k-1):0;
  const a=initial?320:530+rise,b=600-rise;
  const slack='C397 201 613.98 175 493 232S397 199 397 280';
  let svg=wheel+path('M183 '+(b-40)+'V155A107 107 0 0 1 397 155'+(initial?slack:'V'+(a-40)),paper,5);
  const guide=(x,y,end)=>path('M'+x+' '+y+'H'+end,'#abc1ba',2,'7 7');
  if(step<2){
    svg+=guide(467,320,554)+guide(467,530,554)+path('M541 320V530M531 320H551M531 530H551',gold)+label(571,440,'h',gold);
    svg+=`<rect x="329" y="${initial?490:280}" width="136" height="80" stroke="${mint}" fill="none" stroke-dasharray="9 7" stroke-width="2"/>`;
    if(!initial)svg+=vector(303,450,150,'u',mint,-37);
  }
  if(step===2){
    if(alternate){
      return '<rect x="25" y="25" width="560" height="680" stroke="#799694" fill="none"/>'+
        label(305,112,'绷紧过程中的受力',gold,42)+
        mass(168,392,152,coral,'B(M)')+mass(442,392,136,mint,'A(m)')+
        vector(168,352,-160,'T',gold,45)+vector(442,352,-160,'T',gold,45)+
        vector(168,432,120,'Mg',paper,63)+vector(442,432,120,'mg',paper,63)+
        label(305,646,'箭头仅表示方向',paper,40);
    }
    svg+=vector(86,b,-145,'J',gold,-40)+vector(494,a,-145,'J',gold,40);
  }
  if(step===3){
    svg+=label(290,357,alternate?"绷紧前":"绷紧后",gold,40)+label(290,423,"M = 2m",paper,40);
    if(alternate)svg+=vector(499,450,150,'u',mint,36);
    else svg+=vector(499,a-25,50,'V',mint,36)+vector(79,b+25,-50,'V',coral,-36);
  }
  if(peak){
    svg+=guide(46,b,105)+guide(46,600,105)+path('M65 '+b+'V600M54 '+b+'H76M54 600H76',gold)+label(65,b-23,'H',gold);
    svg+=guide(468,530,561)+guide(468,a,561)+path('M540 530V'+a+'M529 530H551M529 '+a+'H551',gold)+label(540,507,'H',gold);
    svg+=label(92,388,'v = 0',coral)+label(495,388,'v = 0',mint);
  }
  return svg+mass(183,b,152,coral,'B(M)')+mass(397,a,136,mint,'A(m)');
}

export function bindPulley(deck){
  const root=document.getElementById('sys-4-2-04'), get=s=>root.querySelector(s);
  const graph=get('svg'), options=root.querySelectorAll('[data-mass]');
  const toggles=[
    ['#pu-drop','下落至绷紧前','回到起点'],null,
    ['#pu-forces','看重力与张力','看张力冲量'],
    ['#pu-compare','回看绷紧前','看绷紧后']
  ];
  function render(alt=false,k=2){
    const i=+root.dataset.step,t=toggles[i];
    if(t){
      get(t[0]).textContent=t[alt?2:1];
      get(t[0]).setAttribute('aria-pressed',alt);
    }
    graph.innerHTML=draw(i,alt,k);
    graph.setAttribute('aria-label',[
      alt?'绷紧前 A 向下':'绳松弛，A 距绷紧位置 h','A 向下，B 静止',
      alt?'张力向上，重力向下，箭头仅示方向':'两物体所受张力冲量均向上',
      alt?'绷紧前只有 A 运动':'绷紧后 A 向下，B 向上，速率相同',
      'B 到达最高点，A 和 B 均瞬时静止'
    ][i]);
    for(const b of options)b.setAttribute('aria-pressed',+b.dataset.mass===k);
    get('#pu-answer').value='H = h / '+(k*k-1);
  }
  for(const [sel] of toggles.filter(Boolean)){
    const b=get(sel);
    b.onclick=()=>render(b.getAttribute('aria-pressed')!=='true');
  }
  for(const b of options)b.onclick=()=>render(false,+b.dataset.mass);
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    root.dataset.step=root.querySelectorAll('.fragment.visible').length;
    render();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
