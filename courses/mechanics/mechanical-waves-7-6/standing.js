import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import {bindEcho} from './echo.js';
import {bindShift} from './shift.js';
import {bindJoint} from './joint.js';
import {bindFlux} from './flux.js';
import {bindRegions} from './regions.js';
import {bindScope} from './scope.js';
import {bindFree} from './free.js';
import {bindModes} from './modes.js';
import {createSlides} from '../../../shared/components/slides.js';

createSlides().then(deck=>{
  bindEcho(deck);
  bindShift(deck);
  bindJoint(deck);
  bindFlux(deck);
  bindModes(deck);
  bindFree(deck);
  bindScope(deck);
  bindRegions(deck);
  const page=document.getElementById('mw-7-6-01');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,node,belly,reset]=page.querySelectorAll('button');
  const time=page.querySelector('input'),out=page.querySelector('output');
  const tau=2*Math.PI,X=q=>244+608*q,rows=[67,182,344];
  const colors=['#82dfff','#ff9987','#ffda8d'];
  let step=0,frame=0,q=1;
  function line(x,y,u,v,col,w=2){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function path(f,y,col,w){
    c.beginPath();
    for(let j=0;j<=608;j++)c.lineTo(X(j/304),y-38*f(j/304));
    c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function dot(x,y,col,r){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill();
    c.strokeStyle='#091422';c.lineWidth=3;c.stroke();
  }
  function measure(a,b,text){
    const u=X(a),v=X(b),m=(u+v)/2;
    for(const x of [u,v]){
      line(x,239,x,257,'#f8ebcc');
      line(x,248,m+Math.sign(x-m)*37,248,'#f8ebcc');
    }
    c.fillStyle='#fff8ec';c.textAlign='center';c.font='32px KaTeX_Main,serif';
    c.fillText(text,m,258);
  }
  function draw(){
    const t=time.value/100;
    const right=x=>Math.sin(tau*(x-t)),left=x=>Math.sin(tau*(x+t));
    const waves=[right,left,x=>right(x)+left(x)];
    out.value='t = '+t.toFixed(2)+' T';
    c.clearRect(0,0,1520,460);
    for(const y of rows)line(X(0),y,X(2),y,'#a7c7e56b');
    if(step===3){
      for(let j=0;j<=32;j++)path(x=>2*Math.sin(tau*x)*Math.cos(Math.PI*j/32),344,'#ffcd8039',1.5);
      measure(0,.5,'λ/2');measure(.5,.75,'λ/4');
    }
    if(step>0){
      c.setLineDash([7,7]);line(X(q),11,X(q),448,'#fff8ecc9');c.setLineDash([]);
    }
    waves.forEach((fn,i)=>{
      c.shadowBlur=15;c.shadowColor=colors[i]+'88';
      path(fn,rows[i],colors[i],i===2?6:4);
      c.shadowBlur=0;
      if(step>0){
        const y=rows[i]-38*fn(q);
        line(X(q),rows[i],X(q),y,colors[i],6);
        dot(X(q),y,colors[i],12);
      }
    });
    if(step===3)for(let j=0;j<=4;j++)dot(X(j/2),344,'#fff8ec',9);
  }
  function select(x){
    q=x;node.setAttribute('aria-pressed',String(q===1));belly.setAttribute('aria-pressed',String(q===1.25));draw();
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){
    stop();time.value=[12,18,0,10][step];select(step===2?1.25:1);
  }
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-time.value*52;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.round(((now-start+5200)%5200)/52);
      draw();frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{stop();draw()};time.onpointerup=()=>time.blur();
  node.onclick=()=>{node.blur();select(1)};
  belly.onclick=()=>{belly.blur();select(1.25)};
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.documentElement.removeAttribute('data-wuli-startup');
});
