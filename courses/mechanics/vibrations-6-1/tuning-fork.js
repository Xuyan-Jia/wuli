const w=628,A=1,T=2*Math.PI/w,phases=[3*Math.PI/2,Math.PI,Math.PI/3],phaseLabels=['3π/2','π','π/3'],clean=z=>Math.abs(z)<1e-10?0:z,clamp=(z,a,b)=>Math.min(b,Math.max(a,z));
export function tuningForkState(u,c){const phi=phases[c],t=T*u,theta=w*t+phi,x=clean(A*Math.cos(theta)),v=clean(-A*w/1000*Math.sin(theta));return {u,c,phi,t,theta,x,v,w,T,A}}
export function initTuningFork(deck){
 const slide=document.getElementById('mk-6-1-29'),get=id=>slide.querySelector('#vfork-'+id),panels=slide.querySelectorAll('.vfork-story>div');
 let step=0,u=0,c=0,first=0,frame=0;
 const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)},show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
 const X=t=>105+705*t/T,Y=x=>498-75*x/A,fmt=z=>(z<0?'−':z>0?'+':'')+Math.abs(z).toFixed(3);
 const P=t=>[650+112*Math.cos(t),216-112*Math.sin(t)];
 for(const ms of [0,2.5,5,7.5,10]){const el=document.createElementNS('http://www.w3.org/2000/svg','text');el.setAttribute('x',X(ms/1000));el.setAttribute('y',607);el.textContent=String(ms);get('time-ticks').append(el)}
 function drawWave(){set('wave',{d:Array.from({length:241},(_,i)=>{const q=i/240,s=tuningForkState(q,c);return `${i?'L':'M'}${X(s.t).toFixed(3)} ${Y(s.x).toFixed(3)}`}).join(' ')});const [ix,iy]=P(phases[c]);set('initial-vector',{d:`M650 216L${ix} ${iy}`})}
 function draw(){
  const s=tuningForkState(u,c),rx=320+50*s.x,lx=140-50*s.x;for(const [k,v] of Object.entries(s))slide.dataset[k]=String(v);
  set('right',{d:`M320 268C320 224 ${320+25*s.x} 162 ${rx} 118`});set('left',{d:`M140 268C140 224 ${140-25*s.x} 162 ${lx} 118`});
  set('tip-ray',{d:`M${rx} 118V88`});set('tip-dot',{cx:rx});set('tip',{cx:rx});set('velocity',{d:`M${rx} 118h${70*s.v/.628}`});show('velocity',Math.abs(s.v)>1e-9);
  const [px,py]=P(s.theta);set('vector',{d:`M650 216L${px} ${py}`});set('projection',{d:`M${px} ${py}V216`});set('probe',{cx:650+112*s.x});
  const gx=X(s.t),gy=Y(s.x);set('cursor',{d:`M${gx} 423V573`});set('wave-dot',{cx:gx,cy:gy});
  const slope=-75*1000*s.v*T/705,d=43,left=Math.max(105,gx-d),right=Math.min(810,gx+d);
  set('tangent',{d:`M${left} ${gy+slope*(left-gx)}L${right} ${gy+slope*(right-gx)}`});
  get('phase-read').textContent='θ = '+s.theta.toFixed(3)+' rad';get('x-read').textContent='x = '+fmt(s.x)+' mm';get('v').textContent='v = '+fmt(s.v)+' m/s';get('phi-read').textContent='φ = '+phaseLabels[c];
  get('time').value=Math.round(u*1200);get('time-read').textContent='t = '+(1000*s.t).toFixed(3)+' ms';get('play').textContent=frame?'暂停':u===0?'播放':u===1?'重播':'继续';
  for(const b of get('choices').querySelectorAll('button[data-case]'))b.setAttribute('aria-pressed',String(Number(b.dataset.case)===first));
  for(let i=0;i<3;i++)set('frame-'+i,{stroke:c===i?'#edb77e':'#718782','stroke-width':c===i?3.2:1.2});
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();u=clamp(q,0,1);draw()}
 for(const b of get('choices').querySelectorAll('button[data-case]'))b.addEventListener('click',()=>{stop();first=Number(b.dataset.case);c=first;u=0;drawWave();draw();b.blur()});
 get('time').addEventListener('input',()=>seek(Number(get('time').value)/1200));get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const q=u===1?0:u,start=performance.now();u=q;const tick=now=>{u=Math.min(1,q+(now-start)/6000);frame=u<1?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
  c=step===0?first:step-1;u=0;
  show('initial',step===0);show('cards',step===0);show('phase',step>0);show('graph',step>0);
  get('choices').hidden=step!==0;get('time-row').hidden=step===0;get('numeric').hidden=step===0;
  get('note').textContent=['观察右叉尖。形变放大，非实拍；三个选项只改变初态。','同一音叉。青箭头为速度、独立标度；播放为慢放。','负端点瞬时速度为零，随后向正方向运动。','三个初相只改变计时起点，振幅和周期相同。'][step];
  drawWave();draw();
 }
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
