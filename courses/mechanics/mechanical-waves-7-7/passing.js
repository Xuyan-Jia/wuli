import {bindCoda} from './coda.js';
import {bindCone} from './cone.js';
import {bindSpectrum} from './spectrum.js';
import {bindEcho} from './echo.js';
import {bindBlood} from './blood.js';
import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import {bindRadial} from './radial.js';
import {bindRoad} from './road.js';
import {bindDuet} from './duet.js';
import {bindSource} from './source.js';
import {bindReceiver} from './receiver.js';
import {createSlides} from '../../../shared/components/slides.js';

createSlides().then(deck=>{
  bindSource(deck);
  bindDuet(deck);
  bindRoad(deck);
  bindRadial(deck);
  bindBlood(deck);
  bindEcho(deck);
  bindSpectrum(deck);
  bindCone(deck);
  bindCoda(deck);
  bindReceiver(deck);
  const page=document.getElementById('mw-7-7-01');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const ears=[...page.querySelectorAll('.ears77 button')];
  const [play,reset]=page.querySelectorAll('.controls77 button');
  const [clock,speed]=page.querySelectorAll('input');
  const [time,ratio]=page.querySelectorAll('.controls77 output');
  let step=0,frame=0,audio,voice;
  const tau=2*Math.PI,Y=201,L=116,amber='#ffcf79',mint='#86ebdc',rose='#ffab91';
  const frequency=i=>600/(1+(1-i)*speed.value/100);
  function circle(x,y,r,col,w=0){
    c.beginPath();c.arc(x,y,r,0,tau);
    if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
    else{c.fillStyle=col;c.fill()}
  }
  function vehicle(x){
    c.save();c.translate(x,Y);
    c.fillStyle='#081b24';c.fillRect(-73,55,155,24);
    c.fillStyle='#f7f1d9';
    c.beginPath();c.roundRect(-73,14,103,65,7);c.fill();
    c.fill(new Path2D('M25 28 H55 L75 54 L86 58 V79 H25 Z'));
    c.fillStyle='#133845';c.fill(new Path2D('M36 34 H52 L66 53 H36 Z'));
    c.fillStyle='#ff7859';c.fillRect(-73,61,159,8);
    c.fillRect(-17,7,34,8);
    c.fillStyle='#126978';c.fillRect(-54,34,30,10);c.fillRect(-44,24,10,30);
    for(const axle of [-43,55]){
      circle(axle,80,16,'#081b24');circle(axle,80,9,'#d0e5dc');circle(axle,80,4,'#163141');
    }
    c.shadowBlur=22;c.shadowColor=amber;circle(0,0,10,amber);
    c.restore();
  }
  const ink=c.createLinearGradient(180,0,1340,0);
  ink.addColorStop(0,mint);ink.addColorStop(.5,'#f6eaca');ink.addColorStop(1,rose);
  let lastReading;
  function draw(){
    const t=clock.value/100,b=speed.value/100,x=760+(t-4)*b*L;
    time.value=t.toFixed(2)+' T';
    const reading=step+':'+b;
    if(lastReading!==reading){
      lastReading=reading;
      ratio.value=b.toFixed(2)+' u';
      ears.forEach((el,i)=>el.querySelector('output').value=step===1&&i!==1?'? Hz':Math.round(frequency(i))+' Hz');
    }
    c.clearRect(0,0,1520,395);
    // One crest per source period. Emission centres stay fixed in the air.
    for(let j=Math.floor(t);j>=-20;j--){
      const r=L*(t-j),centre=760+(j-4)*b*L;
      c.globalAlpha=.17;circle(centre,Y,r,ink,11);
      c.globalAlpha=.85;circle(centre,Y,r,ink,2.6);
    }
    c.globalAlpha=1;
    c.fillStyle='#f5f4de63';c.fillRect(0,Y-1,1520,2);
    c.fillStyle='#071924c9';c.fillRect(0,299,1520,96);
    c.fillStyle='#92c6cc90';c.fillRect(0,298,1520,2);
    for(let j=6;j<1520;j+=70)c.fillRect(j,312,38,3);
    vehicle(x);
    for(const [p,col] of [[180,mint],[1340,rose]]){
      // Arrival phase from the retarded emission time, in source periods.
      const emission=t-Math.abs(p-x)/(L*(p<x?1+b:1-b));
      const pulse=Math.max(0,1-5*Math.abs(emission-Math.round(emission)));
      if(pulse>0){
        c.globalAlpha=.7*pulse;circle(p,Y,38,col);c.globalAlpha=1;
      }
      circle(p,Y,23,'#081b24');circle(p,Y,22,col,4);circle(p,Y,9+6*pulse,col);
    }
    c.font='40px "Noto Sans CJK SC",sans-serif';c.textAlign='center';
    c.fillStyle=amber;c.fillText(b?'声源向右运动  →':'声源静止',760,375);
    if(step>=2){
      c.fillStyle=mint;c.fillText(b?'波峰较疏':'间距相同',180,375);
      c.fillStyle=rose;c.fillText(b?'波峰较密':'间距相同',1340,375);
    }
  }
  function silence(){
    if(voice){voice.stop();voice=null}
    ears.forEach(el=>el.classList.remove('playing'));
  }
  ears.forEach((el,i)=>el.onclick=async()=>{
    el.blur();silence();
    try{
      audio??=new AudioContext();
      const osc=audio.createOscillator(),gain=audio.createGain();
      voice=osc;el.classList.add('playing');
      osc.frequency.value=frequency(i);
      const t=audio.currentTime;
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(.09,t+.025);
      gain.gain.setValueAtTime(.09,t+.95);
      gain.gain.linearRampToValueAtTime(0,t+1);
      osc.connect(gain).connect(audio.destination);
      osc.onended=()=>{if(voice===osc){voice=null;el.classList.remove('playing')}};
      osc.start(t);osc.stop(t+1);
      await audio.resume();
    }catch{el.querySelector('output').value='不可用';voice=null;el.classList.remove('playing')}
  });
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){
    stop();silence();clock.value=425;speed.value=[0,10,10,25][step];
    speed.disabled=step!==3;lastReading=null;draw();
  }
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    if(+clock.value===800)clock.value=0;
    const start=performance.now()-clock.value*10;
    play.textContent='暂停';
    function tick(now){
      clock.value=Math.min(800,Math.round((now-start)/10));draw();
      if(+clock.value===800)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  clock.oninput=()=>{stop();draw()};
  speed.oninput=()=>{silence();draw()};
  for(const el of [clock,speed])el.onpointerup=()=>el.blur();
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    stop();silence();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();silence()}});
  sync();document.documentElement.removeAttribute('data-wuli-startup');
});
