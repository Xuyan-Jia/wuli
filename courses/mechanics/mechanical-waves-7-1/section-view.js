import {prepareArt} from '../../../shared/components/prepare-art.js';
import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
// Orthographic projection of two equal-radius surfaces, cut at z = 0.
export function bindSectionView(deck){
  const slide=document.getElementById('mw-7-1-07');
  const ctx=slide.querySelector('canvas').getContext('2d');
  const density=scaleCanvas(ctx);
  const range=slide.querySelector('#cv-angle'),toggle=slide.querySelector('#cv-surface');
  const tau=2*Math.PI,R=166,H=135,amber='#ffd28c';
  let step=0,visible=false;
  function paint(ctx,visible,step,angle,cylinder){
    function stroke(p,c,w){
      ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke(p);
    }
    function line(a,b,c,w){
      const p=new Path2D();p.moveTo(...a);p.lineTo(...b);stroke(p,c,w);
    }
    function arrow([x,y],[a,b]){
      const length=Math.hypot(a-x,b-y);
      if(length<26)return;
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(b-y,a-x));
      line([0,0],[length,0],'#072333',6);
      line([0,0],[length,0],'#fff9dd',3.5);
      const p=new Path2D();p.moveTo(length,0);p.lineTo(length-20,-8);p.lineTo(length-20,8);
      ctx.fillStyle='#fff9dd';ctx.fill(p);ctx.restore();
    }
    const s=Math.sin(angle),c=Math.cos(angle);
    const project=(x,y,z)=>[x,y*c-z*s];
    ctx.save();ctx.translate(cylinder?1245:506,225);
    const halo=ctx.createRadialGradient(0,0,0,0,0,255);
    halo.addColorStop(0,'#298e9b38');halo.addColorStop(.67,'#2c9a9f1f');halo.addColorStop(1,'#2c9a9f00');
    ctx.fillStyle=halo;ctx.fillRect(-260,-225,520,450);
    if(!visible){
      // Identical reference marks on both circles, independent of the hidden surface.
      for(let k=0;k<72;k++){
        const a=tau*k/72;
        const radial=r=>[r*Math.cos(a),r*c*Math.sin(a)];
        if(angle===0)line(radial(180),radial(k%6?187:201),k%6?'#69999b':'#abe0d9',k%6?1.6:3);
      }
    }
    if(visible){
      const wire=[new Path2D(),new Path2D()];
      // Classify each segment by the sign of its normal's depth component.
      function trace(fn,n){
        let last,side;
        for(let i=0;i<=n;i++){
          const [x,y,z]=fn(i/n),pt=project(x,y,z);
          if(last){
            const p=wire[Number(y*s+(cylinder?0:z*c)>=0)];
            if(p!==side)p.moveTo(...last);
            p.lineTo(...pt);side=p;
          }
          last=pt;
        }
      }
      for(let j=-10;j<=10;j++){
        const phi=j*Math.PI/22;
        const r=cylinder?R:R*Math.cos(phi),z=cylinder?H*j/10:R*Math.sin(phi);
        trace(u=>[r*Math.cos(tau*u),r*Math.sin(tau*u),z],80);
      }
      for(let i=0;i<40;i++){
        const a=i*tau/40;
        trace(u=>{
          const phi=(u-.5)*Math.PI,r=cylinder?R:R*Math.cos(phi);
          return [r*Math.cos(a),r*Math.sin(a),cylinder?(2*u-1)*H:R*Math.sin(phi)];
        },cylinder?1:40);
      }
      stroke(wire[0],'#65cdd558',1.3);
      stroke(wire[1],'#85e8debc',1.65);
      const rim=new Path2D();
      if(cylinder){
        for(const side of [-1,1]){
          rim.moveTo(R,side*H*s);
          rim.ellipse(0,side*H*s,R,R*c,0,0,tau);
          line([side*R,-H*s],[side*R,H*s],'#b8fff4',2.5);
        }
      }else rim.arc(0,0,R,0,tau);
      stroke(rim,'#b8fff4',2.5);
    }
    const ring=new Path2D();
    ring.ellipse(0,0,R,R*c,0,0,tau);
    ctx.fillStyle='#ffc3630f';ctx.fill(ring);
    stroke(ring,'#ff9b3f33',12);
    stroke(ring,amber,5);
    if(visible&&step===2){
      if(cylinder){
        if(s<.25){
          for(let j=1;j<8;j++)if(j!==4){
            const a=j*tau/8;
            arrow([0,0],project(R*Math.cos(a),R*Math.sin(a),0));
          }
        }
        for(const z of [-90,90])for(const side of [-1,1])
          arrow(project(0,0,z),project(side*R,0,z));
        line(project(0,0,-H-42),project(0,0,H+42),'#ff8855',10);
        line(project(0,0,-H-42),project(0,0,H+42),'#fff1b9',4);
      }else{
        for(let i=0;i<6;i++)arrow([0,0],[R*Math.cos(tau*(i+.5)/6),R*Math.sin(tau*(i+.5)/6)]);
      }
      if(!cylinder||s<.05){
        ctx.beginPath();ctx.arc(0,0,11,0,tau);ctx.fillStyle='#fff1b9';ctx.fill();
        ctx.lineWidth=4;ctx.strokeStyle='#ff8855';ctx.stroke();
      }
    }
    ctx.restore();
  }
  // Prepare only the two preset projections. Never change the slider or
  // the active step while drawing a background layer. Keep manual angles live.
  const degrees=[0,62,90],views=new Map();
  if(density<2)prepareArt(function*(){
    for(const index of [1,2]){
      const layer=document.createElement('canvas');
      layer.width=ctx.canvas.width;layer.height=ctx.canvas.height;
      const pen=layer.getContext('2d');
      pen.scale(layer.width/1600,layer.height/450);
      for(const cylinder of [false,true]){
        paint(pen,true,index,degrees[index]*Math.PI/180,cylinder);
        yield;
      }
      views.set(index,layer);
    }
  });
  function draw(){
    slide.dataset.view=visible?(step===2?2:1):0;
    slide.dataset.axial=String(+range.value===0);
    toggle.setAttribute('aria-pressed',String(visible));
    range.setAttribute('aria-valuetext',range.value+'°');
    ctx.clearRect(0,0,1600,450);
    if(visible && +range.value===degrees[step] && views.has(step)){
      ctx.drawImage(views.get(step),0,0,1600,450);
    }else{
      for(const cylinder of [false,true])paint(ctx,visible,step,+range.value*Math.PI/180,cylinder);
    }
  }
  function reset(){visible=step!==0;range.value=degrees[step];draw()}
  range.oninput=()=>{visible=true;draw()};
  toggle.onclick=e=>{visible=!visible;draw();if(e.detail)toggle.blur()};
  slide.querySelector('#cv-reset').onclick=e=>{reset();if(e.detail)e.currentTarget.blur()};
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;reset();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
