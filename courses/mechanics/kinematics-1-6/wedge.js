const navy='#102336',cream='#fff3dc',gold='#ffbd51',aqua='#63ffe4',tau=2*Math.PI;
function pens(c){
  function line(x,y,a,b,color,w=2,dash=[]){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([]);
  }
  function poly(pts,color){
    c.beginPath();for(const pt of pts)c.lineTo(...pt);c.closePath();c.fillStyle=color;c.fill();
  }
  function disc(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
  }
  function label(s,x,y,color=cream,size=27){
    c.textAlign='center';c.textBaseline='middle';c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
    c.lineJoin='round';c.lineWidth=7;c.strokeStyle=navy;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function arrow(x,y,a,b,color){
    const d=Math.hypot(a-x,b-y);if(d<2)return;
    c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));const h=Math.min(25,d*.46);
    line(0,0,d-h+1,0,navy,11);line(0,0,d-h+1,0,color,6);
    poly([[d,0],[d-h,-h*.46],[d-h,h*.46]],color);c.restore();
  }
  return {line,poly,disc,label,arrow};
}
function backdrop(){
  const b=document.createElement('canvas');b.width=1700;b.height=1100;
  const c=b.getContext('2d');c.scale(2,2);
  const {disc,line,poly}=pens(c);
  const g=c.createLinearGradient(0,0,850,550);g.addColorStop(0,'#0d2037');g.addColorStop(1,'#234858');
  c.fillStyle=g;c.fillRect(0,0,850,550);
  disc(96,287,122,'#83adad13');
  poly([[0,440],[589,0],[625,0],[0,468]],'#0b213251');
  for(let i=-3;i<=19;i++)line(88+41*i,0,88+41*i,550,'#b8dddb18',1);
  for(let i=-2;i<=11;i++)line(0,460-41*i,850,460-41*i,'#b8dddb18',1);
  for(let i=0;i<5800;i++)disc(i*607%853,(i*i*7+19*i)%557,.8,'#dfe7c81b');
  return b;
}
function rig(c,p,offset){
  const {poly,line,disc,label}=p;
  c.save();c.translate(88+offset,460);
  const g=c.createLinearGradient(0,0,500,-375);
  g.addColorStop(0,'#256576');g.addColorStop(1,'#399999');
  poly([[0,0],[500,-375],[500,0]],g);
  poly([[0,0],[500,-375],[500,-351],[32,0]],'#7cc6bd');
  poly([[0,0],[500,-375],[500,-367],[11,0]],cream);
  poly([[0,0],[500,0],[500,-12],[16,-12]],'#428989');
  for(let i=0;i<20;i++)line(46+i*22,-13,46+i*22,-26,'#a0dace',2);
  for(let i=0;i<7;i++)disc(471,-46-i*41,4,'#bfe4ca88');
  label('B',395,-107,cream,43);
  c.restore();
}
function block(c,p,x,y,ghost){
  c.save();c.translate(x,y);c.rotate(-Math.atan2(3,4));
  if(ghost){
    c.strokeStyle='#fff2c992';c.lineWidth=2;c.setLineDash([7,5]);c.strokeRect(-51,-35,102,70);
  }else{
    const g=c.createLinearGradient(0,-35,0,35);
    g.addColorStop(0,'#ff9e49');g.addColorStop(1,'#ca4027');
    c.fillStyle=g;c.fillRect(-51,-35,102,70);
    p.line(-51,-34,51,-34,'#ffd58d',3);p.line(-51,33,51,33,'#8c3826',4);
    c.fillStyle=cream;c.font='bold 37px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('A',0,1);
  }
  c.restore();
}
function showMotion(c,p,step,t,follow){
  const {line,label,disc,arrow}=p;
  // The centre is 35 pixels along the normal from a point 545 pixels up the incline.
  // 82 px/m, with s_r = 5t² and s_e = 2.5t².
  const q=t*t,X=503,Y=105,d=205*q,dx=follow?0:d,rx=X-328*q,x=rx+dx,y=Y+246*q;
  const combine=(step===2||step===4)&&!follow;
  line(0,462,850,462,cream,4);
  for(let i=-1;i<28;i++){
    const k=88+i*41-(follow?d:0);
    line(k,466,k-13,480,'#92bbb9',2);
  }
  rig(c,p,dx);
  label(follow?'斜面参考系':'地面参考系',125,51,cream,30);
  if(!follow&&step>0){
    line(88,458,588,83,'#e7debf83',2,[8,7]);
    line(88,481,88,526,cream,2);
    arrow(88,505,88+d,505,gold);
    label('B 向右移 '+(d/82).toFixed(2)+' m',508,508,gold);
  }else if(follow){
    label('B 静止，地面向左移动',428,511,gold);
  }else label('水平面',425,513,cream);
  if(t>.25)block(c,p,X,Y,true);
  if(combine){
    c.save();c.translate(x,y);c.rotate(-Math.atan2(3,4));
    c.fillStyle='#ec753952';c.fillRect(-51,-35,102,70);
    c.strokeStyle='#ffa76d';c.lineWidth=3;c.strokeRect(-51,-35,102,70);c.restore();
    arrow(X,Y,rx,y,aqua);arrow(rx,y,x,y,gold);arrow(X,Y,x,y,cream);
    disc(rx,y,4,gold);disc(x,y,4,cream);
    if(t>.87){
      label('相对',277,216,aqua);
      label('牵连',(rx+x)/2,y+35,gold);
      label('绝对',515,230,cream);
    }
  }else{
    const color=follow?aqua:cream;
    line(X,Y,x,y,color,4);
    for(let i=0;i<=10&&i/10<=t;i++){
      const s=(i/10)**2;
      disc(X-(follow?328:123)*s,Y+246*s,5,color);
    }
  }
  if(!combine)block(c,p,x,y,false);
}
function showTriangle(p,accel){
  const {line,label,arrow,disc}=p;
  const [left,down,right,net]=accel?[-8,-6,5,-3]:[-3.2,-2.4,2,-1.2],unit=accel?'m/s²':'m/s';
  label(accel?'加速度合成':'速度合成',133,52,cream,31);
  label('t = 0.40 s',711,52);
  line(148,122,548,122,'#8ce3d082',2,[8,6]);line(148,122,148,422,'#8ce3d082',2,[8,6]);
  arrow(548,122,148,422,aqua);arrow(148,422,398,422,gold);arrow(548,122,398,422,cream);
  disc(548,122,6,cream);
  label('相对',173,210,aqua,30);label('('+left+', '+down+')',173,250,aqua);
  label('牵连  ('+right+', 0)',273,473,gold,29);
  label('绝对',646,257,cream,30);label('('+net+', '+down+')',646,300);
  label('单位　'+unit,703,482,cream,24);
}
export function bindWedge(deck){
  const el=document.querySelector('#mk-1-6-12'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),p=pens(c),base=backdrop();c.scale(2,2);
  const range=get('input'),play=get('.wg-play'),view=get('.wg-view');
  const modes=[...el.querySelectorAll('.wg-switch button')],votes=[...el.querySelectorAll('.wg-vote button')];
  let step=0,t=0,follow=false,accel=false,frame=0,last=0;
  function draw(){
    c.drawImage(base,0,0,850,550);
    const status=get('.wg-status');
    if(step===3){
      modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(accel))));
      showTriangle(p,accel);status.textContent='向右、向上为正　　括号内依次为水平和竖直分量';return;
    }
    range.value=Math.round(t*100);get('output').textContent=t.toFixed(2)+' s';
    view.textContent=follow?'回到地面':'跟随 B';
    showMotion(c,p,step,t,follow);
    status.textContent=!follow&&(step===2||step===4)?'青色　相对位移　　金色　牵连位移　　白色　绝对位移':
      '每 0.1 s 记录一次滑块中心的位置';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=t>=1?'重播':t?'继续':'播放'}
  function tick(now){
    t=Math.min(1,t+Math.min(now-last,75)/4800);last=now;draw();
    if(t===1)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(t>=1)t=0;
    last=performance.now();play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  view.onclick=()=>{follow=!follow;draw()};
  range.oninput=()=>{t=Number(range.value)/100;stop();draw()};
  range.onpointerup=()=>range.blur();
  range.onkeydown=e=>{if(e.key==='Escape'||e.key==='Enter')range.blur()};
  modes.forEach((b,i)=>b.onclick=()=>{accel=!!i;draw()});
  votes.forEach((b,i)=>b.onclick=()=>{
    votes.forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    get('.wg-story small').textContent=['对。B 向右移动，抵消了滑块向左的部分位移。','跟随 B 时，轨迹平行于斜面。切回地面再看。','B 向右移动。滑块向左的位移会增大还是减小？'][i];
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.wg-story>div').forEach((n,i)=>n.hidden=i!==step);
    get('.wg-controls').hidden=step===3;get('.wg-switch').hidden=step!==3;
    votes.forEach(b=>b.removeAttribute('aria-pressed'));
    get('.wg-story small').textContent='先预测，再播放。暂停后切换到 B 上观察，同一段运动看起来有什么不同？';
    t=step===0?0:1;follow=step===1;accel=false;stop();draw();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}