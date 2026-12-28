import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindEcho(deck){
  const page=document.getElementById('mw-7-6-09');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button'),[time,position]=page.querySelectorAll('input');
  const [clock,where]=page.querySelectorAll('output');
  const blue='#82dfff',red='#ff9987',gold='#ffda8d',paper='#fff8ec';
  const tau=2*Math.PI,X=x=>82+1200*x,Y=211,C=1270,R=134;
  let step=0,frame=0;
  function label(s,x,y,col=paper){
    c.font='40px "Noto Sans CJK SC",sans-serif';c.textAlign='center';
    c.fillStyle=col;c.fillText(s,x,y);
  }
  function stroke(col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  function line(x,y,u,v,col,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);stroke(col,w);
  }
  function ring(x,y,r,col,w=2){
    c.beginPath();c.arc(x,y,r,0,tau);stroke(col,w);
  }
  function dot(x,y,col,r=10){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill();stroke('#111829',2);
  }
  function trace(fn,col,width=5){
    c.beginPath();
    for(let j=0;j<=900;j++)c.lineTo(X(j/1200),Y-67*fn(j/1200));
    c.shadowColor=col;c.shadowBlur=width>=5?12:0;stroke(col,width);c.shadowBlur=0;
  }
  function vector(a,col,w){
    c.save();c.translate(C,Y);c.rotate(-a);
    line(0,0,R-15,0,col,w);
    c.beginPath();c.moveTo(R,0);c.lineTo(R-23,-w-4);c.lineTo(R-23,w+4);
    c.fillStyle=col;c.fill();c.restore();
  }
  function draw(){
    const n=+position.value,q=n/16,a=tau*time.value/200-Math.PI/6;
    const inc=x=>Math.cos(a-tau*x),ref=x=>Math.cos(a+tau*x);
    const same=n%8===0,opposite=n%8===4;
    clock.value=Number(time.value)/200+' T';
    where.value=['0','λ/16','λ/8','3λ/16','λ/4','5λ/16','3λ/8','7λ/16','λ/2','9λ/16','5λ/8','11λ/16','3λ/4'][n];
    c.clearRect(0,0,1520,420);
    const guide='#abc9e873';
    label('入射波 →',194,48,blue);
    if(step)label('← 反射波',520,48,red);
    if(step===3)label('合波',808,48,gold);
    label('P',982,48);
    line(82,Y,982,Y,guide);
    for(let j=0;j<4;j++){
      const x=X(j/4);line(x,68,x,355,guide);
      label(['O','λ/4','λ/2','3λ/4'][j],x,405);
    }
    line(982,68,982,355,paper,4);
    for(let y=80;y<=355;y+=17)line(984,y,1005,y-14,paper+'99');
    c.setLineDash([7,6]);
    if(step===3)for(const sign of [-2,2])trace(x=>sign*Math.cos(tau*x),gold+'8c',2);
    line(X(q),68,X(q),355,paper,3);c.setLineDash([]);
    trace(inc,blue);
    if(step)trace(ref,red);
    if(step===3)trace(x=>inc(x)+ref(x),gold,6);
    dot(X(q),Y-67*inc(q),blue,13);
    if(step)dot(X(q),Y-67*ref(q),red,same?7:13);
    if(step===3)dot(X(q),Y-67*(inc(q)+ref(q)),gold);
    label(step===0?'P 点入射相位':same?'同相 · 矢量重合':opposite?'反相 · 相差 π':'相位差 '+(n%4===2?'π/2':n%8===1||n%8===7?'π/4':'3π/4'),C,48);
    ring(C,Y,R,guide,3);
    for(let j=0;j<48;j++){
      const b=tau*j/48,d=j%4?R-6:R-15;
      line(C+d*Math.cos(b),Y+d*Math.sin(b),C+R*Math.cos(b),Y+R*Math.sin(b),guide);
    }
    line(C-R-19,Y,C+R+19,Y,guide);
    line(C,Y-R,C,Y+R,guide);
    // Each projection shares the phase used for the selected wave sample.
    for(const [value,col] of [[inc(q),blue],...(step?[[ref(q),red]]:[])]){
      const x=C+R*value;
      const phase=col===blue?a-tau*q:a+tau*q;
      c.setLineDash([5,5]);line(x,Y-R*Math.sin(phase),x,Y,col,2);c.setLineDash([]);
      dot(x,Y,col,same&&col===blue?10:6);
    }
    vector(a-tau*q,blue,same?12:6);
    if(step)vector(a+tau*q,red,same?4:6);
    dot(C,Y,paper,6);
    label('水平投影表示位移',C,405);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){stop();time.value=0;position.value=[12,12,0,0][step];draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-time.value*40;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.round(((now-start+8000)%8000)/40);
      draw();frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{stop();draw()};
  position.oninput=draw;for(const el of [time,position])el.onpointerup=()=>el.blur();
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
