// Time zero is the impulsive stop. Inertia shares are 1/5 and 4/5.
// The initial angular speed is 3 rad/s. Readings use the initial total L.
export function egg(t,h){
  if(t<0)return {shell:.2,core:.8,a:3*t,b:3*t};
  const w=Math.exp(-Math.min(t,h)),u=Math.max(t-h,0);
  const d=Math.exp(-5*u),q=(1-d)/5;
  return {shell:.16*w*(1-d),core:.8*w*(.8+.2*d),
    a:3*w*.8*(u-q),b:3*(1-w)+3*w*(.8*u+.2*q)};
}
export function bindYolk(deck){
  const page=document.getElementById('rb-5-4-10'),el=id=>page.querySelector('#yk-'+id);
  const play=el('play'),slider=el('duration'),votes=page.querySelectorAll('#yk-vote button');
  let seed=5410,dial='',spots='',frame=0,t=2.3;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<120;i++)dial+='<path d="M176 0H'+(i%5?181:190)+'" transform="rotate('+i*3+')" stroke-width="2" opacity=".48"/>';
  for(let i=0;i<440;i++){
    const x=rand()*250-125,y=rand()*310-155;
    if((x/(115+.11*y))**2+(y/154)**2<1)spots+='<circle cx="'+x+'" cy="'+y+'" r="'+(.6+rand()**3*2.7)+'" opacity="'+(.12+rand()*.38)+'"/>';
  }
  el('dial').innerHTML=dial;el('speckle').innerHTML=spots;
  el('scenes').innerHTML=['hard','soft'].map((id,i)=>`
    <g transform="translate(${i?637:211} 213)">
      <use href="#yk-dial"/>
      <ellipse cx="11" cy="23" rx="169" ry="165" fill="url(#yk-shadow)"/>
      <g id="yk-${id}">
        <use href="#yk-oval" fill="url(#yk-ivory)"/>
        <use href="#yk-speckle"/>
        <path d="M0 -157V-115" stroke="#a72e21" stroke-width="13" stroke-linecap="round"/>
      </g>
      <g class="yk-cut">
        <circle r="106" fill="${i?'url(#yk-glass)':'#fffbe8'}" stroke="#fceacc" stroke-width="6"/>
        <g id="yk-${id}fluid">
          ${i?'<path d="M-90 7Q-74 -104 36 -84M41 78Q-59 120 -89 22M81 -39Q112 20 53 71" stroke="#eeffef" fill="none" stroke-width="4" opacity=".76"/>':''}
          <circle r="66" fill="url(#yk-yolk)" stroke="#fff2c9" stroke-width="2"/>
          <circle cx="0" cy="-45" r="10" fill="#fff" stroke="#a24d11" stroke-width="3"/>
        </g>
      </g>
    </g>`).join('');
  function draw(){
    const h=slider.value/10,s=egg(t,h);
    const rotate=(id,v)=>el(id).setAttribute('transform','rotate('+(-v*180/Math.PI)+')');
    rotate('hard',3*Math.min(0,t));rotate('hardfluid',3*Math.min(0,t));
    rotate('soft',s.a);rotate('softfluid',s.b);
    el('outer').style.width=s.shell*100+'%';
    el('inner').style.width=s.core*100+'%';
    el('shell').value=(100*s.shell).toFixed(1)+'%';
    el('core').value=(100*s.core).toFixed(1)+'%';
    el('seconds').value=h.toFixed(1)+' s';
    el('stage').value=t<0?'两枚蛋一起转动':t<h?'按住蛋壳，内部仍在转':t>=h+2?'松手后 2 秒，画面定格':'已松手，观察红色标记';
    play.textContent=frame?'暂停':t>=h+2?'重放':t<=-1?'播放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function set(v){stop();t=v;draw();}
  play.onclick=()=>{
    if(frame)return set(t);
    const end=slider.value/10+2;
    if(t>=end)t=-1;
    const start=performance.now()-t*1000;
    function tick(now){
      t=Math.min(end,(now-start)/1000);
      frame=t<end?requestAnimationFrame(tick):0;
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  el('reset').onclick=()=>{slider.value=3;set(-1);};
  slider.oninput=()=>set(slider.value/10+2);
  slider.addEventListener('keydown',e=>e.stopPropagation());
  votes.forEach(b=>b.onclick=()=>votes.forEach(k=>k.setAttribute('aria-pressed',k===b)));
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.yk-cues .visible').length;
    page.dataset.step=step;
    slider.value=3;
    votes.forEach(k=>k.setAttribute('aria-pressed','false'));
    set([-.16,.3,.95,2.3][step]);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)set(t);});
  sync();
}
