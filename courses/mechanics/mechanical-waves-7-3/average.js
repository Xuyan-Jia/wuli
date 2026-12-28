import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindAverage(deck){
  const page=document.getElementById('mw-7-3-03');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),out=page.querySelector('output');
  const ink='#fff9ef',mint='#91f7e2',gold='#ffd184';
  const kinetic=t=>Math.sin(2*Math.PI*t)**2;
  const base=257,unit=87,width=592;
  const Y=e=>base-unit*e;
  function label(s,x,y,size=32,align='center',color=ink){
    c.fillStyle=color;c.textAlign=align;c.font=size+'px KaTeX_Main,serif';c.fillText(s,x,y);
  }
  function line(x,y,u,v,color,weight=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=weight;c.stroke();
  }
  function chart(left,wave,t){
    const total=q=>wave?2*kinetic(q):1;
    const right=left+width,average=wave&&+page.dataset.step>=2;
    const x=left+t*width,y=Y(total(t));
    const rounded=total(t).toFixed(2);
    label((wave?'ΔE':'E')+(Math.abs(+rounded-total(t))<1e-9?' = ':' ≈ ')+rounded+' E₀',right,49,38,'right',gold);
    for(let i=0;i<=2;i++){
      label(['0','E₀','2E₀'][i],left-17,Y(i)+10,32,'right');
      line(left,Y(i),right,Y(i),'#446675',1.5);
    }
    for(let i=0;i<=4;i++){
      const u=left+width*i/4;
      line(u,Y(2),u,base+7,'#446675',1.5);
      label(['0','T/4','T/2','3T/4','T'][i],u,303);
    }
    // Boundaries are cumulative. Band thickness is the component energy.
    function path(f,back=false){
      for(let j=0;j<=width;j++){
        const k=back?width-j:j;c.lineTo(left+k,Y(f(k/width)));
      }
    }
    function band(a,b,bright,dim){
      const g=c.createLinearGradient(0,base,0,Y(2));
      g.addColorStop(0,dim);g.addColorStop(average?1:0.82,bright);
      c.beginPath();path(a);path(b,true);c.closePath();c.fillStyle=g;c.fill();
    }
    band(()=>0,kinetic,mint,'#197e80');
    band(kinetic,total,gold,'#ab6530');
    c.beginPath();path(kinetic);c.strokeStyle=mint;c.lineWidth=3;c.stroke();
    if(average){
      c.save();c.beginPath();path(total);path(()=>1,true);c.closePath();c.clip();
      for(let j=-200;j<width;j+=15)line(left+j,base,left+j+180,base-180,'#fff9ee86',2);
      c.restore();
      c.setLineDash([10,7]);line(left,Y(1),right,Y(1),'#061924',6);
      line(left,Y(1),right,Y(1),ink,3);c.setLineDash([]);
    }
    c.beginPath();path(total);c.strokeStyle=ink;c.lineWidth=4;c.stroke();
    line(x,Y(2)-7,x,base+3,'#072330',5);line(x,Y(2)-7,x,base+3,ink,2);
    c.beginPath();c.arc(x,y,8,0,Math.PI*2);c.fillStyle=ink;c.fill();c.strokeStyle='#06212d';c.lineWidth=3;c.stroke();
  }
  function draw(){
    const t=+slider.value/1000;
    out.textContent='t = '+t.toFixed(3)+' T';
    c.clearRect(0,0,1600,320);chart(170,false,t);chart(917,true,t);
  }
  let frame=0;
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function sample(){stop();slider.value=[0,250,375,625][+page.dataset.step];draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-8*(+slider.value%1000);
    play.textContent='暂停';
    function tick(now){
      slider.value=Math.max(0,(now-start)/8);draw();
      if(+slider.value===1000)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();draw()};
  slider.onpointerup=()=>slider.blur();
  reset.onclick=()=>{reset.blur();sample()};
  function sync(){
    if(deck.getCurrentSlide()!==page){stop();return}
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;sample();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.fonts.ready.then(draw);
}
