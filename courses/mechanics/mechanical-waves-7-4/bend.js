import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindBend(deck){
  const page=document.getElementById('mw-7-4-06');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,...choices]=page.querySelectorAll('button');
  const [out,reading]=page.querySelectorAll('output'),slider=page.querySelector('input');
  const pi=Math.PI,i=32*pi/180,s=Math.sin(i),k=Math.cos(i);
  const L=500,travel=L*s,A=[380,282],B=[880,282];
  const ice='#89efea',violet='#d2bcff',white='#fff6df';
  const shift=([x,y],dx,dy)=>[x+dx,y+dy];
  const C=shift(B,-s*travel,-k*travel);
  let step=0,ratio=.65,frame=0;
  function line(a,b,col,w=3){
    c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function arrow(a,b,col,f=.65){
    line(a,b,col,4);
    const dx=b[0]-a[0],dy=b[1]-a[1];
    c.save();c.translate(a[0]+dx*f,a[1]+dy*f);c.rotate(Math.atan2(dy,dx));
    c.beginPath();c.moveTo(14,0);c.lineTo(-14,-10);c.lineTo(-14,10);c.closePath();c.fillStyle=col;c.fill();c.restore();
  }
  function label(t,p,col=white,size=39){
    c.font=(t==='法线'?'':'italic ')+size+'px KaTeX_Main,"Noto Sans CJK SC",serif';
    c.textAlign='center';c.textBaseline='middle';c.strokeStyle='#0d2739';c.lineWidth=7;c.strokeText(t,...p);
    c.fillStyle=col;c.fillText(t,...p);
  }
  function dot(p,col,r=6){
    c.beginPath();c.arc(...p,r,0,2*pi);c.fillStyle=col;c.fill();
  }
  function arc(p,r,a,b,col,w=3){
    c.beginPath();c.arc(...p,r,a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function angle(p,a,b,t,col){
    arc(p,62,a,b,col);
    const m=(a+b)/2;
    label(t,shift(p,100*Math.cos(m),100*Math.sin(m)),col);
  }
  function corner(p,cos,sin,col){
    const a=shift(p,-19*cos,19*sin),b=shift(p,19*sin,19*cos);
    const q=shift(a,19*sin,19*cos);
    line(a,q,col);line(b,q,col);
  }
  function fill(p,col){
    c.beginPath();c.moveTo(...A);c.lineTo(...p);c.lineTo(...B);c.closePath();c.fillStyle=col;c.fill();
  }
  function draw(){
    const t=slider.value/100,R=travel*ratio;
    // In right triangle ADB, the projection of AD onto AB is AD² / AB.
    const x=R*R/L,y=Math.sqrt(R*R-x*x),D=shift(A,x,y);
    const r=Math.atan2(x,y);
    reading.textContent='i = 32°　 r = '+(r*180/pi).toFixed(1)+'°';
    out.textContent='t = '+t.toFixed(2)+' Δt';
    if(!frame)play.textContent=t===1?'重演':'播放';
    c.clearRect(0,0,1010,565);
    const water=c.createLinearGradient(0,282,0,565);
    water.addColorStop(0,'#383656');water.addColorStop(1,'#171f3a');
    c.fillStyle=water;c.fillRect(0,282,1010,283);
    if(step>=2){fill(C,'#65efeb22');fill(D,'#cfbaff32')}
    if(step===1||step===2){
      for(let j=0;j<8;j++){
        const f=j/8;if(f>t)break;
        const center=shift(A,L*f,0);
        arc(center,R*(t-f),0,pi,j?'#dfccff83':violet,j?2.2:3.5);
        dot(center,violet,4);
      }
    }
    line([0,282],[1010,282],white,3);
    c.setLineDash([10,9]);line([380,52],[380,554],'#e1effb',2);c.setLineDash([]);
    label('法线',[380,26],white,27);
    arrow(shift(A,-s*302,-k*302),A,ice,.35);
    line(A,C,step===1?'#89efea99':ice,4);
    c.setLineDash(step<2?[10,8]:[]);line(C,B,ice,3);c.setLineDash([]);
    if(step===0)arrow(shift(C,s*80,k*80),shift(C,s*144,k*144),ice);
    if(step===1){
      const edge=shift(A,t*L,0),tip=shift(C,s*travel*t,k*travel*t);
      line(C,tip,ice,5);line(edge,tip,ice,5);dot(edge,white,6);
      const bottom=shift(A,0,R*t);
      line(A,bottom,violet,5);dot(bottom,violet,6);
    }
    if(step>=2){
      arrow(C,B,ice);
      line(B,D,violet,5);arrow(A,D,violet,.76);
      corner(D,-Math.cos(r),-Math.sin(r),violet);
      angle(A,pi/2-r,pi/2,'r',violet);
      angle(B,pi-r,pi,'r',violet);
      dot(D,violet);label('D',shift(D,31,8),violet);
    }
    corner(C,k,s,ice);
    angle(A,-pi/2-i,-pi/2,'i',ice);angle(A,-i,0,'i',ice);
    dot(A,white);dot(B,white);dot(C,ice);
    label('A',shift(A,-29,27));label('B',shift(B,30,-24));label('C',shift(C,12,-29),ice);
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function select(n){
    ratio=[.65,1,1.25][n];
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));draw();
  }
  choices.forEach((btn,j)=>btn.onclick=()=>{btn.blur();select(j)});
  play.onclick=()=>{
    play.blur();if(frame){stop();draw();return}
    const start=performance.now()-50*(Number(slider.value)%100);
    play.textContent='暂停';
    function tick(now){
      slider.value=Math.max(0,(now-start)/50);
      if(+slider.value===100)stop();else frame=requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();draw()};slider.onpointerup=()=>slider.blur();
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;
    slider.value=step?100:0;select(0);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
