const rad=Math.PI/180, gold='#ffbd55', mint='#73ffe3', ivory='#fff5d7';
function crossing(angle){
  const a=angle*rad;
  return {dx:4000*(.5-Math.sin(a))/Math.cos(a),minutes:4000/(66*Math.cos(a))};
}
function landscape(){
  const base=document.createElement('canvas');
  base.width=1700;base.height=1100;
  const c=base.getContext('2d');c.scale(2,2);
  const g=c.createLinearGradient(0,0,0,550);
  ['#082d44','#175269','#267578','#155568','#092f41'].forEach((color,i)=>g.addColorStop(i/4,color));
  c.fillStyle=g;c.fillRect(0,0,850,550);
  let seed=83;
  const rng=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<600;i++){
    const x=rng()*850,y=rng()*550;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+35,y-4,x+60*rng()+36,y);
    c.strokeStyle=i%3?'#bce3ca20':'#0c253946';c.stroke();
  }
  for(let side=0;side<2;side++){
    c.save();if(side){c.translate(850,550);c.rotate(Math.PI)}
    for(let i=0;i<9;i++){
      c.fillStyle=['#97d5b32a','#abcfa940','#ebd295','#baa267','#7d895a','#426650','#235242','#173e36','#102e2f'][i];
      c.beginPath();c.moveTo(0,0);
      for(let x=0;x<=850;x+=2)c.lineTo(x,96-i*9+4*Math.sin(x/32+i/3)+3*Math.sin(x/8)+rng()*3);
      c.lineTo(850,0);c.fill();
    }
    for(let i=0;i<125;i++){
      const x=rng()*850,y=rng()*51,r=6+rng()*17;
      for(let j=0;j<3;j++){
        c.beginPath();c.arc(x+j*2,y-j*4,r-j*2,0,Math.PI*2);
        c.fillStyle=['#102a2c99','#173f37',rng()<.17?'#c57441':'#50754a'][j];c.fill();
      }
    }
    c.restore();
  }
  return base;
}
export function bindFerry(deck){
  const el=document.querySelector('#mk-1-6-07'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),base=landscape();c.scale(2,2);
  const slider=get('input'),play=get('.fr-play'),check=get('.fr-check'),proof=get('.fr-proof');
  const X=360,Y=457,H=364,top=Y-H;
  let step=0,angle=0,time=0,last=0,frame=0;
  function line(x,y,a,b,color,w=3,dash=[]){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.setLineDash(dash);c.strokeStyle=color;c.lineWidth=w;c.stroke();c.setLineDash([]);
  }
  function arrow(x,y,a,b,color){
    line(x,y,a,b,'#0c3142',10);line(x,y,a,b,color,6);
    c.save();c.translate(a,b);c.rotate(Math.atan2(b-y,a-x));
    c.fillStyle=color;c.beginPath();c.moveTo(0,0);c.lineTo(-20,-10);c.lineTo(-20,10);c.fill();c.restore();
  }
  function label(s,x,y,color=ivory,size=27){
    c.textAlign='center';c.textBaseline='middle';c.font='600 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
    c.strokeStyle='#0b303c';c.lineWidth=7;c.lineJoin='round';c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function boat(a,color){
    const {dx,minutes}=crossing(a),f=Math.min(1,time/minutes);
    const x=X+dx*H/4000*f,y=Y-f*H;
    if(step!==1&&step!==2)line(X,Y,x,y,color,5);
    c.save();c.translate(x,y);c.rotate(-a*rad);
    for(const k of [-1,1]){
      line(0,0,27*k,14,'#ffdb91',3);line(21*k,11,31*k,17,'#d58746',6);
    }
    c.beginPath();c.moveTo(0,-32);c.quadraticCurveTo(22,-9,9,26);c.lineTo(-9,26);c.quadraticCurveTo(-22,-9,0,-32);
    c.fillStyle='#a33c21';c.fill();c.strokeStyle=color;c.lineWidth=4;c.stroke();
    line(-9,13,9,13,ivory,4);line(-9,-11,9,-11,ivory,4);
    c.fillStyle=gold;c.beginPath();c.arc(0,0,7,0,7);c.fill();c.restore();
  }
  function draw(){
    c.drawImage(base,0,0,850,550);
    const {dx,minutes}=crossing(angle),end=X+dx*H/4000;
    for(let i=0;i<45;i++){
      const x=(i*313+Math.sin(i*23)*125+time*60*.55*H/4000+950)%950-90,y=122+i*97%310;
      line(x,y,x+42,y,'#c3fff678',2);
    }
    arrow(639,155,789,155,mint);label('水流  0.55 m/s',713,124,mint,24);
    line(68,top,68,Y,ivory,2);for(const y of [top,Y])line(57,y,79,y,ivory);
    label('4 000 m',77,275,ivory,24);
    for(const [s,x,y] of [['A',X,515],['B',X,36],['C',X+H/2,36]]){
      if(s==='C'&&(step===0||step===2||step===4))continue;
      const edge=y<100?top:Y;
      line(x,edge,x,y<100?48:502,'#582e25',27);
      for(let i=0;i<7;i++)line(x-14,edge+(y<100?-1:1)*i*7,x+14,edge+(y<100?-1:1)*i*7,'#e3b372',5);
      label(s,x,y,ivory,34);
    }
    if(step===4){
      line(X,top,X+H/8,top,mint,15);label('靠岸区',X+122,65,mint);
    }
    line(X,Y,X,top,'#ffefd2ab',3,[6,7]);
    if(step||time>=minutes)line(X,Y,end,top,ivory,3,[12,8]);
    if(step===3)line(X,Y,X+H/2,top,gold,4,[10,8]);
    if(step===1||step===2){
      const a=angle*rad,x=X-200*Math.sin(a),y=Y-200*Math.cos(a);
      arrow(X,Y,x,y,gold);arrow(x,y,x+100,y,mint);arrow(X,Y,x+100,y,ivory);
      label('1.10',x-42,y+70,gold);label('0.55',x+50,y-28,mint);
      if(step===2){
        c.beginPath();c.arc(X,Y,105,-120*rad,-90*rad);c.strokeStyle=gold;c.lineWidth=3;c.stroke();
        label('30°',X-40,Y-133,gold,23);
      }else label('2 000 m',X+91,top+37);
    }
    if(step===3){
      label('直达 B',X-84,191);label('最快到 C',X+213,230,gold);
      if(time>0)boat(0,gold);
    }
    boat(angle,ivory);
    get('.fr-status').textContent='用时 '+time.toFixed(1)+' 分钟　'+
      (step===3?(time>=crossing(0).minutes?'C 已靠岸　'+(time>=minutes?'B 已靠岸':'距 B 还差 '+Math.round(4000*(1-time/minutes))+' m'):'两船同步计时'):
      step===0&&time<minutes?'船头朝正对岸':(Math.abs(dx)<.01?'正对岸 B':(dx>0?'下游 ':'上游 ')+Math.round(Math.abs(dx))+' m')+'　全程 '+minutes.toFixed(1)+' 分钟');
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=time>=crossing(angle).minutes?'重播':time?'继续':'开船'}
  function tick(now){
    const next=time+Math.min(80,now-last)/100,first=crossing(0).minutes;
    if(step===3&&time<first&&next>=first){
      time=first;draw();stop();return;
    }
    time=Math.min(crossing(angle).minutes,next);last=now;draw();
    if(time>=crossing(angle).minutes)stop();else frame=requestAnimationFrame(tick);
  }
  function reset(){time=0;stop();draw()}
  play.onclick=()=>{
    if(frame)return stop();
    if(time>=crossing(angle).minutes)time=0;
    play.textContent='暂停';last=performance.now();frame=requestAnimationFrame(tick);
  };
  get('.fr-reset').onclick=reset;
  slider.oninput=()=>{
    angle=Number(slider.value);get('output').textContent=angle+'°';
    get('.fr-live').textContent=angle<23?'漂得太远，再向上游偏一点。':angle>30?'越过了 B，减小偏角。':angle===23?'成功！这是用时最短的整数偏角。':'可以靠岸。还能更快吗？';
    reset();
  };
  function explain(show){proof.hidden=!show;check.setAttribute('aria-expanded',String(show));check.textContent=show?'收起推理':'查看推理'}
  check.onclick=()=>explain(proof.hidden);
  const votes=[...el.querySelectorAll('.fr-vote button')];
  votes.forEach((b,i)=>b.onclick=()=>{
    votes.forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    get('.fr-story small').textContent=['水流向右。船有向左的速度分量吗？','想想看，船横渡时水还在流动吗？','正确！水流把船带向下游。开船验证。'][i];
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.fr-story>div').forEach((n,i)=>n.hidden=i!==step);
    get('.fr-speed').hidden=step!==4;get('.fr-key').hidden=step!==1&&step!==2;
    votes.forEach(n=>n.removeAttribute('aria-pressed'));explain(false);
    get('.fr-story small').textContent='先预测，再开船。观察船头朝向和实际航迹。';
    angle=[0,0,30,30,15][step];slider.value=angle;
    if(step===4)slider.oninput();else reset();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}