import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import {solve,frames} from './lattice.js';

export function bindChain(deck){
  const slide=document.getElementById('mw-7-1-02');
  const canvas=slide.querySelector('canvas');
  const ctx=canvas.getContext('2d');
  const mode=slide.querySelector('#chain-mode'), time=slide.querySelector('#chain-clock');
  const play=slide.querySelector('#chain-play'), reset=slide.querySelector('#chain-reset');
  const history=solve(), x=j=>120+85*j, base=218, scale=151;
  const peak=j=>history.reduce((k,u,n)=>u[j]>history[k][j]?n:k,0);
  const stops=[peak(0),peak(5),peak(11)];
  let overview=true, linked=false, step=0, n=0, raf=0;
  scaleCanvas(ctx);
  function line(x0,y0,x1,y1,color,w=1){
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);
    ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
  }
  function disk(ctx,cx,cy,r,fill){
    ctx.beginPath();ctx.arc(cx,cy,r,0,2*Math.PI);ctx.fillStyle=fill;ctx.fill();
  }
  const beads=new Map();
  function bead(j,y){
    const type=j===0?0:j===5||j===11?1:2;
    if(!beads.has(type))beads.set(type,makeBead(j));
    ctx.drawImage(beads.get(type),x(j)-50,y-50,100,100);
  }
  function makeBead(j){
    const tile=document.createElement('canvas');
    tile.width=tile.height=200;
    const ctx=tile.getContext('2d');
    ctx.scale(2,2);
    const key=j===0||j===5||j===11;
    const r=key?28:21;
    ctx.translate(50,50);
    const g=ctx.createRadialGradient(-r*.37,-r*.46,1,0,0,r*1.05);
    const colors=j===0?['#ffdf90','#ff8c43','#d33c18','#862011','#ef6638']:
      ['#eafcf4','#75c5bd','#176c73','#043943','#438e8c'];
    [0,.22,.6,.87,1].forEach((v,k)=>g.addColorStop(v,colors[k]));
    ctx.shadowColor='#17283155';ctx.shadowBlur=15;ctx.shadowOffsetY=10;
    disk(ctx,0,0,r,g);
    ctx.shadowColor='transparent';
    ctx.beginPath();ctx.arc(0,0,r-3,.39,2.35);
    ctx.strokeStyle='#fff7c188';ctx.lineWidth=1.3;ctx.stroke();
    if(key){
      ctx.beginPath();ctx.arc(0,0,r+7,0,Math.PI*2);
      ctx.strokeStyle=j?'#146369':'#a93620';ctx.lineWidth=2;ctx.stroke();
    }
    return tile;
  }
  function draw(frame){
    n=frame;
    time.value=n;
    time.setAttribute('aria-valuetext',Math.round(n/frames*100)+'%');
    const y=j=>base-((linked||j===0)?history[n][j]*scale:0);
    ctx.clearRect(0,0,1600,371);
    for(let j=0;j<=17;j++){
      const key=j===0||j===5||j===11;
      line(x(j),28,x(j),287,key?'#809b97':'#c9d2c9',key?1.7:1);
      for(let k=0;k<=8;k++){
        const a=base+(2-k)*scale/6;
        const w=k%2?3:7;
        line(x(j)-w,a,x(j)+w,a,key?'#73938f':'#b3c6c1');
      }
    }
    ctx.setLineDash([4,9]);line(42,base,1580,base,'#8b9d98',2);ctx.setLineDash([]);
    if(linked){
      for(let j=0;j<=17;j++){
        line(x(j),y(j),x(j+1),y(j+1),'#103f49',6);
        line(x(j),y(j)-1,x(j+1),y(j+1)-1,'#73a8a2',2);
      }
    }
    for(let j=0;j<=17;j++)bead(j,y(j));
  }
  function stop(){
    cancelAnimationFrame(raf);raf=0;
    play.textContent=n===frames?'重播':'播放';
  }
  function show(on,frame){
    linked=on;
    mode.setAttribute('aria-pressed',String(on));
    mode.textContent=on?'有绳连接':'无绳连接';
    slide.dataset.linked=String(on);
    draw(frame);stop();
  }
  function restore(){overview=true;show(step>0,stops[step])}
  reset.onclick=restore;
  mode.onclick=()=>show(!linked,n);
  time.oninput=()=>{overview=false;draw(+time.value);stop()};
  play.onclick=()=>{
    if(raf){stop();return}
    if(overview||n===frames)draw(0);
    overview=false;
    const start=performance.now()-n*8;
    play.textContent='暂停';
    function tick(now){
      draw(Math.min(frames,Math.max(0,Math.round((now-start)/8))));
      if(n===frames)stop();
      else raf=requestAnimationFrame(tick);
    }
    raf=requestAnimationFrame(tick);
  };
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    restore();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
