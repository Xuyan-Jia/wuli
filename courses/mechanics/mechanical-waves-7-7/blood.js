import {scaleCanvas} from '../../../shared/components/canvas-scale.js';

export function bindBlood(deck){
  const page=document.getElementById('mw-7-7-07');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const slider=page.querySelector('input'),button=page.querySelector('button');
  const [speed,shift]=page.querySelectorAll('output');
  const gold='#ffcf79',aqua='#86ebdc',paper='#fff7df',ink='#081b24',pi=Math.PI;
  let audio,voice,step;
  function line(x,y,a,b,col,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function text(s,x,y,col=paper){
    c.font='39px "Noto Sans CJK SC",sans-serif';c.textAlign='center';
    c.strokeStyle=ink;c.lineWidth=8;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y);
  }
  function arrow(x,y,a,b,col){
    c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));
    const len=Math.hypot(a-x,b-y);
    line(0,0,len-16,0,col,6);c.beginPath();c.moveTo(len,0);c.lineTo(len-23,11);c.lineTo(len-23,-11);
    c.fillStyle=col;c.fill();c.restore();
  }
  function cell(x,y,size,tilt,aspect){
    c.save();c.translate(x,y);c.rotate(tilt);c.scale(size,size*aspect);
    const g=c.createRadialGradient(0,-.14,.04,0,0,1);
    for(const [i,col] of [[0,'#8c273d'],[.27,'#bb3643'],[.65,'#ff7b68'],[.82,'#ed504b'],[1,'#8a2036']])g.addColorStop(i,col);
    c.beginPath();c.arc(0,0,1,0,2*pi);c.fillStyle=g;c.fill();
    c.beginPath();c.arc(0,0,.83,3.72,5.51);c.strokeStyle='#ffc494';c.lineWidth=.06;c.stroke();c.restore();
  }
  function draw(){
    c.clearRect(0,0,860,520);
    const v=+slider.value;
    const sign=v>0?'+':v<0?'−':'';
    speed.value=sign+(Math.abs(v)/100).toFixed(2)+' m/s';
    shift.value='≈ '+sign+Math.abs(v)*25+' Hz';
    button.disabled=!v;button.textContent=v?'试听差频':'无差频音';
    const g=c.createLinearGradient(0,250,0,474);
    for(const [i,col] of [[0,'#482039'],[.04,'#ef907c'],[.08,'#992c45'],[.13,'#41162c'],[.52,'#6d2536'],[.87,'#391427'],[.93,'#ab354c'],[.96,'#ff977a'],[1,'#462039']])g.addColorStop(i,col);
    c.fillStyle=g;c.fillRect(0,250,860,224);
    for(let j=0;j<680;j++){
      c.fillStyle=j%2?'#ffb68c37':'#ff939022';
      c.fillRect((j*137.25)%860,251+(j*j*1.7)%220,2+j%3,1.5);
    }
    for(const args of [[32,311,39,-.38,.53],[126,356,46,.27,.7],[42,420,45,.37,.58],[193,303,31,-.6,.55],[221,412,43,-.18,.68],[473,425,38,.48,.55],[582,300,34,-.31,.54],[643,419,47,.14,.62],[756,329,45,-.52,.73],[844,412,42,-.36,.58]])cell(...args);
    const fade=c.createLinearGradient(0,0,860,0);
    for(const [i,col] of [[0,ink],[.09,ink+'00'],[.91,ink+'00'],[1,ink]])fade.addColorStop(i,col);
    c.fillStyle=fade;c.fillRect(0,249,860,227);
    // Beam axis from the cell to the probe, 60 degrees above the vessel.
    c.save();c.translate(345,368);c.rotate(-pi/3);
    c.fillStyle='#7eeedc21';c.fillRect(0,-41,290,82);
    c.setLineDash([9,9]);line(0,0,289,0,paper,2);c.setLineDash([]);
    arrow(285,-18,43,-18,aqua);
    if(step!==1)arrow(43,18,285,18,gold);
    const shell=c.createLinearGradient(0,-68,0,68);
    shell.addColorStop(0,'#799da7');shell.addColorStop(.4,'#f5f4de');shell.addColorStop(1,'#648392');
    c.beginPath();c.roundRect(288,-64,78,128,21);c.fillStyle=shell;c.fill();
    c.fillStyle='#28414f';c.fillRect(289,-51,14,102);
    c.fillStyle=shell;c.beginPath();c.roundRect(354,-29,34,58,9);c.fill();c.restore();
    text('探头',657,90);
    text('入射波',279,162,aqua);
    if(step!==1)text('回波',567,211,gold);
    c.setLineDash([10,9]);line(345,368,734,368,'#ffecd4bb');c.setLineDash([]);
    c.beginPath();c.arc(345,368,85,-pi/3,0);c.strokeStyle=paper;c.lineWidth=3;c.stroke();
    text('60°',469,315);
    if(v){
      const dir=Math.sign(v);
      arrow(345+dir*51,368,345+dir*88+v*2.65,368,paper);
    }
    cell(345,368,41,-.28,.74);
    c.beginPath();c.arc(345,368,48,0,2*pi);c.strokeStyle=gold;c.lineWidth=3;c.stroke();
    text('红细胞',345,506);
    text(v>0?'向右流动':v<0?'向左流动':'静止',164,219);
  }
  function stop(){
    if(voice){voice.stop();voice=null}
    button.textContent=+slider.value?'试听差频':'无差频音';
  }
  button.onclick=()=>{
    button.blur();
    if(voice){stop();return}
    audio??=new AudioContext();audio.resume();
    const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
    osc.frequency.value=Math.abs(+slider.value)*25;
    gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.055,t+.03);
    gain.gain.setValueAtTime(.055,t+.95);gain.gain.linearRampToValueAtTime(0,t+1);
    osc.connect(gain).connect(audio.destination);
    voice=osc;button.textContent='停止试听';
    osc.onended=()=>{if(voice===osc){voice=null;button.textContent='试听差频'}};
    osc.start();osc.stop(t+1);
  };
  slider.oninput=()=>{stop();draw()};
  slider.onpointerup=()=>slider.blur();
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;slider.value=40;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
