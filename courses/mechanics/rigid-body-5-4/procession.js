// Angles in degrees, positive counterclockwise. Point walker, uniform disk.
export function angles(phi,m=60,M=135,r=.75,R=1){
  const disk=-m*r*r*phi/(M*R*R/2+m*r*r);
  return {disk,person:phi+disk};
}
export function bindProcession(deck){
  const page=document.getElementById('rb-5-4-19'),get=k=>page.querySelector('#pr-'+k);
  const slider=get('progress'),play=get('play'),modes=[...get('modes').children];
  let rotating=false,frame=0,step=0;
  const turn=(id,angle)=>get(id).setAttribute('transform','rotate('+(-angle)+')');
  function arc(id,r,a){
    const u=a*Math.PI/180;
    get(id).setAttribute('d',a?'M0 '+(-r)+'A'+r+' '+r+' 0 '+Number(Math.abs(a)>180)+' '+Number(a<0)+' '+(-r*Math.sin(u))+' '+(-r*Math.cos(u)):'');
  }
  function draw(){
    const phi=Number(slider.value),{disk,person}=angles(phi),offset=rotating?disk:0;
    turn('ground',-offset);turn('disk',disk-offset);turn('walker',person-offset);
    arc('red',297,person);arc('blue',278,disk);
    turn('traces',-offset);
    get('footA').setAttribute('transform','translate('+Math.sin(phi*Math.PI/10)*11+' 0)');
    get('footB').setAttribute('transform','translate('+(-Math.sin(phi*Math.PI/10)*11)+' 0)');
    get('phi').value=phi+'°';
    get('person').value=Math.round(person)+'°';
    get('angle').value=Math.round(disk).toString().replace('-','−')+'°';
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',Boolean(i)===rotating));
    play.textContent=frame?'暂停':phi===360?'重放':phi?'继续':'播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function set(v){stop();slider.value=v;draw();}
  play.onclick=()=>{
    if(frame)return set(slider.value);
    if(slider.value===slider.max)slider.value=0;
    const start=performance.now()-Number(slider.value)*16;
    function tick(now){
      slider.value=(now-start)/16;
      frame=slider.value===slider.max?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  modes.forEach((b,i)=>b.onclick=()=>{rotating=Boolean(i);draw();});
  slider.oninput=()=>set(slider.value);
  slider.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.pr-cues .visible').length;
    page.dataset.step=step;rotating=false;set([0,120,210,360,360][step]);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)set(slider.value);});
  sync();
}
