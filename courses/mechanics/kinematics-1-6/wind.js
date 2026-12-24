const sea='#0a2737',mint='#72f7d2',gold='#ffbf62',white='#fff8dc',muted='#b4d2d4';
const tau=Math.PI*2;
function instruments(c){
  function stroke(points,color,w=2,dash=[]){
    c.beginPath();for(const pt of points)c.lineTo(...pt);
    c.setLineDash(dash);c.lineWidth=w;c.strokeStyle=color;c.stroke();c.setLineDash([]);
  }
  function circle(x,y,r,color,w=0){
    c.beginPath();c.arc(x,y,r,0,tau);
    if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}else{c.fillStyle=color;c.fill()}
  }
  function text(s,x,y,color=white,size=27){
    c.textAlign='center';c.textBaseline='middle';c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
    c.lineWidth=7;c.strokeStyle=sea;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function arrow(x,y,a,b,color,w=7){
    const d=Math.hypot(a-x,b-y);if(d<1)return;
    c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));
    const h=Math.min(24,d*.48);
    stroke([[0,0],[d-h+1,0]],sea,w+5);stroke([[0,0],[d-h+1,0]],color,w);
    c.beginPath();c.moveTo(d,0);c.lineTo(d-h,h*.47);c.lineTo(d-h,-h*.47);c.closePath();
    c.fillStyle=color;c.fill();c.restore();
  }
  return {stroke,circle,text,arrow};
}
function chart(){
  const base=document.createElement('canvas');base.width=1700;base.height=1100;
  const c=base.getContext('2d');c.scale(2,2);
  const {stroke,circle}=instruments(c);
  const g=c.createRadialGradient(415,255,12,415,255,510);
  g.addColorStop(0,'#164b55');g.addColorStop(1,'#071e31');c.fillStyle=g;c.fillRect(0,0,850,550);
  for(const [x,y] of [[-43,433],[869,66],[875,513],[10,-42]]){
    for(let i=0;i<24;i++){
      const ring=[];
      for(let j=0;j<=250;j++){
        const a=tau*j/250,r=(40+6*i)*(1+.12*Math.sin(5*a)+.08*Math.cos(7*a+i*.04)+.05*Math.cos(12*a));
        ring.push([x+1.32*r*Math.cos(a),y+r*Math.sin(a)]);
      }
      stroke(ring,i%4?'#68c8bd24':'#68c8bd44',1);
    }
  }
  for(let i=0;i<32;i++){
    const a=i*tau/32;stroke([[425,275],[425+580*Math.cos(a),275+580*Math.sin(a)]],'#94bfb516',1);
  }
  for(const r of [80,130,180,227,235])circle(425,275,r,'#98c7c22e',1);
  return base;
}
function compass(c,p,u,time){
  const {stroke,circle,text,arrow}=p;
  c.save();c.translate(425,275);
  for(let i=0;i<120;i++){
    stroke([[i%5?220:209,0],[232,0]],i%5?'#96c6bd':gold,i%5?1.4:3);
    c.rotate(tau/120);
  }
  for(let i=0;i<8;i++){
    const len=i%2?111:175;
    for(const sign of [-1,1]){
      c.beginPath();c.moveTo(len,0);c.lineTo(30,sign*23);c.lineTo(0,0);c.closePath();
      c.fillStyle=sign>0?'#edca803d':'#90ead734';c.fill();
    }
    c.rotate(tau/8);
  }
  c.restore();
  circle(425,275,235,'#eac882',2);circle(425,275,202,'#a5bead88',1);
  const a=u===4?0:Math.PI/4;
  c.save();c.translate(425,275);c.rotate(a);
  for(let i=-13;i<=13;i++){
    if(i===0)continue;
    const x=i*30,limit=Math.sqrt(Math.max(0,410**2-x*x));
    for(let j=0;j<6;j++){
      const y=((time*145+i*i*23+150*j)%900)-450;
      if(Math.abs(y)>limit)continue;
      const grad=c.createLinearGradient(x,y-85,x,y);
      grad.addColorStop(0,'#8efce700');grad.addColorStop(1,'#9afde89c');
      stroke([[x,y-85],[x,y]],grad,1.8);
      circle(x,y,1.9,'#a3f4e0');
    }
  }
  arrow(0,-172,0,174,mint,10);circle(0,0,13,gold);circle(0,0,6,sea);c.restore();
  for(const [i,s] of ['北','东北','东','东南','南','西南','西','西北'].entries()){
    const t=i*tau/8;text(s,425+260*Math.sin(t),275-252*Math.cos(t),i===(u===4?0:1)?gold:white,i%2?24:29);
  }
  text('随人观察',94,48,white,26);text('风从'+(u===4?'正北':'东北')+'来',106,498,gold,26);
  arrow(700,445,810,445,gold,5);text('向东行进',751,495,gold,25);
}
function plot(c,p,step,u,time){
  const {stroke,circle,text,arrow}=p;
  const X=121,Y=153,S=59,x=v=>X+S*v,A=x(u),P=x(4),Q=Y+4*S;
  for(let i=-1;i<=11;i++)stroke([[x(i),50],[x(i),507]],'#92c6cb31',1.5);
  for(let j=-1;j<=6;j++)stroke([[48,Y+S*j],[800,Y+S*j]],'#92c6cb31',1.5);
  arrow(48,Y,809,Y,muted,3);arrow(X,507,X,35,muted,3);
  text('北',X-38,42);text('东',802,117);text('O',X-24,Y-25);
  text('单位　km/h',691,48,muted,24);
  for(const i of [2,4,6,8,10])text(String(i),x(i),Y-31,muted,24);
  for(const i of [2,4])text('−'+i,X-35,Y+i*S,muted,24);
  if(step>=2)stroke([[X,Q],[P,Q]],muted,2,[7,6]);
  if(step===2)stroke([[P,Y],[P,Q+83]],mint,4,[9,6]);
  arrow(X,Y,A,Y,gold);
  if(step<3){
    const tail=step===1?P:P-83;
    arrow(A,Y,tail,Q+83,mint,5);
    if(step===2){
      stroke([[A,Y],[A,Y+123]],muted,2,[6,5]);
      c.beginPath();c.arc(A,Y,82,Math.PI/2,Math.PI*.75);c.lineWidth=3;c.strokeStyle=gold;c.stroke();
      text('45°',A+56,Y+92,gold);
    }else text('正南',A+69,301,mint);
  }else{
    arrow(X,Y,P,Q,white,7);
    arrow(A,Y,P,Q,mint);
  }
  const end=step<3?Y+310:Q;
  for(let i=0;i<3;i++){
    const t=(time*.55+i/3)%1;
    const yy=Y+16+t*(end-Y-40);
    circle(A+(P-A)*(yy-Y)/(Q-Y),yy,4.5,white);
  }
  circle(X,Y,6,white);if(u)circle(A,Y,6,gold);
  if(step>=2){circle(P,Q,9,white);circle(P,Q,4,sea);text('P',P+32,Q+28,white)}
  if(step>=3){
    if(u)text('风对地',X+51,Q-88,white,25);
    text(u?'风对人':'风对人、风对地重合',(P+A)/2+(u?83:174),Y+117,mint,25);
  }
  text(step===1?'第一次观测':step===2?'第二次观测':'人速  '+u+' km/h',682,491,gold,25);
}
export function bindWind(deck){
  const el=document.querySelector('#mk-1-6-06'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),p=instruments(c),base=chart();c.scale(2,2);
  const presets=[...el.querySelectorAll('.an-presets button')],slider=get('input'),run=get('.an-flow');
  const proof=get('.an-proof'),check=get('.an-check'),note=get('.an-story small');
  let step=0,u=4,time=0,frame=0,last=0;
  function draw(){
    c.drawImage(base,0,0,850,550);
    if(step===0)compass(c,p,u,time);else plot(c,p,step,u,time);
  }
  function select(value){
    u=value;slider.value=u;
    presets.forEach((b,i)=>b.setAttribute('aria-pressed',String(u===4+i*4)));
    get('output').textContent=u.toFixed(1)+' km/h';
    get('.an-live').textContent='相对风速　'+Math.hypot(4-u,4).toFixed(2)+' km/h';
    get('.an-hint').textContent=u===4?'找到最小值了！青色箭头正好竖直向下。':u>4?'相对气流向左下方运动。试着走慢一些。':'相对气流向右下方运动。试着走快一些。';
    draw();
  }
  function animate(now){time+=Math.min(now-last,70)/1000;last=now;draw();frame=requestAnimationFrame(animate)}
  function stop(){cancelAnimationFrame(frame);frame=0;run.textContent='播放'}
  run.onclick=()=>{if(frame)return stop();last=performance.now();run.textContent='暂停';frame=requestAnimationFrame(animate)};
  function reveal(open){proof.hidden=!open;check.setAttribute('aria-expanded',String(open));check.textContent=open?'收起解释':'查看解释'}
  check.onclick=()=>reveal(proof.hidden);
  slider.oninput=()=>select(Number(slider.value));
  presets.forEach((b,i)=>b.onclick=()=>select(4+i*4));
  el.querySelectorAll('.an-vote button').forEach((b,i)=>b.onclick=()=>{
    el.querySelectorAll('.an-vote button').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    select(8);note.textContent=['东北是来向。沿着箭头，看看空气吹向哪里。','正确。风从东北来，空气向西南运动。','向东走得更快，空气相对人的水平分量指向西。'][i];
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.an-story>div').forEach((n,i)=>n.hidden=i!==step);
    get('.an-speed').hidden=step!==4;get('.an-presets').hidden=step!==0&&step!==3;
    get('.an-key').hidden=step===0;
    get('.an-key').textContent=step<3?'金色　人对地速度　　　青色　相对风速方向':'金色　人对地　　　青色　风对人　　　白色　风对地';
    el.querySelectorAll('.an-vote button').forEach(b=>b.removeAttribute('aria-pressed'));
    note.textContent='切换两档速度，观察气流箭头。';time=0;reveal(false);select([4,4,8,8,8][step]);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,update);
  update();
}
