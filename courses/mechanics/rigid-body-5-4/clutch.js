// Isolated coaxial rotors. Constant sliding torque until relative speed vanishes.
// n in r/min, phases in degrees, t in s, energy in kJ.
export function pair(t,fast=false){
  const T=fast?1:2,d=Math.min(t,T),s=d/T;
  const a=600-400*s,b=200*s;
  const energy=(n,J)=>.0005*J*(n*Math.PI/30)**2;
  const K=energy(a,10)+energy(b,20);
  return {a,b,K,loss:energy(600,10)-K,T,
    A:6*(600*d-200*d*s+200*(t-d)),B:6*(100*d*s+200*(t-d))};
}
export function bindClutch(deck){
  const page=document.getElementById('rb-5-4-18'),get=k=>page.querySelector('#fc-'+k);
  let frame=0,fast=false,step=0;
  const play=get('play'),time=get('time'),modes=[...get('modes').children];
  for(const side of ['A','B']){
    for(let i=0;i<8;i++){
      const spoke=document.createElementNS('http://www.w3.org/2000/svg','g');
      spoke.setAttribute('transform','rotate('+45*i+')');
      spoke.innerHTML='<path d="M-20 -24L-11 -137H11L20 -24Z" fill="currentColor"/><circle cy="-143" r="5" fill="#f6edcf" stroke="#183144" stroke-width="2"/>';
      get(side).append(spoke);
    }
  }
  function draw(){
    const t=Number(time.value)/100,p=pair(t,fast);
    for(const k of ['A','B']){
      get(k).setAttribute('transform','rotate('+p[k]+')');
      get('dot'+k).setAttribute('transform','rotate('+p[k]+')');
      get('n'+k).value=p[k.toLowerCase()]+' r/min';
    }
    get('left').setAttribute('transform','translate('+(step===0?-52:0)+' 0)');
    get('right').setAttribute('transform','translate('+(step===0?52:0)+' 0)');
    get('sec').value=t.toFixed(2)+' s';
    get('heat').value=p.loss.toFixed(2)+' kJ';
    get('kin').value=p.K.toFixed(2)+' kJ';
    get('fill').setAttribute('width',570*p.K/(2*Math.PI**2));
    get('state').textContent=step===0?'尚未接合':t<p.T?'相对滑动':'同步转动';
    play.textContent=frame?'暂停':t===2?'重放':t?'继续':'播放';
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',Boolean(i)===fast));
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function set(v){stop();time.value=v;draw();}
  function run(){
    stop();
    if(time.value===time.max)time.value=0;
    const start=performance.now()-time.value*40;
    function tick(now){
      time.value=(now-start)/40;
      frame=time.value===time.max?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  }
  play.onclick=()=>frame?set(time.value):run();
  modes.forEach((b,i)=>b.onclick=()=>{fast=Boolean(i);set(0);run();});
  time.oninput=()=>set(time.value);
  time.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fc-cues .visible').length;
    page.dataset.step=step;fast=false;set([0,200,200,100,0][step]);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)set(time.value);});
  sync();
}
