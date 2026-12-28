import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindTwins(deck){
  const page=document.getElementById('mw-7-2-07');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button');
  const input=page.querySelector('input'),out=page.querySelector('output');
  const gold='#ffd186',paper='#fff9ed',O=995,L=720,P=O+L/4,A=63;
  let step=0,frame=0;
  function line(x,y,a,b,color,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);
    c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function mark(x,y,r,color,ring=false){
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);
    if(!ring){c.fillStyle=color;c.fill()}
    c.strokeStyle=ring?color:'#071927';c.lineWidth=ring?5:3;c.stroke();
  }
  function label(text,x,y){
    c.font='36px KaTeX_Math,serif';c.textAlign='center';
    c.lineWidth=9;c.strokeStyle='#0c202f';c.strokeText(text,x,y);
    c.fillStyle=paper;c.fillText(text,x,y);
  }
  function draw(){
    const t=input.value/200;
    out.textContent='t = '+t.toFixed(3).replace(/0$/,'')+' T';
    input.setAttribute('aria-valuetext',out.textContent);
    c.clearRect(0,0,1600,440);
    for(const d of [1,-1]){
      const h=d===1?112:322,color=d===1?'#83f6dd':'#d8a6ff';
      const X=O+d*L*t,y=x=>h-A*Math.cos(2*Math.PI*((x-O)/L-d*t));
      for(let x=O-450;x<=O+450;x+=90){
        line(x,h-87,x,h+85,x===P||x===O?'#d4edf586':'#95c4d225');
        line(x,h-5,x,h+5,'#9ab7cd');
      }
      line(525,h,1495,h,'#a4bccb');
      for(const s of [-1,1])line(1495,h,1479,h+8*s,'#a4bccb');
      label('x',1516,h+11);
      for(let x=O-450;x<=O+450;x+=15){
        line(x,h,x,y(x),color+'3d',2);
      }
      c.beginPath();
      for(let x=530;x<=1460;x++)c.lineTo(x,y(x));
      c.save();c.lineWidth=5;c.strokeStyle=color;
      c.shadowColor=color;c.shadowBlur=18;c.stroke();c.restore();
      if(t>0){
        c.save();c.setLineDash([5,8]);line(O,h-A,X,h-A,gold,3);c.restore();
      }
      if(step===2&&d===-1){
        const trough=O+L*(0.5-t);
        c.save();c.setLineDash([5,7]);if(t>=0.25)line(P,h+A,trough,h+A,'#ffb29f',4);c.restore();
        mark(trough,h+A,18,'#ffb29f',true);
      }
      mark(P,y(P),11,paper);
      mark(X,h-A,19,gold,true);
      label('O',O-34,h+101);label('P',P+34,h+101);
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function restore(){stop();input.value=[0,50,50][step];draw()}
  play.onclick=()=>{
    play.blur();
    if(frame){stop();return}
    if(+input.value===100)input.value=0;
    const start=performance.now()-input.value*60;
    play.textContent='暂停';
    function tick(now){
      input.value=Math.max(0,Math.min(100,Math.floor((now-start)/60)));draw();
      if(+input.value===100)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  input.oninput=()=>{stop();draw()};
  input.onpointerup=()=>input.blur();
  reset.onclick=()=>{reset.blur();restore()};
  function sync(){
    if(deck.getCurrentSlide()!==page){stop();return}
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;restore();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  document.fonts.ready.then(draw);sync();
}