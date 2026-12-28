import {bindNodes} from './nodes.js';
import {bindFringe} from './fringe.js';
import {bindSum} from './sum.js';
import {bindPaths} from './paths.js';
import {bindDuet} from './duet.js';
import {createSlides} from '../../../shared/components/slides.js';

const page=document.getElementById('mw-7-5-01');
const c=page.querySelector('canvas').getContext('2d');
c.setTransform(2,0,0,2,1480,410);
const [play,freeze]=page.querySelectorAll('button'),time=page.querySelector('input');
const sky='#70f7ec',fire='#ff936d',gold='#ffd385',paper='#fff8e9';
const width=265,height=156;
let frame=0;

// Signed displacement on a uniform, linear, nondispersive string.
// Equal and opposite pulses with compact support and zero endpoint slope.
function pulse(x){
  return Math.abs(x)>=width?0:height*Math.cos(Math.PI*x/(2*width))**2;
}
function arrow(x,y,dx,dy,color){
  c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
  const length=Math.hypot(dx,dy);
  c.shadowColor='#081525';c.shadowBlur=9;
  c.strokeStyle=color;c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(length-18,0);c.stroke();
  c.fillStyle=color;c.beginPath();c.moveTo(length,0);c.lineTo(length-24,-10);c.lineTo(length-24,10);c.fill();
  c.restore();
}
function trace(f,color,w,dash=[]){
  c.beginPath();
  for(let x=-729;x<=729;x++)c.lineTo(x,-f(x));
  c.setLineDash(dash);c.strokeStyle=color;c.lineWidth=w;c.stroke();c.setLineDash([]);
}
function component(center,sign,color){
  c.save();c.translate(center,0);c.scale(1,-sign);
  const wash=c.createLinearGradient(0,0,0,height);
  wash.addColorStop(0,color+'04');wash.addColorStop(.75,color+'45');wash.addColorStop(1,color+'9a');
  c.fillStyle=wash;c.beginPath();
  for(let x=-width;x<=width;x++)c.lineTo(x,pulse(x));
  c.fill();
  // Contours mark fractions of the displacement, not past positions.
  for(let n=1;n<19;n++){
    c.beginPath();
    for(let x=-width;x<=width;x+=2)c.lineTo(x,pulse(x)*n/19);
    c.strokeStyle=color+'42';c.lineWidth=1.1;c.stroke();
  }
  c.beginPath();
  for(let x=-width;x<=width;x++)c.lineTo(x,pulse(x));
  c.setLineDash([13,8]);c.strokeStyle=color;c.lineWidth=4;c.stroke();c.setLineDash([]);
  // Keep propagation arrows clear of the actual string during partial overlap.
  c.globalAlpha=Math.max(0,1-Math.abs(center)/26,Math.min(1,(Math.abs(center)-170)/48));
  arrow(-sign*61,74,sign*122,0,color);
  c.restore();
}
function draw(){
  const t=Number(time.value),center=(t-500)*.8;
  time.setAttribute('aria-valuetext',t===500?'完全重合':(t<500?'相向传播':'相背传播')+'，演示进度 '+t/10+'%');
  c.clearRect(-740,-205,1480,410);
  c.fillStyle='#96b7c984';
  for(let x=-720;x<=720;x+=24)c.fillRect(x-1,-3,2,6);
  component(center,1,sky);component(-center,-1,fire);
  const net=x=>pulse(x-center)-pulse(x+center);
  c.save();c.shadowColor=paper;c.shadowBlur=15;
  trace(net,paper,4.5);c.restore();
  if(t===500&&!frame){
    for(const sign of [-1,1]){
      const x=sign*width/2;
      arrow(x,0,0,-sign*113,gold);
      c.beginPath();c.arc(x,0,9,0,Math.PI*2);c.fillStyle=gold;c.fill();
      c.strokeStyle='#081525';c.lineWidth=3;c.stroke();
    }
  }
  if(!frame)play.textContent=t===1000?'重演':'播放';
}
function stop(){cancelAnimationFrame(frame);frame=0}
play.onclick=()=>{
  play.blur();if(frame){stop();draw();return}
  const start=performance.now()-8*(Number(time.value)%1000);
  play.textContent='暂停';
  function tick(now){
    time.value=Math.max(0,(now-start)/8);
    if(+time.value===1000)stop();else frame=requestAnimationFrame(tick);
    draw();
  }
  frame=requestAnimationFrame(tick);
};
time.oninput=()=>{stop();draw()};
time.onpointerup=()=>time.blur();
freeze.onclick=()=>{freeze.blur();stop();time.value=500;draw()};
createSlides().then(deck=>{
  bindDuet(deck);
  bindPaths(deck);
  bindSum(deck);
  bindFringe(deck);
  bindNodes(deck);
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;time.value=step*500;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.documentElement.removeAttribute('data-wuli-startup');
});
