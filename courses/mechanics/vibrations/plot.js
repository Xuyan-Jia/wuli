// Each axis is an independent oscillator. Time is measured in horizontal periods.
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
const modes=[...document.querySelectorAll('.modes button')];
const play=document.querySelector('#play'), slider=document.querySelector('input');
const initial=Number(document.body.dataset.mode);
const patterns=[
  [1,1,0,Math.PI/3,'横、纵同频，相位相差 60°。一个周期后笔尖回到起点。'],
  [42,1.018,0.028,0.28,'纵向频率比横向高 1.8%，振幅随时间指数衰减。'],
  [1,2,0,0,'纵向频率是横向的两倍。横向振动一次，纵向振动两次。']
];
let mode,frame,progress,start;
function draw(p){
  progress=p;
  slider.value=Math.round(p*1000);
  const [cycles,ratio,damping,phase]=patterns[mode];
  const n=cycles*320;
  ctx.clearRect(0,0,1600,1360);
  ctx.globalCompositeOperation='lighter';
  const gradient=ctx.createLinearGradient(250,300,1300,1050);
  gradient.addColorStop(0,'#ffa45b');
  gradient.addColorStop(.42,'#ffd99a');
  gradient.addColorStop(.58,'#88e8d4');
  gradient.addColorStop(1,'#40acfc');
  ctx.strokeStyle=gradient;
  ctx.lineJoin='round';
  let x,y;
  ctx.beginPath();
  for(let i=0;i<=Math.ceil(n*p);i++){
    const t=Math.min(i/n,p)*cycles, angle=t*2*Math.PI;
    const a=Math.exp(-damping*t);
    x=800+724*a*Math.sin(angle);
    y=680-608*a*Math.sin(ratio*angle+phase);
    ctx.lineTo(x,y);
  }
  for(const [w,alpha] of [[26,.026],[9,.07],[2.3,.86]]){
    ctx.globalAlpha=alpha;
    ctx.lineWidth=mode===1?w:w*2;
    ctx.stroke();
  }
  ctx.globalAlpha=1;
  const glow=ctx.createRadialGradient(x,y,0,x,y,46);
  glow.addColorStop(0,'#ffe5a7');glow.addColorStop(1,'#ffc37000');
  ctx.fillStyle=glow;ctx.fillRect(x-46,y-46,92,92);
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill();
}
function stop(){
  cancelAnimationFrame(frame);frame=0;
  play.textContent=progress===1?'重绘':progress===0?'绘制':'继续';
}
function select(i){
  mode=i;
  modes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  document.querySelector('#caption').textContent=patterns[i][4];
  draw(1);stop();
}
function advance(now){
  draw(Math.min(1,Math.max(0,(now-start)/(mode===1?24000:6000))));
  if(progress===1)stop();else frame=requestAnimationFrame(advance);
}
play.onclick=()=>{
  if(frame)return stop();
  if(progress===1)draw(0);
  start=performance.now()-progress*(mode===1?24000:6000);
  play.textContent='暂停';
  frame=requestAnimationFrame(advance);
};
slider.oninput=()=>{draw(+slider.value/1000);stop()};
modes.forEach((b,i)=>b.onclick=()=>select(i));
document.querySelector('#reset').onclick=()=>select(initial);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
select(initial);
