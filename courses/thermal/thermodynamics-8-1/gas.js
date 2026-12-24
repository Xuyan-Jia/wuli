// A fixed ensemble of ideal point particles in a circular cross section.
// Each specular reflection preserves speed and angular momentum. Chord
// coordinates let the slider replay identical trajectories in either direction.
export function bindGas(deck){
 const page=document.querySelector('#th-8-1-02');
 const dial=page.querySelector('#gas-hand'),readout=page.querySelector('#g-reading');
 const canvas=page.querySelector('canvas'),ctx=canvas.getContext('2d');
 const run=page.querySelector('#gas-run'),range=page.querySelector('input');
 const temperatures=[...page.querySelectorAll('[data-temp]')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const printing=new URLSearchParams(location.search).has('wuli-pdf');
 let seed=8102;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const particles=Array.from({length:72},()=>{
  const r=325*Math.sqrt(rand()),phi=2*Math.PI*rand();
  const b=r*Math.sin(phi),h=Math.sqrt(325**2-b*b);
  return {angle:2*Math.PI*rand(),b,h,u:r*Math.cos(phi),turn:2*Math.atan2(-h,b),
   speed:155*Math.sqrt(-2*Math.log(1-rand()))};
 });
 let T=300,t=0,frame=0,last=0;
 function paint(){
  ctx.clearRect(0,0,680,680);
  for(const {angle,b,h,u,turn,speed} of particles){
   const v=speed*Math.sqrt(T/300),s=u+h+t*v;
   const n=Math.floor(s/(2*h)),x=s-2*h*n-h;
   ctx.save();ctx.translate(340,340);ctx.rotate(angle+n*turn);
   const age=(x+h)/v;
   if(n>0&&age<.17){
    ctx.strokeStyle='rgba(255,188,88,'+(1-age/.17)+')';ctx.lineWidth=5;
    ctx.beginPath();ctx.arc(-h,b,10+age*100,0,2*Math.PI);ctx.stroke();
   }
   const tail=Math.max(-h,x-v*.095);
   const g=ctx.createLinearGradient(tail,b,x,b);
   g.addColorStop(0,'#74e3ed00');g.addColorStop(1,'#91f0fa');
   ctx.strokeStyle=g;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(tail,b);ctx.lineTo(x,b);ctx.stroke();
   ctx.fillStyle='#e4ffff';ctx.beginPath();ctx.arc(x,b,6,0,2*Math.PI);ctx.fill();
   ctx.restore();
  }
  range.value=String(Math.round(t*100));
 }
 function setState(temp){
  T=temp;
  const pressure=100*T/300;
  dial.setAttribute('transform','rotate('+((pressure-100)*1.2)+' 221 214)');
  readout.textContent=pressure+' kPa';
  temperatures.forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.temp===T)));
  paint();
 }
 function stop(){cancelAnimationFrame(frame);frame=0;run.textContent=t>=12?'重放':'播放'}
 function animate(now){
  t=Math.min(12,t+(now-last)/1000);last=now;paint();
  if(t>=12)stop();else frame=requestAnimationFrame(animate);
 }
 function start(){
  if(printing||frame)return;
  if(t>=12)t=0;
  last=performance.now();run.textContent='暂停';frame=requestAnimationFrame(animate);
 }
 for(const button of temperatures)button.onclick=()=>{t=0;setState(+button.dataset.temp);button.blur()};
 run.onclick=()=>{if(frame)stop();else start();run.blur()};
 range.oninput=()=>{t=Number(range.value)/100;stop();paint()};
 range.onchange=()=>range.blur();
 page.querySelector('#gas-rewind').onclick=e=>{t=0;stop();setState(300);e.currentTarget.blur()};
 function sync(){
  stop();if(deck.getCurrentSlide()!==page)return;
  const step=page.querySelectorAll('.g-steps .visible').length;
  page.dataset.view=String(step);t=step>=2?1.6:0;setState(step?450:300);
  if(step===2&&!reduced.matches&&!document.hidden)start();
 }
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 sync();
}
