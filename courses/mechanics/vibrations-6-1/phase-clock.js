// Fixed physical motion; changing the clock's zero only changes coordinate labels.
const NS='http://www.w3.org/2000/svg',C=160,D=145,R=76,GX=115,GW=665,GY=402,GA=84,RAIL=605,RA=150;
const clean=n=>Math.abs(n)<1e-10?0:n;
export function phaseClockState(u,origin){
 const theta=2*Math.PI*u,phi=2*Math.PI*origin,t=u-origin;
 return {u,origin,t,theta,phi,phiSine:phi+Math.PI/2,x:clean(Math.cos(theta)),v:clean(-Math.sin(theta)),a:clean(-Math.cos(theta))};
}
function phaseLabel(angle){
 const half=angle/Math.PI*2,n=Math.round(half);
 if(Math.abs(half-n)<1e-7){if(n===0)return '0';if(n===1)return 'π/2';if(n%2===0)return n===2?'π':n/2+'π';return n+'π/2'}
 return (angle/Math.PI).toFixed(3)+'π';
}
const sign=n=>Math.abs(n)<.0005?'0.000':(n<0?'−':'+')+Math.abs(n).toFixed(3);
const decimal=(n,d=3)=>Math.abs(n)<.5*10**(-d)?(0).toFixed(d):n.toFixed(d).replace('-', '−');
const dial=(q,r)=>[C+r*Math.cos(q),D-r*Math.sin(q)];
function node(tag,attrs={},content=''){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(content!=='')e.textContent=String(content);return e}
export function initPhaseClock(deck){
 const slide=document.getElementById('mk-6-1-06');if(!slide)return;
 const get=id=>slide.querySelector('#vpc-'+id),panels=[...slide.querySelectorAll('.vpc-story>div')],scrub=get('scrub'),play=get('play');
 let step=0,u=.25,origin=0,frame=0,start=0,span=2,lastQuiz=null;
 const tx=q=>GX+GW*(q-start)/span,yy=x=>GY-GA*x;
 for(let i=0;i<48;i++){
  const q=2*Math.PI*i/48,[x1,y1]=dial(q,i%12===0?76:i%4===0?81:83),[x2,y2]=dial(q,87);
  get('ticks-dial').append(node('line',{x1,y1,x2,y2,stroke:'#d5b78d','stroke-width':i%12===0?3:i%4===0?1.8:1,opacity:i%4===0?.88:.48}));
 }
 function rebuildGraph(){
  const points=Array.from({length:481},(_,i)=>{const q=start+span*i/480;return [tx(q),yy(phaseClockState(q,origin).x)]});
  get('curve').setAttribute('d','M'+points.map(p=>p.map(v=>v.toFixed(3)).join(' ')).join(' L'));
  const ticks=get('time-ticks'),grid=get('graph-grid');ticks.replaceChildren();grid.replaceChildren();
  const count=step===3?6:4;
  for(let n=0;n<=count;n++){
   const q=start+span*n/count,x=tx(q),local=q-origin,label=Math.abs(local)<1e-8?'0':Number(local.toFixed(3)).toString().replace('-', '−');
   ticks.append(node('text',{x,y:522},label));grid.append(node('path',{d:`M${x} 306V500`}));
  }
  for(const value of [-1,1])grid.append(node('path',{d:`M115 ${yy(value)}H780`}));
  const zx=tx(origin),zy=yy(phaseClockState(origin,origin).x);get('origin-line').setAttribute('x1',zx);get('origin-line').setAttribute('x2',zx);get('origin-dot').setAttribute('cx',zx);get('origin-dot').setAttribute('cy',zy);
  get('origin-label').setAttribute('x',zx<700?zx+7:zx-7);get('origin-label').setAttribute('text-anchor',zx<700?'start':'end');
 }
 function vector(key,center,value,scale){
  const end=center+scale*value,line=get(key+'-arrow'),zero=get(key+'-zero'),head=get(key+'head'),z=value===0;
  line.setAttribute('x1',center);line.setAttribute('x2',end);line.setAttribute('visibility',z?'hidden':'visible');zero.setAttribute('cx',center);zero.setAttribute('visibility',z?'visible':'hidden');
  const size=Math.min(15,Math.abs(end-center)*.76);head.setAttribute('markerWidth',Math.max(.01,size));head.setAttribute('markerHeight',Math.max(.01,size*.93));
 }
 function draw(q){
  u=Math.min(start+span,Math.max(start,q));const s=phaseClockState(u,origin);
  for(const k of ['u','origin','t','theta','phi','phiSine','x','v','a'])slide.dataset[k]=s[k].toFixed(6);
  const [dx,dy]=dial(s.theta,R),[px,py]=dial(s.phi,91),[hx,hy]=dial(s.phi,71);
  get('theta-hand').setAttribute('d',`M${C} ${D}L${dx} ${dy}`);get('theta-mark').setAttribute('cx',dx);get('theta-mark').setAttribute('cy',dy);
  get('phi-hand').setAttribute('d',`M${C} ${D}L${hx} ${hy}`);get('phi-mark').setAttribute('cx',px);get('phi-mark').setAttribute('cy',py);
  for(const id of ['phi-hand','phi-mark'])get(id).setAttribute('visibility',step===0?'hidden':'visible');
  const center=RAIL+RA*s.x;get('mass').setAttribute('cx',center);get('mass-guide').setAttribute('d',`M${center} 88V225`);
  vector('v',center,s.v,103);vector('a',center,s.a,107);
  const x=tx(u),y=yy(s.x);get('current-line').setAttribute('d',`M${x} 304V500`);get('current-dot').setAttribute('cx',x);get('current-dot').setAttribute('cy',y);
  get('x').textContent='x/A = '+sign(s.x);get('v').textContent='v/(Aω) = '+sign(s.v);get('a').textContent='a/(Aω²) = '+sign(s.a);
  get('theta').textContent='θ = '+phaseLabel(s.theta);get('phi').textContent='φ = '+phaseLabel(s.phi);get('phi-sine').textContent='φ′ = '+phaseLabel(s.phiSine);get('t').textContent='t/T = '+decimal(s.t);
  get('phi').hidden=step===0;get('phi-sine').hidden=step!==2;
  get('time').textContent=step===3?'t/T = '+decimal(s.t):'τ/T = '+decimal(u);
  scrub.value=step===3?s.t:u;
  play.textContent=frame?'暂停':u===start+span?'重播':u===start?'播放':'继续播放';
  for(const [id,q] of [['left',.25],['right',.75]])get(id).setAttribute('aria-pressed',String(Math.abs(u-q)<1e-8));
  for(const [id,q] of [['sine-left',.25],['sine-right',.75]])get(id).setAttribute('aria-pressed',String(Math.abs(origin-q)<1e-8));
  get('sine-law').textContent=origin===.25?'x/A = −sin(ωt)':'x/A = sin(ωt)';
  for(const b of slide.querySelectorAll('[data-quiz]'))b.setAttribute('aria-pressed',String(lastQuiz!==null&&Number(b.dataset.quiz)===lastQuiz&&Math.abs(s.t-lastQuiz)<1e-8));
  if(step===3){get('quiz-result').textContent=(Math.abs(s.t)<1e-9?'初态：−A':Math.abs(s.x)<1e-8?'位置：O':Math.abs(s.x-1)<1e-8?'位置：+A':Math.abs(s.x+1)<1e-8?'位置：−A':s.x>0?'O 与 +A 之间':'−A 与 O 之间')}
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();draw(q)}
 function setOrigin(q,move=false){stop();origin=q;if(move)u=q;rebuildGraph();draw(u)}
 get('set-zero').addEventListener('click',()=>{setOrigin(u);get('set-zero').blur()});
 get('original-zero').addEventListener('click',()=>{setOrigin(0);get('original-zero').blur()});
 for(const [id,q] of [['left',.25],['right',.75]])get(id).addEventListener('click',()=>{seek(q);get(id).blur()});
 for(const [id,q] of [['sine-left',.25],['sine-right',.75]])get(id).addEventListener('click',()=>{setOrigin(q,true);get(id).blur()});
 for(const b of slide.querySelectorAll('[data-quiz]'))b.addEventListener('click',()=>{lastQuiz=Number(b.dataset.quiz);seek(origin+lastQuiz);b.blur()});
 scrub.addEventListener('input',()=>{lastQuiz=null;seek(Number(scrub.value)+(step===3?origin:0))});
 get('reset').addEventListener('click',()=>{lastQuiz=null;seek(step>=1?origin:0);get('reset').blur()});
 play.addEventListener('click',()=>{if(frame){seek(u);play.blur();return}lastQuiz=null;const from=u===start+span?start:u,begin=performance.now();function tick(now){const q=Math.min(start+span,from+(now-begin)/4000);frame=q<start+span?requestAnimationFrame(tick):0;draw(q)}frame=requestAnimationFrame(tick);draw(from);play.blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
  ['state','zero','sine','quiz'].forEach((p,i)=>get('pick-'+p).hidden=i!==step);lastQuiz=null;
  origin=[0,0,.25,.5][step];u=[.25,.75,.25,.5][step];start=step===3?.5:0;span=step===3?6:2;
  scrub.min='0';scrub.max=String(span);scrub.setAttribute('aria-label',step===3?'新时刻探针':'原始时刻探针');
  rebuildGraph();draw(u);
 }
 update();for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
