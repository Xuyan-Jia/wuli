const gold='#ffca75',aqua='#85f4df',ivory='#fff1ce',navy='#102037',tau=Math.PI*2;
function pens(c){
  function line(x,y,a,b,color,w=2,dash=[]){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([]);
  }
  function polygon(points,color){
    c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();c.fillStyle=color;c.fill();
  }
  function disc(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
  }
  function label(s,x,y,color=ivory,size=26){
    c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.lineJoin='round';c.strokeStyle=navy;c.lineWidth=7;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function arrow(x,y,a,b,color){
    const d=Math.hypot(a-x,b-y);if(d<1)return;
    c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));const h=Math.min(d*.5,22);
    line(0,0,d-h+1,0,color,6);polygon([[d,0],[d-h,-h*.46],[d-h,h*.46]],color);c.restore();
  }
  return {line,label,disc,polygon,arrow};
}
function dusk(){
  const b=document.createElement('canvas');b.width=1700;b.height=1100;
  const c=b.getContext('2d');c.scale(2,2);const {line,disc,polygon}=pens(c);
  const g=c.createLinearGradient(0,0,0,550);
  ['#0a1e39','#3d637d','#da9477','#263b4d','#0b1930'].forEach((s,i)=>g.addColorStop(i/4,s));
  c.fillStyle=g;c.fillRect(0,0,850,550);
  disc(657,160,81,'#ffc48a');disc(657,160,74,'#ffda9f');
  for(let j=0;j<3;j++){
    const ridge=[[0,450]];
    for(let x=0;x<=850;x+=2)ridge.push([x,182+j*56+40*Math.sin(x/114+j)+18*Math.cos(x/43)+3*Math.sin(x*.7)]);
    polygon([...ridge,[850,450]],['#465774','#293e59','#182c43'][j]);
  }
  for(let i=0;i<230;i++){
    const x=i*137%858,y=315+i*59%85;
    line(x,y,x+5,y,i%3?gold:'#a6e6ff',2);
  }
  line(0,408,850,408,'#91abac',5);
  for(let i=0;i<380;i++){
    const x=i*101%872-25,y=410+(i*37)%141;
    line(x,y,x+14+i%47,y,i%3?'#8bb4c13b':'#ffbf6933',1.5);
  }
  return b;
}
function truck(c,p,u,t){
  const {polygon,line,disc}=p;
  line(112,384,755,384,'#0a192e',34);
  polygon([[585,372],[610,258],[639,242],[716,242],[766,320],[789,330],[789,382],[585,382]],'#bb4729');
  polygon([[628,260],[707,260],[747,315],[616,315]],'#142d42');
  line(677,260,677,316,'#d77a47',7);line(641,247,717,247,'#ffce89',6);
  line(594,348,788,348,'#ef9755',6);line(614,330,639,330,'#f2cc90',5);
  line(777,344,790,344,'#fff5b3',15);
  polygon([[790,337],[850,317],[850,378],[790,350]],'#ffdf8640');
  polygon([[139,201],[535,201],[535,332],[139,332]],'#071c30cf');
  for(let i=0;i<=4;i++)line(139+i*99,201,139+i*99,332,'#846444',5);
  polygon([[139,201],[139,184],[155,168],[519,168],[535,184],[535,201]],'#e9b978');
  for(let i=0;i<4;i++)line(155+i*120,169,147+i*127,200,'#995834',5);
  line(139,201,535,201,'#ffde9e',5);
  polygon([[111,332],[576,332],[576,380],[111,380]],'#ad3924');
  line(111,333,576,333,'#ffb969',5);
  line(111,362,576,362,'#ef7e43',4);
  for(let i=0;i<10;i++)line(120+i*49,335,120+i*49,378,'#722d27',4);
  for(const x of [200,300,694]){
    for(const [r,s] of [[44,'#071221'],[32,'#343e49'],[27,'#152438'],[17,'#d8844f'],[8,'#ffe0a8']])disc(x,399,r,s);
    for(let i=0;i<6;i++){
      const a=i*tau/6+u*t*65/44;
      disc(x+23*Math.cos(a),399+23*Math.sin(a),2.8,'#e2b783');
    }
  }
  for(let i=0;i<6;i++){
    const x=200*i-(u*t*65)%200;line(x,471,x+106,471,'#fbd6948c',4);
  }
}
function rain(c,p,vx,vy,t){
  const {line,polygon,arrow}=p,k=vx/vy;
  // Back-trace to the canopy plane. Only drops missing the roof can enter the bay.
  c.save();c.beginPath();c.rect(0,0,850,168);c.rect(0,168,139,164);c.rect(535,168,315,164);c.rect(139,201,396,131);c.clip();
  for(let i=0;i<320;i++){
    const y=(i*137.73+t*vy*65)%420-28;
    const atRoof=(i*331.73+Math.sin(i*17)*29)%1450-300;
    if(y>=201&&atRoof>=139&&atRoof<=535)continue;
    const x=atRoof+(y-201)*k,l=12+i%31;
    line(x-k*l,y-l,x,y,i%4?'#b5e5f895':'#f8f4d7cb',i%3?1.6:2.6);
  }
  c.restore();
  if(!vx)return;
  const edge=vx>0?139:535,end=edge+131*k;
  polygon([[edge,201],[edge,332],[end,332]],'#5cebd83b');
  line(edge,332,end,332,aqua,7);
  arrow(edge-60*k,159,edge+105*k,324,aqua);
}
function vectors(c,p,u){
  const {line,label,arrow,disc}=p,X=136,Y=113,A=X+45*u,B=X+270,Q=Y+360;
  c.fillStyle='#102b3e';c.fillRect(0,0,850,550);
  for(let i=-2;i<=15;i++)line(X+i*45,0,X+i*45,550,'#8ac8c333',1);
  for(let j=-2;j<=9;j++)line(0,Y+j*45,850,Y+j*45,'#8ac8c333',1);
  line(X,Y,770,Y,'#badada',2,[9,7]);line(B,Y,B,Q,'#badada',2,[7,7]);
  arrow(X,Y,A,Y,gold);arrow(X,Y,B,Q,ivory);arrow(A,Y,B,Q,aqua);
  c.beginPath();c.arc(X,Y,43,0,Math.atan2(8,6));c.strokeStyle=gold;c.lineWidth=3;c.stroke();
  label('α',X+58,Y+28,gold,26);
  disc(X,Y,5,ivory);label('O',X-27,Y-16);
  label('车对地  '+u,Math.max(210,(X+A)/2),60,gold);
  label('雨对地  10',155,300);line(233,300,274,300,ivory);
  label('雨对车',677,292,aqua,28);
  line((A+B)/2+10,292,615,292,aqua);
  label('单位　m/s',722,493,ivory,24);
}
export function bindCanopy(deck){
  const el=document.querySelector('#mk-1-6-11'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),base=dusk(),p=pens(c);c.scale(2,2);
  const range=get('input'),play=get('.cp-play'),check=get('.cp-check'),proof=get('.cp-proof');
  const votes=[...el.querySelectorAll('.cp-vote button')];
  let step=0,u=2,time=0,last=0,frame=0;
  function draw(){
    const x=(step===4?12:6)-u,y=step===4?9:8;
    if(step===1||step===2){vectors(c,p,u);return}
    c.drawImage(base,0,0,850,550);
    truck(c,p,u,time);rain(c,p,x,y,time);
    p.label('随车观察',111,49);
    p.label('车头向右',741,49,gold);
    p.label(x===0?'雨线竖直':x>0?'从后端进雨':'从前端进雨',336,267,aqua,32);
    p.label('车尾',139,511);p.label('车头',725,511);
  }
  function setSpeed(v){
    u=v;range.value=u;get('output').textContent=u.toFixed(1)+' m/s';
    const x=(step===4?12:6)-u;
    get('.cp-status').textContent=step===0?(x?'青色区域表示雨滴能直接飘入的范围':'车篷截住雨滴，两个开口都不进雨'):step===3?'水平分量 '+(x>0?'+':'')+x.toFixed(1)+' m/s　　'+(x===0?'雨线竖直':'偏离竖直向'+(x>0?'右':'左')+' '+(Math.atan(Math.abs(x)/8)*180/Math.PI).toFixed(1)+'°'):step===2?'车速 6 m/s　　雨滴相对车厢的速率 8 m/s':
      '雨对车的水平分量　'+(x>0?'+':'')+x.toFixed(1)+' m/s　　向右为正';
    get('.cp-live').textContent=x>0?'雨从后端飘入，试着加快一些。':x<0?'雨从前端飘入，试着放慢一些。':'两个开口都不进雨。还剩哪个速度分量？';
    draw();
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function tick(now){time+=Math.min(75,now-last)/1000;last=now;draw();frame=requestAnimationFrame(tick)}
  play.onclick=()=>{if(frame)return stop();last=performance.now();play.textContent='暂停';frame=requestAnimationFrame(tick)};
  function reset(){stop();time=0;setSpeed([2,2,6,10,6][step])}
  get('.cp-reset').onclick=reset;range.oninput=()=>setSpeed(+range.value);
  range.onpointerup=()=>range.blur();
  range.onkeydown=e=>{if(e.key==='Escape'||e.key==='Enter')range.blur()};
  function explain(show){proof.hidden=!show;check.textContent=show?'收起解答':'查看解答';check.setAttribute('aria-expanded',String(show))}
  check.onclick=()=>explain(proof.hidden);
  votes.forEach((b,i)=>b.onclick=()=>{
    votes.forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    get('.cp-story small').textContent=['把车速调到最大，看看车厢前端。','对。找一找，哪一档能让雨线竖直？','如果雨滴相对车只向下落，车篷能挡住它吗？'][i];
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  const compare=get('.cp-compare'),pair=get('.cp-pair');
  function compareSpeeds(show){
    pair.hidden=!show;compare.textContent=show?'收起比较':'比较两档';
    compare.setAttribute('aria-expanded',String(show));
  }
  compare.onclick=()=>compareSpeeds(pair.hidden);
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.cp-story>div').forEach((n,i)=>n.hidden=i!==step);
    get('.cp-controls').hidden=step===2;play.hidden=step===1;
    votes.forEach(b=>b.removeAttribute('aria-pressed'));
    get('.cp-story small').textContent='车篷恰好盖住整个车厢。拖动滑块，观察篷下的雨线。';
    range.max=step===4?18:12;range.min=step===1?2:0;explain(false);compareSpeeds(false);reset();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}