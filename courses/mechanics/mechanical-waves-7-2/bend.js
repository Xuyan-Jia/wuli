import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindBend(deck){
  const page=document.getElementById('mw-7-2-11');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const input=page.querySelector('input'),out=page.querySelector('output');
  const [space,time]=page.querySelectorAll('.be-read .be-sign');
  const mint='#8df5df',gold='#ffd28b',paper='#fff8ed',pink='#ffb0b0';
  const O=252,L=672,A=112,H=206,k=2*Math.PI/L;
  let step=0;
  function line(x,y,a,b,color,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);
    c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function label(s,x,y,color=paper){
    c.font='34px KaTeX_Main,serif';c.textAlign='center';c.fillStyle=color;c.fillText(s,x,y);
  }
  const wave=x=>H-A*Math.cos(k*(x-O));
  function draw(){
    const n=+input.value,X=O+L*n/64,Y=wave(X);
    const a=(H-Y)/A,slope=A*k*Math.sin(k*(X-O));
    const sign=n===16||n===48?'= 0':a>0?'< 0':'> 0';
    space.textContent=step?sign:'?';time.textContent=step?sign:'?';
    const part=Array.from([0,1,2,3,4,5,6],i=>64/2**i).find(d=>n%d===0);
    out.textContent='x = '+(n===0?'0':n===64?'λ':(n===part?'':n/part)+'λ/'+64/part);
    input.setAttribute('aria-valuetext',out.textContent);
    c.clearRect(0,0,1600,405);
    label('t = 0',140,40);
    line(375,28,437,28,pink,4);label('切线',492,40,pink);
    if(step){line(697,28,759,28,gold,5);label('加速度',832,40,gold)}
    for(let i=0;i<=8;i++){
      const x=O+i*L/8;
      line(x,70,x,347,'#81bbca44');
      line(x,H-6,x,H+6,'#b3cfda');
      if(!(i%2))label(['0','λ/4','λ/2','3λ/4','λ'][i/2],x,386);
    }
    line(92,H,1072,H,'#94b6c5');
    for(const s of [-1,1])line(1072,H,1058,H+s*8,paper);
    label('x',1095,H+11);
    for(let i=0;i<=96;i++){
      const x=O-L/4+i*L/64;
      if(x<95||x>1070)continue;
      line(x,wave(x),x,H,mint+'4a',1.7);
    }
    c.beginPath();
    for(let x=92;x<=1068;x++)c.lineTo(x,wave(x));
    c.save();c.strokeStyle=mint;c.lineWidth=6;c.shadowColor=mint;c.shadowBlur=15;c.stroke();c.restore();
    const len=120/Math.hypot(1,slope);
    line(X-len,Y-slope*len,X+len,Y+slope*len,pink,4);
    if(step&&sign!=='= 0'){
      const end=Y+14*Math.sign(a)+92*a,head=Math.min(16,Math.abs(a)*65);
      line(X,Y,X,end,gold,6);
      for(const d of [-1,1])line(X,end,X+d*head*.72,end-Math.sign(a)*head,gold,5);
    }
    c.beginPath();c.arc(X,Y,12,0,Math.PI*2);c.fillStyle=gold;c.fill();
    c.strokeStyle='#08202a';c.lineWidth=3;c.stroke();
  }
  function reset(){input.value=step===2?32:0;draw()}
  input.oninput=draw;
  input.onpointerup=()=>input.blur();
  page.querySelector('button').onclick=e=>{reset();e.currentTarget.blur()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;reset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.fonts.ready.then(draw);sync();
}