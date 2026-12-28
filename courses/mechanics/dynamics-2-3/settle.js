import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
function illuminate(canvas){
  const c=canvas.getContext('2d');
  scaleCanvas(c);
  let seed=2356;
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  const light=c.createRadialGradient(314,-115,30,314,-115,940);
  light.addColorStop(0,'#90e9e6');
  light.addColorStop(.27,'#116c84');
  light.addColorStop(.65,'#06324b');
  light.addColorStop(1,'#031421');
  c.fillStyle=light;c.fillRect(0,0,900,900);
  c.globalCompositeOperation='screen';
  for(let n=0;n<200;n++){
    const x=rnd()*770,w=rnd()*20+1;
    const glow=c.createLinearGradient(x,0,x,800);
    glow.addColorStop(0,'rgba(142,238,236,'+(.01+.08*rnd())+')');
    glow.addColorStop(.85,'transparent');
    c.fillStyle=glow;c.beginPath();c.moveTo(x,0);c.lineTo(x+w,0);
    c.lineTo(3*x-820+4*w,800);c.lineTo(3*x-820,800);c.fill();
  }
  for(let i=0;i<760;i++){
    const x=rnd()*820,y=rnd()*900;
    c.fillStyle='rgba(186,246,255,'+(.07+rnd()*.52)+')';
    c.beginPath();c.arc(x,y,.25+2*rnd()**5,0,Math.PI*2);c.fill();
  }
  for(let i=0;i<220;i++){
    const x=rnd()*840,y=60*rnd()**2;
    c.strokeStyle='rgba(205,255,255,'+rnd()*.3+')';
    c.lineWidth=.5+rnd()*3;c.beginPath();c.moveTo(x,y);
    c.bezierCurveTo(x+38,y+11,x+46,y-7,x+70*rnd(),y+3);c.stroke();
  }
  c.globalCompositeOperation='source-over';
  const fade=c.createLinearGradient(460,0,900,0);
  fade.addColorStop(0,'transparent');fade.addColorStop(.87,'#031421');
  c.fillStyle=fade;c.fillRect(0,0,900,900);
}

export function bindSettling(deck){
  const el=id=>document.getElementById('sed-'+id);
  const slide=document.getElementById('dyn-2-3-03');
  const lab=slide.querySelector('.settle'),time=el('time'),run=el('run');
  illuminate(el('water'));
  // u = t / tau. Position in units of vT * tau follows by integration.
  const speed=u=>-Math.expm1(-u);
  const depth=u=>195+87*(u-speed(u));
  const point=u=>[163+112*u,265-212*speed(u)];
  el('line').setAttribute('d','M'+Array.from({length:201},(_,i)=>point(i/40).join(' ')).join('L'));
  let frame=null;
  function paint(u){
    const f=speed(u),[x,y]=point(u);
    el('ball').setAttribute('transform','translate(346 '+depth(u)+')');
    // Illustrative force ratio B/mg = 0.4. All three vector lengths share a scale.
    const d=72*f,h=Math.min(19,d*.55);
    el('drag').setAttribute('d',d?'M27 -47v-'+d+'m-'+h*.58+' '+h+'l'+h*.58+' -'+h+' '+h*.58+' '+h:'');
    el('r').textContent=d?'Kv':'R = 0';
    el('trace').innerHTML=Array.from({length:Math.floor(u)+1},(_,i)=>
      '<circle cx="346" cy="'+depth(i)+'" r="5.5" fill="#fff6d7"/>').join('');
    el('dot').setAttribute('cx',x);el('dot').setAttribute('cy',y);
    el('now').innerHTML='v = '+f.toFixed(3)+' v<sub>T</sub>　　 a = '+(1-f).toFixed(3)+' a<sub>max</sub>';
    time.value=Math.round(100*u);
    el('read').value=u.toFixed(2)+' τ';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=null;
    run.textContent=+time.value===500?'重放':+time.value?'继续':'释放';
  }
  run.onclick=e=>{
    if(e.detail)run.blur();
    if(frame!==null)return stop();
    const from=(+time.value%500)/100,start=performance.now();
    run.textContent='暂停';
    function tick(now){
      const u=Math.min(5,from+Math.max(0,now-start)/1400);
      paint(Math.round(u*100)/100);
      if(u>=5)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{paint(+time.value/100);stop()};
  time.onpointerup=()=>time.blur();
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    paint([5,1,4,2,1][step]);stop();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
