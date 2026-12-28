// q = M/m, length unit R = L/2, time unit R/v₀. Clockwise is positive.
export function collision(q){
  return {v:(3-q)/(3+q),u:6/(3+q)};
}
export function state(q,t){
  const {v,u}=collision(q);
  return {x:t<0?t:v*t,angle:u*Math.max(t,0)};
}
export function bindCarom(deck){
  const page=document.getElementById('rb-5-4-17'),get=k=>page.querySelector('#cm-'+k);
  const play=get('play'),options=[...get('choices').children];
  let q=3,frame=0,step=0;
  function draw(t){
    const {x,angle}=state(q,t);
    get('ball').setAttribute('transform','translate('+(352+205*x)+' 250)');
    get('rod').setAttribute('transform','rotate('+(angle*180/Math.PI)+' 395 455)');
    const {v,u}=t<0?{v:1,u:0}:collision(q);
    get('v').value='v / v₀ = '+v.toFixed(1).replace('-','−');
    get('u').value='u / v₀ = '+u.toFixed(1);
    get('sense').textContent=t<0?'碰前　·　小球向右':v===0?'小球停住':v>0?'小球继续向右':'小球向左反弹';
    get('track').setAttribute('d',angle?'M395 250A205 205 0 0 1 '+(395+205*Math.sin(angle))+' '+(455-205*Math.cos(angle)):'');
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent='重放';
    draw(step===0?-1:step===4?1:0);
    options.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.q)===q));
  }
  function run(){
    if(frame)cancelAnimationFrame(frame);
    const start=performance.now();
    play.textContent='看结果';
    function tick(now){
      const t=Math.max(-1,(now-start)/1250-1);
      if(t>=1)return stop();
      draw(t);frame=requestAnimationFrame(tick);
    }
    draw(-1);frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>frame?stop():run();
  options.forEach(b=>b.onclick=()=>{q=Number(b.dataset.q);stop();run();});
  function sync(){
    if(deck.getCurrentSlide()===page){
      step=page.querySelectorAll('.cm-cues .visible').length;
      page.dataset.step=step;q=3;
    }
    stop();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)stop();});
  sync();
}
