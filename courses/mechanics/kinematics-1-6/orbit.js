const tau=2*Math.PI,amber='#ffc465',mint='#65eedc',paper='#fff6df',red='#ff826c',night='#091629';
function instruments(c){
  function line(x,y,u,v,color,w=2,dash=[]){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([]);
  }
  function circle(x,y,r,color,w=0){
    c.beginPath();c.arc(x,y,r,0,tau);c.lineWidth=w||1;
    if(w){c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}
  }
  function text(s,x,y,color=paper,size=27){
    c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';c.textBaseline='middle';c.textAlign='center';
    c.lineJoin='round';c.lineWidth=7;c.strokeStyle=night;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function arrow(x,y,u,v,color,w=6){
    const d=Math.hypot(u-x,v-y);if(d<1)return;
    c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
    const h=Math.min(21,d*.5);
    line(0,0,d-h+2,0,night,w+3);line(0,0,d-h+2,0,color,w);
    c.beginPath();c.moveTo(d,0);c.lineTo(d-h,-h*.43);c.lineTo(d-h,h*.43);c.fillStyle=color;c.fill();c.restore();
  }
  return {line,circle,text,arrow};
}
function plate(street){
  const b=document.createElement('canvas');b.width=1700;b.height=1100;
  const c=b.getContext('2d');c.scale(2,2);const {line,circle}=instruments(c);
  const g=c.createLinearGradient(0,0,0,550);
  g.addColorStop(0,'#071121');g.addColorStop(.61,street?'#384d6d':'#143444');g.addColorStop(1,'#071524');
  c.fillStyle=g;c.fillRect(0,0,850,550);
  let seed=73;const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<430;i++)circle(rand()*850,rand()*500,.3+rand()*1.2,'#cde9ef60');
  if(street){
    circle(691,104,63,'#ffd1970d');circle(691,104,48,'#ffd19716');circle(691,104,33,'#ffe0ac');
    for(let j=0;j<3;j++){
      for(let x=-5;x<850;){
        const w=15+rand()*37,y=244+48*j+rand()*73;
        c.fillStyle=['#20364e','#13283f','#0b1c2d'][j];c.fillRect(x,y,w,435-y);
        for(let k=x+4;k<x+w-4;k+=9)for(let h=y+8;h<415;h+=13)if(rand()<.23)line(k,h,k+4,h,rand()<.6?'#f9ad6961':'#baf4f963',4);
        x+=w;
      }
    }
    c.fillStyle='#061124';c.fillRect(0,415,850,135);
    for(let i=0;i<530;i++){
      const x=rand()*850,y=420+rand()*130;
      line(x,y,x+rand()*28,y,i%4?'#7cbacf25':'#eec59439',1.5);
    }
  }else{
    for(let i=0;i<21;i++)line(25+i*40,0,25+i*40,550,'#9bc8d11a',1);
    for(let i=0;i<14;i++)line(0,275+(i-7)*40,850,275+(i-7)*40,'#9bc8d11a',1);
    for(const [x,y,r,col] of [[-25,465,121,'#44949412'],[814,125,94,'#ec8e4913'],[795,51,34,'#efbe7419']]){
      circle(x,y,r,col);circle(x,y,r+6,col,3);
    }
  }
  return b;
}
function wheel(p,x,y,r,a){
  const {line,circle}=p;
  circle(x,y,r,'#0a142a72');
  for(let i=0;i<24;i++){
    const b=a+i*tau/24;
    line(x,y,x-r*Math.sin(b),y+r*Math.cos(b),'#c6e3e341',1.6);
  }
  circle(x,y,r,'#a0c3c7',3);circle(x,y,r-7,'#678d9b',2);
  circle(x,y,10,night);circle(x,y,9,paper,3);circle(x,y,3,paper);
}
function lamp(c,p,x,y){
  c.save();c.shadowColor=amber;c.shadowBlur=30;p.circle(x,y,11,amber);p.circle(x,y,6,'#fffce9');c.restore();
}
function record(c,p,a,ground,step){
  const {line,circle,text,arrow}=p;
  const r=ground?88:158,y=ground?327:271,x=ground?148+r*a:425;
  const point=q=>[(ground?148+r*q:425)-r*Math.sin(q),y+r*Math.cos(q)];
  const [px,py]=point(a);
  if(ground){
    line(0,415,850,415,'#91bdcd',3);
    for(let j=0;j<17;j++)line(50*j,423,50*j+23,423,'#a8cdd6',2);
  }
  wheel(p,x,y,r,a);line(x,y,px,py,'#eccea2ad',3);
  if(step!==2){
    c.save();c.beginPath();
    const n=Math.ceil(a*90);
    for(let i=0;i<=n;i++)c.lineTo(...point(a*i/(n||1)));
    c.shadowBlur=18;c.shadowColor=amber;c.strokeStyle=amber;c.lineWidth=4;c.stroke();c.restore();
    for(let i=0;i*tau/24<=a;i++)circle(...point(i*tau/24),4,paper);
  }
  if(step===1){
    line(x,y,x,y+r,paper,3,[7,6]);arrow(x,y,px,py,paper,4);
    arrow(x,y+r,px,py,mint,5);
    text('位移大小',113,210,mint);text((2*Math.sin(a/2)).toFixed(2)+' R',113,254,mint,31);
    text('路程',735,210,amber);text(a.toFixed(2)+' R',735,254,amber,31);
    text('起点',x,y+r+33,paper,24);
  }
  if(step===2){
    arrow(px,py,x,y,red);arrow(px,py,px-137*Math.cos(a),py-137*Math.sin(a),mint);
    text('速度',114,237,mint);text('沿切线',114,277,mint);
    text('加速度',737,237,red);text('指向圆心',737,277,red);
  }
  if(step===4){
    const v=79,dx=-v*Math.cos(a),dy=-v*Math.sin(a);
    line(px+v,py,px+v+dx,py+dy,'#d1feee9e',2,[6,5]);
    line(px+dx,py+dy,px+dx+v,py+dy,'#d1feee9e',2,[6,5]);
    const top=Math.abs(a-Math.PI)<.001;
    if(top){
      arrow(px,py-15,px+v,py-15,amber);
      arrow(px,py+15,px+v,py+15,mint);
      arrow(px,py,px+2*v,py,paper);
    }else{
      arrow(px,py,px+v,py,amber);arrow(px,py,px+dx,py+dy,mint);arrow(px,py,px+v+dx,py+dy,paper);
    }
    text('对地速率  '+(2*Math.sin(a/2)).toFixed(2)+' V',425,111,paper,33);
  }
  text('C',x+(Math.sin(a)<0?-23:23),y+22,paper,23);lamp(c,p,px,py);
  text(ground?'路边相机':'轮心平动系',130,47,paper,26);
  if(step===0)text(ground?'摆线':'圆',425,493,amber,31);
}
function acceleration(c,p,alpha){
  const {text,line,arrow}=p;
  const x=351,y=314,r=154,top=y-r,d=alpha*r/4;
  wheel(p,x,y,r,Math.PI);
  line(x+d,top,x+d,y,'#f8ebd083',2,[6,5]);line(x,y,x+d,y,'#f8ebd083',2,[6,5]);
  arrow(x,top,x,y,red);arrow(x,top,x+d,top,mint);
  if(alpha)arrow(x,top,x+d,y,paper);
  lamp(c,p,x,top);text('C',x-19,y+22);
  text('轮心平动系',130,47);text('单位　m/s²',724,47,paper,24);
  text('切向  '+alpha.toFixed(1),681,185,mint,29);
  text('法向  4.0',681,256,red,29);
  text('合加速度  '+Math.hypot(alpha,4).toFixed(2),681,327,paper,28);
}
export function bindOrbit(deck){
  const el=document.querySelector('#mk-1-6-13'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),p=instruments(c),road=plate(true),grid=plate(false);c.scale(2,2);
  const range=get('input'),play=get('.orb-play'),alt=get('.orb-alt');
  let step=0,ground=true,preview=false,value=0,last=0,frame=0;
  function draw(){
    c.drawImage(ground?road:grid,0,0,850,550);
    range.value=value;get('output').textContent=step===3?value.toFixed(1)+' rad/s²':Math.round(value)+'°';
    if(step===3)acceleration(c,p,value);else record(c,p,value*tau/360,ground,step);
    alt.textContent=step===0?(ground?'跟随轮心':'回到路边'):step===1?(value===180?'转一圈':'转半圈'):step===3?'复位':value===180?'最低点':'最高点';
    get('.orb-status').textContent=['每转 15° 记录一次灯的位置','白色　位矢　　青色　位移　　金色　走过的弧','速度和加速度分别使用独立的比例尺',value?'白色箭头表示合加速度':'切向分量为零，合加速度指向圆心','金色　轮心速度　　青色　相对速度　　白色　对地速度'][step];
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=value===360?'重播':'播放'}
  function tick(now){
    value=Math.min(360,value+Math.min(80,now-last)*.054);last=now;draw();
    if(value===360)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame)return stop();if(preview||value===360)value=0;preview=false;
    last=performance.now();play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  range.oninput=()=>{preview=false;value=Number(range.value);stop();draw()};
  range.onpointerup=()=>range.blur();
  range.onkeydown=e=>{if(e.key==='Escape'||e.key==='Enter')range.blur()};
  alt.onclick=()=>{
    if(step===0)ground=!ground;
    else {value=step===3?3:value===180?(step===1?360:0):180;stop()}
    draw();
  };
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.orb-story>div').forEach((n,i)=>n.hidden=i!==step);
    preview=step===0;ground=step===0||step===4;value=[290,180,125,3,0][step];
    play.hidden=step===3;alt.hidden=step===2;
    range.max=step===3?4:360;range.step=step===3 ? .1 : 1;
    get('label').textContent=step===3?'角加速度':'转角';stop();draw();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}