// Example 6.4: normalized pendulum moment, small-angle model and exact numerical trace.
const G=9.8,OX=222,OY=103,L_SCALE=180,COMPARE_SCALE=140,FS=104,DEG=Math.PI/180,NS='http://www.w3.org/2000/svg';
const X0=492,XW=320,Y0=279,YAMP=143,N=3000,DU=1/1000,H=2*Math.PI*DU;
const clean=n=>Math.abs(n)<1e-10?0:n;
const signed=(n,d=3)=>Math.abs(n)<.5*10**(-d)?(0).toFixed(d):(n<0?'−':'+')+Math.abs(n).toFixed(d);
function node(tag,attrs={},text=''){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!=='')e.textContent=String(text);return e}
export function periodRatio(theta){let a=1,b=Math.cos(theta/2);for(let i=0;i<24&&Math.abs(a-b)>1e-14;i++){const aa=(a+b)/2;b=Math.sqrt(a*b);a=aa}return 1/a}
export function pendulumTrace(theta){
 const out=new Float64Array(N+1);let q=theta,w=0;out[0]=q;
 for(let i=1;i<=N;i++){
  const a1=w,b1=-Math.sin(q),a2=w+H*b1/2,b2=-Math.sin(q+H*a1/2),a3=w+H*b2/2,b3=-Math.sin(q+H*a2/2),a4=w+H*b3,b4=-Math.sin(q+H*a3);
  q+=H/6*(a1+2*a2+2*a3+a4);w+=H/6*(b1+2*b2+2*b3+b4);out[i]=q;
 }return out;
}
function sample(arr,u){const p=Math.max(0,Math.min(N,u/DU)),i=Math.floor(p);return i===N?arr[N]:arr[i]+(p-i)*(arr[i+1]-arr[i])}
function path(p){return 'M'+p.map(q=>q.map(v=>v.toFixed(3)).join(' ')).join(' L')}
function polar(theta,r){return [OX+r*Math.sin(theta),OY+r*Math.cos(theta)]}
function arc(from,to,r){const a=polar(from,r),b=polar(to,r);return `M${a[0]} ${a[1]} A${r} ${r} 0 0 ${to>from?0:1} ${b[0]} ${b[1]}`}
const momentX=t=>650+162*t/(Math.PI/3),momentY=m=>279-144*m;
export function initPendulum(deck){
 const slide=document.getElementById('mk-6-1-14');if(!slide)return;
 const get=id=>slide.querySelector('#vpd-'+id),panels=[...slide.querySelectorAll('.vpd-story>div')],as=get('angle-slider'),ls=get('length-slider'),ts=get('time-slider'),play=get('play');
 let step=0,angle=35,l=1,u=0,frame=0,trace=pendulumTrace(angle*DEG),lastR=-1,lastGraphAngle=-1;
 const show=(el,on)=>el.setAttribute('visibility',on?'visible':'hidden');
 for(const [id,fn] of [['moment-exact',t=>-Math.sin(t)],['moment-linear',t=>-t]]){
  get(id).setAttribute('d',path(Array.from({length:241},(_,i)=>{const q=-Math.PI/3+2*Math.PI/3*i/240;return [momentX(q),momentY(fn(q))]})));
 }
 function forceArrow(id,x,y,dx,dy,marker){
  const len=Math.hypot(dx,dy),el=get(id);el.setAttribute('d',`M${x} ${y}L${x+dx} ${y+dy}`);show(el,len>.001);
  if(marker){const m=get(marker),n=Math.min(14,Math.max(.01,len*.8));m.setAttribute('markerWidth',n);m.setAttribute('markerHeight',n)}
 }
 function drawGeometry(theta,thetaLin,showBoth){
  const r=(step===3?COMPARE_SCALE:L_SCALE)*l,[x,y]=polar(theta,r),[lx,ly]=polar(thetaLin,r);
  get('vertical').setAttribute('d',`M222 103V${OY+r+52}`);
  const ruleR=r+31;if(r!==lastR){lastR=r;get('rail').setAttribute('d',arc(-Math.PI/3,Math.PI/3,ruleR));
  const ticks=get('ticks');ticks.replaceChildren();
  for(let i=-60;i<=60;i+=5){const q=i*DEG,a=polar(q,ruleR-(i%15===0?10:5)),b=polar(q,ruleR+1);ticks.append(node('path',{d:`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,stroke:'#aabdb4','stroke-width':i%15===0?2:1,opacity:i%15===0?.8:.45}))}}
  get('rod').setAttribute('d',`M222 103L${x} ${y}`);get('bob').setAttribute('cx',x);get('bob').setAttribute('cy',y);
  get('approx-rod').setAttribute('d',`M222 103L${lx} ${ly}`);get('approx-bob').setAttribute('cx',lx);get('approx-bob').setAttribute('cy',ly);show(get('approx-rod'),showBoth);show(get('approx-bob'),showBoth);
  get('angle').setAttribute('d',Math.abs(theta)<1e-8?'':arc(0,theta,49));const [ax,ay]=polar(theta/2,62);get('angle-label').setAttribute('x',Math.abs(theta)<10*DEG?OX+(theta>=0?43:-61):ax+(theta>=0?11:-25));get('angle-label').setAttribute('y',Math.abs(theta)<10*DEG?OY+47:ay+9);
  const [llx,lly]=polar(theta,r*.56);get('l-label').setAttribute('x',llx-20);get('l-label').setAttribute('y',lly-4);
  if(step<2){
   const sn=Math.sin(theta),cs=Math.cos(theta),tx=-FS*sn*cs,ty=FS*sn*sn,rx=FS*cs*sn,ry=FS*cs*cs;
   forceArrow('gravity',x,y,0,FS,'ghead');forceArrow('tension',x,y,-rx,-ry,'thead');forceArrow('tangent',x,y,tx,ty,'fhead');forceArrow('radial',x,y,rx,ry);
   get('parallelogram').setAttribute('d',`M${x+tx} ${y+ty}L${x} ${y+FS}L${x+rx} ${y+ry}`);
   get('g-label').setAttribute('x',x+13);get('g-label').setAttribute('y',y+FS+14);
   get('t-label').setAttribute('x',x-rx+15);get('t-label').setAttribute('y',y-ry-3);
   get('f-label').setAttribute('x',x+tx-34);get('f-label').setAttribute('y',y+ty+23);show(get('f-label'),Math.abs(sn)>.035);
  }
 }
 function draw(){
  const q=angle*DEG,w0=Math.sqrt(G/l),T0=2*Math.PI/w0,ratio=periodRatio(q),exactT=T0*ratio,linear=q*Math.cos(2*Math.PI*u),exact=sample(trace,u);
  const theta=step<2?q:step===2?linear:exact;
  for(const [k,v] of Object.entries({angle,l,u,theta,linear,exact,ratio,T0,exactT,ws:w0,sin:Math.sin(q),angleError:1-Math.sin(q)/q}))slide.dataset[k]=v.toFixed(9);
  drawGeometry(theta,linear,step===3);
  if(step<2){
   const X=momentX(q),ye=momentY(-Math.sin(q)),yl=momentY(-q);
   get('moment-indicator').setAttribute('d',`M${X} 279V${ye}`);get('moment-dot').setAttribute('cx',X);get('moment-dot').setAttribute('cy',ye);get('linear-dot').setAttribute('cx',X);get('linear-dot').setAttribute('cy',yl);
  }else{
   const px=i=>X0+XW*i/N,py=v=>Y0-YAMP*v/q;
   if(angle!==lastGraphAngle){lastGraphAngle=angle;get('trace-exact').setAttribute('d',path(Array.from({length:601},(_,i)=>[px(i*5),py(trace[i*5])])));
   get('trace-linear').setAttribute('d',path(Array.from({length:601},(_,i)=>[px(i*5),py(q*Math.cos(2*Math.PI*i*5*DU))])));}
   const x=X0+XW*u/3;get('time-cursor').setAttribute('d',`M${x} 136V422`);get('time-exact').setAttribute('cx',x);get('time-exact').setAttribute('cy',py(exact));get('time-linear').setAttribute('cx',x);get('time-linear').setAttribute('cy',py(linear));
   get('y-top').textContent=angle;get('y-bottom').textContent='−'+angle;
  }
  as.value=angle;ls.value=Math.round(l*100);ts.value=Math.round(u*1000);
  get('angle-read').textContent=angle+'°';get('length-read').textContent=l.toFixed(2)+' m';get('time-read').textContent='t/T₀ = '+u.toFixed(3);play.textContent=frame?'暂停':u===3?'重播':u===0?'释放':'继续';
  get('moment-read').textContent='M/(mgl) = '+signed(-Math.sin(q));get('approx-read').textContent='−θ = '+signed(-q);get('error-read').textContent='差 '+((1-Math.sin(q)/q)*100).toFixed(2)+'%';
  get('T0').textContent='T₀ = '+T0.toFixed(3)+' s';get('T').textContent='T = '+exactT.toFixed(3)+' s';get('period-error').textContent='长 '+((ratio-1)*100).toFixed(2)+'%';
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();u=Math.max(0,Math.min(3,q));draw()}
 function setAngle(a){angle=a;trace=pendulumTrace(angle*DEG)}
 as.addEventListener('input',()=>{stop();setAngle(Number(as.value));u=step===3?2:0;draw()});
 ls.addEventListener('input',()=>{stop();l=Number(ls.value)/100;u=0;draw()});
 ts.addEventListener('input',()=>seek(Number(ts.value)/1000));get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 play.addEventListener('click',()=>{if(frame){seek(u);play.blur();return}const startU=u===3?0:u,start=performance.now(),period=2*Math.PI/Math.sqrt(G/l);function tick(now){u=Math.min(3,startU+(now-start)/(period*2800));frame=u<3?requestAnimationFrame(tick):0;draw()}frame=requestAnimationFrame(tick);u=startU;draw();play.blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
  get('angle-row').hidden=step===2;get('length-row').hidden=step<2;get('time-row').hidden=step<2;get('force-read').hidden=step>=2;get('period-read').hidden=step<2;get('approx-read').hidden=step!==1;get('error-read').hidden=step!==1;get('T').hidden=step!==3;get('period-error').hidden=step!==3;
  get('moment').style.display=step<2?'':'none';get('timegraph').style.display=step>=2?'':'none';get('forces').style.display=step<2?'':'none';show(get('model-note'),step>=2);show(get('moment-linear'),step===1);show(get('linear-dot'),step===1);show(get('linear-key'),step===1);
  for(const id of ['trace-exact','time-exact','exact-key'])show(get(id),step===3);
  get('graph-cap').textContent=step===3?'同一时间 t/T₀':'小角度运动 · t/T₀';
  get('cap').textContent=['绕 O 点的回复力矩','大角度处，正弦偏离直线','小角度：周期由摆长决定','精确方程与简谐近似'][step];
  get('note').textContent=['θ 正向取向右；释放瞬间的力与力矩。','|sin θ − θ| / |θ|：以弧度计算的相对误差。','θₘ = 5°；调整摆长，观察小角度周期。','同一 t/T₀；T 为精确周期，T₀ 为小角度周期。'][step];
  stop();l=step===0?1:l;setAngle([35,5,5,60][step]);u=step===3?2:0;draw();
 }
 for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);update();
}
