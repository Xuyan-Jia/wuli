import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindShift(deck){
  const page=document.getElementById('mw-7-6-08');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button'),[time,phase]=page.querySelectorAll('input');
  const [clock,angle]=page.querySelectorAll('output');
  const blue='#82dfff',red='#ff9987',gold='#ffda8d',paper='#fff8ec';
  const tau=2*Math.PI,X=x=>760+660*x;
  let step=0,frame=0;
  function label(s,x,y,color=paper){
    c.font='40px "Noto Sans CJK SC",sans-serif';c.textAlign='center';
    c.fillStyle=color;c.fillText(s,x,y);
  }
  function stroke(col,width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}
  function line(x,y,u,v,col,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);stroke(col,width);
  }
  function dot(x,y,col,r=10){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill();stroke('#111829',3);
  }
  function trace(fn,y,col,width=5){
    c.beginPath();
    for(let j=-330;j<=330;j++)c.lineTo(X(j/330),y-57*fn(j/330));
    c.shadowColor=col;c.shadowBlur=width>3?14:0;stroke(col,width);c.shadowBlur=0;
  }
  function draw(){
    const a=tau*time.value/200,phi=tau*phase.value/360;
    const left=x=>Math.cos(a-tau*(1+x)),right=x=>Math.cos(a-tau*(1-x)+phi);
    const space=x=>2*Math.cos(tau*x+phi/2),node=.25-phi/(2*tau);
    clock.value=Number(time.value)/200+' T';angle.value=phase.value+'°';
    c.clearRect(0,0,1520,420);
    const guide='#adccef73';
    for(const x of [-1,0,1]){
      line(X(x),67,X(x),360,guide);
      label(x===0?'0':x<0?'−ℓ/2':'ℓ/2',X(x),407);
    }
    if(step<2){
      const q=.2;
      label(step?'ℓ/2 + x':'左端发出 →',X(step?-.4:-.68),46,blue);
      label(step?'ℓ/2 − x':'← 右端发出',X(step?.6:.68),46,red);
      if(step){
        line(100,61,X(q),61,blue,4);line(X(q),61,1420,61,red,4);
        line(X(q),55,X(q),360,paper);label('x',X(q),407);
      }
      for(const [fn,y,col,origin] of [[left,134,blue,-1],[right,292,red,1]]){
        line(100,y,1420,y,guide);trace(fn,y,col);
        const x=step?q:origin;dot(X(x),y-57*fn(x),col);
      }
      return;
    }
    line(100,216,1420,216,guide);
    const ink=c.createLinearGradient(100,0,1420,0);
    ink.addColorStop(0,'#82dfff60');ink.addColorStop(.5,'#ebe0ff75');ink.addColorStop(1,'#ff998760');
    for(let j=0;j<=32;j++)trace(x=>space(x)*Math.cos(Math.PI*j/32),216,ink,1.6);
    trace(x=>left(x)+right(x),216,paper);
    for(let m=-2;m<=2;m++){
      const x=node+m/2;
      if(Math.abs(x)<=1)dot(X(x),216,step===3&&m===0?gold:paper,step===3&&m===0?15:7);
    }
    if(step===2){
      label('亮线为瞬时弦形，白点为波节',760,49);
    }else{
      const offset=phase.value/720;
      label('左移 '+(Number.isInteger(offset*10000)?offset:'≈ '+offset.toFixed(4))+' λ',408,49,gold);
      label('初始波节',X(.25),49);
      c.setLineDash([7,7]);line(X(.25),60,X(.25),360,paper);c.setLineDash([]);
      line(X(node),65,X(node),197,gold,3);
      line(X(node),65,X(.25),65,gold,4);
      if(phase.value>28){
        for(const dy of [-10,10])line(X(node),65,X(node)+16,65+dy,gold,4);
      }
      label('λ/4',X(.25),407);
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){stop();time.value=[15,15,0,50][step];phase.value=[90,90,0,180][step];draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-time.value*40;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.round(((now-start+8000)%8000)/40);
      draw();frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{stop();draw()};
  phase.oninput=draw;for(const el of [time,phase])el.onpointerup=()=>el.blur();
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
