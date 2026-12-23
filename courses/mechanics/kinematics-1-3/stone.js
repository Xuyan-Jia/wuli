const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

function valley(){
  const pine=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">
    <path d="M0 0Q-55 -61 -29 -92L-60 -130M-28 -92L-115 -80M-35 -57L-6 -88" fill="none" stroke="#123d40" stroke-width="7"/>
    ${[[-60,-130],[-115,-80],[-6,-88],[-88,-119]].map(([a,b])=>series(22,i=>
      `<ellipse cx="${a+32*Math.sin(i*18)}" cy="${b+i%9-9*Math.cos(i*5)}" rx="${7+i%11}" ry="5" fill="#143e40"/>`)).join('')}
  </g>`;
  return `<defs>
    <linearGradient id="stn-fog"><stop offset="0" stop-color="#e9f1e8"/><stop offset=".63" stop-color="#e9f1e8"/><stop offset=".83" stop-color="#e9f1e8" stop-opacity="0"/></linearGradient>
    <linearGradient id="stn-air" x2="0" y2="1"><stop stop-color="#80b6b4"/><stop offset=".56" stop-color="#fff4d6"/><stop offset="1" stop-color="#87b2a9"/></linearGradient>
    <linearGradient id="stn-peak" x2="0" y2="1"><stop stop-color="#316869"/><stop offset="1" stop-color="#dde7d6"/></linearGradient>
    <g id="stn-pebble"><path d="M-21 -6L-10 -18 10 -17 22 -3 15 13 -5 19 -20 9Z" fill="#cd491d" stroke="#fff8d6" stroke-width="4"/>
    <path d="M-20 -5L-10 -16 9 -15 2 -4Z" fill="#ffae49"/><path d="M2 -4L20 -3 14 11 -5 17Z" fill="#92311a"/></g>
  </defs>
  <rect width="1600" height="900" fill="url(#stn-air)"/>
  <circle cx="1375" cy="196" r="100" fill="#fff1c6"/>
  <path fill="#79a6a3" d="M780 590L996 300 1070 355 1120 241 1169 324 1211 352 1333 473 1418 268 1452 289 1600 98V900H780Z"/>
  <path fill="url(#stn-peak)" d="M834 775L1054 400 1094 420 1150 512 1191 491 1270 622 1328 524 1407 454 1480 339 1600 327V900H834Z"/>
  ${series(40,i=>`<path d="M${870+i*149%670} ${316+i*13}l${130+i*97%327} -12 -210 18Z" fill="#eff5db" opacity=".29"/>`)}
  <path fill="#24585a" d="M1600 199L1540 245 1531 308 1480 369 1486 444 1436 479 1411 568 1390 593 1377 733 1288 900H1600Z"/>
  ${series(67,i=>`<path d="M${1600-i*3} ${256+i*7}l-30 159 52 -183Z" fill="#133f46" opacity=".23"/>`)}
  <path fill="#123c40" d="M1600 468L1545 480 1508 540 1462 551 1454 705 1394 763 1407 811 1335 900H1600Z"/>
  ${pine(1546,489,1.05)}${pine(1460,723,.74)}
  <path fill="#165958" d="M770 900L921 577 1014 647 1080 629 1133 752 1206 900Z"/>
  <path fill="url(#stn-fog)" d="M0 0H1600V900H0Z"/>
  ${series(210,i=>`<path d="M${942+i*73%680} ${i*139%901}l-10 39" stroke="white" stroke-opacity=".22"/>`)}
  <path d="M1150 93H1240M1150 93V816m-9 -17 9 17 9 -17" stroke="#153e40" stroke-width="3" fill="none"/>
  <text x="1105" y="104">O</text><text x="1110" y="816">y</text>
  <g id="stn-echo"></g><use id="stn-body" href="#stn-pebble"/>
  `;
}

export function initStone(deck){
  const slide=document.getElementById('mk-1-3-11');
  const get=id=>slide.querySelector('#stn-'+id);
  slide.querySelector('.stn-land').innerHTML=valley();
  const slider=slide.querySelector('input'), play=get('play');
  const choices=slide.querySelectorAll('[data-gap]'), settings=slide.querySelectorAll('[data-drag]');
  let B=1, frame=0, step=0;
  const speed=t=>-10*Math.expm1(-B*t)/B;
  const height=t=>(10*t-speed(t))/B;
  const point=t=>[68+86*t,226-17*speed(t)];
  const pos=t=>93+17*height(t);
  function draw(t){
    slider.value=t;
    const [x,y]=point(t);
    get('line').setAttribute('d','M'+series(101,i=>point(i/20).join(' ')+' '));
    get('dot').setAttribute('cx',x);
    get('dot').setAttribute('cy',y);
    get('asym').setAttribute('d','M68 '+(226-170/B)+'H510');
    get('cap').setAttribute('y',216-170/B);
    get('cap').textContent=step===5?10/B+' m/s':'A/B';
    get('fill').setAttribute('d',step>=3?'M68 226 '+series(101,i=>point(i*t/100).join(' ')+' ')+'V226Z':'');
    get('body').setAttribute('transform','translate(1240 '+pos(t)+')');
    get('echo').innerHTML=series(Math.ceil(t),i=>
      `<use href="#stn-pebble" x="1240" y="${pos(i)}" opacity=".68"/>`);
    get('values').textContent=`t = ${t.toFixed(2)} s\nv = ${speed(t).toFixed(2)} m/s\ny = ${height(t).toFixed(2)} m`;
    play.textContent=frame?'暂停':t===5?'重播':t===0?'释放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(t){stop();draw(t)}
  function choose(b){
    B=b;
    settings.forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.drag===B)));
    seek(+slider.value);
  }
  slider.oninput=()=>seek(+slider.value);
  slider.onpointerup=()=>slider.blur();
  play.onclick=()=>{
    play.blur();
    if(frame)return seek(+slider.value);
    const start=performance.now()-(+slider.value%5)*1000;
    function tick(now){
      const t=Math.max(0,Math.round((now-start)/50)/20);
      if(t>=5)return seek(5);
      draw(t);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  settings.forEach(btn=>btn.onclick=()=>{btn.blur();choose(+btn.dataset.drag)});
  choices.forEach(btn=>btn.onclick=()=>{
    btn.blur();
    choices.forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
    get('hint').textContent=btn.dataset.gap==='limit'?'对。间距趋于稳定，说明速率趋于常量。':'再看最初两段，第二段比第一段长。';
  });
  const captions=['右图每隔一秒记录一次石子的位置。','从静止出发，积分下限取零。','虚线表示终极速率。','从原点出发，位移就是坐标。','等时位移趋于常量。',''];
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.stn-story>div').forEach((item,i)=>item.hidden=i!==step);
    choices.forEach(btn=>btn.removeAttribute('aria-pressed'));
    get('hint').textContent='';
    get('caption').textContent=captions[step];
    get('lab').hidden=step!==5;
    slider.value=5;
    choose(1);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
