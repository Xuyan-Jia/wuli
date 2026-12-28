import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindFlux(deck){
  const page=document.getElementById('mw-7-3-05');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const area=page.querySelector('input'),reset=page.querySelector('button');
  const gold='#ffd589',sea='#9deedf',x0=238,x1=554,y=230;
  function line(x,y,u,v,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function label(str,x,y,color,italic=true){
    c.font='43px '+(italic?'KaTeX_Math':'KaTeX_Main')+',serif';
    c.fillStyle=color;c.textAlign='center';c.fillText(str,x,y);
  }
  function draw(){
    const S=+area.value/10,I=2,r=85*Math.sqrt(S),rx=.32*r;
    page.querySelector('output').textContent='S = '+S.toFixed(1)+' m²';
    page.querySelector('.flux-power').textContent=(I*S).toFixed(1)+' W';
    page.querySelector('.flux-intensity').textContent=I.toFixed(1)+' W/m²';
    c.clearRect(0,0,790,475);
    // Fixed parallel propagation lines. Only the sampled cross section varies.
    const beam=c.createLinearGradient(0,0,790,0);
    beam.addColorStop(0,'#55e9f000');beam.addColorStop(.19,'#80f6eb');beam.addColorStop(.8,'#80f6eb');beam.addColorStop(1,'#55e9f000');
    for(let j=-46;j<=46;j++){
      c.globalAlpha=(1-(j/47)**4)*(j%5===0?.56:.18);
      line(0,y+4*j,790,y+4*j,beam,1.5);
    }
    c.globalAlpha=1;
    line(32,108,165,108,sea,3);line(146,97,165,108,sea,3);line(146,119,165,108,sea,3);
    label('u',95,91,sea);
    function face(x,fill,edge,width){
      c.beginPath();c.ellipse(x,y,rx,r,0,0,2*Math.PI);
      c.fillStyle=fill;c.fill();c.strokeStyle=edge;c.lineWidth=width;c.stroke();
    }
    face(x0,'#ffd17d20','#ffda92bb',2);
    const body=c.createLinearGradient(0,y-r,0,y+r);
    ['#ffe09ed9','#ffc15452','#c8861a30','#ffa4366b','#ffe09ec9'].forEach((color,i)=>body.addColorStop(i/4,color));
    c.beginPath();c.ellipse(x0,y,rx,r,0,-Math.PI/2,Math.PI/2,true);
    c.ellipse(x1,y,rx,r,0,Math.PI/2,3*Math.PI/2,true);
    c.closePath();c.fillStyle=body;c.fill();
    for(let j=-r+3;j<r;j+=5){
      const dx=rx*Math.sqrt(1-(j/r)**2);
      line(x0+dx,y+j,x1+dx,y+j,'#ffe7a75c',1);
    }
    for(const h of [y-r,y+r])line(x0,h,x1,h,gold,2);
    const disk=c.createLinearGradient(x1-rx,0,x1+rx,0);
    disk.addColorStop(0,'#754519ef');disk.addColorStop(.6,'#fdb947c9');disk.addColorStop(1,'#fff5bee0');
    c.shadowBlur=25;c.shadowColor='#ffad3e';face(x1,disk,'#fff4bc',4);c.shadowBlur=0;
    line(x1,y,666,y-54,'#fff6dd',2);
    label('S',692,y-44,gold);
    c.setLineDash([5,7]);
    for(const x of [x0,x1])line(x,y+r+6,x,445,'#ffe0a4af');
    c.setLineDash([]);
    for(const x of [x0,x1]){
      line(x,426,x,454,gold);line(x,440,x===x0?333:459,440,gold);
    }
    label('u',366,454,gold);label('d',396,454,gold,false);label('t',418,454,gold);
  }
  function sample(){area.value=page.dataset.step==='3'?20:10;draw()}
  area.oninput=draw;area.onpointerup=()=>area.blur();
  reset.onclick=()=>{reset.blur();area.value=10;draw()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;
    sample();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.fonts.ready.then(draw);
}
