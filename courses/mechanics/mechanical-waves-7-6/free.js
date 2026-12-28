import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindFree(deck){
  const page=document.getElementById('mw-7-6-03');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button'),time=page.querySelector('input');
  const order=page.querySelector('select'),out=page.querySelector('output');
  const blue='#82dfff',gold='#ffda8d',white='#fff8ec';
  const X=x=>112+1296*x,Y=178;
  let step=0,frame=0;
  function line(x,y,u,v,col,w=2){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function label(s,x,y,col,size=34){
    c.font=size+'px KaTeX_Main,"Noto Sans CJK SC",sans-serif';
    c.textAlign='center';c.fillStyle=col;c.fillText(s,x,y);
  }
  function draw(){
    const n=Number(order.value),m=2*n-1,t=time.value/200;
    const profile=x=>Math.sin(m*Math.PI*x/2),phase=Math.cos(2*Math.PI*m*t);
    out.value='t = '+t.toFixed(3)+' T₁';
    c.clearRect(0,0,1520,370);
    label('固定端',X(0),39,white);label('自由端',X(1),39,gold);
    label(step===0?'弦长  L':'n = '+n+'     ·     '+(n===1?'基频':m+' 倍基频'),760,39,blue,37);
    line(X(0),Y,X(1),Y,'#adcae07f');
    for(let j=-3;j<=3;j++)line(112,Y+j*13,88,Y+j*13+16,'#b5c8dd',3);
    line(112,Y-51,112,Y+51,white,6);
    line(X(1),56,X(1),301,'#89a3bc',8);
    line(X(1)-2,56,X(1)-2,301,white,2);
    function shape(a,col,w){
      c.beginPath();
      for(let j=0;j<=1080;j++)c.lineTo(X(j/1080),Y-96*a*profile(j/1080));
      c.strokeStyle=col;c.lineWidth=w;c.stroke();
    }
    for(const a of [-1,1])shape(a,blue+'72',2);
    if(step>0){
      for(let j=0;j<m;j++){
        const l=X(j/m),r=X((j+1)/m),col=j%2?gold:blue;
        line(l,321,r,321,col,4);line(l,312,l,330,white);
        label('λ'+ '₀₁₂₃₄₅'[n]+' / 4',(l+r)/2,362,col,32);
        if(j>0){
          c.setLineDash([5,8]);line(l,j%2?Y-96:Y, l,312,'#c7def444');c.setLineDash([]);
        }
      }
      line(X(1),312,X(1),330,white);
    }
    c.shadowColor='#5edaff99';c.shadowBlur=18;
    shape(phase,blue,6);c.shadowBlur=0;
    for(let j=0;j<m;j+=2){
      c.beginPath();c.arc(X(j/m),Y,10,0,Math.PI*2);
      c.fillStyle=white;c.fill();c.strokeStyle='#0d2032';c.lineWidth=3;c.stroke();
    }
    const y=Y-96*phase*profile(1);
    if(step===0){
      c.setLineDash([10,8]);line(X(1)-246,y,X(1),y,gold,3);c.setLineDash([]);
    }
    line(X(1),y,X(1)+88,y,gold,3);
    c.beginPath();c.ellipse(X(1),y,18,11,0,0,2*Math.PI);
    c.fillStyle='#192934';c.fill();c.strokeStyle=gold;c.lineWidth=6;c.stroke();
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){stop();time.value=step===0?24:0;order.value=String([1,1,2,3][step]);draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-Number(time.value)*50;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.round(((now-start+10000)%10000)/50);draw();
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  reset.onclick=()=>{reset.blur();preset()};
  time.oninput=()=>{stop();draw()};time.onpointerup=()=>time.blur();
  order.onchange=()=>{order.blur();draw()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
