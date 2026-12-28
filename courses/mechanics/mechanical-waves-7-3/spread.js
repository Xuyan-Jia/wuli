import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindSpread(deck){
  const page=document.querySelector('#mw-7-3-07');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const slider=page.querySelector('input'),reset=page.querySelector('button');
  const readings=page.querySelectorAll('.sp-read output');
  const gold='#ffd281',front='#84f6e9bb',back='#6fdedc40',ref='#fff6e3';
  const tau=2*Math.PI;
  function stroke(color,width=1.6){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  function line(x,y,u,v,color,width){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);stroke(color,width)}
  function oval(x,y,r,h,color,width){
    c.beginPath();c.ellipse(x,y,r,h,0,0,tau);stroke(color,width);
  }
  function outline(fn){
    c.shadowColor='#ffa940';c.shadowBlur=14;fn(gold,3.3);c.shadowBlur=0;
  }
  function reference(fn){
    c.setLineDash([7,6]);fn(ref,2.3);c.setLineDash([]);
  }
  function plane(q){
    const x=124+104*q;
    const face=(a,color,width)=>{
      c.beginPath();c.moveTo(a-49,40);c.lineTo(a+49,73);c.lineTo(a+49,275);c.lineTo(a-49,242);c.closePath();stroke(color,width);
    };
    for(let j=0;j<=10;j++){
      const y=40+20.2*j;
      line(79,y,x-49,y,back);line(177,y+33,x+49,y+33,front,1.2);
    }
    for(let j=0;j<=12;j++){
      const dx=98*j/12,dy=33*j/12;
      line(x-49+dx,40+dy,x-49+dx,242+dy,front);
      line(x-49,40+202*j/12,x+49,73+202*j/12,front);
    }
    reference((color,w)=>face(228,color,w));outline((color,w)=>face(x,color,w));
  }
  function cylinder(q){
    const shell=(r,color,w)=>{
      for(const y of [63,252])oval(800,y,r,.32*r,color,w);
      for(const x of [800-r,800+r])line(x,63,x,252,color,w);
    };
    const r=48*q;
    for(let j=1;j<16;j++)oval(800,63+j*189/16,r,.32*r,'#8bfff570',1.3);
    for(let j=0;j<36;j++){
      const a=j*tau/36,x=800+r*Math.cos(a),y=63+.32*r*Math.sin(a);
      line(x,y,x,y+189,j<18?front:back,1.3);
    }
    reference((color,w)=>shell(48,color,w));outline((color,w)=>shell(r,color,w));
  }
  function sphere(q){
    const r=48*q;
    // Orthographic latitude and longitude curves on a tilted sphere.
    function curve(fn){
      let prev;
      for(let i=0;i<=96;i++){
        const [x,y,z]=fn(i*tau/96);
        const v=.94*y-Math.sqrt(1-.94**2)*z,depth=Math.sqrt(1-.94**2)*y+.94*z;
        const p=[1300+r*x,157.5+r*v];
        if(prev)line(...prev,...p,depth>0?front:back,1.45);
        prev=p;
      }
    }
    for(let j=1;j<18;j++){
      const a=j*Math.PI/18;
      curve(t=>[Math.sin(a)*Math.cos(t),Math.cos(a),Math.sin(a)*Math.sin(t)]);
      const b=j*Math.PI/17;
      curve(t=>[Math.cos(b)*Math.cos(t),Math.sin(t),Math.sin(b)*Math.cos(t)]);
    }
    reference((color,w)=>oval(1300,157.5,48,48,color,w));
    outline((color,w)=>oval(1300,157.5,r,r,color,w));
  }
  function draw(){
    const q=+slider.value/10,step=+page.dataset.step;
    c.clearRect(0,0,1600,315);
    plane(q);cylinder(q);sphere(q);
    page.querySelector('.sp-tools output').textContent='r₂ / r₁ = '+q.toFixed(1);
    for(let d=0;d<3;d++){
      const ratio=q**(d*[0,1,-1,-.5][step]);
      const value=Number(ratio.toFixed(3));
      readings[d].textContent=['P̄₂ / P̄₁','S₂ / S₁','I₂ / I₁','A₂ / A₁'][step]+(Math.abs(value-ratio)<1e-9?' = ':' ≈ ')+value;
    }
  }
  function sample(){slider.value=20;draw()}
  slider.oninput=draw;slider.onpointerup=()=>slider.blur();
  reset.onclick=()=>{reset.blur();sample()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
