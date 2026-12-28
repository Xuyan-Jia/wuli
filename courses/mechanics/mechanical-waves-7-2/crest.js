import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindCrest(deck){
  const page=document.getElementById('mw-7-2-06');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button');
  const input=page.querySelector('input'),out=page.querySelector('output');
  const gold='#ffd287',red='#ff9e90',mint='#8cfae6',white='#fff9ed';
  const O=150,L=640,P=O+L/4,H=227,A=108,tau=2*Math.PI;
  let step=0,frame=0;
  function stroke(color,width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  function line(x,y,a,b,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);stroke(color,width);
  }
  function circle(x,y,r,color,ring=false){
    c.beginPath();c.arc(x,y,r,0,tau);
    if(ring)stroke(color,5);
    else{c.fillStyle=color;c.fill()}
  }
  function label(s,x,y,color=white){
    c.fillStyle=color;c.font='37px KaTeX_Main,serif';c.textAlign='center';
    c.fillText(s,x,y);
  }
  function draw(){
    const t=input.value/200,X=P+L*t;
    out.textContent='Δt = '+t.toFixed(3).replace(/0$/,'')+' T';
    input.setAttribute('aria-valuetext',out.textContent);
    const y=(x,s)=>H-A*Math.sin(tau*((x-O)/L-s));
    c.clearRect(0,0,1600,410);
    for(let i=0;i<=16;i++){
      const x=O+i*L/8;
      line(x,92,x,353,'#7cb8c42d');
      line(x,H-6,x,H+6,'#adc7cf');
    }
    line(O,354,O,73,'#9abecb');line(O,H,1502,H,'#9abecb');
    for(const s of [-1,1]){
      line(O,73,O+8*s,90,white);
      line(1502,H,1486,H+8*s,white);
    }
    label('y',112,87);label('x',1514,H+46);
    label('0',O,397);label('λ',O+L,397);label('2λ',O+2*L,397);
    line(P,92,P,357,red+'ca',3);label('P',P,397,red);
    function wave(s,color,w){
      c.beginPath();
      for(let x=O;x<=O+2*L;x++)c.lineTo(x,y(x,s));
      stroke(color,w);
    }
    c.save();c.setLineDash([13,12]);wave(0,'#a4bed0',3);
    line(1250,43,1310,43,'#a4bed0',3);c.restore();
    label('初始波形',1415,55,'#c4dbe7');
    c.save();c.shadowBlur=16;c.shadowColor=mint;wave(t,mint,5);c.restore();
    for(let x=O;x<=O+2*L;x+=20)circle(x,y(x,t),4,white);
    for(let i=0;i<8*t;i++)circle(P+i*L/8,H-A,6,gold);
    if(t>0){
      line(P,42,X,42,gold,3);line(P,30,P,54,gold,3);
      if(X-P>20)for(const d of [-1,1])line(X,42,X-16,42+d*8,gold,4);
      line(X,50,X,H-A-24,gold+'9e');
      label('Δx = '+t.toFixed(3).replace(/0$/,'')+' λ',X+149,54,gold);
    }
    circle(P,y(P,t),15,'#071b28');circle(P,y(P,t),12,red);
    circle(X,H-A,21,gold,true);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function restore(){stop();input.value=[0,50,200][step];draw()}
  play.onclick=()=>{
    play.blur();
    if(frame){stop();return}
    if(+input.value===200)input.value=0;
    const start=performance.now()-input.value*40;
    play.textContent='暂停';
    function tick(now){
      input.value=Math.max(0,Math.min(200,Math.floor((now-start)/40)));draw();
      if(+input.value===200)stop();else frame=requestAnimationFrame(tick);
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