import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindJoint(deck){
  const page=document.getElementById('mw-7-6-07');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button'),time=page.querySelector('input');
  const [readout,clock]=page.querySelectorAll('output');
  const blue='#80deff',red='#ff897c',gold='#ffd180',paper='#fff8ec';
  const B=875,lo=56,hi=1464,tau=2*Math.PI;
  let step=0,frame=0;
  function label(s,x,y,color){
    c.font='40px "Noto Sans CJK SC",sans-serif';c.textAlign='center';
    c.fillStyle=color;c.fillText(s,x,y);
  }
  function stroke(color,w){
    c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function line(x,y,u,v,color,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);stroke(color,w);
  }
  function wave(left,right,base,fn,color){
    c.beginPath();
    for(let x=left;x<=right;x++)c.lineTo(x,base-42*fn(tau*(x-B)/520));
    c.shadowColor=color+'90';c.shadowBlur=16;stroke(color,5);c.shadowBlur=0;
  }
  function dot(y,color){
    c.beginPath();c.arc(B,y,10,0,tau);c.fillStyle=color;c.fill();stroke('#111829',3);
  }
  function draw(){
    const z=[Infinity,3,1/3,1][step],r=step?(1-z)/(1+z):-1;
    const n=+time.value,a=tau*n/400;
    const incident=x=>Math.cos(a-x),reflected=x=>r*Math.cos(a+x);
    const sum=x=>incident(x)+reflected(x);
    const transmitted=x=>(1+r)*Math.cos(a-z*x);
    readout.value=['固定端　 r = −1','Z₂ = 3Z₁　 r = −1/2','Z₂ = Z₁/3　 r = +1/2','Z₂ = Z₁　 r = 0'][step];
    clock.value=n%100?(+(n/400).toFixed(4))+' T':['0','T/4','T/2','3T/4','T'][n/100];
    c.clearRect(0,0,1520,420);
    label('入射波 A →',180,53,blue);
    label(r?'← 反射波':'无反射波',510,53,red);
    label('B',B,53,paper);
    label(step?'左弦 Z₁ · 合波':'合波',212,229,gold);
    if(step)label('右弦 Z₂ · 透射波 →',621,229,blue);
    c.setLineDash([6,7]);line(B,66,B,418,paper+'ad');c.setLineDash([]);
    line(lo,132,B,132,'#aac6df88');line(lo,330,step?hi:B,330,'#aac6df88');
    wave(lo,B,132,incident,blue);
    if(r)wave(lo,B,132,reflected,red);
    wave(lo,B,330,sum,gold);
    if(step)wave(B,hi,330,transmitted,blue);
    else{
      line(B,236,B,418,paper,5);
      for(let y=242;y<416;y+=16)line(B,y,B+23,y-15,paper+'a0');
    }
    dot(132-42*incident(0),blue);
    if(r)dot(132-42*reflected(0),red);
    dot(330-42*sum(0),gold);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){stop();time.value=step?0:40;draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-time.value*20;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.round(((now-start+8000)%8000)/20);
      draw();frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{stop();draw()};
  time.onpointerup=()=>time.blur();
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
