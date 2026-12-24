const rad=Math.PI/180, gold='#ffbe5d', jade='#6cf2cf', paper='#fff5dd', ink='#09283b';
function riverData(speed,degrees){
  const a=degrees*rad, t=300/Math.cos(a);
  return {a,t,x:(speed-Math.sin(a))*t,alpha:Math.atan2(Math.cos(a),speed-Math.sin(a))};
}
function brush(c){
  function line(x,y,u,v,color,width=3,dash=[]){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;
    c.setLineDash(dash);c.stroke();c.setLineDash([]);
  }
  function arc(x,y,r,a,b,color,w=2){
    c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function label(s,x,y,color=paper,size=27){
    c.textAlign='center';c.textBaseline='middle';c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
    c.strokeStyle=ink;c.lineWidth=7;c.lineJoin='round';c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function arrow(x,y,u,v,color){
    line(x,y,u,v,ink,11);line(x,y,u,v,color,6);
    c.save();c.translate(u,v);c.rotate(Math.atan2(v-y,u-x));
    c.beginPath();c.moveTo(0,0);c.lineTo(-22,-10);c.lineTo(-22,10);c.fillStyle=color;c.fill();c.restore();
  }
  return {line,arc,label,arrow};
}
function background(map){
  const b=document.createElement('canvas');b.width=1700;b.height=1100;
  const c=b.getContext('2d');c.scale(2,2);
  const {line,arc}=brush(c);
  const g=c.createLinearGradient(0,0,0,550);
  g.addColorStop(0,ink);g.addColorStop(.48,map?'#116478':'#104557');g.addColorStop(1,'#061d32');
  c.fillStyle=g;c.fillRect(0,0,850,550);
  if(!map){
    for(let x=0;x<850;x+=35)line(x,0,x,550,'#aee5cf18',1);
    for(let y=0;y<550;y+=35)line(0,y,850,y,'#aee5cf18',1);
    return b;
  }
  for(let i=0;i<340;i++){
    const x=i*317%918-68,y=139+i*97%262;
    line(x,y,x+16+i%63,y,i%3?'#9ceee132':'#09283b44',1+i%2);
  }
  for(let side=0;side<2;side++){
    c.save();if(side){c.translate(850,550);c.rotate(Math.PI)}
    for(let j=0;j<14;j++){
      c.fillStyle=['#8de5da40','#b7e7d29a','#ecd19a','#b59462','#88694a','#495c4d','#254e47','#204240','#133739'][Math.min(8,j)];
      c.beginPath();c.moveTo(0,0);
      for(let x=0;x<=850;x+=2)c.lineTo(x,132-j*8+(2+j)*Math.sin(x/42+j*.31)+2*Math.sin(x/8));
      c.lineTo(850,0);c.fill();
    }
    for(let i=0;i<18;i++){
      const x=i*117%900,y=i*73%55-10;
      for(let r=4;r<48;r+=5)arc(x,y,r,0,Math.PI*2,i%2?'#ffcd7955':'#bcf6dd52',1.4);
    }
    c.restore();
  }
  return b;
}
function chart(c,p,u,data,step){
  const {line,arc,label,arrow}=p,{a,alpha}=data;
  const X=100,Y=335,R=175,C=X+u*R,x=C-R*Math.sin(a),y=Y-R*Math.cos(a);
  line(X,510,X,54,'#dfffea66',2,[7,7]);line(X,Y,799,Y,'#dfffea66',2);
  c.beginPath();c.arc(C,Y,R,0,2*Math.PI);c.fillStyle='#2ea78b32';c.fill();
  arc(C,Y,R,0,Math.PI*2,'#84c9c6',3);arc(C,Y,R,Math.PI,2*Math.PI,paper,3);
  const best=Math.asin(1/u);
  if(step>=2){
    const d=285/Math.sin(best);
    line(X,Y,X+d*Math.cos(best),Y-285,'#ffae75',3,[9,8]);
    label('切线',X+d*Math.cos(best)+36,53,'#ffae75',25);
  }
  arrow(X,Y,C,Y,jade);arrow(C,Y,x,y,gold);arrow(X,Y,x,y,paper);
  arc(X,Y,74,-alpha,0,paper,2);
  label('α',X+101*Math.cos(alpha/2),Y-101*Math.sin(alpha/2),paper,28);
  if(Math.abs(a-best)<.0001){
    c.save();c.translate(x,y);c.rotate(-alpha);
    line(-23,0,-23,23,paper);line(-23,23,0,23,paper);c.restore();
  }
  label('O',X-24,Y+18);label('C',C+9,Y+34,jade);label('P',x-18,y-31);
  label('速度空间　/　m/s',152,47,paper,25);
  for(const [i,s] of ['船对岸','船对水','水对岸'].entries()){
    const color=[paper,gold,jade][i];line(661,401+i*47,704,401+i*47,color,6);label(s,767,401+i*47,color,25);
  }
}
function mapView(c,p,u,data,step,f){
  const {line,label,arrow}=p,{a,x,t}=data;
  const X=104,Y=410,H=270,end=X+.9*x;
  for(let i=0;i<29;i++){
    const k=(i*241+u*f*t*.9)%940-80,y=155+i*101%240;
    line(k,y,k+52,y,'#a8f5eb85',2);
  }
  line(X,Y,X,140,paper,2,[7,6]);label('300 m',56,274,paper,24);
  label('A',X,465,paper,32);label('B',X,92,paper,32);
  if(step===4){line(X,140,X+207,140,jade,13);label('靠岸区',211,108,jade,24)}
  if(step===3&&Math.abs(a-30*rad)>.001){
    line(X,Y,X+.9*300*Math.sqrt(3),140,gold,4,[8,7]);
    label('30° 航迹',414,177,gold,24);
  }
  line(X,Y,end,140,paper,3,[12,8]);
  const bx=X+(end-X)*f,by=Y-H*f;
  line(X,Y,bx,by,paper,5);
  line(X,64,end,64,paper,2);for(const k of [X,end])line(k,54,k,74,paper,3);
  label('漂移  '+x.toFixed(1)+' m',(end+X)/2,37);
  line(end,74,end,140,paper,2,[5,5]);if(f<.92)label('落点',end,98,gold,25);
  arrow(576,363,778,363,jade);label('水流  '+u+' m/s',677,327,jade);
  c.save();c.translate(bx,by);c.rotate(-a);
  if(f<.72)arrow(0,-30,0,-86,gold);
  for(const i of [-1,1])line(0,0,32*i,16,gold,5);
  c.beginPath();c.moveTo(0,-34);c.quadraticCurveTo(22,-12,10,25);c.lineTo(-10,25);c.quadraticCurveTo(-22,-12,0,-34);
  c.fillStyle='#a83b20';c.fill();c.strokeStyle=paper;c.lineWidth=4;c.stroke();
  line(-10,12,10,12,paper);line(-10,-11,10,-11,paper);
  c.fillStyle=gold;c.beginPath();c.arc(0,0,7,0,7);c.fill();c.restore();
  label('船头方向',315,489,gold,25);label('实际航迹',545,489,paper,25);
  line(193,489,238,489,gold,5);line(425,489,470,489,paper,4,[8,5]);
}
export function bindDrift(deck){
  const el=document.querySelector('#mk-1-6-08'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),p=brush(c),bases=[background(false),background(true)];
  c.scale(2,2);
  const play=get('.dr-play'),toggle=get('.dr-reset'),slider=get('input'),check=get('.dr-check'),proof=get('.dr-proof');
  const votes=[...el.querySelectorAll('.dr-vote button')];
  let step=0,u=2,map=true,f=0,frame=0,last=0;
  function paint(){
    const angle=Number(slider.value),data=riverData(u,angle);
    c.drawImage(bases[Number(map)],0,0,850,550);
    if(map)mapView(c,p,u,data,step,f);else chart(c,p,u,data,step);
    get('output').textContent=angle+'°';
    get('.dr-status').textContent='航迹倾角 '+(data.alpha/rad).toFixed(2)+'°　漂移 '+data.x.toFixed(1)+' m　横渡用时 '+data.t.toFixed(1)+' s';
    get('.dr-live').textContent=data.x>230?'超过 230 m，试着调整偏角。':angle===53?'整度最优！漂移约 225 m。':'可以靠岸。再试试能否漂得更近。';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=!map?'看航迹':f>=1?'重播':f?'继续':'开船'}
  function reset(){f=0;stop();toggle.textContent=map?'速度圆':'复位';paint()}
  function run(now){
    f=Math.min(1,f+Math.min(80,now-last)*.075/riverData(u,+slider.value).t);last=now;paint();
    if(f===1)stop();else frame=requestAnimationFrame(run);
  }
  play.onclick=()=>{
    if(!map){map=true;reset();return}
    if(frame)return stop();
    if(f===1)f=0;
    play.textContent='暂停';last=performance.now();frame=requestAnimationFrame(run);
  };
  toggle.onclick=()=>{
    if(map){map=false}else slider.value=[0,15,30,30,30][step];
    reset();
  };
  slider.oninput=reset;
  slider.onpointerup=()=>slider.blur();
  slider.onkeydown=e=>{if(e.key==='Escape'||e.key==='Enter')slider.blur()};
  function explain(open){proof.hidden=!open;check.textContent=open?'收起解答':'查看最优解';check.setAttribute('aria-expanded',String(open))}
  check.onclick=()=>explain(proof.hidden);
  votes.forEach((b,i)=>b.onclick=()=>{
    votes.forEach(n=>n.setAttribute('aria-pressed',String(b===n)));
    get('.dr-story small').textContent=['向下游的速度减小了，横渡用时呢？','比较两次横渡用时，再乘上下游速度。','正确。偏到 60° 时，横渡要用 600 秒。'][i];
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.dr-story>div').forEach((n,i)=>n.hidden=i!==step);
    votes.forEach(b=>b.removeAttribute('aria-pressed'));
    get('.dr-story small').textContent='以正对岸 B 为起点量漂移距离。先预测，再调节偏角试航。';
    u=step===4?1.25:2;map=step!==1&&step!==2;slider.value=[0,15,30,30,30][step];
    explain(false);reset();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}