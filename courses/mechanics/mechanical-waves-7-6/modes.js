import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindModes(deck){
  const page=document.getElementById('mw-7-6-02');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button'),time=page.querySelector('input');
  const order=page.querySelector('select'),out=page.querySelector('output');
  const colors=['#82dfff','#ff9987','#ffda8d'],white='#fff8ec';
  const X=x=>154+816*x;
  let step=0,frame=0;
  function line(x,y,u,v,color,w=2){
    c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function text(s,x,y,color,size){
    c.font=size+'px KaTeX_Main,serif';c.fillStyle=color;c.textAlign='center';c.fillText(s,x,y);
  }
  function bar(a,b,y,label){
    const mid=(a+b)/2;
    for(const x of [a,b]){
      line(x,y-10,x,y+10,white);
      line(x,y,mid+Math.sign(x-mid)*62,y,white);
    }
    text(label,mid,y+11,white,38);
  }
  function mode(n,y,h,color,t){
    const samples=600;
    const spatial=Array.from({length:samples+1},(_,j)=>Math.sin(n*Math.PI*j/samples));
    function shape(scale,col,w){
      c.beginPath();
      for(let j=0;j<=samples;j++)c.lineTo(X(j/samples),y-h*scale*spatial[j]);
      c.strokeStyle=col;c.lineWidth=w;c.stroke();
    }
    line(X(0),y,X(1),y,'#9eafc077');
    for(let j=0;j<=22;j++)shape(Math.cos(Math.PI*j/22),color+'3a',1.4);
    for(const side of [0,1]){
      const x=X(side),d=side?1:-1;
      for(let j=-2;j<=2;j++)line(x,y+j*13,x+16*d,y+j*13-11,'#97b6c4',2);
      line(x,y-40,x,y+40,white,5);
    }
    shape(Math.cos(2*Math.PI*n*t),color,6);
    for(let j=0;j<=n;j++){
      c.beginPath();c.arc(X(j/n),y,9,0,Math.PI*2);c.fillStyle=white;c.fill();
      c.strokeStyle='#0a1623';c.lineWidth=3;c.stroke();
    }
    text('n = '+n,69,y+11,color,36);
  }
  function draw(){
    const t=time.value/200;
    out.value='t = '+t.toFixed(3)+' T₁';
    c.clearRect(0,0,1020,460);
    bar(X(0),X(1),26,'L');
    if(step<2){
      mode(1,229,129,colors[0],t);
      if(step===1)bar(X(0),X(1),412,'λ₁ / 2');
    }else{
      [1,2,Number(order.value)].forEach((n,i)=>mode(n,109+144*i,52,colors[i],t));
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){stop();time.value=0;order.value='3';draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-Number(time.value)*40;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.round(((now-start+8000)%8000)/40);draw();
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
