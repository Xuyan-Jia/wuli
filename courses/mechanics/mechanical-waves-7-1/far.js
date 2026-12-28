import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindFar(deck){
  const slide=document.getElementById('mw-7-1-06');
  const ctx=slide.querySelector('canvas').getContext('2d');
  const slider=slide.querySelector('#far-range'),mode=slide.querySelector('#far-mode');
  const label=slide.querySelector('.far-source');
  const angle=slide.querySelector('output'),spread=96;
  const gold='#ffd18b',white='#fff8df';
  scaleCanvas(ctx);ctx.translate(800,205);
  let step=0,plane=false;
  function stroke(path,color,w){
    ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke(path);
  }
  function line(points,color,w){
    const p=new Path2D();
    for(const [x,y] of points)p.lineTo(x,y);
    stroke(p,color,w);
  }
  function face(x,R){
    const p=new Path2D();
    if(plane){p.moveTo(x,-206);p.lineTo(x,206)}
    else p.arc(-R,0,R+x,0,2*Math.PI);
    stroke(p,'#42d2cb12',53);
    stroke(p,'#48d5cd20',23);
    stroke(p,'#78e8db54',9);
    stroke(p,'#a8fff0',3);
  }
  function draw(){
    const t=+slider.value/1000;
    // Compare phase-aligned snapshots. Each successive radius differs by one wavelength.
    const R=560*32**t;
    const degrees=plane?0:2*Math.atan(spread/R)*180/Math.PI;
    angle.textContent=degrees.toFixed(2)+'°';
    slide.dataset.plane=String(plane);
    slide.dataset.distant=String(t>=.8);
    mode.setAttribute('aria-pressed',String(plane));
    slider.disabled=plane;
    slider.setAttribute('aria-valuetext',Math.round(R/140*10)/10+' 倍波长');
    ctx.clearRect(-800,-205,1600,410);
    ctx.fillStyle='#103c48';ctx.fillRect(-800,-205,1600,410);
    for(let x=-980;x<=1120;x+=140)if(plane||R+x>0){
      ctx.globalAlpha=plane?1:Math.min(1,(R+x)/65);
      face(x,R);
    }
    ctx.globalAlpha=1;
    for(const h of [-spread,-spread/2,0,spread/2,spread]){
      const a=plane?0:Math.atan(h/R);
      ctx.save();ctx.translate(0,h);ctx.rotate(a);
      const start=plane?-900:-Math.hypot(R,h);
      line([[start,0],[900,0]],'#062332',6);
      line([[start,0],[900,0]],gold,2.8);
      for(const x of [-195,202,525]){
        const u=x/Math.cos(a);
        if(u<start+45)continue;
        const p=new Path2D();p.moveTo(u,0);p.lineTo(u-25,10);p.lineTo(u-19,0);p.lineTo(u-25,-10);
        ctx.fillStyle=gold;ctx.fill(p);
      }
      ctx.restore();
    }
    ctx.fillStyle='#02111f72';
    for(const x of [-800,350])ctx.fillRect(x,-205,450,410);
    for(const y of [-205,177])ctx.fillRect(-350,y,700,28);
    for(const i of [-1,1])for(const j of [-1,1])
      line([[i*312,j*177],[i*350,j*177],[i*350,j*139]],white,5);
    label.style.visibility=!plane&&R<724?'visible':'hidden';
    label.style.left=(800-R)+'px';
    if(!plane&&R<900){
      const g=ctx.createRadialGradient(-R,0,2,-R,0,92);
      g.addColorStop(0,'#fffdeb');g.addColorStop(.14,'#ffcc77');
      g.addColorStop(.16,'#ffb43f96');g.addColorStop(1,'#ffc47400');
      ctx.fillStyle=g;ctx.fillRect(-R-92,-92,184,184);
    }
  }
  function reset(){
    plane=step===2;slider.value=step===0?0:1000;draw();
  }
  slider.oninput=draw;
  mode.onclick=e=>{plane=!plane;draw();if(e.detail)mode.blur()};
  slide.querySelector('#far-reset').onclick=reset;
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;reset();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
