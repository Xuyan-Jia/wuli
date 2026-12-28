import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindSnapshot(deck){
  const page=document.getElementById('mw-7-2-05');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const input=page.querySelector('input'),out=page.querySelector('output');
  const O=165,L=640,H=223,A=109,tau=2*Math.PI;
  const gold='#ffd18a',mint='#96f6e4',white='#fff9ec',axis='#9dbac9';
  let step=0;
  function line(x,y,a,b,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function label(s,x,y,color=white){
    c.fillStyle=color;c.font='39px KaTeX_Main,serif';c.textAlign='center';
    c.lineWidth=8;c.strokeStyle='#09232f';c.strokeText(s,x,y);c.fillText(s,x,y);
  }
  function dot(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
    if(r>6){c.strokeStyle='#081d29';c.lineWidth=4;c.stroke()}
  }
  const y=x=>H-A*Math.cos(tau*(x-O)/L);
  function draw(){
    const n=+input.value,P=O+n*L/32,Q=P+(step===2?L:L/2);
    const gap=['?','λ/2','λ'][step];
    out.textContent='Δx = '+gap;
    input.setAttribute('aria-valuetext','P 的位置为 '+n+'/32 波长');
    c.clearRect(0,0,1600,420);
    for(const s of [-1,1]){
      line(O,H+s*A,1460,H+s*A,'#6296a450');
      label(s===1?'−A':'A',O-51,H+s*A+12);
      line(1500,H,1483,H+s*8,axis);
      line(O,67,O+s*8,83,axis);
    }
    line(O,67,O,359,axis);line(O,H,1500,H,axis);
    label('y',124,66);label('x',1510,H+38);if(n>2)label('0',O,401);
    for(let i=0;i<=128;i++){
      const x=O+i*L/64;
      line(x,H,x,y(x),i%2?'#69cbbe54':'#79dbd78c',2);
      if(i%8===0)line(x,H-7,x,H+7,axis);
    }
    c.beginPath();
    for(let x=O;x<=O+2*L;x++)c.lineTo(x,y(x));
    c.save();c.shadowColor=mint;c.shadowBlur=17;c.lineWidth=5;
    c.strokeStyle=mint;c.stroke();c.restore();
    for(let x=O;x<=O+2*L;x+=20)dot(x,y(x),4,white);
    line(P,43,Q,43,gold,3);
    for(const [name,x] of [['P',P],['Q',Q]]){
      line(x,32,x,55,gold,4);
      c.setLineDash([6,8]);line(x,55,x,354,gold+'ac');c.setLineDash([]);
      const v=Math.sin(tau*(x-O)/L),b=y(x);
      if(step&&Math.abs(v)>0.001){
        const end=b-Math.sign(v)*15-64*v;
        const head=Math.min(15,48*Math.abs(v));
        line(x,b,x,end,gold,6);
        for(const d of [-1,1])line(x,end,x+head*0.7*d,end+Math.sign(v)*head,gold,5);
      }
      dot(x,b,13,gold);
      label(name,x,401,gold);
    }
    label('Δx',(P+Q)/2,36,gold);
  }
  input.oninput=draw;
  input.onpointerup=()=>input.blur();
  page.querySelector('button').onclick=e=>{input.value=8;draw();e.currentTarget.blur()};
  function sync(event){
    if(deck.getCurrentSlide()!==page)return;
    if(event?.type==='slidechanged')input.value=8;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.fonts.ready.then(draw);sync();
}