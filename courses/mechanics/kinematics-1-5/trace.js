import {prepareArt} from '../../../shared/components/prepare-art.js';
import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
const mint='#70ffcf',gold='#ffbd5d',white='#fff6dc',dim='#bbd9d2';
const radians=d=>d*Math.PI/180;
function position(d,k,correct){
  const a=radians(d),u=(Math.sin(a)/k)**2;
  // Rationalized difference avoids cancellation near the ends of the stroke.
  const drop=u/(1+Math.sqrt(1-u));
  const y=Math.cos(a)-k*drop;
  const error=correct?k*drop*drop/2:k*drop;
  return {y,error,estimate:y+error};
}
function pen(c,scale=true){
  if(scale)scaleCanvas(c);
  function path(points,color,w=2,dash=[]){
    c.beginPath();c.setLineDash(dash);
    for(const [x,y] of points)c.lineTo(x,y);
    c.lineWidth=w;c.strokeStyle=color;c.stroke();c.setLineDash([]);
  }
  function dot(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill();
  }
  function text(s,x,y,color=dim,align='center'){
    c.font='25px "PingFang SC","Noto Sans CJK SC",sans-serif';c.fillStyle=color;
    c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);
  }
  return {c,path,dot,text};
}
function mechanism({c,path,dot},d,k,y){
  const a=radians(d),x=345-31*(k+y),pin=[345-31*Math.cos(a),63-31*Math.sin(a)];
  c.clearRect(0,0,400,126);
  dot(345,63,48,'#3b6867');dot(345,63,45,'#0c292d');
  for(let n=0;n<36;n++){
    const t=n*Math.PI/18;
    path([48,n%3?52:56].map(r=>[345+r*Math.cos(t),63+r*Math.sin(t)]),dim);
  }
  path([[15,63],[395,63]],'#59837e',1,[5,6]);
  for(const h of [36,90])path([[18,h],[295,h]],'#7da29c',3);
  c.fillStyle=mint;c.fillRect(x-21,40,42,46);
  c.fillStyle='#143f43';c.fillRect(x-15,40,5,46);
  path([[345,63],pin],gold,16);
  path([[x,63],pin],'#071e24',14);path([[x,63],pin],dim,8);
  for(const [u,v] of [[345,63],pin,[x,63]]){dot(u,v,9,white);dot(u,v,5,'#102c30')}
}
function graph(scope,k,correct,challenge){
  const bg=document.createElement('canvas');
  bg.width=scope.c.canvas.width;bg.height=scope.c.canvas.height;
  const {c,path,text}=pen(bg.getContext('2d'),false);
  c.scale(bg.width/840,bg.height/496);
  const X=d=>104+d*1.94,Y=y=>153-y*119;
  const limit=challenge ? .02 : correct ? .006 : .2;
  const E=e=>434-e*110/limit;
  c.fillStyle='#061d20';c.fillRect(0,0,840,496);
  for(let d=0;d<=360;d+=15){
    path([[X(d),18],[X(d),434]],d%90?'#163638':'#406460',d%90?1:2);
    if(d%90===0)text(d+'°',X(d),466);
  }
  for(let i=-4;i<=4;i++){
    const y=Y(i/4);path([[104,y],[803,y]],i?'#204548':'#72908a',i?1:2);
    if(i%4===0)text(['−r','0','r'][i/4+1],80,y,dim,'right');
  }
  for(let i=0;i<=4;i++)path([[104,E(i*limit/4)],[803,E(i*limit/4)]],i?'#295052':'#72908a',1.5);
  text(limit+'r',94,324,dim,'right');text('0',87,434,dim,'right');
  text('位置',17,90,mint,'left');text('误差',17,380,gold,'left');
  if(correct)text(challenge?'误差轴 ×10':'误差轴 ×33.3',453,305,white);
  if(challenge)path([[104,E(.003)],[803,E(.003)]],white,2,[5,7]);
  const exact=[],approx=[],err=[];
  for(let d=0;d<=360;d++){
    const p=position(d,k,correct);
    exact.push([X(d),Y(p.y)]);approx.push([X(d),Y(p.estimate)]);err.push([X(d),E(p.error)]);
  }
  c.beginPath();c.moveTo(104,434);for(const pt of err)c.lineTo(...pt);c.closePath();
  const g=c.createLinearGradient(0,324,0,434);g.addColorStop(0,'#ffb95863');g.addColorStop(1,'#ffc56708');
  c.fillStyle=g;c.fill();c.shadowColor=mint;c.shadowBlur=c.canvas.width<1680?0:14;path(exact,mint,6);
  c.shadowColor=gold;path(err,gold,4);c.shadowBlur=0;path(approx,gold,3.5,[13,10]);
  return d=>{
    const {c,path,dot}=scope;
    c.drawImage(bg,0,0,840,496);
    const p=position(d,k,correct);
    path([[X(d),9],[X(d),436]],white,2,[6,5]);
    for(const [v,color] of [[Y(p.estimate),gold],[Y(p.y),mint],[E(p.error),gold]]){
      dot(X(d),v,10,'#092125');dot(X(d),v,7,color);
    }
  };
}
export function bindTrace(deck){
  const el=document.querySelector('#mk-1-5-09'),get=s=>el.querySelector(s);
  const scope=pen(get('.t9-scope').getContext('2d')),model=pen(get('.t9-model').getContext('2d'));
  const dial=get('.t9-controls input'),rod=get('.t9-rod input'),run=get('.t9-run'),toggle=get('.t9-switch');
  const answer=get('.t9-answer'),proof=get('.t9-proof'),prompt=get('.t9-story small');
  const [val,err]=el.querySelectorAll('.t9-data output');
  let step=0,correct,k,paint,frame=0,time,phase;
  function draw(){
    const d=Number(dial.value),p=position(d,k,correct);
    paint(d);mechanism(model,d,k,p.y);
    get('.t9-key output').textContent='φ = '+d+'°';
    val.textContent='精确位置　'+(Math.abs(p.y)<.00005?0:p.y).toFixed(4)+' r';
    err.textContent='误差　'+p.error.toFixed(4)+' r';
  }
  const plots=new Map();
  const cachePlots=scope.c.canvas.width*scope.c.canvas.height*16<=24*1024*1024;
  function plot(k,correct,challenge){
    if(k!==3 || !cachePlots)return graph(scope,k,correct,challenge);
    const key=Number(correct)+2*Number(challenge);
    if(!plots.has(key))plots.set(key,graph(scope,k,correct,challenge));
    return plots.get(key);
  }
  prepareArt(function*(){
    if(!cachePlots)return;
    plot(3,false,false);yield;
    plot(3,true,false);yield;
    plot(3,true,true);
  });
  let lastGraph;
  function refresh(){
    k=Number(rod.value);
    get('.t9-key span+span').textContent=correct?'┄　修正近似':'┄　余弦近似';
    toggle.textContent=correct?'对照余弦近似':'切回修正近似';
    const key=[k,correct,step===4].join('/');
    if(key!==lastGraph){
      paint=plot(k,correct,step===4);
      lastGraph=key;
    }
    const max=position(90,k,true).error;
    get('.t9-rod output').textContent='k = '+k;
    get('.t9-max').textContent='最大误差　'+max.toFixed(4)+' r';
    get('.t9-hint').textContent=max>=.003?'峰值高于白色虚线，再加长连杆。':position(90,k-1,true).error<.003?'达标了。试试再缩短一档。':'正好！再缩短一档就会超过限值。';
    draw();
  }
  function stop(){cancelAnimationFrame(frame);frame=0;run.textContent='播放'}
  function tick(t){
    phase=(phase+Math.min(60,t-time)*.04)%360;time=t;
    dial.value=Math.round(phase);draw();frame=requestAnimationFrame(tick);
  }
  function solution(open){
    proof.hidden=!open;answer.setAttribute('aria-expanded',String(open));answer.textContent=open?'收起答案':'核对答案';
  }
  function reset(){
    stop();correct=step>=2;rod.value=3;dial.value=step===0?45:90;
    solution(false);prompt.textContent='拖动光标，比较两条曲线的竖直间距。';
    el.querySelectorAll('.t9-vote button').forEach(b=>b.removeAttribute('aria-pressed'));refresh();
  }
  run.onclick=()=>{if(frame)return stop();time=performance.now();phase=Number(dial.value);run.textContent='暂停';frame=requestAnimationFrame(tick)};
  get('.t9-reset').onclick=reset;
  const chart=scope.c.canvas;
  function scrub(e){
    const rect=chart.getBoundingClientRect();
    stop();dial.value=Math.round(((e.clientX-rect.left)*840/rect.width-104)/1.94);
    draw();
  }
  chart.onpointerdown=e=>{
    if(e.button!==0)return;
    e.preventDefault();chart.setPointerCapture(e.pointerId);scrub(e);
  };
  chart.onpointermove=e=>{if(chart.hasPointerCapture(e.pointerId))scrub(e)};
  chart.onclick=e=>e.stopPropagation();
  dial.oninput=()=>{stop();draw()};rod.oninput=refresh;
  toggle.onclick=()=>{correct=!correct;refresh()};answer.onclick=()=>solution(proof.hidden);
  el.querySelectorAll('.t9-vote button').forEach((b,i)=>b.onclick=()=>{
    stop();dial.value=i?90:0;draw();
    el.querySelectorAll('.t9-vote button').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    prompt.textContent=i?'正确！90° 和 270° 时，误差达到峰值。':'两端的连杆恰好水平，误差为零。再找找峰值。';
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.t9-story>div').forEach((node,i)=>node.hidden=i!==step);reset();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,update);
  update();
}
