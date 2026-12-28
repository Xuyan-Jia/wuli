import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
const cream='#fff4cc',dark='#0b2231',mint='#70f7d3',orange='#ff6737',gold='#ffc659';
const scale=100, signed=n=>n===0?'0':(n>0?'+':'−')+Math.abs(n);
const ball=(t,A,car)=>[(car?430:140)+scale*(car?-A*t*t/2:4*t),181-scale*5*t*(1-t)];

function strip(c,t,A,car,step){
  const carriage=scale*(4*t+A*t*t/2),origin=car?430:140+carriage;
  const shift=car?carriage:0;
  function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function circle(x,y,r,color){c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill()}
  function line(x,y,u,v,w,color,dash=[]){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=color;c.setLineDash(dash);c.stroke();c.setLineDash([]);
  }
  function label(s,x,y,color=cream,size=25){
    c.textAlign='center';c.textBaseline='middle';c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
    c.lineWidth=5;c.strokeStyle=dark;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  c.save();c.translate(0,car?264:0);c.beginPath();c.rect(0,0,850,252);c.clip();
  const sky=c.createLinearGradient(0,0,0,240);
  sky.addColorStop(0,car?'#0c353e':'#132b47');sky.addColorStop(1,car?'#266065':'#394f68');box(0,0,850,252,sky);
  for(let i=0;i<40;i++){
    const x=i*34-shift*.19,h=12+((i*47)%58);
    box(x,200-h,32,h,'#0c23386b');
    for(let y=202-h;y<190;y+=10)box(x+4,y,16,3,'#f0dfaf31');
  }
  for(let i=0;i<10;i++){
    const x=i*190-shift-30;
    line(x,204,x+115,67,7,'#0d19294d');line(x+115,67,x+190,204,7,'#0d19294d');
    line(x+115,67,x+305,67,3,'#0d192952');
    line(x+115,67,x+115,202,3,'#0d192956');
    circle(x+115,67,3,'#ffd48a99');
    for(let j=0;j<5;j++)circle(x+30*j,195,2,'#ffe7b344');
  }
  for(let i=0;i<850;i+=25)line(i,0,i,205,1,'#ffffff10');
  for(let i=6;i<205;i+=25)line(0,i,850,i,1,'#ffffff10');
  box(0,240,850,5,cream);
  for(let i=-shift%36;i<850;i+=36)box(i,245,21,7,'#927358');
  for(let i=-2;i<=2;i++){
    const l=origin-232+i*464;
    for(const a of [42,78,386,422]){
      circle(l+a,225,15,dark);circle(l+a,225,9,'#8aa4a6');circle(l+a,225,4,cream);
      const w=carriage/15;circle(l+a+6*Math.cos(w),225+6*Math.sin(w),2,dark);
    }
    box(l,210,464,8,dark);box(l+4,201,456,12,'#bf4022');box(l+4,201,456,3,gold);
    for(let u=16;u<456;u+=24)box(l+u,205,3,7,'#8e301c');
  }
  box(origin-20,192,40,10,dark);box(origin-14,192,28,9,cream);box(origin-27,190,54,6,gold);
  line(0,181,850,181,1.6,'#fceec98a',[7,8]);
  if(step===4){
    const goal=origin+scale;
    line(goal,119,goal,202,2,mint,[4,5]);line(goal-18,193,goal+18,193,7,mint);
    label('目标',goal,104,mint,22);
  }
  for(let i=0;i<=10&&i<=t*10+.0001;i++){
    const [x,y]=ball(i/10,A,car);
    circle(x,y,6,dark);circle(x,y,4,cream);
  }
  const [x,y]=ball(t,A,car);
  if(step===2||step===3){
    const dx=car?-A*9:0,dy=90;
    const ax=65,ay=72;circle(ax,ay,6,mint);
    c.save();c.translate(ax,ay);c.rotate(Math.atan2(dy,dx));
    const length=Math.hypot(dx,dy);
    line(0,0,length-15,0,10,dark);line(0,0,length-15,0,5,mint);
    c.fillStyle=mint;c.beginPath();c.moveTo(length,0);c.lineTo(length-19,9);c.lineTo(length-19,-9);c.fill();c.restore();
    label(car?'a′':'a',ax+dx/2+29,ay+46,mint,28);
  }
  circle(x,y,12,dark);circle(x,y,9,orange);circle(x-3,y-3,3,cream);
  if(t===1&&A!==0&&step!==2&&step!==3){
    const mid=(origin+x)/2;
    line(x,169,x,155,2,gold);line(origin,169,origin,155,2,gold);line(x,157,origin,157,2,gold);
    label(Math.abs(A/2)+' m',mid,136,gold,22);
  }
  label(car?'车厢看':'站台看',67,30,car?mint:cream,27);
  if(step!==0||t>0)label((car?'相对筒口水平位移  ':'对地水平位移  ')+signed(Number((car?-A*t*t/2:4*t).toFixed(2)))+' m',680,31,cream,22);
  c.restore();
}
export function bindStrobe(deck){
  const el=document.querySelector('#mk-1-6-04'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d');scaleCanvas(c);
  const slider=get('.sb-row input'),acc=get('#sb-a'),play=get('.sb-run'),check=get('.sb-check'),proof=get('.sb-proof');
  let frame=0,step=0,start=0;
  function draw(){
    const t=Number(slider.value)/100,A=Number(acc.value);
    c.clearRect(0,0,850,516);for(const car of [false,true])strip(c,t,A,car,step);
    get('.sb-row output').textContent=t.toFixed(2)+' s';
    get('.sb-set output').textContent=signed(A)+' m/s²';
    get('.sb-result').textContent='车厢测得　('+signed(-A)+', −10) m/s²';
    get('.sb-hit').textContent=t<1?'目标随车移动，向右为正。':A===-2?'命中！球恰好落在筒口前方 1 m。':A>-2?'落点在目标左侧，再减小 A。':'落点越过目标，再增大 A。';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=slider.value==='100'?'回放':slider.value==='0'?'发射':'继续';
  }
  function tick(now){
    slider.value=Math.min(100,Math.round((now-start)/35));draw();
    if(slider.value==='100')stop();else frame=requestAnimationFrame(tick);
  }
  function launch(){
    if(slider.value==='100')slider.value=0;
    start=performance.now()-Number(slider.value)*35;play.textContent='暂停';frame=requestAnimationFrame(tick);
  }
  function reveal(open){
    proof.hidden=!open;check.setAttribute('aria-expanded',String(open));check.textContent=open?'收起推导':'查看推导';
  }
  function reset(){
    slider.value=[0,100,50,50,0][step];acc.value=step===4?0:2;
    get('.sb-note').textContent=step===2?'绿色箭头表示加速度　 ·　 每隔 0.1 s 标记一次球的位置':'两幅图同步记录　 ·　 每隔 0.1 s 标记一次球的位置';get('.sb-set').hidden=step<3;get('.sb-note').hidden=step>=3;
    get('.sb-feedback').textContent='';reveal(false);
    el.querySelectorAll('.sb-vote button').forEach(b=>b.removeAttribute('aria-pressed'));stop();draw();
  }
  play.onclick=()=>frame?stop():launch();
  slider.oninput=()=>{stop();draw()};
  acc.oninput=()=>{if(step===4)slider.value=0;stop();draw()};
  check.onclick=()=>reveal(proof.hidden);get('.sb-reset').onclick=reset;
  el.querySelectorAll('.sb-vote button').forEach((b,i)=>b.onclick=()=>{
    el.querySelectorAll('.sb-vote button').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    get('.sb-feedback').textContent=['留意筒口怎样超过球。','匀速时能落回，这次筒口在加速。','比较球和筒口的水平速度。'][i];
    stop();slider.value=0;launch();
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.sb-story>div').forEach((n,i)=>n.hidden=i!==step);reset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
