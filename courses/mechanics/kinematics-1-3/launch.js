function landscape(){
  const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
  const mist=(y,color)=>repeat(31,i=>
    `<circle cx="${i*22-30}" cy="${y+Math.abs(i-15)*6+17*Math.sin(i*8)}" r="${30+i*13%28}" fill="${color}"/>`);
  return `<defs>
    <linearGradient id="lc-dawn" x2="0" y2="1">
      <stop stop-color="#082337"/><stop offset=".4" stop-color="#197680"/>
      <stop offset=".68" stop-color="#fca35e"/><stop offset="1" stop-color="#ff5943"/>
    </linearGradient>
    <linearGradient id="lc-smoke" x2="0" y2="1">
      <stop stop-color="#fffada"/><stop offset="1" stop-color="#ff935d"/>
    </linearGradient>
  </defs>
  <rect width="600" height="900" fill="url(#lc-dawn)"/>
  ${repeat(115,i=>`<circle cx="${(i*173)%599}" cy="${(i*i*17)%398}" r="${i%7===0?2:1}" fill="#fff5ce" opacity=".73"/>`)}
  <path d="M-80 314Q300 250 651 -160M-90 335Q320 260 630 -120" stroke="#aedada" opacity=".35" fill="none"/>
  <circle cx="190" cy="483" r="179" fill="#ffe3a1"/>
  ${repeat(12,i=>`<path d="M${-40+i*193%510} ${418+17*i}l${130+i*23} -8h-125Z" fill="#fff4bc" opacity=".68"/>`)}
  <path fill="#df6540" d="M0 550L89 485 124 527 183 500 291 592 463 434 497 470 600 380V900H0Z"/>
  <path fill="#ffb762" d="M463 434L405 562 447 520 465 539 486 458ZM89 485L42 565 65 553 83 577Z"/>
  <path fill="#913f42" d="M0 454L166 618 219 590 323 674 485 554 512 564 600 481V900H0Z"/>
  <path fill="#284558" d="M0 595L89 637 127 619 250 730 349 714 600 569V900H0Z"/>
  <path fill="#102f40" d="M0 624L262 779 491 676 600 631V900H0Z"/>
  ${repeat(65,i=>{
    const x=i*10, y=640+Math.min(x,600-x)*.46;
    return `<path fill="#102f40" d="M${x} ${y-25-i*17%47}l-13 86h26Z"/>`;
  })}
  <g stroke="#0b2535" stroke-width="7" fill="none">
    <path d="M185 786V592H221V786M183 608H277M185 693H266M204 590V552"/>
    ${repeat(5,i=>`<path d="M185 ${594+i*37}l36 37m-36 0l36 -37"/>`)}
  </g>
  <path fill="#091e2c" d="M0 813L130 751H403L600 806V900H0Z"/>
  <g id="lc-vapor">
    <path id="lc-trail" fill="url(#lc-smoke)"/>
    ${mist(777,'#fa9c5c')}${mist(809,'#ffdb92')}${mist(861,'#ffb46c')}
  </g>
  <g id="lc-rocket">
    <g id="lc-flame"><path d="M-16 0Q-23 38 0 105Q23 38 16 0" fill="#ff6327"/>
    <path d="M-10 0L0 80 10 0" fill="#fff9b5"/></g>
    <path fill="#10293c" d="M-15 2L-9 -20H9L15 2Z"/>
    <path fill="#ed4c2e" d="M-15 -66L-38 -23V-4L0 -23 38 -4V-23L15 -66Z"/>
    <path fill="#fff2d0" d="M-14 -11L-19 -34V-118Q-17 -142 0 -168Q17 -142 19 -118V-34L14 -11Z"/>
    <path fill="#e34821" d="M-18 -124Q-14 -147 0 -168Q14 -147 18 -124ZM-19 -67H19V-47H-19Z"/>
    <path fill="#0c3650" d="M-19 -80H19V-73H-19Z"/>
    <circle cy="-102" r="10" fill="#183a50" stroke="#d69857" stroke-width="3"/>
    <path fill="#0c3650" opacity=".29" d="M0 -168Q17 -142 19 -118V-34L14 -11H0Z"/>
  </g>`;
}

export function initLaunch(deck){
  const slide=document.getElementById('mk-1-3-10');
  const el=id=>slide.querySelector('#lc-'+id);
  slide.querySelector('.lc-sky').innerHTML=landscape();
  const slider=slide.querySelector('input'), play=el('play');
  const picks=slide.querySelectorAll('[data-speed]');
  let step=0, frame=0;
  function show(id,visible){el(id).style.display=visible?'':'none'}
  function draw(t){
    const u=t-20;
    const a=u<=0?t/2:10+u/6;
    const v=u<=0?t*t/4:100+10*u+u*u/12;
    const h=u<=0?t**3/12:2000/3+100*u+5*u*u+u**3/36;
    const split=step===5?Math.min(t,20):20;
    const end=step===5?Math.max(t,20):50;
    el("area").setAttribute("d",`M72 300L${72+8.8*split} ${300-7.5*split}V300Z`);
    el("trap").setAttribute("d",`M248 300V150L${72+8.8*end} ${150-2.5*(end-20)}V300Z`);
    const x=72+8.8*t, y=300-15*a, base=750-h*.063;
    el('point').setAttribute('cx',x);
    el('point').setAttribute('cy',y);
    el('guide').setAttribute('d',`M${x} 300V${y}`);
    el('rocket').setAttribute('transform',`translate(300 ${base})`);
    el('trail').setAttribute('d',`M291 ${base} Q290 ${(base+805)*.5} 229 805 H371 Q310 ${(base+805)*.5} 309 ${base}Z`);
    show('vapor',t>0);
    show('flame',t>0&&t<50);
    el('clock').textContent='t = '+Number(t.toFixed(1))+' s';
    const readings=['a = '+Number(a.toFixed(2))+' m/s²'];
    if(step>0)readings.push('v = '+Math.round(v)+' m/s');
    if(step>=2)readings.push('h = '+Math.round(h)+' m');
    el('values').innerHTML=readings.join('<br>');
    slider.value=t;
    play.textContent=frame?'暂停':t===50?'重播':t===0?'发射':'继续';
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
  }
  function seek(t){stop();draw(t)}
  slider.oninput=()=>seek(+slider.value);
  slider.onpointerup=()=>slider.blur();
  el('cut').onclick=()=>{el('cut').blur();seek(20)};
  play.onclick=()=>{
    play.blur();
    if(frame)return seek(+slider.value);
    const start=performance.now()-(+slider.value%50)*200;
    function tick(now){
      const t=Math.max(0,Math.round((now-start)/20)/10);
      if(t>=50)return seek(50);
      draw(t);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  picks.forEach(btn=>btn.onclick=()=>{
    btn.blur();
    picks.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    show('area',true);
    el('hint').textContent=btn.dataset.speed==='100'?'正确，三角形面积就是速度增量。':'橙色三角形只占矩形的一半。';
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.lc-story>div').forEach((item,i)=>item.hidden=i!==step);
    picks.forEach(b=>b.removeAttribute('aria-pressed'));
    el('hint').textContent='';
    el('controls').hidden=step!==5;
    show('area',[1,2,5].includes(step));
    show('trap',[1,3,4,5].includes(step));
    seek([20,50,20,20,50,0][step]);
  }
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
  update();
}
