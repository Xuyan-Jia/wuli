import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import {bindBend} from './bend.js';
import {bindProof} from './proof.js';
import {bindLayer} from './layer.js';
import {bindSlit} from './slit.js';
import {bindPair} from './pair.js';
import {createSlides} from '../../../shared/components/slides.js';

const page=document.getElementById('mw-7-4-01');
const c=page.querySelector('canvas').getContext('2d');
scaleCanvas(c);
const [play,reset]=page.querySelectorAll('button');
const slider=page.querySelector('input'),out=page.querySelector('output');
const origin=455,mid=225,lambda=226,gold='#ffcd83',ice='#aaefef';
let frame=0,paused=false;
function line(x,y,u,v,color,w=2){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
}
function dot(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
}
function label(s,x,y,color){
  c.fillStyle=color;c.font='36px KaTeX_Main,"Noto Sans CJK SC",serif';c.textAlign='center';c.fillText(s,x,y);
}
// Each crest travels one wavelength per period. Colours encode phase only.
function water(r){
  const stops=[[0,'#e4ffff'],[.018,'#71d9e0'],[.09,'#247e97'],[.3,'#10405e'],[.56,'#07182e'],[.78,'#0b304c'],[.94,'#307e97'],[.985,'#9be8f3'],[1,'#e4ffff']];
  const left=origin+r-5*lambda;
  const plane=c.createLinearGradient(left,0,left+6*lambda,0);
  const radial=c.createRadialGradient(origin,mid,0,origin,mid,6*lambda);
  for(let j=-2;j<7;j++)for(const [offset,color] of stops){
    const q=(j+offset)/6,p=q+r/(6*lambda);
    if(q>=0&&q<=1)plane.addColorStop(q,color);
    if(p>=0&&p<=1)radial.addColorStop(p,color);
  }
  c.fillStyle=plane;c.fillRect(0,0,origin,450);
  c.fillStyle=radial;c.fillRect(origin,0,1440-origin,450);
  const shade=c.createLinearGradient(0,0,0,450);
  for(const [v,a] of [[0,.65],[.25,.07],[.5,0],[.75,.07],[1,.65]])shade.addColorStop(v,'rgba(3,13,34,'+a+')');
  c.fillStyle=shade;c.fillRect(0,0,1440,450);
  for(const [a,b] of [[0,mid-13],[mid+13,450]]){
    line(origin,a,origin,b,'#071421',25);
    line(origin-8,a,origin-8,b,gold,3);
    line(origin+8,a,origin+8,b,'#bd8748',3);
  }
  dot(origin,mid,7,gold);
  line(79,mid,259,mid,gold,5);line(236,211,259,mid,gold,5);line(236,239,259,mid,gold,5);
}
function construct(r,show){
  const next=origin+r;
  c.save();c.beginPath();c.rect(0,62,1015,385);c.clip();
  for(let i=1;i<=2;i++)line(origin-i*lambda,62,origin-i*lambda,447,'#6bc3dc66',3);
  for(let j=0;j<6;j++){
    const y=100+j*62;
    line(50,y,origin-6,y,'#569db580');
    line(281,y-8,295,y,ice);line(281,y+8,295,y,ice);
  }
  for(let j=-8;j<=13;j++){
    const y=100+j*62;
    if(r>0){
      c.beginPath();c.arc(origin,y,r,-Math.PI/2,Math.PI/2);
      c.lineWidth=2.3;c.strokeStyle=j>=0&&j<6?'#8ee6ead9':'#6dcadb44';c.stroke();
    }
  }
  line(origin,62,origin,447,ice,4);
  if(show&&r>0){
    c.shadowColor=gold;c.shadowBlur=16;line(next,62,next,447,gold,5);c.shadowBlur=0;
  }
  for(let j=0;j<6;j++){
    const y=100+j*62;
    dot(origin,y,8,ice);
    if(show&&r>0)dot(next,y,7,gold);
  }
  c.restore();
  if(!r){label('初始波面',origin,43,ice);return}
  if(r>165)label('u Δt',origin+r/2,35,gold);
  label('原波面',origin-67,42,ice);
  if(show)label('新波面',next+65,42,gold);
  line(origin,45,next,45,gold);
  for(const x of [origin,next])line(x,34,x,55,gold);
}
function draw(){
  const step=+page.dataset.step,t=+slider.value/100;
  c.clearRect(0,0,1440,450);
  out.textContent='Δt = '+t.toFixed(2)+' T';
  if(step===0)water(lambda*t);else construct(lambda*t,step===2);
}
function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
function sample(){stop();paused=false;slider.value=150;draw()}
play.onclick=()=>{
  play.blur();if(frame){stop();paused=true;return}
  const start=performance.now()-(paused?30*(+slider.value%200):0);
  paused=false;
  play.textContent='暂停';
  function tick(now){
    slider.value=Math.max(0,(now-start)/30);draw();
    if(+slider.value===200)stop();else frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
};
slider.oninput=()=>{stop();paused=true;draw()};slider.onpointerup=()=>slider.blur();
reset.onclick=()=>{reset.blur();sample()};
createSlides().then(deck=>{
  bindPair(deck);
  bindSlit(deck);
  bindLayer(deck);
  bindProof(deck);
  bindBend(deck);
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;sample();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.fonts.ready.then(draw);
  document.documentElement.removeAttribute('data-wuli-startup');
});
