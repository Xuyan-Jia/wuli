const TAU=2*Math.PI,clean=z=>Math.abs(z)<1e-10?0:z,clamp=(z,a,b)=>Math.min(b,Math.max(a,z));
const cx=232,cy=243,r=155,phiDefault=Math.PI/3;
export function rotatingShadowState(u,phi){
 const theta=phi+TAU*u,thetaMod=(theta%TAU+TAU)%TAU,x=clean(Math.cos(theta)),v=clean(-Math.sin(theta)),a=-x;
 return {u,phi,theta,thetaMod,x,v,a,turn:TAU*u};
}
export function initRotatingShadow(deck){
 const slide=document.getElementById('mk-6-1-27'),get=id=>slide.querySelector('#vshadow-'+id),panels=slide.querySelectorAll('.vshadow-story>div');
 let step=0,u=0,phi=phiDefault,frame=0;
 const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)},show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
 const P=(t,rad=r)=>[cx+rad*Math.cos(t),cy-rad*Math.sin(t)],X=q=>495+313*q,centers={x:167,v:336,a:505},rows={x:466,v:537,a:594},Y=(id,z)=>centers[id]-50*z;
 const tickGroup=get('ticks');
 for(let i=0;i<36;i++){const t=i*TAU/36,[x1,y1]=P(t,i%3===0?158:162),[x2,y2]=P(t,166),el=document.createElementNS('http://www.w3.org/2000/svg','line');for(const [k,v] of Object.entries({x1,y1,x2,y2,'stroke-width':i%3===0?1.8:1}))el.setAttribute(k,v);tickGroup.append(el)}
 const fmt=z=>(z<0?'−':z>0?'+':'')+Math.abs(z).toFixed(3);
 function drawWaves(){
  for(const id of ['x','v','a'])set('wave-'+id,{d:Array.from({length:241},(_,i)=>{const q=i/240,z=rotatingShadowState(q,phi)[id];return `${i?'L':'M'}${X(q).toFixed(3)} ${Y(id,z).toFixed(3)}`}).join(' ')});
 }
 function draw(){
  const s=rotatingShadowState(u,phi);for(const [k,v] of Object.entries(s))slide.dataset[k]=String(v);
  const [ix,iy]=P(phi);set('initial',{d:`M${cx} ${cy}L${ix} ${iy}`});
  const t=s.thetaMod;const [ax,ay]=P(t,48);set('phase-arc',{d:t<1e-9?'':`M${cx+48} ${cy}A48 48 0 ${t>Math.PI?1:0} 0 ${ax} ${ay}`});
  for(const [id,lead] of [['x',0],['v',Math.PI/2],['a',Math.PI]]){
   const [xx,yy]=P(s.theta+lead),barX=cx+r*s[id];
   set('vector-'+id,{d:`M${cx} ${cy}L${xx} ${yy}`});
   const [tx,ty]=P(s.theta+lead,122);set('tip-'+id,{x:tx+15*Math.sin(s.theta+lead),y:ty+15*Math.cos(s.theta+lead)+7});
   set('line-'+id,{d:`M${xx} ${yy}V${rows[id]}`});
   if(id==='x'){set('beam-x',{d:`M${xx-5} ${yy}L${xx+5} ${yy}L${barX+11} 466H${barX-11}Z`});set('oscillator',{x:barX-13});set('diameter-dot',{cx:barX})}
   else{set('bar-'+id,{d:`M${cx} ${rows[id]}H${barX}`});set('dot-'+id,{cx:barX})}
   const xxT=X(u),yyT=Y(id,s[id]);set('cursor-'+id,{d:`M${xxT} ${centers[id]-50}V${centers[id]+50}`});set('wave-dot-'+id,{cx:xxT,cy:yyT});get('read-'+id).textContent=fmt(s[id]);
  }
  get('phi-read').textContent=phi.toFixed(3)+' rad';get('turn-read').textContent=s.turn.toFixed(3)+' rad';get('theta-read').textContent=s.theta.toFixed(3)+' rad';
  const pair1=Math.abs(s.theta-Math.PI/3)<1e-9,pair5=Math.abs(s.theta-5*Math.PI/3)<1e-9;
  get('pair-v').textContent=pair1?'v/(Aω) = −√3/2':pair5?'v/(Aω) = +√3/2':'v/(Aω) = '+fmt(s.v);
  get('phase-1').setAttribute('aria-pressed',String(pair1));get('phase-5').setAttribute('aria-pressed',String(pair5));
  get('time').value=Math.round(u*1200);get('time-read').textContent='t/T = '+u.toFixed(3);
  get('play').textContent=frame?'暂停':u===0?'播放':u===1?'重播':'继续';
  for(const b of get('phi-row').querySelectorAll('button[data-phi]'))b.setAttribute('aria-pressed',String(Math.abs(Number(b.dataset.phi)*Math.PI/3-phi)<1e-9));
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();u=clamp(q,0,1);draw()}
 get('time').addEventListener('input',()=>seek(Number(get('time').value)/1200));
 get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const q=u===1?0:u,start=performance.now();u=q;const tick=now=>{u=Math.min(1,q+(now-start)/6500);frame=u<1?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
 for(const b of get('phi-row').querySelectorAll('button[data-phi]'))b.addEventListener('click',()=>{stop();phi=Number(b.dataset.phi)*Math.PI/3;u=0;drawWaves();draw();b.blur()});
 get('phase-1').addEventListener('click',()=>{seek(0);get('phase-1').blur()});get('phase-5').addEventListener('click',()=>{seek(2/3);get('phase-5').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
  for(const [id,n] of [['intro',0],['phase-info',1],['initial',1],['phase-arc',1],['pair-info',2]])show(id,step===n);
  for(const [id,n] of [['v',2],['a',3]])for(const prefix of ['proj-','projection-','vector-','graph-','tip-'])show(prefix+id,step>=n);
  show('axis-x',step<2);show('axis-v',step===2);show('axis-a',step===3);
  get('phi-row').hidden=step!==1;get('pair-row').hidden=step!==2&&step!==3;
  get('note').textContent=['角度逆时针增大；慢放示意。所有图共用一个时钟。','改变初相会重新选择初态；当前相位读数不取模。','点选两个相位，比较相同位置处的速度方向。','三矢量分别归一化；箭头长度不跨物理量比较。'][step];
  phi=phiDefault;u=[0,.125,0,0][step];drawWaves();draw();
 }
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
