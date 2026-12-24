const amber='#ffc565',mint='#6df0ce',white='#f3f4dd',night='#07232a',tau=2*Math.PI;
function pens(c){
  function line(x,y,u,v,color,w=2,dash=[]){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=color;
    c.setLineDash(dash);c.stroke();c.setLineDash([]);
  }
  function ring(x,y,r,color,w=2,a=0,b=tau){
    c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function text(s,x,y,color=white,size=26){
    c.textAlign='center';c.textBaseline='middle';c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
    c.lineJoin='round';c.strokeStyle=night;c.lineWidth=7;c.strokeText(s,x,y);
    c.fillStyle=color;c.fillText(s,x,y);
  }
  function arrow(x,y,u,v,color){
    c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
    const d=Math.hypot(u-x,v-y);
    line(0,0,d-21,0,color,7);
    c.beginPath();c.moveTo(d,0);c.lineTo(d-25,-11);c.lineTo(d-25,11);c.fillStyle=color;c.fill();c.restore();
  }
  return {line,ring,text,arrow};
}
function scope(){
  const b=document.createElement('canvas');b.width=1700;b.height=1100;
  const c=b.getContext('2d');c.scale(2,2);
  const {ring,line,text}=pens(c);
  const g=c.createRadialGradient(425,275,20,425,275,445);
  g.addColorStop(0,'#104d4c');g.addColorStop(.57,'#0b353a');g.addColorStop(1,'#041821');
  c.fillStyle=g;c.fillRect(0,0,850,550);
  for(let i=0;i<1600;i++){
    c.fillStyle='#80ebc624';c.fillRect(i*701%853,(i*i*17+i*41)%547,1.5,1.5);
  }
  for(let y=0;y<550;y+=5)line(0,y,850,y,'#03191b32',1);
  for(let i=1;i<=4;i++)ring(425,275,57.5*i,'#83dbbb70',1.5);
  c.save();c.translate(425,275);
  for(let i=0;i<180;i++){
    if(i%15===0)line(0,0,230,0,'#93dbbe60',1.5);
    line(i%5===0?231:238,0,245,0,i%5===0?'#debb71':'#86bda8',i%5===0?2.5:1);
    c.rotate(tau/180);
  }
  c.restore();
  ring(425,275,248,'#b1dbbb8c',1.5);
  ['北','东','南','西'].forEach((s,i)=>text(s,425+269*Math.sin(i*tau/4),275-259*Math.cos(i*tau/4),white,25));
  return b;
}
function triangle(c,p){
  const {line,arrow,text,ring}=p;
  c.fillStyle='#082832';c.fillRect(0,0,850,550);
  for(let i=-5;i<=16;i++)line(217+40*i,50,217+40*i,505,'#8bdeb327',1);
  for(let i=-2;i<=7;i++)line(40,175+40*i,810,175+40*i,'#8bdeb327',1);
  text('速度图　/　m/s',146,45);
  line(217,375,746,375,'#c1ebd4aa',2,[8,7]);line(617,175,617,375,'#c1ebd4aa',2,[8,7]);
  line(217,175,217,84,'#c1ebd4aa');text('北',217,95);text('东',753,374);
  arrow(217,175,617,175,amber);arrow(217,175,217,375,mint);
  arrow(217,375,617,175,white);
  ring(217,375,108,amber,3,-Math.atan(.5),0);
  text('θ',358,345,amber,34);
  text('O',187,146);text('甲　10',417,140,amber,30);text('乙　5',144,275,mint,30);
  text('甲相对乙',513,285,white,29);
  text('向东 10',417,414,white,27);text('向北 5',689,275,white,27);
}
function vessel(c,p,x,y,i){
  const color=i?mint:amber;
  c.save();c.translate(x,y);c.rotate(i*Math.PI/2);
  c.shadowColor=color;c.shadowBlur=16;
  c.beginPath();c.moveTo(25,0);c.lineTo(8,-10);c.lineTo(-19,-9);c.lineTo(-19,9);c.lineTo(8,10);c.closePath();
  c.fillStyle=color;c.fill();c.shadowBlur=0;
  c.fillStyle=night;c.fillRect(-12,-6,7,12);c.fillRect(0,-5,6,10);c.restore();
  p.text(i?'乙':'甲',x+(i?32:0),y+(i?24:-32),color,26);
}
export function bindBearing(deck){
  const el=document.querySelector('#mk-1-6-09'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),base=scope();c.scale(2,2);
  const p=pens(c),{line,ring,text}=p,slider=get('input'),play=get('.br-play');
  const frames=[...el.querySelectorAll('.br-frames button')],votes=[...el.querySelectorAll('.br-vote button')];
  const check=get('.br-check'),proof=get('.br-proof');
  let step=0,view=0,t=0,frame=0,last=0;
  // Position in metres, with east and north positive. Subtract the observer at the same instant.
  function point(i,s){
    const a=[-150+10*s,50],b=[0,-5*s],o=[[-75,25],b,a][view],r=i?b:a;
    return [425+(r[0]-o[0])*1.15,275-(r[1]-o[1])*1.15];
  }
  function draw(){
    if(step===2){triangle(c,p);return}
    c.drawImage(base,0,0,850,550);
    text(['岸上观察','乙船观察','甲船观察'][view],94,50);
    text('圈距 50 m',756,50,'#a9d9c7',24);
    text('甲　向东',96,493,amber,25);text('乙　向南',756,493,mint,25);
    const a=point(0,t),b=point(1,t);
    if(step===4){
      line(...a,...b,white,3,[7,5]);
      if(view&&Math.abs(t-10)<.01){
        const [x,y]=view===1?a:b;
        c.save();c.translate(x,y);c.rotate(-Math.atan(.5)+(view===1?0:Math.PI));
        line(0,30,30,30,white,3);line(30,30,30,0,white,3);c.restore();
      }
    }
    for(let i=0;i<2;i++){
      const color=i?mint:amber;
      if((view===1&&i===1)||(view===2&&i===0))continue;
      if(step===4)line(...point(i,0),...point(i,20),color,2,[6,7]);
      line(...point(i,0),...point(i,t),color,4);
      for(let j=0;j<=t;j+=2)ring(...point(i,j),4,color,3);
    }
    if(view&&step!==4){
      const [x,y]=view===1?a:b,sign=view===1?1:-1;
      p.arrow(x+sign*22,y-sign*11,x+sign*82,y-sign*41,white);
    }
    vessel(c,p,...a,0);vessel(c,p,...b,1);
    slider.value=t;get('output').textContent=t.toFixed(1)+' s';
    const d=Math.hypot(10*t-150,50+5*t);
    get('.br-live').textContent='两船相距 '+d.toFixed(1)+' m'+(Math.abs(t-10)<.01?'　此刻最近':'');
    get('.br-status').textContent=step===4?'白虚线连接两船　　彩色虚线为后续航迹':view?'每隔 2 秒标一个点　　白箭头指相对运动方向':'每隔 2 秒标一个点　　船头朝向保持不变';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=t>=20?'重播':t?'继续':'播放'}
  function tick(now){
    const next=t+Math.min(80,now-last)*.003;last=now;
    if((step===1||step===4)&&t<10&&next>=10){t=10;draw();stop();return}
    t=Math.min(next,20);draw();if(t>=20)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(t>=20)t=0;last=performance.now();play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{t=+slider.value;stop();draw()};
  slider.onpointerup=()=>slider.blur();
  slider.onkeydown=e=>{if(e.key==='Escape'||e.key==='Enter')slider.blur()};
  function select(i){
    view=i;frames.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));draw();
  }
  frames.forEach((b,i)=>b.onclick=()=>select(i));
  votes.forEach((b,i)=>b.onclick=()=>{
    votes.forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    get('.br-story small').textContent=['乙船向南运动，站在乙船上看，岸会往哪边退？','正东是岸上看到的方向。还要减去乙船的速度。','正确！乙船向南，甲相对乙就多了向北的分量。'][i];
  });
  function explain(open){proof.hidden=!open;check.textContent=open?'收起推理':'查看推理';check.setAttribute('aria-expanded',String(open))}
  check.onclick=()=>{explain(proof.hidden);if(!proof.hidden){t=10;stop();select(1)}};
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.br-story>div').forEach((n,i)=>n.hidden=i!==step);
    get('.br-controls').hidden=step===2;get('.br-status').hidden=step===2;
    votes.forEach(n=>n.removeAttribute('aria-pressed'));explain(false);
    get('.br-story small').textContent='先选出甲相对乙的运动方向。播放时切换观察位置，比较同一段航迹。';
    t=[0,10,0,10,0][step];stop();select([0,1,0,2,1][step]);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}