import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindProof(deck){
  const page=document.getElementById('mw-7-4-05');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,...focus]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),out=page.querySelector('output');
  const pi=Math.PI,i=32*pi/180,s=Math.sin(i),k=Math.cos(i);
  const L=610,R=L*s,A=[350,430],C=[A[0]+L,A[1]];
  const ice='#89efea',sun='#ffd18a',white='#fff6df';
  const shift=([x,y],dx,dy)=>[x+dx,y+dy];
  const B=shift(C,-s*R,-k*R);
  // Project C onto the circle's tangent construction, using only AC and R.
  const x=R*R/L,D=shift(A,x,-Math.sqrt(R*R-x*x));
  let step=0,mode=2,frame=0;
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
    arc(p,68,a,b,col);
    const m=(a+b)/2;
    label(t,shift(p,110*Math.cos(m),110*Math.sin(m)),col);
  }
  function right(p,sign,col){
    const a=shift(p,sign*22*k,22*s),b=shift(p,-sign*22*s,22*k),q=shift(a,-sign*22*s,22*k);
    line(a,q,col);line(b,q,col);
  }
  function fill(p,col){
    c.beginPath();c.moveTo(...A);c.lineTo(...p);c.lineTo(...C);c.closePath();c.fillStyle=col;c.fill();
  }
  function draw(){
    const t=slider.value/100,inc=step!==3||mode!==1,ref=step>=2&&mode!==0;
    out.textContent='t = '+t.toFixed(2)+' Δt';
    if(!frame)play.textContent=t===1?'重演':'播放';
    c.clearRect(0,0,1030,540);
    if(step===3){
      if(inc)fill(B,mode===2?'#59dfef28':'#59dfef45');
      if(ref)fill(D,mode===2?'#ffb34729':'#ffb34746');
    }
    if(step===1||step===2){
      // A point a fraction f along AC starts emitting at f Δt.
      for(let j=0;j<8;j++){
        const f=j/8;if(f>t)break;
        const center=shift(A,L*f,0);
        arc(center,R*(t-f),pi,2*pi,j?'#f7d7a077':sun,j?2:3.5);
        dot(center,sun,4);
      }
      if(step===1&&t<1){
        const edge=shift(A,L*t,0),tip=shift(B,s*R*t,k*R*t);
        line(edge,tip,ice,5);dot(tip,white);dot(edge,sun,7);
      }
    }
    line([12,430],[1016,430],white,4);
    for(let j=20;j<=1016;j+=21)line([j,434],[j-12,446],'#abcdd780',2);
    c.setLineDash([11,9]);line(A,[350,68],white,2);c.setLineDash([]);
    label('法线',[350,36],white,29);
    if(inc){
      arrow(shift(A,-s*420,-k*420),A,ice,.37);
      line(A,B,step===1?'#89efea99':ice,4);
      c.setLineDash(step<2?[10,8]:[]);line(B,C,ice,3);c.setLineDash([]);
      if(step===0)arrow(shift(B,s*115,k*115),shift(B,s*184,k*184),ice);
      if(step===1)line(B,shift(B,t*R*s,t*R*k),ice,5);
      if(step>=2)arrow(B,C,ice);
      right(B,-1,ice);
      angle(A,-pi/2-i,-pi/2,'i',ice);angle(A,-i,0,'i',ice);
      dot(B,ice);label('B',shift(B,9,-32),ice);
    }
    if(ref){
      line(C,D,sun,5);arrow(A,D,sun,.63);right(D,1,sun);
      angle(A,-pi/2,-pi/2+i,'i′',sun);angle(C,pi,pi+i,'i′',sun);
      dot(D,sun);label('D',shift(D,6,-34),sun);
    }
    dot(A,white);dot(C,white);label('A',shift(A,0,48));label('C',shift(C,0,48));
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function select(n){
    mode=n;focus.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));draw();
  }
  focus.forEach((btn,j)=>btn.onclick=()=>{btn.blur();select(j)});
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
    slider.value=step?100:0;select(2);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
