// Momentum space, not a spatial orbit. Positive angles run counterclockwise.
export function bindTurn(deck) {
  const page = document.getElementById('imp-4-1-02');
  const get = selector => page.querySelector(selector);
  const svg = get('.dial svg');
  const slider = get('#tr-angle'), play = get('#tr-play');
  const buttons = [...page.querySelectorAll('[data-n]')];
  const O = [200,464], R = 365;
  const polar = (a,r=R) => [O[0]+r*Math.cos(a),O[1]-r*Math.sin(a)];
  const start = polar(0), end = polar(Math.PI/2);
  const arc = r => 'M'+polar(0,r)+' A'+r+' '+r+' 0 0 0 '+polar(Math.PI/2,r);
  const ice = '#78e4e1', amber = '#ffbd63';
  let step=0, frame=0, count=4;

  function arrow(a,b,color,width,tip=22,kind='') {
    const angle = Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
    const len = Math.hypot(b[0]-a[0],b[1]-a[1]);
    return `<g class="${kind}" transform="translate(${a}) rotate(${angle})" fill="${color}">
      <path d="M0 ${-width/2}H${len-tip+1}V${-tip*.42}L${len} 0L${len-tip+1} ${tip*.42}V${width/2}H0Z"/>
    </g>`;
  }

  // Scale rings and a fine fan of possible directions share one exact origin.
  let scale='';
  for(let r=R/4;r<R;r+=R/4)scale+='<path d="'+arc(r)+'" fill="none" stroke="#699ca9" opacity=".32"/>';
  for(let j=0;j<=90;j++){
    const a=j*Math.PI/180, major=j%15===0;
    scale+='<path d="M'+polar(a,R+22)+'L'+polar(a,R+(major?45:j%5===0?36:29))+'" stroke="#a7d7d8" stroke-width="'+(major?3:1.6)+'" opacity="'+(major ? .92 : .53)+'"/>';
    if(j%3===0)scale+='<path d="M'+polar(a,18)+'L'+polar(a)+'" stroke="#89e3d7" stroke-width="1" opacity=".16"/>';
  }
  svg.innerHTML=`
    <defs>
      <radialGradient id="tr-wash" gradientUnits="userSpaceOnUse" cx="200" cy="464" r="365">
        <stop stop-color="#185369" stop-opacity="0"/>
        <stop offset=".75" stop-color="#23a9ac" stop-opacity=".1"/>
        <stop offset="1" stop-color="#44dfd4" stop-opacity=".26"/>
      </radialGradient>
    </defs>
    <path d="${arc(R)}L${O}Z" fill="url(#tr-wash)"/>
    ${scale}
    <path d="${arc(R)}" fill="none" stroke="#caefeb" stroke-width="2.5" opacity=".85"/>
    <path d="M200 426h38v38" stroke="#95bfc6" stroke-width="3" fill="none"/>
    ${arrow(O,start,ice,7,26,'initial')}${arrow(O,end,ice,7,26,'final')}
    <g class="changes"></g>
    <circle cx="200" cy="464" r="8" fill="#f9f0d3"/>
    <text x="145" y="512" font-family="KaTeX_Main,serif" font-style="italic" fill="#f9f0d3" font-size="44">O</text>`;
  const changes = get('.changes');

  function draw() {
    let marks='';
    if(step===1){
      const angle=Number(slider.value), a=angle*Math.PI/180;
      const p=polar(a), tangent=[p[0]-110*Math.sin(a),p[1]-110*Math.cos(a)];
      get('#tr-value').textContent=angle+'°';
      slider.setAttribute('aria-valuetext',angle+' 度');
      marks=arrow(O,p,'#fff4d9',5,20,'instant')+
        arrow(p,tangent,amber,8,23,'force')+
        `<circle cx="${p[0]}" cy="${p[1]}" r="15" fill="${amber}" opacity=".28"/>
         <circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#fff4d9"/>`;
    }
    if(step>=2){
      // A finite impulse is exactly the chord. No tangent-times-width approximation.
      for(let k=0;k<count;k++){
        const a=polar(k*Math.PI/(2*count)), b=polar((k+1)*Math.PI/(2*count));
        marks+=arrow(a,b,step===2?amber:'#94b7b7',step===2?6:3,count===8?14:19,'increment');
      }
      if(step===3)marks+=arrow(start,end,amber,9,29,'total');
    }
    changes.innerHTML=marks;
    for(const button of buttons)button.setAttribute('aria-pressed',String(Number(button.dataset.n)===count));
  }

  function pause(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent=slider.value==='90'?'重播':'播放';
  }
  slider.oninput=()=>{pause();draw()};
  get('#tr-reset').onclick=()=>{slider.value=0;pause();draw()};
  play.onclick=()=>{
    if(frame)return pause();
    const first=slider.value==='90'?0:Number(slider.value), t0=performance.now();
    play.textContent='暂停';
    function tick(now){
      slider.value=Math.min(90,first+Math.max(0,now-t0)*.015);
      draw();
      if(slider.value==='90')pause();
      else frame=requestAnimationFrame(tick);
    }
    tick(t0);
  };
  for(const button of buttons)button.onclick=()=>{count=Number(button.dataset.n);draw()};
  // Return keyboard navigation to Reveal after a pointer selection.
  for(const b of [play,get("#tr-reset"),...buttons])b.addEventListener("click",e=>{if(e.detail)b.blur()});
  slider.addEventListener("pointerup",()=>slider.blur());
  function sync(){
    pause();
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;
    if(step===0)count=4;
    slider.value=35;
    draw();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  window.addEventListener('pagehide',pause);
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
