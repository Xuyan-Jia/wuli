export function bindPair(deck){
  const page=document.getElementById('rb-5-1-04');
  const get=id=>page.querySelector('#rb4-'+id);
  const slider=get('progress'),play=get('play');
  const arrows=[...page.querySelectorAll('#rb4-vectors use')];
  let frame,epoch,running=false;
  function draw(t){
    const a=360*t-128, rad=a*Math.PI/180;
    get('motion').setAttribute('transform','translate('+(245+148*Math.cos(rad))+' '+(270+148*Math.sin(rad))+')');
    arrows.forEach((node,i)=>node.setAttribute('transform','rotate('+(a+(i<2?90:180))+' '+(i%2*410)+' 0)'));
    slider.value=Math.round(t*1000);
    play.textContent=running?'暂停':t===1?'重放':'播放';
  }
  function stop(){
    cancelAnimationFrame(frame);
    running=false;
    draw(Number(slider.value)/1000);
  }
  function tick(now){
    const t=Math.min(1,Math.max(0,(now-epoch)/12000));
    if(t===1)running=false;
    draw(t);
    if(running)frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(running)return stop();
    if(slider.value==='1000')draw(0);
    epoch=performance.now()-12*Number(slider.value);
    running=true;
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=stop;
  get('reset').onclick=()=>{stop();draw(0);};
  function sync(){
    stop();
    if(deck.getCurrentSlide()===page)page.dataset.step=page.querySelectorAll('.rb4-cues .visible').length;
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
