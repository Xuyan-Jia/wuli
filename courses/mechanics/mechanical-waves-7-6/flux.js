import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindFlux(deck){
  const page=document.getElementById('mw-7-6-06');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button'),time=page.querySelector('input');
  const clock=page.querySelector('output'),tau=2*Math.PI;
  const blue='#71e3ff',gold='#ffc36e',paper='#fff8ec';
  const X=i=>240+3*i,base=402;
  let step=0,frame=0;
  function label(s,x,y,color,size=40){
    c.font=size+'px "Noto Sans CJK SC",sans-serif';
    c.fillStyle=color;c.textAlign='center';c.fillText(s,x,y);
  }
  function stroke(color,width){
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function line(x,y,a,b,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);stroke(color,width);
  }
  function arrow(x,dir){
    c.save();c.translate(x,220);c.scale(dir,1);
    line(-70,0,70,0,paper,5);
    c.beginPath();c.moveTo(46,-14);c.lineTo(70,0);c.lineTo(46,14);
    stroke(paper,5);c.restore();
  }
  // kx runs from -π/2 to 3π/2. Both densities use 2μA²ω² as the unit.
  const shape=Array.from({length:401},(_,i)=>Math.sin(tau*i/400));
  function band(bottom,top,color){
    c.beginPath();
    top.forEach((v,i)=>c.lineTo(X(i),base-142*v));
    for(let i=400;i>=0;i--)c.lineTo(X(i),base-142*bottom[i]);
    c.closePath();
    const grad=c.createLinearGradient(0,base,0,base-142);
    grad.addColorStop(0,color+'48');grad.addColorStop(1,color);
    c.fillStyle=grad;c.fill();
    c.beginPath();
    top.forEach((v,i)=>c.lineTo(X(i),base-142*v));stroke(color,4);
  }
  function draw(){
    const n=Number(time.value),a=tau*n/400,u=Math.cos(a),v=Math.sin(a);
    const potential=shape.map(s=>(1-s*s)*u*u);
    const total=shape.map((s,i)=>potential[i]+s*s*v*v);
    clock.value=(n%50===0?['0','T/8','T/4','3T/8','T/2','5T/8','3T/4','7T/8','T'][n/50]:(n/400).toFixed(4)+' T');
    page.dataset.phase=n%100===0?(n%200===0?0:2):(n%200<100?1:3);
    c.clearRect(0,0,1520,420);
    label('弦形',103,137,paper);
    label(n%100?'能流方向':'能流为零',104,234,paper);
    label('势能密度',104,321,gold);
    label('动能密度',104,382,blue);
    line(240,122,1440,122,'#b1cde399');
    line(240,base,1440,base,'#b1cde399');
    for(let j=0;j<=4;j++){
      const x=X(j*100);
      label(j%2?'波腹':'波节',x,43,paper);
      c.setLineDash([6,7]);line(x,54,x,base,'#adcced65');c.setLineDash([]);
      // -F y_x y_t has alternating sign between successive extrema.
      if(j<4 && n%100)arrow(x+150,Math.sign(u*v)*(j%2?-1:1));
    }
    if(n%200!==100)band(shape.map(()=>0),potential,gold);
    if(n%200!==0)band(potential,total,blue);
    c.beginPath();
    shape.forEach((s,i)=>c.lineTo(X(i),122-55*s*u));
    c.shadowBlur=18;c.shadowColor=paper;stroke(paper,5);c.shadowBlur=0;
    for(let i=0;i<=400;i+=100){
      c.beginPath();c.arc(X(i),122-55*shape[i]*u,9,0,tau);
      c.fillStyle=paper;c.fill();
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){stop();time.value=[0,50,100,150][step];draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-time.value*20;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.round(((now-start+8000)%8000)/20);
      draw();frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{stop();draw()};
  for(const el of [time])el.onpointerup=()=>el.blur();
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
