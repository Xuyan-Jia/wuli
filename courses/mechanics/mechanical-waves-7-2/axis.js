import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindAxis(deck){
  const page=document.getElementById('mw-7-2-10');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const input=page.querySelector('input'),out=page.querySelector('output');
  const [flip,reset]=page.querySelectorAll('button');
  const mint='#8df5de',gold='#ffd18b',paper='#fff8e9',pink='#ffc1bf';
  const O=800,P=600,Q=1000,L=800,H=185,A=87;
  let step=0,dir=1;
  function line(x,y,a,b,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function arrow(x,end,y,color){
    const d=Math.sign(end-x);
    line(x,y,end,y,color,5);
    for(const s of [-1,1])line(end,y,end-d*22,y+s*15,color,5);
  }
  function label(text,x,y,color=paper,size=36){
    c.font=size+'px KaTeX_Main,serif';c.textAlign='center';c.fillStyle=color;c.fillText(text,x,y);
  }
  function mark(x,y,r,color,ring=false){
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);
    if(!ring){c.fillStyle=color;c.fill()}
    c.strokeStyle=ring?color:'#09202a';c.lineWidth=ring?5:2;c.stroke();
  }
  function draw(){
    const t=Number(input.value)/200;
    page.dataset.dir=dir;
    out.textContent='t = '+t.toFixed(3).replace(/0$/,'')+' T';
    input.setAttribute('aria-valuetext',out.textContent);
    c.clearRect(0,0,1600,400);
    label('波的传播方向',226,53,gold,35);
    arrow(383,1450,41,gold);
    for(let x=160;x<=1440;x+=40){
      line(x,78,x,300,'#87c1ce22');
      line(x,H-6,x,H+6,'#9cbfc9');
    }
    line(123,H,1477,H,'#a7bfcc');
    for(const x of [P,O,Q])line(x,74,x,313,x===O?paper:mint,2);
    const y=x=>H-A*Math.cos(2*Math.PI*(t-(x-P)/L));
    for(let x=140;x<=1460;x+=10)line(x,H,x,y(x),'#8af6df40');
    c.beginPath();
    for(let x=140;x<=1460;x++)c.lineTo(x,y(x));
    c.save();c.strokeStyle=mint;c.lineWidth=5;c.shadowBlur=15;c.shadowColor=mint;c.stroke();c.restore();
    for(let x=140;x<=1460;x+=20)mark(x,y(x),4,paper);
    mark(P,y(P),11,mint);mark(Q,y(Q),11,mint);
    mark(P+t*L,H-A,21,gold,true);
    const ink=dir===1?mint:pink;
    label('P',P,345);label('O',O,345);label('Q',Q,345);
    label(dir===1?'−λ/4':'+λ/4',P,391,ink);
    label('0',O,391,ink);
    label(dir===1?'+λ/4':'−λ/4',Q,391,ink);
    label('x 轴正方向',251,391,ink,35);
    arrow(250-106*dir,250+106*dir,327,ink);
    label(dir===1?'沿 +x 传播':'沿 −x 传播',1320,368,ink,37);
  }
  function restore(){
    dir=step? -1:1;input.value=[0,50,100][step];draw();
  }
  flip.onclick=()=>{flip.blur();dir=-dir;draw()};
  reset.onclick=()=>{reset.blur();restore()};
  input.oninput=draw;input.onpointerup=()=>input.blur();
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;restore();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.fonts.ready.then(draw);sync();
}