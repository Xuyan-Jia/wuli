import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindStrings(deck){
  const slide=document.getElementById('mw-7-1-10');
  const el=id=>slide.querySelector('#sr-'+id);
  const play=el('play'),time=el('time'),freq=el('frequency'),force=el('force');
  const canvas=slide.querySelector('canvas'),ctx=canvas.getContext('2d');
  scaleCanvas(ctx);
  let step=0,hz=10,tension=4,frame=0;
  const left=80,scale=130,density=.010;
  function line(x,y,a,b,color,w=2){
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);
    ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
  }
  function dot(x,y,r,c){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();
  }
  function string(base,nu,F,t,color){
    const speed=Math.sqrt(F/density), front=left+scale*t*speed;
    const height=x=>base-62*Math.sin(2*Math.PI*nu*Math.max(0,t-(x-left)/(scale*speed)));
    line(left,base,1162,base,'#54707a',2);
    const wire=new Path2D();
    wire.moveTo(left,height(left));
    for(let x=left+1;x<front;x++)wire.lineTo(x,height(x));
    wire.lineTo(front,base);
    line(front,base,1162,base,color+'6b',4);
    ctx.save();
    ctx.strokeStyle=color;ctx.shadowBlur=28;ctx.shadowColor=color+'aa';
    ctx.lineWidth=8;ctx.stroke(wire);ctx.shadowBlur=0;
    ctx.lineWidth=2.3;ctx.strokeStyle='#fcfff2';ctx.stroke(wire);
    ctx.restore();
    // Each small bead marks a material point with fixed horizontal coordinate.
    for(let i=1;i<=32;i++){
      const x=left+i*scale/4;
      if(x<=front){
        dot(x,height(x),4.5,color);dot(x,height(x)-1,2.4,'#fffde9');
      }else dot(x,base,3.5,color+'90');
    }
    line(left,base-72,left,base+72,color+'88',4);
    dot(left,height(left),14,color);dot(left,height(left),7,'#102532');
    line(front,base-79,front,base+79,'#f3faff70');
    dot(front,base,16,'#fffdef');dot(front,base,10,'#092333');dot(front,base,4,color);
  }
  function draw(ms){
    time.value=ms;
    const seconds=ms/1000;
    slide.querySelector('output').textContent='t = '+seconds.toFixed(3)+' s';
    ctx.clearRect(0,0,1200,420);
    ctx.font='42px KaTeX_Main, serif';ctx.textAlign='center';
    for(let i=0;i<=8;i++){
      const x=left+i*scale;
      line(x,47,x,399,i%2?'#d3f1f510':'#d3f1f528');
      line(x,46,x,56,'#99bcc6');
      if(i%2===0){ctx.fillStyle='#d1e9ee';ctx.fillText(i===8?'8 m':i,x,35)}
    }
    string(141,5,4,seconds,'#85efe1');
    string(322,hz,tension,seconds,'#ffbf69');
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+time.value===200?'重播':'慢放';
  }
  function update(){
    freq.textContent=hz+' Hz';force.textContent=tension+' N';
    force.disabled=step>=2;
    slide.dataset.result=step>=2&&hz===5?4:Number(hz===10)+2*Number(tension===16);
    draw(+time.value);stop();
  }
  function reset(){
    hz=step===0||step===3?10:5;tension=step===0?4:16;
    time.value=200;update();
  }
  freq.onclick=()=>{hz=hz===5?10:5;update()};
  force.onclick=()=>{tension=tension===4?16:4;update()};
  el('reset').onclick=reset;
  time.oninput=()=>{stop();draw(+time.value)};
  time.onpointerup=()=>time.blur();
  play.onclick=()=>{
    if(frame){stop();return}
    if(+time.value===200)draw(0);
    const start=performance.now()-25*Number(time.value);
    play.textContent='暂停';
    function tick(now){
      const ms=Math.min(200,Math.max(0,Math.round((now-start)/25)));
      draw(ms);
      if(ms<200)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  };
  slide.addEventListener('click',e=>{if(e.detail&&e.target.matches('button'))e.target.blur()});
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;reset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
