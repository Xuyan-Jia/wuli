import katex from 'katex';

const el=id=>document.getElementById('rl-'+id);
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
function landscape(){
  let seed=47;
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  let peaks='',woods='',posts='',wheels='';
  for(let i=-2;i<=8;i++){
    const x=230*i,y=48+148*rnd()+(i%2===0?47:-14);
    peaks+=`<g transform="translate(${x} ${y})">`
      +path('M-310 271L-140 118 -79 88 0 0 88 69 140 134 325 251V410H-310Z','#627e91')
      +path('M0 0L88 69 140 134 325 251 106 187 41 93 19 90Z','#d28761')
      +path('M-79 88L0 0 88 69 50 49 61 73 6 35 -10 62 -25 49Z','#ffe8c0')
      +path('M-258 249L-135 123 -84 107 -57 77 -80 132 -105 138Z','#33596a')+'</g>';
  }
  for(let i=0;i<2;i++){
    const c=i?'#133545':'#285562';
    let d='M-700 430';
    for(let x=-700;x<2400;x+=12){
      const y=290+50*i+39*Math.cos(x/163+3*i)+16*rnd();
      d+='L'+x+' '+y;
      woods+=`<use href="#rl-tree" fill="${c}" transform="translate(${x} ${y+3}) scale(${.26+.57*rnd()}) translate(0 -89)"/>`;
    }
    woods+=path(d+'V430Z',c);
  }
  for(let i=-3;i<=8;i++){
    posts+=`<g transform="translate(${i*300+98} 0)">
      <path d="M-8 397V234H8V397Z" fill="#e8d4a6"/>
      <path d="M-8 333H8V397H-8ZM-8 250H8V276H-8Z" fill="#9b4027"/>
      <path d="M-17 234L0 211 17 234Z" fill="#112c36"/></g>`;
  }
  for(const x of [-264,-171,171,264]){
    wheels+=`<g transform="translate(${x} 357)">
      <circle r="38" fill="#0d1926" stroke="#63818a" stroke-width="4"/>
      <g class="rl-spin"><path d="M-31 0H31M0 -31V31M-22 -22L22 22M22 -22L-22 22" stroke="#465e69" stroke-width="6"/>
      <circle r="12" fill="#eea14f" stroke="#152334" stroke-width="4"/></g></g>`;
  }
  el('mountains').innerHTML=peaks;
  el('forest').innerHTML=woods;
  el('posts').innerHTML=posts;
  el('wheels').innerHTML=wheels;
}
function arrow(x,y,dx,name,color,dashed=false){
  const sign=Math.sign(dx),end=x+dx;
  const shaft=stroke=>`<path d="M${x} ${y}H${end-20*sign}" stroke="${stroke}" stroke-width="${stroke===color?7:14}" stroke-dasharray="${dashed?'19 10':'none'}"/>`;
  return shaft('#0e2432')+shaft(color)
    +`<path d="M${end} ${y}l${-30*sign} -14v28Z" stroke="#0e2432" stroke-width="4" fill="${color}"/>
      <text x="${x+dx*.58}" y="${y-21}">${name}</text>`;
}
export function bindRail(deck){
  const lab=document.querySelector('.rail-lab'),play=el('play'),time=el('time');
  const modes=[...el('modes').children],votes=[...el('vote').children],views=[...el('switch').children];
  landscape();
  const wheels=lab.querySelectorAll('.rl-spin');
  let a=1,t=0,step=0,frame=0,origin=0;
  function draw(){
    const moving=step>=2;
    // v0 = 3 m/s. One metre corresponds to 95 px at track level.
    const v=3+a*t,s=95*(3*t+a*t*t/2);
    const car=moving?800:420+s,offset=car-420-s;
    el('car').setAttribute('transform',`translate(${car} 0)`);
    for(const [id,k] of [['way',1],['forest',.51],['mountains',.13]]){
      el(id).setAttribute('transform',`translate(${offset*k} 0)`);
    }
    wheels.forEach(w=>w.setAttribute('transform',`rotate(${s/40*180/Math.PI})`));
    el('state').textContent='t = '+t.toFixed(2)+' s　v = '+v.toFixed(2)+' m/s';
    time.value=Math.round(t*100);
    el('velocity').innerHTML=arrow(-270,115,48*v,'v','#ffcd68');
  }
  function annotate(){
    el('frame').textContent=step>=2?'车厢系':'地面系';
    let arrows='';
    if(a){
      arrows+=arrow(a>0?87:255,115,168*a,'a<tspan dy="10" font-size="34">0</tspan>','#fff0c2');
      if(step>0)arrows+=arrow(0,235,216*a,'f<tspan dy="10" font-size="32">s</tspan>','#84ffe7');
      if(step>=3)arrows+=arrow(0,235,-216*a,'F<tspan dy="10" font-size="32">i</tspan>','#ffae74',true);
    }
    el('vectors').innerHTML=arrows;
    views.forEach((b,i)=>b.setAttribute('aria-pressed',String(step===i+1)));
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===1-a)));
    if(step===4){
      el('data').innerHTML=katex.renderToString('a_0='+a+'\\,\\mathrm{m/s^2},\\quad f_{\\mathrm s,x}='+5*a+'\\,\\mathrm N,\\quad F_{\\mathrm i,x}='+(-5*a)+'\\,\\mathrm N');
      el('reason').textContent=a===0?'匀速直线行驶时，木箱无需水平推力。':
        a<0?'车仍向右，静摩擦力向左，使木箱随车减速。':'静摩擦力向右，使木箱随车加速。';
    }
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=t>=2?'重放':t===0?'播放':'继续';
  }
  function tick(now){
    t=Math.min(2,(now-origin)/3000);draw();
    if(t>=2)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame)return stop();
    if(t>=2)t=0;
    origin=performance.now()-t*3000;play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{t=time.value/100;stop();draw()};
  time.onpointerup=()=>time.blur();
  el('reset').onclick=e=>{if(e.detail)e.target.blur();t=0;stop();draw()};
  for(const b of votes)b.onclick=e=>{
    if(e.detail)b.blur();
    votes.forEach(item=>item.setAttribute('aria-pressed',String(item===b)));
  };
  views.forEach((b,i)=>b.onclick=e=>{
    if(e.detail)b.blur();
    if(i+1!==step)i?deck.nextFragment():deck.prevFragment();
  });
  modes.forEach((b,i)=>b.onclick=e=>{
    if(e.detail)b.blur();
    stop();a=1-i;annotate();draw();
  });
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const before=step;
    step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(step===0)t=0;
    else if(before===0&&t===0)t=1;
    a=step===4?-1:1;
    stop();annotate();draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
