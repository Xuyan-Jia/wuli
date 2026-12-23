// Two uncoupled SHOs with the same angular frequency and common clock.
const NS='http://www.w3.org/2000/svg',X=135,W=645,YS=255,C=[131,397];
const colors=['#89d5d1','#efa873'],A=[.2,.3];
const clean=n=>Math.abs(n)<1e-10?0:n;
export function relativeState(u,delta){
 const theta1=2*Math.PI*u,theta2=theta1+delta;
 return {u,delta,theta1,theta2,x1:clean(A[0]*Math.cos(theta1)),x2:clean(A[1]*Math.cos(theta2)),v1OverOmega:clean(-A[0]*Math.sin(theta1)),v2OverOmega:clean(-A[1]*Math.sin(theta2)),peak1:1,peak2:1-delta/(2*Math.PI),dt:-delta/(2*Math.PI)};
}
function phaseLabel(q,signed=false){
 if(Math.abs(q)<1e-9)return '0';
 const prefix=q<0?'−':signed?'+':'',n=Math.round(Math.abs(q)/Math.PI*4);
 if(Math.abs(Math.abs(q)/Math.PI*4-n)<1e-7){
  if(n%4===0)return prefix+(n===4?'π':n/4+'π');
  if(n%2===0)return prefix+(n===2?'π/2':n/2+'π/2');
  return prefix+(n===1?'π/4':n+'π/4');
 }
 return prefix+(Math.abs(q)/Math.PI).toFixed(3)+'π';
}
const sign=(n,d=3)=>Math.abs(n)<.5*10**(-d)?(0).toFixed(d):(n<0?'−':'+')+Math.abs(n).toFixed(d);
const tx=u=>X+W*u/2, yy=(i,x)=>C[i]-YS*x;
function node(tag,attrs={},content=''){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(content!=='')e.textContent=String(content);return e}
function path(points){return 'M'+points.map(p=>p.map(v=>v.toFixed(3)).join(' ')).join(' L')}
export function initPhaseDifference(deck){
 const slide=document.getElementById('mk-6-1-07');if(!slide)return;
 const get=id=>slide.querySelector('#vpd-'+id),panels=[...slide.querySelectorAll('.vpd-story>div')],scrub=get('scrub'),play=get('play');
 const bands=get('bands'),curves=[],quizButtons=[...slide.querySelectorAll('[data-q]')],answers={a:1,b:-1},choices={a:null,b:null},quizGuides=[];
 let step=0,u=.25,delta=Math.PI/2,frame=0,revealed=false;
 for(let i=0;i<2;i++){
  const c=C[i],g=node('g',{id:'vpd-band-'+i});
  g.append(node('text',{x:33,y:c-91,class:'vpd-cap',fill:colors[i]},i===0?'I  ·  A₁ = 0.20 m':'II ·  A₂ = 0.30 m'));
  g.append(node('path',{d:`M115 ${c}H803`,stroke:'#b8c5c4','stroke-width':2,fill:'none','marker-end':'url(#vpd-axis)'}),node('path',{d:`M135 ${c+90}V${c-85}`,stroke:'#b8c5c4','stroke-width':2,fill:'none','marker-end':'url(#vpd-axis)'}));
  for(let n=0;n<=4;n++){const x=tx(n/2);g.append(node('path',{d:`M${x} ${c-79}V${c+79}`,stroke:'#9ba9a7','stroke-opacity':.25,'stroke-dasharray':'4 6',fill:'none'}))}
  for(const j of [-.3,0,.3]){const y=yy(i,j);g.append(node('path',{d:`M135 ${y}H780`,stroke:'#9ba9a7','stroke-opacity':.25,'stroke-dasharray':'4 6',fill:'none'}),node('text',{x:121,y:y+9,class:'vpd-axis','text-anchor':'end'},j===0?'0':sign(j,2)))}
  g.append(node('text',{x:785,y:c-91,class:'vpd-label','text-anchor':'end'},'x/m'));
  const p=node('path',{id:'vpd-curve-'+(i+1),class:'vpd-trace',stroke:colors[i]});g.append(p);curves.push(p);bands.append(g);
 }
 for(let n=0;n<=4;n++)get('time-ticks').append(node('text',{x:tx(n/2),y:517},n/2));
 // Recreate thought question 6.5 mathematically; labels correspond to the book.
 const quizSpecs=[{id:'a',offset:49,p1:-Math.PI/2,p2:0,peak1:1.25,peak2:1},{id:'b',offset:450,p1:Math.PI,p2:Math.PI/2,peak1:.5,peak2:.75}];
 for(const s of quizSpecs){
  const gx=s.offset+48,gw=305,gy=273,amp=122, qx=t=>gx+gw*t/2,qy=v=>gy-amp*v;
  const g=node('g',{id:'vpd-question-'+s.id});
  g.append(node('text',{x:gx+gw/2,y:52,class:'vpd-cap','text-anchor':'middle'},'图 ('+s.id+')'));
  for(let n=0;n<=4;n++){const x=qx(n/2);g.append(node('path',{d:`M${x} 140V407`,stroke:'#b9c6bf','stroke-opacity':.25,'stroke-dasharray':'4 6',fill:'none'}),node('text',{x,y:445,class:'vpd-axis','text-anchor':'middle'},n/2))}
  for(const v of [-1,0,1]){const y=qy(v);g.append(node('path',{d:`M${gx} ${y}H${gx+gw}`,stroke:'#b9c6bf','stroke-opacity':.25,'stroke-dasharray':'4 6',fill:'none'}),node('text',{x:gx-11,y:y+10,class:'vpd-axis','text-anchor':'end'},v===1?'+1':v===-1?'−1':0))}
  g.append(node('path',{d:`M${gx-14} ${gy}H${gx+gw+16}M${gx} 407V130`,stroke:'#bcc8c4','stroke-width':2,fill:'none'}),node('text',{x:gx-11,y:121,class:'vpd-label','text-anchor':'end'},'x/A'),node('text',{x:gx+gw+9,y:477,class:'vpd-label','text-anchor':'end'},'t/T'));
  for(const [i,p] of [s.p1,s.p2].entries()){
   const curve=node('path',{id:'vpd-quiz-'+s.id+'-'+(i+1),class:'vpd-trace',stroke:colors[i],d:path(Array.from({length:321},(_,n)=>{const t=2*n/320;return [qx(t),qy(Math.cos(2*Math.PI*t+p))]}))});if(i===1)curve.setAttribute('stroke-dasharray','9 5');g.append(curve);
  }
  const guide=node('g',{id:'vpd-quiz-guide-'+s.id,visibility:'hidden'});const p1=qx(s.peak1),p2=qx(s.peak2);
  guide.append(node('path',{d:`M${p1} 95V${qy(1)} M${p2} 95V${qy(1)} M${p1} 107H${p2}`,stroke:'#f3dfbf','stroke-width':2.3,fill:'none'}),node('circle',{cx:p1,cy:qy(1),r:7,fill:colors[0]}),node('circle',{cx:p2,cy:qy(1),r:7,fill:colors[1]}),node('text',{x:(p1+p2)/2,y:89,'text-anchor':'middle',fill:'#f0d3a2',class:'vpd-label'},'T/4'));
  g.append(guide);quizGuides.push(guide);get('quiz-plots').append(g);
 }
 function updateCurves(){
  for(let i=0;i<2;i++)curves[i].setAttribute('d',path(Array.from({length:401},(_,n)=>{const u=2*n/400,s=relativeState(u,delta);return [tx(u),yy(i,i===0?s.x1:s.x2)]})));
  const s=relativeState(u,delta),p1=tx(s.peak1),p2=tx(s.peak2),y1=yy(0,A[0]),y2=yy(1,A[1]);
  get('peak-path').setAttribute('d',`M${p1} ${y1}V272 M${p2} 272V${y2}`);
  get('dt-arrow').setAttribute('x1',p1);get('dt-arrow').setAttribute('x2',p2);
  get('dt-arrow').setAttribute('visibility',Math.abs(delta)<1e-10?'hidden':'visible');
  for(const [id,x,y] of [['peak-1',p1,y1],['peak-2',p2,y2]]){get(id).setAttribute('cx',x);get(id).setAttribute('cy',y)}
  get('dt-text').setAttribute('x',(p1+p2)/2);get('dt-text').textContent=Math.abs(delta)<1e-10?'Δt=0':'Δt';
  get('peak-guides').setAttribute('visibility',step===2?'visible':'hidden');get('dt-arrow').setAttribute('visibility',step===2&&Math.abs(delta)>1e-10?'visible':'hidden');
 }
 function draw(q){
  u=Math.max(0,Math.min(2,q));const s=relativeState(u,delta);
  for(const k of ['u','delta','theta1','theta2','x1','x2','v1OverOmega','v2OverOmega','peak1','peak2','dt'])slide.dataset[k]=s[k].toFixed(6);
  const x=tx(u);
  get('cursor').setAttribute('d',`M${x} 54V210 M${x} 319V476`);
  for(const [i,v] of [s.x1,s.x2].entries()){get('dot-'+(i+1)).setAttribute('cx',x);get('dot-'+(i+1)).setAttribute('cy',yy(i,v))}
  get('x1').textContent='x₁ = '+sign(s.x1)+' m';get('x2').textContent='x₂ = '+sign(s.x2)+' m';
  get('theta1').textContent='θ₁ = '+phaseLabel(s.theta1);get('theta2').textContent='θ₂ = '+phaseLabel(s.theta2);get('delta').textContent='Δφ₂₁ = '+phaseLabel(delta,true);get('dt').textContent='Δt/T = '+sign(s.dt);
  get('same').setAttribute('aria-pressed',String(Math.abs(delta)<1e-10));get('opp').setAttribute('aria-pressed',String(Math.abs(delta-Math.PI)<1e-10));
  get('lead').setAttribute('aria-pressed',String(Math.abs(delta-Math.PI/2)<1e-10));get('lag').setAttribute('aria-pressed',String(Math.abs(delta+Math.PI/2)<1e-10));
  get('delta-slider').value=String(Math.round(delta/(Math.PI/4)));
  get('time').textContent='t/T = '+u.toFixed(3);scrub.value=u;
  play.textContent=frame?'暂停':u===2?'重播':u===0?'播放':'继续播放';
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();draw(q)}
 function setDelta(d){stop();delta=d;updateCurves();draw(u)}
 play.addEventListener('click',()=>{if(frame){seek(u);play.blur();return}const from=u===2?0:u,begin=performance.now();function tick(now){const q=Math.min(2,from+(now-begin)/4000);frame=q<2?requestAnimationFrame(tick):0;draw(q)}frame=requestAnimationFrame(tick);draw(from);play.blur()});
 get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});scrub.addEventListener('input',()=>seek(Number(scrub.value)));
 for(const [id,d] of [['same',0],['opp',Math.PI],['lead',Math.PI/2],['lag',-Math.PI/2]])get(id).addEventListener('click',()=>{setDelta(d);get(id).blur()});
 get('delta-slider').addEventListener('input',()=>setDelta(Number(get('delta-slider').value)*Math.PI/4));
 function quizUpdate(){
  for(const b of quizButtons){
   const q=b.dataset.q,n=Number(b.dataset.value);b.setAttribute('aria-pressed',String(choices[q]===n));b.disabled=revealed;
   if(revealed)b.dataset.result=n===answers[q]?'yes':'no';else delete b.dataset.result;
  }
  for(const g of quizGuides)g.setAttribute('visibility',revealed?'visible':'hidden');
  get('reveal').setAttribute('aria-pressed',String(revealed));get('reveal').textContent=revealed?'重新判断':'揭晓判断';
  get('quiz-result').textContent=revealed?'(a) +π/2 超前；(b) −π/2 滞后。':'先独立选择，再核对。';
 }
 for(const b of quizButtons)b.addEventListener('click',()=>{if(!revealed){const q=b.dataset.q,n=Number(b.dataset.value);choices[q]=choices[q]===n?null:n;quizUpdate()}b.blur()});
 get('reveal').addEventListener('click',()=>{revealed=!revealed;if(!revealed){choices.a=null;choices.b=null}quizUpdate();get('reveal').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
  get('experiment').hidden=step===3;get('quiz').hidden=step!==3;get('observe').hidden=step!==0;get('same-opp').hidden=step!==1;get('lead-lag').hidden=step!==2;
  if(step===3){choices.a=null;choices.b=null;revealed=false;quizUpdate();return}
  delta=[Math.PI/2,0,Math.PI/2][step];u=[.25,1,1][step];updateCurves();draw(u);
 }
 update();for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
