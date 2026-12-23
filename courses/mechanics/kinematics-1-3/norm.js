const vectors={a:[20,70],b:[-20,70],c:[20,-70],d:[-20,-70],e:[-70,20],f:[60,40]};
const scale=3.8, speed=Math.hypot(...vectors.a);
const repeat=(count,f)=>Array.from({length:count},(_,i)=>f(i)).join('');
const gold='#ffce74', cyan='#81ecff';

function dial(){
  return `<defs>
    <radialGradient id="nd-glass"><stop stop-color="#224565"/><stop offset="1" stop-color="#101d3c"/></radialGradient>
    <path id="nd-star" d="M0 -10L2 -2 8 0 2 2 0 10 -2 2 -8 0 -2 -2Z"/>
  </defs>
  <g transform="translate(400 409)">
    <circle r="362" fill="url(#nd-glass)" stroke="#c89b5d" stroke-width="2"/>
    <circle r="355" stroke="#f5d995" fill="none"/>
    <circle r="324" stroke="#ba995d" fill="none"/>
    ${repeat(180,i=>`<path transform="rotate(${i*2})" d="M0 -353v${i%5?8:23}" stroke="#f1cf8f" stroke-width="${i%5?1:2.5}"/>`)}
    ${repeat(4,i=>`<use href="#nd-star" fill="#ffe6a5" transform="rotate(${90*i}) translate(0 -361) scale(1.6)"/>`)}
    ${repeat(139,i=>`<circle transform="rotate(${137.51*i})" cy="${55+i*73%261}" r="${i%11?1.2:2.4}" fill="#fbeac6" opacity=".45"/>`)}
    ${repeat(4,i=>`<g transform="rotate(${i*90})" opacity=".36">
      <path d="M-40 0L0 -237V0Z" fill="#527b95"/><path d="M40 0L0 -237V0Z" fill="#41607c"/>
      <path d="M-28 0L0 -146V0Z" fill="#7192a4" transform="rotate(45)"/>
      <path d="M28 0L0 -146V0Z" fill="#254768" transform="rotate(45)"/>
    </g>`)}
    <g fill="none" stroke="#829eb2" opacity=".48">
      ${repeat(3,i=>`<circle r="${76*(i+1)}"/>`)}
      ${repeat(6,i=>`<path transform="rotate(${i*30})" d="M0 -322V322"/>`)}
    </g>
    <path d="M-320 0H320l-15 -7m15 7 -15 7M0 320V-320l-7 15m7 -15 7 15" fill="none" stroke="#f2e0b2" stroke-width="2"/>
    <text x="276" y="-33" font-style="italic">vₓ</text>
    <text x="21" y="-292" font-style="italic">vᵧ</text>
    <circle id="nd-ring" r="${scale*speed}" fill="none" stroke="${gold}" stroke-width="3" stroke-dasharray="10 6"/>
    <g id="nd-arrows"></g>
    <circle r="9" fill="#fff3c1" stroke="#192743" stroke-width="3"/>
  </g>`;
}

function arrow(x,y,name,color,legs=false){
  const X=x*scale,Y=-y*scale,L=Math.hypot(X,Y);
  const angle=Math.atan2(Y,X)*180/Math.PI;
  const labelX=X*1.095+Math.sign(x)*12;
  return `${legs?`<path d="M0 0H${X}V${Y}Z" fill="#ffde7e" fill-opacity=".12" stroke="#ffdf9f" stroke-width="3" stroke-dasharray="9 6"/>
    <text x="${X/2}" y="${y>0?41:-15}" text-anchor="middle">20</text>
    <text x="${X+Math.sign(x)*45}" y="${Y/2}" text-anchor="middle">70</text>`:''}
    <path transform="rotate(${angle})" d="M0 -4H${L-27}V-14L${L} 0 ${L-27} 14V4H0Z" fill="${color}"/>
    ${name?`<text x="${labelX}" y="${Y*1.095+11}" text-anchor="middle" fill="${color}" font-size="44">${name}</text>`:''}`;
}

export function initNorm(deck){
  const slide=document.getElementById('mk-1-3-17');
  slide.querySelector('.nd-art').innerHTML=dial();
  const get=id=>slide.querySelector('#nd-'+id);
  const all=s=>[...slide.querySelectorAll(s)];
  const range=slide.querySelector('input'), play=get('play');
  let frame=0,step=0,x=20,y=70;
  function select(list,button){
    list.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  }
  function signs(){
    const key=Object.keys(vectors).find(k=>vectors[k][0]===x&&vectors[k][1]===y);
    get('arrows').innerHTML=arrow(x,y,key,cyan,true);
    get('components').textContent=key+'　('+x+', '+y+') m/s';
  }
  all('[data-flip]').forEach(b=>b.onclick=()=>{
    b.blur();
    if(b.dataset.flip==='x')x=-x;else y=-y;
    signs();
  });
  all('[data-pick]').forEach(b=>b.onclick=()=>{
    b.blur();select(all('[data-pick]'),b);
    get('hint').textContent={
      a:'把 a 水平翻转成 b，箭头会变短吗？',
      ab:'竖直分量为负，只说明它指向下方。',
      all:'对。四支箭头方向不同，长度相同。'
    }[b.dataset.pick];
  });
  all('[data-test]').forEach(b=>b.onclick=()=>{
    b.blur();select(all('[data-test]'),b);
    const k=b.dataset.test,correct=k==='e';
    get('arrows').innerHTML=arrow(...vectors.a,'a',gold)+arrow(...vectors[k],k,cyan);
    get('check').textContent=correct?'e 的平方和为 4900 + 400 = 5300。':'f 的平方和为 5200，小于 5300。';
    get('next').hidden=!correct;
  });
  function draw(angle){
    const rad=angle*Math.PI/180;
    const vx=speed*Math.cos(rad),vy=speed*Math.sin(rad);
    const fmt=n=>Math.abs(n)<1e-8?'0.0':n.toFixed(1);
    range.value=angle;
    get('arrows').innerHTML=`<path d="M${vx*scale} 0V${-vy*scale}H0" fill="none" stroke="#f8d89a" stroke-width="3" stroke-dasharray="7 6"/>`+arrow(vx,vy,'',cyan);
    get('values').textContent=`θ = ${angle}°　 速率 ${fmt(speed)} m/s\n水平 ${fmt(vx)} m/s　 竖直 ${fmt(vy)} m/s`;
    play.textContent=frame?'暂停':'旋转';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(angle){stop();draw(angle)}
  range.oninput=()=>seek(+range.value);
  range.onpointerup=()=>range.blur();
  all('[data-angle]').forEach(b=>b.onclick=()=>{b.blur();seek(+b.dataset.angle)});
  play.onclick=()=>{
    play.blur();
    if(frame)return seek(+range.value);
    const start=performance.now(),initial=+range.value;
    function tick(now){
      const delta=Math.max(0,Math.round((now-start)/22));
      if(delta>=360)return seek(initial);
      draw((initial+delta)%360);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    all('.nd-story>div').forEach((e,i)=>e.hidden=i!==step);
    select(all('.nd-story button'),null);
    get('check').textContent=get('hint').textContent='';
    get('next').hidden=true;
    get('ring').style.display=step>=2?'':'none';
    if(step===1){x=20;y=70;signs()}
    else if(step===3)seek(45);
    else get('arrows').innerHTML=(step===4?['a']:['a','b','c','d']).map(k=>arrow(...vectors[k],k,k==='a'?gold:cyan)).join('');
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
