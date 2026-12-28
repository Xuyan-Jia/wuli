import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindTrace(deck){
  const page=document.getElementById('mw-7-2-04');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),out=page.querySelector('output');
  const gold='#ffd187',mint='#90f5e0',paper='#fff9ee',axis='#a4bfcb';
  const tau=Math.PI*2,O=152,B=893,L=552,P=O+L/4,H=160,A=94;
  let frame=0,step=0;
  function line(x,y,a,b,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function label(s,x,y,color=paper){
    c.fillStyle=color;c.font='36px KaTeX_Main,serif';c.textAlign='center';
    c.fillText(s,x,y);
  }
  function dot(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
    if(r>8){c.strokeStyle='#091c25';c.lineWidth=4;c.stroke()}
  }
  function draw(){
    const t=slider.value/100,pen=B+t*L/2;
    const y=x=>H-A*Math.cos(tau*(t-(x-O)/L));
    const record=s=>H-A*Math.sin(tau*s);
    out.textContent='t = '+t.toFixed(2)+' T';
    slider.setAttribute('aria-valuetext',out.textContent);
    c.clearRect(0,0,1600,340);
    for(const left of [O,B]){
      for(let i=0;i<=16;i++)line(left+i*L/16,36,left+i*L/16,280,'#81c4ce36',1.5);
      for(let i=-2;i<=2;i++)line(left,H+i*A/2,left+L,H+i*A/2,'#81c4ce52',1.5);
      line(left,280,left,18,axis);line(left,H,left+L+38,H,axis);
      for(const d of [-1,1]){
        line(left,18,left+7*d,31,axis);
        line(left+L+38,H,left+L+24,H+7*d,axis);
      }
      label('y',left-29,30);label('A',left-34,H-A+11);label('−A',left-39,H+A+11);
      label(left===O?'x':'t',left+L+45,H+44);
      label('0',left,322);
      label(left===O?'λ':'2T',left+L,322);
    }
    label('T',B+L/2,322);label('λ/4',P,322,gold);
    label('P',P,30,gold);
    line(P,37,P,280,gold,2);
    line(pen,37,pen,280,gold,2);
    function curve(start,end,fn,color){
      c.beginPath();
      for(let x=start;x<end;x++)c.lineTo(x,fn(x));
      c.lineTo(end,fn(end));c.save();c.strokeStyle=color;
      c.shadowColor=color;c.shadowBlur=15;c.lineWidth=5;c.stroke();c.restore();
    }
    curve(O,O+L,y,mint);
    for(let i=0;i<=32;i++)dot(O+i*L/32,y(O+i*L/32),4,paper);
    curve(B,pen,x=>record((x-B)*2/L),gold);
    dot(P,y(P),13,gold);dot(pen,record(t),13,gold);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='播放';
  }
  function restore(){stop();slider.value=[0,25,200][step];draw()}
  play.onclick=()=>{
    play.blur();
    if(frame){stop();return}
    if(+slider.value===200)slider.value=0;
    const start=performance.now()-slider.value*50;
    play.textContent='暂停';
    function tick(now){
      slider.value=Math.min(200,Math.floor((now-start)/50));draw();
      if(+slider.value===200)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();draw()};
  slider.onpointerup=()=>slider.blur();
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