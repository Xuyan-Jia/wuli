import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindPhase(deck){
  const page=document.getElementById('mw-7-2-03');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const input=page.querySelector('input'),output=page.querySelector('output');
  const gold='#ffd18a',mint='#91f9e2',white='#fff7e5',grid='#6294a4';
  const cx=235,cy=160,R=113,O=480,L=928,tau=2*Math.PI;
  function stroke(color,width){
    c.lineWidth=width;c.strokeStyle=color;c.stroke();
  }
  function line(x,y,X,Y,color=grid,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);stroke(color,width);
  }
  function dot(x,y){
    c.beginPath();c.arc(x,y,11,0,tau);c.fillStyle=gold;c.fill();stroke('#071923',3);
  }
  function draw(){
    const n=Number(input.value),angle=tau*n/8,X=O+n*L/8;
    const x=cx+R*Math.sin(angle),y=cy-R*Math.cos(angle);
    const part=['0','λ/8','λ/4','3λ/8','λ/2','5λ/8','3λ/4','7λ/8','λ'][n];
    const delta=['0','−π/4','−π/2','−3π/4','−π','−5π/4','−3π/2','−7π/4','−2π'][n];
    output.textContent='x = '+part+'　 Δφ = '+delta;
    input.setAttribute('aria-valuetext',output.textContent);
    c.clearRect(0,0,1600,360);
    for(let i=0;i<64;i++){
      const a=i*tau/64,b=R+(i%8?10:23);
      line(cx+R*Math.sin(a),cy-R*Math.cos(a),cx+b*Math.sin(a),cy-b*Math.cos(a),i%8?grid:white,i%8?2:3);
    }
    line(cx,cy-R,cx,cy+R);line(cx-R,cy,cx+R,cy);
    c.beginPath();c.arc(cx,cy,R,0,tau);stroke(mint,3);
    c.beginPath();c.arc(cx,cy,R,-tau/4,angle-tau/4);stroke(gold,7);
    line(cx,cy,x,y,gold,5);
    c.textAlign='center';c.font='38px KaTeX_Main,serif';c.fillStyle=white;
    for(let i=0;i<=8;i++){
      const u=O+i*L/8;
      line(u,cy-134,u,cy+134,'#56869766');
      line(u,cy-7,u,cy+7,white);
      if(i%2===0)c.fillText(['0','λ/4','λ/2','3λ/4','λ'][i/2],u,342);
    }
    line(425,cy,1510,cy);
    for(const s of [-1,1])line(1510,cy,1494,cy+s*8,white,3);
    c.font='42px KaTeX_Math,serif';c.fillText('x',1512,cy+47);
    c.font='34px KaTeX_Main,serif';c.fillText('0',cx-25,30);
    c.fillText('−π',cx,342);
    // Only the bright boundary is the instantaneous displacement.
    for(let j=24;j>=0;j--){
      c.beginPath();
      for(let u=430;u<=1484;u+=2){
        const v=Math.cos(tau*(u-O)/L);
        c.lineTo(u,cy-(R-j*3.7)*v);
      }
      stroke(j?'rgba(105,227,216,'+(.34-j*.011)+')':mint,j?1.4:5);
    }
    line(X,cy-137,X,cy+137,gold,2);
    c.setLineDash([9,8]);line(x,y,X,y,gold,3);c.setLineDash([]);
    dot(x,y);dot(X,y);
  }
  input.oninput=draw;
  input.onpointerup=()=>input.blur();
  page.querySelector('button').onclick=e=>{input.value=2;draw();e.currentTarget.blur()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.fonts.ready.then(draw);sync();
}