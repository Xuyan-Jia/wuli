const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const unit=120;
function curve(left,right){
  return 'M'+repeat(101,i=>{
    const x=left+(right-left)*i/100;
    return `${unit*x} ${-4*unit/x} `;
  });
}
function plot(){
  return `<defs>
    <pattern id="xt-stripe" width="11" height="11" patternUnits="userSpaceOnUse">
      <path d="M0 11L11 0" stroke="#ffeda3" opacity=".65"/>
    </pattern>
  </defs>
  <path fill="#1c4db1" d="M0 0H760V138H0Z"/>
  <path fill="#173481" d="M0 709H760V900H0Z"/>
  <g transform="translate(104 627)">
    ${repeat(11,i=>`<path d="M${60*i} 0V-570M0 ${-60*i}H600" stroke="#b8d6ff" opacity="${i%2?.14:.35}"/>`)}
    <g id="xt-rect">
      <rect y="-1" width="1" height="1" fill="#ed6738"/>
      <rect x=".07" y="-.93" width=".86" height=".86" fill="#ffa329"/>
      <rect x=".15" y="-.85" width=".7" height=".7" fill="#ffdf60"/>
      <rect x=".25" y="-.75" width=".5" height=".5" fill="#fff1a1"/>
    </g>
    <rect id="xt-pattern" fill="url(#xt-stripe)"/>
    <path d="M0 -576V0H608M-8 -559L0 -576 8 -559M590 -8L608 0 590 8" stroke="#fff8dc" stroke-width="3" fill="none"/>
    <text x="20" y="-528">y / m</text><text x="538" y="47">x / m</text><text x="-46" y="37">O</text>
    ${repeat(4,i=>`<text x="${(i+1)*unit}" y="46" text-anchor="middle">${i+1}</text><text x="-44" y="${10-(i+1)*unit}">${i+1}</text>`)}
    <g id="xt-path" fill="none" stroke="#fffde3">
      <path d="${curve(1,4)}" stroke-width="6"/>
      <path d="${curve(4,5)}" stroke-width="4" stroke-dasharray="9 9"/>
    </g>
    <g id="xt-vectors">
      <path id="xt-radius" stroke="#172f60" stroke-width="3" stroke-dasharray="9 8"/>
      <path id="xt-speed" fill="#83ffed"/>
      <path id="xt-acc" fill="#ff9560"/>
      <path id="xt-corner" fill="none" stroke="white" stroke-width="4"/>
    </g>
    <g id="xt-point"><circle r="19" fill="#152452" stroke="#fffde3" stroke-width="4"/><circle r="9" fill="#fffde3"/></g>
  </g>`;
}
export function initTrace(deck){
  const slide=document.getElementById('mk-1-3-14');
  const get=id=>slide.querySelector('#xt-'+id);
  slide.querySelector('.xt-plot').innerHTML=plot();
  const slider=slide.querySelector('input'), play=get('play');
  const choices=slide.querySelectorAll('[data-ratio]');
  let frame=0,step=0;
  function visible(id,on){get(id).style.display=on?'':'none'}
  function draw(t){
    slider.value=t;
    const x=2**t, y=4/x, w=unit*x, h=unit*y;
    get('rect').setAttribute('transform',`scale(${w} ${h})`);
    get('pattern').setAttribute('width',w);
    get('pattern').setAttribute('height',h);
    get('pattern').setAttribute('y',-h);
    get('point').setAttribute('transform',`translate(${w} ${-h})`);
    get('radius').setAttribute('d',`M0 0L${w} ${-h}`);
    for(const [id,sign] of [['speed',1],['acc',-1]]){
      const angle=sign*Math.atan2(h,w)*180/Math.PI;
      get(id).setAttribute('transform',`translate(${w} ${-h}) rotate(${angle})`);
      get(id).setAttribute('d','M0 -5H155V-16L185 0 155 16V5H0Z');
    }
    get('corner').setAttribute('d',`M${w+29} ${-h-29}l29 29 -29 29`);
    get('readout').textContent=`t = ${t.toFixed(2)} s　 x = ${x.toFixed(2)} m　 y = ${y.toFixed(2)} m`;
    play.textContent=frame?'暂停':t===2?'重播':'播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(t){stop();draw(t)}
  slider.oninput=()=>seek(+slider.value);
  slider.onpointerup=()=>slider.blur();
  slide.querySelectorAll('[data-at]').forEach(btn=>btn.onclick=()=>{btn.blur();seek(+btn.dataset.at)});
  play.onclick=()=>{
    play.blur();
    if(frame)return seek(+slider.value);
    const start=performance.now()-(+slider.value%2)*3000;
    function tick(now){
      const t=Math.max(0,Math.round((now-start)/30)/100);
      if(t>=2)return seek(2);
      draw(t);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  choices.forEach(btn=>btn.onclick=()=>{
    btn.blur();
    choices.forEach(b=>b.setAttribute('aria-pressed',b===btn?'true':'false'));
    const ok=btn.dataset.ratio==='half';
    get('hint').textContent=ok?'对。宽度翻倍，高度减半，面积不变。':'纵向速度为负，纵坐标应该减小。';
    seek(ok?1:0);
  });
  get('proof').onclick=()=>{
    get('proof').hidden=true;
    get('dot').hidden=false;
    visible('corner',true);
  };
  const legend='<b>↘ 速度</b>　　 <em>↗ 加速度</em>';
  const captions=['初始位置　(1 m, 4 m)','纵坐标随时间减小。',legend,'图示面积　xy = 4 m²',legend,'图示面积　xy = 4 m²'];
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.xt-story>div').forEach((item,i)=>item.hidden=i!==step);
    choices.forEach(b=>b.removeAttribute('aria-pressed'));
    get('hint').textContent='';
    get('proof').hidden=false;
    get('dot').hidden=true;
    get('caption').innerHTML=captions[step];
    visible('path',step>=2);
    visible('vectors',step===2||step===4);
    visible('corner',false);
    seek([0,.5,.65,2,1,0][step]);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
