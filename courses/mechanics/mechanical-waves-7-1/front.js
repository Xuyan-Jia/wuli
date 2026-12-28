import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
// Orthographic view. The observation plane through S is parallel to the screen.
export function bindFront(deck){
  const slide=document.getElementById('mw-7-1-05');
  const ctx=slide.querySelector('canvas').getContext('2d');
  scaleCanvas(ctx);ctx.translate(358,358);
  const slice=slide.querySelector('#fr-slice'), time=slide.querySelector('input');
  const play=slide.querySelector('#fr-play');
  const tau=2*Math.PI, ice='#9ef3ec',gold='#ffd18b';
  const pos=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
  let flat=true,step=0,n=0,raf=0;
  // Precompute front and back halves of tilted parallels and meridians.
  const mesh=[[],[]];
  function trace(point){
    let last,side;
    const pair=mesh.map(lines=>{const path=new Path2D();lines.push(path);return path});
    for(let k=0;k<=96;k++){
      const [x,y,z]=point(k*tau/96);
      const v=.8*y-.6*z;
      const p=pair[Number(.6*y+.8*z>=0)];
      const a=.8*x+.6*v,b=-.6*x+.8*v;
      if(last){
        if(p!==side)p.moveTo(...last);
        p.lineTo(a,b);
        side=p;
      }
      last=[a,b];
    }
  }
  for(let i=0;i<16;i++){
    const a=i*Math.PI/16;
    trace(t=>[Math.cos(t)*Math.cos(a),Math.sin(t),Math.cos(t)*Math.sin(a)]);
  }
  for(let i=-10;i<=10;i++){
    const a=i*Math.PI/22;
    trace(t=>[Math.cos(a)*Math.cos(t),Math.sin(a),Math.cos(a)*Math.sin(t)]);
  }
  function line(points,color,w=2){
    ctx.beginPath();for(const p of points)ctx.lineTo(...p);
    ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
  }
  function disk(r,fill){
    ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.fillStyle=fill;ctx.fill();
  }
  // The projection and the orientation are fixed. Render each wireframe
  // once, then move the wavefronts by scaling those two transparent layers.
  const layers=new Map();
  function wireframe(focus,c){
    if(layers.has(c))return layers.get(c);
    const layer=document.createElement('canvas');
    const radius=ctx.canvas.width/2;
    layer.width=layer.height=2*radius;
    const ink=layer.getContext('2d');
    ink.translate(radius,radius);
    ink.scale(radius-2,radius-2);
    for(let i=0;i<2;i++){
      ink.strokeStyle=c+(i?(focus?'86':'58'):'20');
      ink.lineWidth=(focus?1.45:1)/235;
      for(const curve of mesh[i])ink.stroke(curve);
    }
    layers.set(c,layer);
    return layer;
  }
  if(slide.closest('.instant-navigation')){
    const idle=window.requestIdleCallback?.bind(window) || (task=>setTimeout(task,0));
    idle(()=>wireframe(false,ice));
    idle(()=>wireframe(true,gold));
  }
  function shell(r,focus){
    const c=focus?gold:ice;
    const g=ctx.createRadialGradient(0,0,0,0,0,r);
    g.addColorStop(0,c+'00');g.addColorStop(.82,c+'08');g.addColorStop(.97,c+'24');g.addColorStop(1,c+'48');
    disk(r,g);
    if(!flat){
      const size=r*ctx.canvas.width/(ctx.canvas.width-4);
      ctx.drawImage(wireframe(focus,c),-size,-size,size*2,size*2);
    }
    ctx.strokeStyle=c+'22';ctx.lineWidth=10;ctx.stroke();
    ctx.strokeStyle=c;ctx.lineWidth=focus?4:2.3;ctx.stroke();
  }
  function marker(id,r,a,dx,dy){
    const [x,y]=pos(r,a),label=slide.querySelector('.fr-'+id);
    label.style.left=358+x+dx+'px';label.style.top=358+y+dy+'px';
    ctx.save();ctx.translate(x,y);
    disk(15,'#062130');disk(11,gold);disk(6,'#fffbea');ctx.restore();
  }
  function draw(value){
    n=value;time.value=n;
    ctx.clearRect(-358,-358,716,716);
    const R=275+50*n/1000;
    if(step===0){
      for(let r=25;r<=275;r+=25){
        ctx.setLineDash([2,8]);ctx.beginPath();ctx.arc(0,0,r,0,tau);
        ctx.lineWidth=1.7;ctx.strokeStyle='#82c9cacc';ctx.stroke();
      }
      ctx.setLineDash([]);
      for(const a of [-tau/8,0,tau/6])line([[0,0],pos(a===tau/6?225:175,a)],'#94d6d6',2);
      if(!flat)shell(R,false);
      marker('c',225,tau/6,34,20);
    }else{
      for(let i=0;i<4;i++){
        const r=R-100*i;
        if(r>0){
          ctx.globalAlpha=Math.min(1,r/35);
          shell(r,step===1?i===1:i===0);
          ctx.globalAlpha=1;
        }
      }
    }
    if(step<2){
      marker('a',175,-tau/8,28,-33);
      marker('b',175,0,39,-3);
    }
    if(step===3){
      for(let i=0;i<8;i++){
        ctx.save();ctx.rotate(i*tau/8);
        line([[0,0],[R,0]],'#061725',7);
        line([[0,0],[R,0]],'#fff4cd',3);
        line([[R-22,-11],[R,0],[R-22,11]],'#fff4cd',4);
        ctx.restore();
      }
      const x=R-100;
      line([[x,-60],[x,60]],ice,3);
      line([[x+22,0],[x+22,-22],[x,-22]],gold,3);
    }
    const light=ctx.createRadialGradient(0,0,8,0,0,55);
    light.addColorStop(0,'#ffb754bb');light.addColorStop(1,'#ffa45100');disk(55,light);
    marker('source',0,0,-44,-18);
  }
  function stop(){
    cancelAnimationFrame(raf);raf=0;play.textContent=n===1000?'重播':'播放';
  }
  function show(isFlat,value){
    flat=isFlat;
    slide.querySelector('.fr-edge').textContent=flat?'金色圆周':'金色球面';
    slice.textContent=flat?'过球心截面':'球面视图';
    slice.setAttribute('aria-pressed',String(flat));
    slice.setAttribute('aria-label',flat?'切换到球面视图':'切换到过球心截面');
    draw(value);stop();
  }
  function reset(){show(step===0||step===3,0)}
  slice.onclick=()=>show(!flat,n);
  slide.querySelector('#fr-reset').onclick=reset;
  time.oninput=()=>show(flat,+time.value);
  play.onclick=()=>{
    if(raf){stop();return}
    if(n===1000)draw(0);
    const start=performance.now()-n*5;
    play.textContent='暂停';
    function tick(now){
      draw(Math.max(0,Math.min(1000,Math.round((now-start)/5))));
      if(n===1000)stop();else raf=requestAnimationFrame(tick);
    }
    raf=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;reset();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  sync();
}
