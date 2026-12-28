import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindReference(deck){
  const page=document.getElementById('mw-7-2-08');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const input=page.querySelector('input'),out=page.querySelector('output');
  const gold='#ffd18c',mint='#91f7e2',paper='#fff9ec',grid='#85b8ce';
  const X=1000,L=800,O=X-L/4,H=210,A=104,C=264,R=118,tau=2*Math.PI;
  let step=0;
  function stroke(color,w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}
  function line(x,y,a,b,color,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);stroke(color,w);
  }
  function label(s,x,y,color=paper,size=36){
    c.font=size+'px KaTeX_Main,serif';c.fillStyle=color;c.textAlign='center';
    c.fillText(s,x,y);
  }
  function dot(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();stroke('#08202d',3);
  }
  function draw(){
    const n=Number(input.value),j=Math.abs(n),P=X+n*L/16,a=tau*n/16;
    const dx=['0','λ/16','λ/8','3λ/16','λ/4','5λ/16','3λ/8','7λ/16','λ/2'][j];
    const phi=['0','π/8','π/4','3π/8','π/2','5π/8','3π/4','7π/8','π'][j];
    out.textContent='Δx = '+(n<0?'−':'')+dx;
    input.setAttribute('aria-valuetext',out.textContent);
    c.clearRect(0,0,1600,400);
    label('Δφ = '+(n>0?'−':n<0?'+':'')+phi,C,388,gold,40);
    for(let i=0;i<64;i++){
      const z=i*tau/64,r=i%4?R+9:R+20;
      line(C+R*Math.sin(z),H-R*Math.cos(z),C+r*Math.sin(z),H-r*Math.cos(z),i%4?grid:paper,i%4?1:3);
    }
    for(let r=R;r>=40;r-=13){
      c.beginPath();c.arc(C,H,r,0,tau);stroke('#82d7dd38',2);
      c.beginPath();c.arc(C,H,r,-tau/4,a-tau/4,a<0);stroke(r===R?gold:'#ffce8277',r===R?6:3);
    }
    label('0',C,57);label('−',C+169,H+12);label('+',C-169,H+12);
    line(C,H,C,H-R,mint,3);
    const px=C+R*Math.sin(a),py=H-R*Math.cos(a);
    line(C,H,px,py,gold,5);dot(px,py,10,gold);
    const y=x=>H-A*Math.sin(tau*(x-X)/L);
    for(let x=X-L/2;x<=X+L/2;x+=50){
      line(x,H-125,x,H+125,'#7eb5c22d');line(x,H-6,x,H+6,grid);
    }
    line(523,H,1496,H,grid);
    for(const d of [-1,1])line(1496,H,1479,H+d*8,paper);
    label('x',1520,H+11);label('O',O,384);label('x₀',X,384,mint);
    line(O,85,O,344,grid);line(X,81,X,344,mint,3);
    label('x₀ = λ/4',X,52,mint);
    c.beginPath();
    for(let x=530;x<=1470;x++)c.lineTo(x,y(x));
    c.save();c.shadowColor=mint;c.shadowBlur=16;stroke(mint,5);c.restore();
    for(let x=550;x<=1450;x+=25)dot(x,y(x),5,paper);
    dot(X,H,16,mint);
    line(P,82,P,344,gold,3);
    if(n){
      line(X,73,P,73,gold,3);
      for(const d of [-1,1])line(P,73,P-Math.sign(n)*15,73+d*8,gold,3);
    }
    dot(P,y(P),n?14:9,gold);
  }
  input.oninput=draw;
  input.onpointerup=()=>input.blur();
  function reset(){input.value=step===2?-4:4;draw()}
  page.querySelector('button').onclick=e=>{reset();e.currentTarget.blur()};
  function sync(event){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;
    if(step===2||event?.type==='slidechanged')reset();else draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.fonts.ready.then(draw);sync();
}