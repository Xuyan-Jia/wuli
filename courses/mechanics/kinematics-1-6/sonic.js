const air='#71f0d7',person='#ffbc60',relative='#fff9e4',ink='#092234',tau=2*Math.PI;
function pens(c){
  function line(x,y,a,b,color,w=2,dash=[]){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([]);
  }
  function ring(x,y,r,color,w=2){
    c.beginPath();c.arc(x,y,r,0,tau);c.lineWidth=w;c.strokeStyle=color;c.stroke();
  }
  function label(s,x,y,color=relative,size=27){
    c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.strokeStyle=ink;c.lineWidth=7;c.lineJoin='round';c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function arrow(x,y,a,b,color){
    const d=Math.hypot(a-x,b-y);if(d<1)return;
    c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));
    const h=Math.min(d*.6,23);
    line(0,0,d-h+1,0,color,6);
    c.beginPath();c.moveTo(d,0);c.lineTo(d-h,-h*.44);c.lineTo(d-h,h*.44);c.fillStyle=color;c.fill();c.restore();
  }
  return {line,ring,label,arrow};
}
function background(){
  const base=document.createElement('canvas');base.width=1700;base.height=1100;
  const c=base.getContext('2d');c.scale(2,2);
  const g=c.createRadialGradient(425,270,20,425,270,490);
  g.addColorStop(0,'#174957');g.addColorStop(1,'#06182d');c.fillStyle=g;c.fillRect(0,0,850,550);
  const {line,ring}=pens(c);
  for(let i=0;i<22;i++){
    ring(-54,535,100+i*8,'#78bcd521',1.5);
    ring(893,0,64+i*7,'#8bdaca22',1.5);
  }
  for(let i=0;i<4500;i++){
    c.fillStyle='#d4fff521';c.fillRect(i*509%853,(i*i*31+i*13)%547,1.5,1.5);
  }
  for(let i=0;i<=20;i++)line(25+i*40,0,25+i*40,550,'#77bfce15',1);
  for(let i=0;i<14;i++)line(0,15+i*40,850,15+i*40,'#77bfce15',1);
  return base;
}
function pulse(c,p,t,both){
  const {line,ring,label,arrow}=p;
  const x=425,y=265,r=340*t,a=x+20*t;
  if(r>0){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'#6eeac800');g.addColorStop(.8,'#6eeac808');g.addColorStop(1,'#69ffdd42');
    c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
    for(let j=1;j<=12&&r>j*2;j++)ring(x,y,r-j*2,'rgba(111,238,226,'+(13-j)*.023+')',1.4);
    c.shadowBlur=18;c.shadowColor=air;ring(x,y,r,air,4);c.shadowBlur=0;
  }
  line(38,y,810,y,'#9acdc789',2,[7,6]);
  line(x,y-77,x,y+87,'#94dbce',2,[5,5]);
  ring(x,y,4,air,4);ring(a,y,6,person,4);
  line(x,y+12,x-50,y+78,air,2);label('声源',x-72,y+100,air);
  line(a,y-12,a+53,y-86,person,2);label('观察者',a+76,y-108,person);
  arrow(331,72,520,72,person);label('人速 20 m/s',425,40,person,25);
  if(t>.22){
    arrow(a+12,y,x+r,y,relative);
    if(both)arrow(a-12,y,x-r,y,relative);
  }
  if(t>.65){
    label((320*t).toFixed(1)+' m',a+160*t,y+42);
    if(both)label((360*t).toFixed(1)+' m',a-180*t,y-43);
  }
  label('声波前沿',112,48,air);
  label('圆心不动　·　波前向外扩展',425,507,air,26);
}
function triangle(p,third,u,small){
  const {line,label,arrow}=p;
  const scale=small ? .78 : 1, x=small?(third?211:635)-u*scale/2:325,y=small?409:445;
  const b=x+u*scale*(small?1:8),top=y-scale*(third?340:Math.sqrt(340**2-u**2)),end=third?x:b;
  if(small)label(third?'③ 声对空气速度垂直于人速':'④ 声对人速度垂直于人速',third?211:635,58,relative,24);
  else {
    label('速度图　/　m/s',144,48,relative,25);
    label('横向放大 8 倍',704,503,person,24);
    line(x,top,b,top,'#95c5b966',2,[6,5]);
  }
  arrow(x,y,end,top,air);
  if(u)arrow(b,y,end,top,relative);
  else label('两箭头重合',x+93,280,relative,23);
  arrow(x,y,b,y,person);
  if(u){
    const h=Math.min(25,(b-x)*.35),s=third?1:-1;
    line(end,y-h,end+s*h,y-h,person,3);
    line(end+s*h,y-h,end+s*h,y,person,3);
  }
  if(small){
    const v=Math.sqrt(340**2+(third?1:-1)*u**2);
    label('w = '+v.toFixed(2)+' m/s',third?211:635,486,relative,28);
  }else{
    label('声对空气　340',x-137,265,air,28);
    line(x-30,265,(x+end)/2-6,265,air,2);
    label('声对人　w',b+122,265,relative,28);
    line((end+b)/2+6,265,b+38,265,relative,2);
    label('人速　20',(x+b)/2,486,person,28);
    label('O',x-25,y+21);label('A',b+23,y+21);label('P',end,top-32);
  }
}
export function bindSonic(deck){
  const el=document.querySelector('#mk-1-6-10'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),base=background(),p=pens(c);c.scale(2,2);
  const slider=get('input'),play=get('.so-play'),proof=get('.so-proof'),check=get('.so-check');
  const choices=[...el.querySelectorAll('.so-vote button')];
  let step=0,value=100,frame=0,last=0;
  function draw(){
    c.drawImage(base,0,0,850,550);
    slider.value=value;
    get('output').textContent=step===4?value+' m/s':(value/100).toFixed(2)+' s';
    if(step<2)pulse(c,p,value/100,step===1);
    else if(step<4)triangle(p,step===2,20,false);
    else{
      p.line(425,35,425,512,'#80ccb85a',2);
      triangle(p,true,value,true);triangle(p,false,value,true);
      get('.so-live').textContent=value?'第 3 问比第 4 问大 '+(Math.hypot(340,value)-Math.sqrt(340**2-value**2)).toFixed(2)+' m/s':'两者相等，均为 340 m/s。';
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=value===100?'重播':'播放'}
  function reset(){value=step===4?20:0;stop();draw()}
  function tick(now){
    value=Math.min(100,value+Math.min(80,now-last)/45);last=now;draw();
    if(value>=100)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(value===100)value=0;
    last=performance.now();play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  get('.so-reset').onclick=reset;
  slider.oninput=()=>{value=Number(slider.value);stop();draw()};
  slider.onpointerup=()=>slider.blur();
  slider.onkeydown=e=>{if(e.key==='Escape'||e.key==='Enter')slider.blur()};
  function explain(open){proof.hidden=!open;check.textContent=open?'收起解释':'什么时候相等？';check.setAttribute('aria-expanded',String(open))}
  check.onclick=()=>explain(proof.hidden);
  choices.forEach((b,i)=>b.onclick=()=>{
    choices.forEach(n=>n.setAttribute('aria-pressed',String(b===n)));
    get('.so-story small').textContent=['正确！一秒内，波前走了 340 m，人也向右走了 20 m。','340 m 是波前到声源的距离。观察者已经向右移动。','人与右侧波前同向运动。想一想，两者的距离会增加得更快吗？'][i];
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.so-story>div').forEach((n,i)=>n.hidden=i!==step);
    get('.so-controls').hidden=step===2||step===3;play.hidden=step===4;
    get('label').textContent=step===4?'人速':'时间';slider.max=step===4?200:100;slider.step=step===4?5:1;
    get('.so-status').textContent=step<2?'青色　圆形波前　　　金色　观察者':step===4?'青色　声对空气　　白色　声对人　　金色　人速':'O 为共同起点　　A 为人速终点　　P 为声速终点';
    choices.forEach(b=>b.removeAttribute('aria-pressed'));explain(false);
    get('.so-story small').textContent='拖动时间轴，看圆心、观察者和波前的相对位置。';
    value=[60,100,0,0,20][step];stop();draw();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}