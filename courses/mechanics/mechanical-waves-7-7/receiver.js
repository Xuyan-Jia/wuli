import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindReceiver(deck){
  const page=document.getElementById('mw-7-7-02');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button');
  const [clock,speed]=page.querySelectorAll('input');
  const [time,velocity,result]=page.querySelectorAll('output');
  const gold='#ffcf79',mint='#86ebdc',paper='#fff7df',grid='#82c1cf66';
  const S=96,L=150,F=S+6*L,Y=126;
  let frame=0;
  function line(x,y,u,v,color,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);
    c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function label(s,x,y,color=paper){
    c.fillStyle=color;c.textAlign='center';c.font='40px "Noto Sans CJK SC",sans-serif';c.fillText(s,x,y);
  }
  function mark(x,color,pulse){
    c.beginPath();c.arc(x,Y,20,0,2*Math.PI);
    c.fillStyle='#081b24';c.fill();c.strokeStyle=color;c.lineWidth=4;c.stroke();
    c.beginPath();c.arc(x,Y,8+6*pulse,0,2*Math.PI);c.fillStyle=color;c.fill();
  }
  function record(name,y,rate,t,color){
    label(name,118,y+14,color);
    line(245,y,1285,y,grid);
    line(245,y,245+260*t,y,color,3);
    const count=Math.floor(rate*t+1e-8);
    for(let j=1;j<=count;j++){
      const x=245+260*j/rate;
      line(x,y-19,x,y+19,color,9);
    }
    label(count+' 次',1408,y+14,color);
  }
  function draw(){
    const t=clock.value/100,b=speed.value/100,x=F-b*t*L;
    time.value=t.toFixed(2)+' T';
    velocity.value=(b<0?'−':b>0?'+':'')+Math.abs(b).toFixed(2)+' u';
    result.value='接收频率为发射频率的 '+(1+b).toFixed(2)+' 倍';
    c.clearRect(0,0,1520,415);
    c.save();c.beginPath();c.rect(40,62,1440,132);c.clip();
    line(S,Y,1480,Y,grid);
    // Each front expands one wavelength per source period.
    for(let j=Math.floor(t);j>=-10;j--){
      const r=(t-j)*L;
      c.beginPath();c.arc(S,Y,r,-Math.PI/2,Math.PI/2);
      c.lineWidth=13;c.strokeStyle='#86ebdc20';c.stroke();
      c.lineWidth=3;c.strokeStyle=mint;c.stroke();
    }
    c.restore();
    label('声源 S',S,47,gold);
    label('波峰向右  →',432,47,mint);
    label(b>0?'←  R 靠近':b<0?'R 远离  →':'R 静止',x,47,gold);
    c.setLineDash([6,6]);line(F,65,F,187,paper,3);c.setLineDash([]);
    const flash=n=>Math.max(0,1-6*Math.abs(n-Math.round(n)));
    mark(S,paper,flash(t));mark(x,gold,flash((1+b)*t));
    c.beginPath();c.arc(F,Y,30,0,2*Math.PI);
    c.lineWidth=5;c.strokeStyle=mint;c.stroke();
    if(Math.abs(F-x)>40){
      line(F,185,x,185,gold,3);
      for(const dy of [-8,8])line(x,185,x+Math.sign(b)*16,185+dy,gold,3);
    }
    c.fillStyle='#0c303a';c.fillRect(20,207,1480,207);
    label('到达时刻',118,252);
    for(let j=0;j<=4;j++){
      const u=245+260*j;
      line(u,265,u,402,grid);
      label(['0','T','2T','3T','4T'][j],u,252);
    }
    record('固定点',305,1,t,mint);
    record('听者 R',377,1+b,t,gold);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){
    stop();clock.value=400;speed.value=[0,25,25,-25][+page.dataset.step];draw();
  }
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    if(+clock.value===400)clock.value=0;
    const start=performance.now()-clock.value*16;
    play.textContent='暂停';
    function tick(now){
      clock.value=Math.round((now-start)/16);draw();
      if(+clock.value===400)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  for(const el of [clock,speed]){
    el.oninput=()=>{stop();draw()};el.onpointerup=()=>el.blur();
  }
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
