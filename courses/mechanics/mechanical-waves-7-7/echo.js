import {scaleCanvas} from '../../../shared/components/canvas-scale.js';

export function bindEcho(deck){
  const page=document.getElementById('mw-7-7-08');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const slider=page.querySelector('input'),[answer,freq]=page.querySelectorAll('output');
  const mint='#86ebdc',gold='#ffcf79',paper='#fff7df',ink='#081b24';
  const tau=2*Math.PI;
  let step;
  function line(x,y,a,b,color,width=2){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();
  }
  function label(s,x,y,color,size=40){
    c.fillStyle=color;c.font=size+'px "Noto Sans CJK SC",sans-serif';c.textAlign='center';c.fillText(s,x,y);
  }
  function arrow(x,y,to,color){
    const d=Math.sign(to-x);
    line(x,y,to-15*d,y,color,5);
    c.fillStyle=color;c.beginPath();c.moveTo(to,y);c.lineTo(to-23*d,y-11);c.lineTo(to-23*d,y+11);c.fill();
  }
  function trace(y,mhz,color){
    c.beginPath();
    // Horizontal window 100 ns, so f in MHz gives f/10 cycles.
    for(let i=0;i<=1600;i++)c.lineTo(30+i/2,y-49*Math.sin(tau*mhz*i/16000));
    for(const [w,alpha] of [[18,.055],[9,.18],[4,1]]){
      c.strokeStyle=color;c.globalAlpha=alpha;c.lineWidth=w;c.stroke();
    }
    c.globalAlpha=1;
  }
  function scope(f){
    c.fillStyle='#0d2931';c.fillRect(30,68,800,280);
    for(let i=0;i<=20;i++)line(30+i*40,68,30+i*40,348,i%2?'#285058':'#41636a',1.5);
    for(let j=0;j<=8;j++)line(30,68+35*j,830,68+35*j,j%4===2?'#68969b':'#32535b',1.5);
    for(let i=0;i<=100;i++)line(30+8*i,204,30+8*i,212,'#83abb1',1.4);
    label('发射  100 MHz',173,46,mint);
    label('时窗 100 ns',430,45,paper,32);
    label('回波  '+f+' MHz',688,46,gold);
    trace(138,100,mint);trace(278,f,gold);
  }
  function car(){
    c.save();c.translate(1340,177);
    c.fillStyle='#be5e49';c.beginPath();c.moveTo(-122,31);c.lineTo(-116,-10);
    c.lineTo(-64,-23);c.quadraticCurveTo(-24,-65,3,-64);c.lineTo(53,-64);
    c.lineTo(99,-24);c.lineTo(115,-13);c.lineTo(117,31);c.closePath();c.fill();
    c.fillStyle='#ff9c76';c.fillRect(-118,-9,233,23);
    c.fillStyle=ink;c.fill(new Path2D('M-48 -23 Q-22 -56 5 -56 H19 V-23 Z M27 -56 H50 L84 -23 H27Z'));
    line(-117,-10,-66,-21,paper,3);line(-116,1,-94,1,paper,9);
    line(2,-1,16,-1,ink,3);
    for(const x of [-68,68]){
      c.beginPath();c.arc(x,29,23,0,tau);c.fillStyle=ink;c.fill();c.lineWidth=3;c.strokeStyle='#b9d0cf';c.stroke();
      c.beginPath();c.arc(x,29,10,0,tau);c.fillStyle='#64828a';c.fill();
    }
    c.restore();
  }
  function draw(){
    const f=+slider.value,v=330*(f-100)/(f+100);
    answer.value=(v?'≈ ':'= ')+v.toFixed(1)+' m/s  '+(v?'≈ ':'= ')+(3.6*v).toFixed(1)+' km/h';
    freq.value=f+' MHz';
    c.clearRect(0,0,1480,370);scope(f);
    line(876,18,876,348,'#345760');
    line(913,231,1467,231,'#8eacb1',3);
    for(let i=0;i<12;i++)line(923+46*i,247,945+46*i,247,'#58737c',3);
    c.fillStyle='#9abec3';c.fillRect(950,176,12,54);
    line(926,226,986,226,paper,8);
    c.fillStyle='#42636f';c.beginPath();c.roundRect(912,103,75,84,12);c.fill();
    c.fillStyle=paper;c.fillRect(977,109,17,72);
    label('探头',952,73,paper);
    car();
    if(v){arrow(1442,71,1250,paper);label('v',1347,49,paper,40)}
    else label('静止',1345,70,paper);
    c.globalAlpha=step===2 ? .55 : 1;arrow(1008,127,1199,mint);label('发射',1101,101,mint);
    c.globalAlpha=step===1 ? .55 : 1;arrow(1200,171,1008,gold);label('回波',1101,218,gold);
    c.globalAlpha=1;
    const titles=['汽车接收后再反射','汽车是接收者','汽车是移动声源',v?'汽车靠近探头':'回波与发射波同频'];
    label(titles[step],1190,323,step===1?mint:step===2?gold:paper,42);
  }
  slider.oninput=draw;slider.onpointerup=()=>slider.blur();
  page.querySelector('button').onclick=e=>{e.currentTarget.blur();slider.value=110;draw()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;slider.value=110;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
