export function initRamp(deck){
  const slide=document.getElementById('mk-1-3-09');
  const get=s=>slide.querySelector(s);
  const range=get('input'), play=get('#rp-play'), reveal=get('#rp-reveal');
  let step=0, frame=0;
  const gold='#ffca68', blue='#70eced';
  const series=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const label=(x,y,value,color='#d6e7ec',anchor='middle')=>
    `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}">${value}</text>`;
  function plot(y,color,title,curve){
    return `<g transform="translate(950 ${y})">
      ${series(9,i=>`<path d="M${66*i} 0v-176 M0 ${-22*i}h528" stroke="#96c4d0" opacity=".18"/>`)}
      <path d="M0 -193V0H550" fill="none" stroke="#c4d8dc" stroke-width="2"/>
      ${label(-26,10,0)}${label(-26,-78,2)}${label(-26,-166,4)}
      ${label(264,37,1)}${label(528,37,2)}${label(395,37,'t / s')}
      ${label(0,-202,title,color,'start')}
      <path d="${curve}" fill="none" stroke="${color}" stroke-width="5"/>
      <g class="rp-live">
        <path fill="${color}" opacity=".15"/><path stroke="${color}" stroke-width="3" fill="none"/>
        <circle fill="${color}" r="9" stroke="#071b31" stroke-width="3"/>
        <text x="528" y="-202" text-anchor="end" fill="${color}"></text>
      </g></g>`;
  }
  get('.rp-art').innerHTML=`
    <defs>
      <radialGradient id="rp-halo"><stop stop-color="${blue}" stop-opacity=".75"/><stop offset="1" stop-color="${blue}" stop-opacity="0"/></radialGradient>
      <pattern id="rp-stripe" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12L12 0" stroke="#ff887d" stroke-width="3"/></pattern>
    </defs>
    ${plot(270,gold,'a / (m/s²)','M0 0L528 -176')}
    <g id="rp-excess"><path d="M950 270V94H1478Z" fill="url(#rp-stripe)"/>
      <path d="M950 94H1478V270" stroke="#ff987a" stroke-width="3" fill="none" stroke-dasharray="9 6"/></g>
    <g id="rp-lower">
      ${plot(575,blue,'v / (m/s)','M0 0Q264 0 528 -176')}
      <path id="rp-split" d="M1214 575v-44" stroke="#fff" stroke-width="3" stroke-dasharray="5 4"/>
    </g>
    <g id="rp-track">
      <path d="M110 786H1500" stroke="${blue}" stroke-width="3"/>
      ${series(31,i=>`<path d="M${110+45*i} 786v${i%5?10:23}" stroke="#bbd3d9" stroke-width="2"/>${i%5?'':label(110+45*i,847,i/10)}`)}
      ${label(1480,754,'x / m')}
      <g id="rp-dot"><circle r="67" fill="url(#rp-halo)"/><circle r="24" fill="#081c32" stroke="${blue}" stroke-width="3"/><circle r="14" fill="#fff8de"/></g>
    </g>`;
  const live=slide.querySelectorAll('.rp-live');
  function draw(t){
    const u=t/2, w=528*u, v=t*t, x=t*v/3;
    live.forEach((group,i)=>{
      const h=176*(i?u*u:u);
      const [fill,lines,dot,readout]=group.children;
      fill.setAttribute('d',`M0 0${i?'Q'+w/2+' 0':'L'} ${w} ${-h}V0Z`);
      lines.setAttribute('d',series(Math.floor(48*u),k=>{
        const f=(k+1)/48;
        return `M${528*f} 0V${-176*(i?f*f:f)}`;
      }));
      dot.setAttribute('cx',w);
      dot.setAttribute('cy',-h);
      readout.textContent=i?'Δx = '+x.toFixed(2)+' m':'Δv = '+v.toFixed(2)+' m/s';
    });
    get('#rp-dot').setAttribute('transform',`translate(${110+450*x} 786)`);
    get('#rp-time').textContent='t = '+t.toFixed(2)+' s';
    range.value=t;
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='播放';
  }
  range.oninput=()=>{stop();draw(+range.value)};
  range.onpointerup=()=>range.blur();
  play.onclick=()=>{
    play.blur();
    if(frame)return stop();
    const start=performance.now()-(+range.value%2)*3000;
    function tick(now){
      const t=Math.max(0,Math.min(2,(now-start)/3000));
      draw(t);
      if(t<2)frame=requestAnimationFrame(tick);
      else stop();
    }
    play.textContent='暂停';
    frame=requestAnimationFrame(tick);
  };
  function display(id,on){get('#rp-'+id).style.display=on?'':'none'}
  const choices=slide.querySelectorAll('[data-v]');
  choices.forEach(btn=>btn.onclick=()=>{
    btn.blur();
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    const wrong=btn.dataset.v==='8';
    display('excess',wrong);
    get('#rp-hint').textContent=wrong?'斜线部分也算进去了。第一秒的加速度有这么大吗？':'对！三角形的面积就是速度增量。';
  });
  reveal.onclick=()=>{
    stop();draw(2);
    reveal.hidden=true;
    reveal.setAttribute('aria-expanded','true');
    get('#rp-answer').hidden=false;
    display('split',true);
  };
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.rp-story>div').forEach((el,i)=>el.hidden=i!==step);
    choices.forEach(b=>b.removeAttribute('aria-pressed'));
    get('#rp-hint').textContent='';
    get('.rp-controls').hidden=step!==4;
    get('#rp-answer').hidden=true;
    reveal.hidden=false;
    reveal.setAttribute('aria-expanded','false');
    display('excess',step===2);
    display('lower',step>=3);
    display('track',step>=3);
    display('split',false);
    live[0].style.display=step?'':'none';
    draw(step===4?1:2);
  }
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
  update();
}
