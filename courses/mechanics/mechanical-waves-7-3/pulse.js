import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import {bindAbsorb} from './absorb.js';
import {bindSpread} from './spread.js';
import {bindUltrasound} from './ultrasound.js';
import {bindFlux} from './flux.js';
import {bindFlow} from './flow.js';
import {bindAverage} from './average.js';
import {bindLayer} from './layer.js';
import {createSlides} from '../../../shared/components/slides.js';

const page=document.getElementById('mw-7-3-01');
const c=page.querySelector('canvas').getContext('2d');
const [play,reset]=page.querySelectorAll('button');
const slider=page.querySelector('input');
const gold='#ffd184',ice='#a4f6ef';
scaleCanvas(c);

// Material coordinate X. Only the displacement in the upper view is exaggerated.
function draw(){
  const center=400+0.8*slider.value;
  const phase=X=>Math.max(-1,Math.min(1,(X-center)/240))*Math.PI;
  const position=X=>X+48*(1+Math.cos(phase(X)));
  const energy=X=>Math.sin(phase(X))**2;
  c.clearRect(0,0,1600,490);
  function line(x,y,u,v,color,width=2){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function label(s,x,y,color,align='left',size=36){
    c.fillStyle=color;c.textAlign=align;c.font=size+'px "Noto Sans CJK SC", sans-serif';c.fillText(s,x,y);
  }
  label('介质薄层',85,46,ice);
  label('传播方向',1140,46,ice);
  line(1310,33,1510,33,ice,3);
  line(1488,21,1510,33,ice,3);line(1488,45,1510,33,ice,3);
  c.setLineDash([7,8]);line(800,71,800,420,'#ffcf8399');c.setLineDash([]);
  const light=c.createLinearGradient(0,76,0,296);
  ['#8ce4e4','#3fa8b5','#235869','#45929d','#86efe0'].forEach((color,i)=>light.addColorStop(i/4,color));
  function ring(X,front,marked){
    const x=position(X);
    c.beginPath();c.ellipse(x,186,36,109,0,front?0:Math.PI,front?Math.PI:2*Math.PI);
    c.lineWidth=marked?5:2.6;c.strokeStyle=marked?gold:light;
    c.globalAlpha=marked?1:(front?0.68:0.19)+0.24*energy(X);c.stroke();c.globalAlpha=1;
  }
  for(const front of [false,true])for(let X=128;X<=1472;X+=14)if(X!==800)ring(X,front,false);
  c.shadowBlur=16;c.shadowColor='#ef9e43';
  ring(800,false,true);ring(800,true,true);c.shadowBlur=0;
  label('标记层',position(800),46,gold,'center');
  line(position(800),54,position(800),76,gold);
  line(85,419,1515,419,'#628e99');
  const fill=c.createLinearGradient(0,324,0,419);
  fill.addColorStop(0,'#ffcf83bd');fill.addColorStop(1,'#e2873312');
  c.beginPath();for(let X=85;X<=1515;X++)c.lineTo(X,419-95*energy(X));
  c.strokeStyle=gold;c.lineWidth=3;c.stroke();c.fillStyle=fill;c.fill();
  c.beginPath();c.arc(800,419-95*energy(800),8,0,2*Math.PI);
  c.fillStyle=gold;c.fill();c.strokeStyle="#071722";c.lineWidth=3;c.stroke();
  label("相对能量密度",85,466,gold,"left",34);
  label("平衡位置 →",1515,466,ice,"right",32);
}

let frame=0;
function stop(){
  cancelAnimationFrame(frame);frame=0;play.textContent='播放';
}
function sample(){
  stop();slider.value=[0,350,1000][+page.dataset.step];draw();
}
play.onclick=()=>{
  play.blur();
  if(frame){stop();return}
  if(+slider.value===1000)slider.value=0;
  const start=performance.now()-6*slider.value;
  play.textContent='暂停';
  function tick(now){
    slider.value=(now-start)/6;draw();
    if(+slider.value<1000)frame=requestAnimationFrame(tick);else stop();
  }
  frame=requestAnimationFrame(tick);
};
slider.oninput=()=>{stop();draw()};
slider.onpointerup=()=>slider.blur();
reset.onclick=()=>{reset.blur();sample()};
createSlides().then(deck=>{
  bindLayer(deck);
  bindAverage(deck);
  bindFlow(deck);
  bindFlux(deck);
  bindUltrasound(deck);
  bindSpread(deck);
  bindAbsorb(deck);
  function sync(){
    if(deck.getCurrentSlide()!==page){stop();return}
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;sample();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  sync();document.fonts.ready.then(draw);
  document.documentElement.removeAttribute('data-wuli-startup');
});
