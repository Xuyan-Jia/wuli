export function bindPress(deck){
  const root=document.querySelector('#keep-4-3-03');
  const get=id=>root.querySelector('#pr-'+id);
  const time=get('time'), play=get('play');
  let step=0,frame=0;
  function velocity(id,x,v){
    const label=get(id), arrow=get('v'+id), d=Math.sign(v), end=80*v;
    label.setAttribute('x',x+end/2);
    label.textContent=step===1?'u':(Math.abs(v)<.005?'0':v.toFixed(2).replace('-','−'))+' m/s';
    arrow.setAttribute('transform','translate('+x+' 80)');
    const h=d*Math.min(20,Math.abs(end)*.65);
    arrow.setAttribute('d',Math.abs(end)<.4?'':'M0 -3 H'+(end-h)+' V-12 L'+end+' 0 L'+(end-h)+' 12 V3 H0Z');
  }
  function draw(n){
    time.value=n;
    // Phase = 4t. Centre of mass advances at 1 m/s, relative compression = sin(4t) m.
    const phase=n*Math.PI/180,x=Math.sin(phase),c=Math.cos(phase);
    const ball=250+45*phase+135*x, block=767+45*(phase-x);
    get('ball').setAttribute('transform','translate('+ball+' 0)');
    get('block').setAttribute('transform','translate('+block+' 0)');
    velocity('a',ball,1+3*c);velocity('b',block+175,1-c);
    const start=ball+60,length=block-start-60;
    let path='M'+start+' 170 h30';
    for(let j=1;j<=352;j++){
      const a=j*Math.PI/16;
      path+=' L'+(start+18+length*j/352+11*(Math.cos(a)-1))+' '+(170-41*Math.sin(a));
    }
    get('coil').setAttribute('d',path+' L'+block+' 170');
    const potential=6*x*x;
    get('pe').value=potential.toFixed(2)+' J';
    get('ke').value=(8-potential).toFixed(2)+' J';
    get('x').value=x.toFixed(2)+' m';
    root.querySelector('.pr-bar div').style.width=(100-12.5*potential)+'%';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='播放';
  }
  play.onclick=()=>{
    if(frame)return stop();
    const start=performance.now(),offset=Number(time.value)%180;
    play.textContent='暂停';
    function tick(now){
      const n=Math.min(180,offset+Math.round((now-start)/40));
      draw(n);
      if(n===180)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{stop();draw(+time.value)};
  time.onchange=()=>time.blur();
  get('reset').onclick=()=>{stop();draw(0)};
  get('max').onclick=()=>{stop();draw(90)};
  for(const button of root.querySelectorAll('button'))button.addEventListener('click',e=>{if(e.detail)button.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    [...root.querySelector('.pr-explain').children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    draw(step>0&&step<4?90:0);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
