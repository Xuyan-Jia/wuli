import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindShell(deck){
  const page=document.getElementById('mw-7-2-12');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const input=page.querySelector('input'),out=page.querySelector('output');
  const gold='#ffcf83',ice='#8ff5e0',white='#fff9eb',axis='#8fb6c7';
  const tau=2*Math.PI,C=300,H=203,X=690,L=368,A=121;
  let step=0;
  function stroke(color,w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}
  function line(x,y,a,b,color,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);stroke(color,w);
  }
  function dot(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
    c.lineWidth=3;c.strokeStyle='#091f2b';c.stroke();
  }
  function label(s,x,y,color=white,size=37){
    c.font=size+'px KaTeX_Main,serif';c.textAlign='center';
    c.lineWidth=7;c.strokeStyle='#0b2430';c.strokeText(s,x,y);
    c.fillStyle=color;c.fillText(s,x,y);
  }
  // Orthographic projection of a tilted latitude-longitude mesh.
  function sphere(R){
    const g=c.createRadialGradient(C,H,0,C,H,R);
    g.addColorStop(0,'#18425422');g.addColorStop(.87,'#51cecc18');g.addColorStop(1,'#9efafa44');
    c.beginPath();c.arc(C,H,R,0,tau);c.fillStyle=g;c.fill();stroke(ice,2);
    function thread(fn){
      c.beginPath();
      for(let i=0;i<=120;i++){
        const [a,b]=fn(tau*i/120);
        const x=Math.cos(a)*Math.cos(b),y=Math.sin(a),z=Math.cos(a)*Math.sin(b);
        const h=y*Math.cos(.39)-z*Math.sin(.39);
        c.lineTo(C+R*(x*Math.cos(.43)-h*Math.sin(.43)),H+R*(x*Math.sin(.43)+h*Math.cos(.43)));
      }
      stroke('#87eadd68',1.35);
    }
    for(let i=0;i<14;i++)thread(a=>[a,i*Math.PI/14]);
    for(let j=-8;j<=8;j++)thread(b=>[j*Math.PI/18,b]);
    line(C,H,C+R,H,gold,4);dot(C,H,10,white);dot(C+R,H,10,gold);
    label('r',C+R/2,H-14,gold);
  }
  function draw(){
    const s=+input.value/10,flat=step===1;
    out.textContent='r = '+s.toFixed(1)+' λ　'+(flat?'r A(r) = a':step?'A(r) '+(1000%Math.round(s*10)===0?'= ':'≈ ')+(1/s).toFixed(2)+' a/λ':'A(r) = ?');
    input.setAttribute('aria-valuetext',out.textContent);
    c.clearRect(0,0,1600,410);
    sphere(62*s);
    label(flat?'ψ = r ξ':'ξ',621,61,ice,42);
    line(647,H,1506,H,axis);
    for(const d of [-1,1])line(1506,H,1490,H+d*8,axis);
    label('r',1524,H+10);
    for(let i=0;i<=8;i++){
      const x=X+i*L/4;
      line(x,65,x,346,'#86c0d139');
      line(x,H-6,x,H+6,axis);
      if(i%4===0)label(['λ','2λ','3λ'][i/4],x,388);
    }
    line(1100,29,1162,29,ice,5);label('瞬时值',1235,41,white,32);
    c.setLineDash([11,8]);line(1320,29,1380,29,gold,3);c.setLineDash([]);
    label('包络',1441,41,white,32);
    function amp(r){return flat?A:A/r}
    for(const sign of [-1,1,0]){
      c.beginPath();
      for(let x=X;x<=X+2*L;x++){
        const r=1+(x-X)/L;
        c.lineTo(x,H-amp(r)*(sign||Math.cos(tau*r)));
      }
      c.save();
      if(sign)c.setLineDash([10,9]);else{c.shadowBlur=15;c.shadowColor=ice}
      stroke(sign?gold:ice,sign?3:5);c.restore();
    }
    const x=X+(s-1)*L;
    line(x,65,x,346,gold+'ae',2);
    line(x,H,x,H-amp(s),gold,5);
    dot(x,H-amp(s),9,gold);dot(x,H-amp(s)*Math.cos(tau*s),6,white);
  }
  input.oninput=draw;
  input.onpointerup=()=>input.blur();
  page.querySelector('button').onclick=e=>{input.value=20;draw();e.currentTarget.blur()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.fonts.ready.then(draw);sync();
}