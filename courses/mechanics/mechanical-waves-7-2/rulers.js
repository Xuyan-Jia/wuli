import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindRulers(deck){
  const page=document.getElementById('mw-7-2-09');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const input=page.querySelector('input'),out=page.querySelector('output');
  const [toggle,reset]=page.querySelectorAll('button');
  const mint='#91f4df',gold='#ffd28a',white='#fff9ec',rose='#ffac9e';
  const S=242,M=300,H=200,A=88;
  let dual=false,step=0;
  function line(x,y,a,b,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function label(s,x,y,color,size=38){
    c.font=size+'px KaTeX_Main,serif';c.textAlign='center';
    c.fillStyle=color;c.fillText(s,x,y);
  }
  function ruler(shift){
    const y=shift?318:82,d=shift?1:-1,color=shift?gold:mint;
    label(shift?'x′ / m':'x / m',128,y+d*28+12,color);
    line(S,y,S+4*M,y,color,3);
    for(let i=0;i<=40;i++){
      const x=S+i*M/10;
      line(x,y,x,y+d*(i%10===0?23:i%5===0?16:9),color,i%10===0?3:1.5);
      if(i%10===0)label(String(i/10-shift).replace('-','−'),x,y+d*52+13,color,39);
    }
  }
  function draw(){
    const t=+input.value/100;
    out.textContent='t = '+(10*t).toFixed(1)+' ms';
    input.setAttribute('aria-valuetext',out.textContent);
    toggle.textContent=dual?'单尺':'双尺';
    c.clearRect(0,0,1600,400);ruler(0);
    if(dual)ruler(2);
    for(let i=0;i<=8;i++){
      const x=S+i*M/2;
      line(x,86,x,314,i===0?mint:i===4?gold:i===2?rose:'#7ac4cf40',i%2?1:2);
    }
    line(S-30,H,S+4*M+39,H,'#89b7c7');
    for(const sign of [-1,1])line(S+4*M+39,H,S+4*M+23,H+sign*8,white);
    const y=x=>H-A*Math.sin(2*Math.PI*(t-(x-S)/(4*M)));
    for(let x=S;x<=S+4*M;x+=12)line(x,H,x,y(x),'#78d5c948');
    c.beginPath();
    for(let x=S;x<=S+4*M;x++)c.lineTo(x,y(x));
    c.save();c.shadowColor=mint;c.shadowBlur=16;c.strokeStyle=mint;c.lineWidth=5;c.stroke();c.restore();
    for(let i=0;i<=40;i++){
      const x=S+i*M/10;
      c.beginPath();c.arc(x,y(x),4,0,2*Math.PI);c.fillStyle=white;c.fill();
    }
    for(const [i,name,color] of [[0,'S',mint],[1,'P',rose],[2,'Q',gold]]){
      const x=S+i*M,v=y(x);
      c.beginPath();c.arc(x,v,14,0,2*Math.PI);c.fillStyle=color;c.fill();
      c.strokeStyle='#071824';c.lineWidth=4;c.stroke();
      const tx=x+(i?44:-42);
      const trace=i?y(tx):v;
      const ty=trace>H?trace-34:trace+60;
      c.font='39px KaTeX_Math,serif';c.lineWidth=9;c.strokeText(name,tx,ty);
      c.fillStyle=color;c.fillText(name,tx,ty);
    }
    if(!t){
      line(S,H-20,S,H-80,mint,5);
      for(const sign of [-1,1])line(S,H-80,S+sign*10,H-65,mint,5);
    }
    if(!dual){
      line(S,351,S+4*M,351,'#93c5d3');
      for(const x of [S,S+4*M])line(x,338,x,364,white);
      label(step?'λ = 4 m':'λ',S+2*M,393,white,35);
    }
  }
  function restore(){dual=step>=2;input.value=0;draw()}
  input.oninput=draw;
  input.onpointerup=()=>input.blur();
  toggle.onclick=()=>{toggle.blur();dual=!dual;draw()};
  reset.onclick=()=>{reset.blur();restore()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;restore();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.fonts.ready.then(draw);sync();
}