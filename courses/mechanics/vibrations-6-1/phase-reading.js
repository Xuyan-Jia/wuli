const tau=2*Math.PI,phi=-2*Math.PI/3,clean=z=>Math.abs(z)<1e-10?0:z,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const keyTimes=[1/12,1/3,7/12,5/6],labels=['T/12','T/3','7T/12','5T/6'],keyNames=['右过零','正端点','左过零','负端点'];
export function phaseReadingState(u){const theta=tau*u+phi,x=clean(Math.cos(theta)),v=clean(-Math.sin(theta));return {u,phi,theta,x,v}}
export function initPhaseReading(deck){
 const slide=document.getElementById('mk-6-1-28'),get=id=>slide.querySelector('#vread-'+id),panels=slide.querySelectorAll('.vread-story>div');
 let step=0,u=0,frame=0,halves=[0,0],choice=0;
 const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)},show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
 const X=q=>449+369*q,Y=x=>225-110*x,fmt=z=>(z<0?'−':z>0?'+':'')+Math.abs(z).toFixed(3);
 const point=(cx,cy,r,th)=>[cx+r*Math.cos(th),cy-r*Math.sin(th)];
 function path(x,y,th){return Array.from({length:241},(_,i)=>{const q=i/240;return `${i?'L':'M'}${x(q).toFixed(3)} ${y(Math.cos(tau*q+th)).toFixed(3)}`}).join(' ')}
 set('option-curve1',{d:path(q=>485+325*q,z=>208-83*z,2*Math.PI/3)});
 set('option-curve2',{d:path(q=>485+325*q,z=>478-83*z,phi)});
 set('full-curve',{d:path(X,Y,phi)});
 function create(tag,attributes,parent){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attributes))el.setAttribute(k,v);parent.append(el);return el}
 for(let j=0;j<keyTimes.length;j++){
  const q=keyTimes[j],s=phaseReadingState(q),cx=125+201*j,cy=522,r=44,[xx,yy]=point(cx,cy,r,s.theta),parent=get('filmstrip');
  const g=create('g',{id:'vread-key-'+j},parent);
  create('rect',{id:'vread-key-frame-'+j,x:cx-91,y:475,width:182,height:127,rx:3,fill:'#2b4147',stroke:'#607c78','stroke-width':1.2},g);
  create('circle',{cx,cy,r,fill:'none',stroke:'#bca989','stroke-width':1.4},g);
  create('path',{d:`M${cx-r-8} ${cy}H${cx+r+8}`,stroke:'#a8b6b0','stroke-width':1.1,fill:'none'},g);
  create('path',{id:'vread-key-vector-'+j,d:`M${cx} ${cy}L${xx} ${yy}`,stroke:'#edb77e','stroke-width':3,fill:'none','marker-end':'url(#vread-gold-head)'},g);
  create('circle',{cx:cx+r*s.x,cy,r:4.3,fill:'#edb77e',stroke:'#213139','stroke-width':1},g);
  const tx=create('text',{x:cx,y:594,'text-anchor':'middle',class:'vread-axis'},g);tx.textContent=labels[j]+' · '+keyNames[j];
  const dot=create('circle',{id:'vread-key-dot-'+j,cx:X(q),cy:Y(s.x),r:4.5},get('graph-keypoints'));
 }
 function drawPair(){
  for(let i=0;i<2;i++){
   const n=i+1,sel=halves[i],correct=step===1;
   for(const [id,h] of [['up',1],['down',-1]]){
    const active=correct?h===1:sel===h;
    set(id+n,{stroke:active?'#edb77e':'#a8b6b0','marker-end':active?'url(#vread-gold-head)':'url(#vread-muted-head)','stroke-width':active?4.7:2.7,'stroke-dasharray':active?'none':'6 5',opacity:correct&&h===-1?.36:1});
   }
   show('answer'+n,correct);show('angle'+n,correct);show('choice'+n,!correct);
   get('choice'+n).textContent=sel===1?'已选上半圆':sel===-1?'已选下半圆':'上半圆还是下半圆？';
   get('feedback'+n).textContent=correct?(sel===1?'选择正确 · v₀ < 0':sel===-1?'应改为上半圆 · v₀ < 0':'v₀ < 0 ⇒ 上半圆'):'v₀ < 0';
   get('feedback'+n).setAttribute('class','vread-small '+(correct?(sel===-1?'vread-adjust':'vread-ok'):''));
  }
  for(const b of get('choose-pair').querySelectorAll('button[data-case]'))b.setAttribute('aria-pressed',String(halves[Number(b.dataset.case)]===Number(b.dataset.half)));
  slide.dataset.half1=String(halves[0]);slide.dataset.half2=String(halves[1]);
 }
 function drawQuiz(){
  for(const j of [1,2])set('frame'+j,{stroke:choice===j?'#edb77e':'#718782','stroke-width':choice===j?3.5:1.3});
  for(const j of [1,2])set('option-curve'+j,{stroke:choice===j?'#edb77e':'#d9dfcb'});
  for(const b of get('choose-curve').querySelectorAll('button[data-curve]'))b.setAttribute('aria-pressed',String(choice===Number(b.dataset.curve)));
  slide.dataset.curveChoice=String(choice);
 }
 function draw(){
  const s=phaseReadingState(u);for(const [k,v] of Object.entries(s))slide.dataset[k]=String(v);
  const [xx,yy]=point(205,220,140,s.theta),xp=205+140*s.x;
  set('vector',{d:`M205 220L${xx} ${yy}`});set('projection',{d:`M${xx} ${yy}V220`});set('projection-dot',{cx:xp});
  get('theta').textContent='θ = '+s.theta.toFixed(3)+' rad';get('x').textContent=fmt(s.x);get('v').textContent='v/(Aω) = '+fmt(s.v);
  const gx=X(u),gy=Y(s.x);set('cursor',{d:`M${gx} 115V335`});set('graph-dot',{cx:gx,cy:gy});
  const slope=110*tau*s.v/369*-1;
  let d=40;const left=Math.max(449,gx-d),right=Math.min(818,gx+d);
  set('tangent',{d:`M${left} ${gy+slope*(left-gx)}L${right} ${gy+slope*(right-gx)}`});
  for(let j=0;j<keyTimes.length;j++){const active=Math.abs(keyTimes[j]-u)<1e-8;set('key-frame-'+j,{stroke:active?'#edb77e':'#607c78','stroke-width':active?3.3:1.2});set('key-dot-'+j,{r:active?7:4.5})}
  for(const b of get('presets').querySelectorAll('button[data-key]'))b.setAttribute('aria-pressed',String(Math.abs(keyTimes[Number(b.dataset.key)]-u)<1e-8));
  get('time').value=Math.round(u*1200);get('time-read').textContent='t/T = '+u.toFixed(3);get('play').textContent=frame?'暂停':u===0?'播放':u===1?'重播':'继续';
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();u=clamp(q,0,1);draw()}
 for(const b of get('choose-pair').querySelectorAll('button[data-case]'))b.addEventListener('click',()=>{halves[Number(b.dataset.case)]=Number(b.dataset.half);drawPair();b.blur()});
 for(const b of get('choose-curve').querySelectorAll('button[data-curve]'))b.addEventListener('click',()=>{choice=Number(b.dataset.curve);drawQuiz();b.blur()});
 for(const b of get('presets').querySelectorAll('button[data-key]'))b.addEventListener('click',()=>{seek(keyTimes[Number(b.dataset.key)]);b.blur()});
 get('time').addEventListener('input',()=>seek(Number(get('time').value)/1200));get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const q=u===1?0:u,start=performance.now();u=q;const tick=now=>{u=Math.min(1,q+(now-start)/6500);frame=u<1?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
  show('pair',step<2);show('curve-quiz',step===2);show('solution',step===3);
  get('choose-pair').hidden=step!==0;get('choose-curve').hidden=step!==2;get('time-row').hidden=step!==3;get('presets').hidden=step!==3;
  get('note').textContent=['先独立选择，再揭示；候选矢量的投影均符合位移条件。','两矢量都在上半圆，初相可相差任意 2π 的整数倍。','先读初角与转向，再确定曲线初始斜率。',choice===1?'曲线Ⅰ起步向下，不符合原图；Ⅱ正确。':'曲线Ⅱ正确；四关键帧可点选，播放为慢放。'][step];
  // Explicitly reset only the time probe at each reveal; preserve classroom selections on retreat.
  u=0;drawPair();drawQuiz();draw();
  // Child groups with explicit visibility must not leak through a hidden parent.
  if(step>=2)for(const n of [1,2]){show('answer'+n,false);show('angle'+n,false);show('choice'+n,false)}
 }
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
