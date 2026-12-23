// P08 geometry in the initial-value plane (x0,-v0/omega); no actual circular motion.
const NS='http://www.w3.org/2000/svg',C=[235,269],R=143,O=[229,270],GX=493,GW=306,GY=268,GAMP=160;
const colors=['#e8dcbf','#89d5d1','#efa873'];
const clean=n=>Math.abs(n)<1e-10?0:n;
export function initialState(x,q){
 const amplitude=Math.hypot(x,q);let phi=amplitude===0?null:Math.atan2(-q,x);
 if(phi!==null&&Math.abs(phi+Math.PI)<1e-10)phi=Math.PI;
 return {x,q,amplitude,phi};
}
export function phaseValues(u){const theta=2*Math.PI*u;return {u,theta,x:clean(Math.cos(theta)),v:clean(-Math.sin(theta)),a:clean(-Math.cos(theta))}}
const sign=(n,d=3)=>Math.abs(n)<.5*10**(-d)?(0).toFixed(d):(n<0?'−':'+')+Math.abs(n).toFixed(d);
function angleLabel(angle){
 if(angle===null)return '未定义';if(Math.abs(angle)<1e-10)return '0';
 const p=angle/Math.PI,cn=Math.round(p*12),gcd=(a,b)=>b?gcd(b,a%b):a;
 if(Math.abs(p*12-cn)<1e-8){const s=cn<0?'−':'',a=Math.abs(cn),g=gcd(a,12),n=a/g,d=12/g;return s+(n===1?'':n)+'π'+(d===1?'':'/'+d)}
 return String(p.toFixed(3)).replace('-','−')+'π';
}
function node(tag,attrs={},content=''){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(content!=='')e.textContent=String(content);return e}
function path(points){return 'M'+points.map(p=>p.map(v=>v.toFixed(3)).join(' ')).join(' L')}
const polar=(c,q,r)=>[c[0]+r*Math.cos(q),c[1]-r*Math.sin(q)];
function arc(c,r,from,to){
 const p1=polar(c,from,r),p2=polar(c,to,r),d=to-from;if(Math.abs(d)<1e-10)return '';
 return `M${p1[0]} ${p1[1]} A${r} ${r} 0 ${Math.abs(d)>Math.PI?1:0} ${d>0?0:1} ${p2[0]} ${p2[1]}`;
}
export function initInitialState(deck){
 const slide=document.getElementById('mk-6-1-08');if(!slide)return;
 const get=id=>slide.querySelector('#vis-'+id),panels=[...slide.querySelectorAll('.vis-story>div')],play=get('play'),scrub=get('phase-scrub'),hands=[],dots=[],bars=[];
 const quizButtons=[...slide.querySelectorAll('[data-angle]')];
 let step=0,u=.125,frame=0,x=3,q=4,quizCase='I',choice=null,revealed=false;
 for(let i=0;i<48;i++){
  const a=2*Math.PI*i/48,[x1,y1]=polar(C,a,i%12===0?145:i%4===0?151:154),[x2,y2]=polar(C,a,158);
  get('phase-ticks').append(node('line',{x1,y1,x2,y2,stroke:'#d5b78d','stroke-width':i%12===0?3:i%4===0?2:1,opacity:i%4===0?.88:.48}));
 }
 for(let i=0;i<3;i++){
  const h=node('path',{id:'vis-hand-'+i,stroke:colors[i],'stroke-width':4.5,'stroke-linecap':'round',fill:'none'}),d=node('circle',{id:'vis-phase-dot-'+i,r:8,fill:colors[i],stroke:'#202b31','stroke-width':2});get('hands').append(h,d);hands.push(h);dots.push(d);
  const y=137+130*i;get('bars').append(node('text',{x:467,y:y-39,fill:colors[i],class:'vis-phase-label'},['x/A','v/(Aω)','a/(Aω²)'][i]),node('text',{x:817,y:y-39,'text-anchor':'end',fill:colors[i],class:'vis-phase-label'},['θ','θ+π/2','θ+π'][i]),node('path',{d:`M475 ${y}H817 M646 ${y-14}V${y+14}`,stroke:'#96a9a6','stroke-width':2,fill:'none'}),node('text',{x:475,y:y+36,'text-anchor':'middle',class:'vis-axis'},'−1'),node('text',{x:646,y:y+36,'text-anchor':'middle',class:'vis-axis'},'0'),node('text',{x:817,y:y+36,'text-anchor':'middle',class:'vis-axis'},'+1'));
  const b=node('line',{id:'vis-bar-'+i,y1:y,y2:y,x1:646,stroke:colors[i],'stroke-width':11,'stroke-linecap':'round'});get('bars').append(b);bars.push(b);
 }
 function drawPhase(time){
  u=Math.max(0,Math.min(1,time));const s=phaseValues(u);
  for(const k of ['u','theta','x','v','a'])slide.dataset[k]=s[k].toFixed(6);
  for(const [i,angle] of [s.theta,s.theta+Math.PI/2,s.theta+Math.PI].entries()){
   const [x,y]=polar(C,angle,R);hands[i].setAttribute('d',`M${C[0]} ${C[1]}L${x} ${y}`);dots[i].setAttribute('cx',x);dots[i].setAttribute('cy',y);
   bars[i].setAttribute('x2',646+171*[s.x,s.v,s.a][i]);
  }
  get('arc-v').setAttribute('d',arc(C,79,s.theta,s.theta+Math.PI/2));get('arc-a').setAttribute('d',arc(C,112,s.theta,s.theta+Math.PI));
  get('phase-x').textContent='θₓ = '+angleLabel(s.theta);get('phase-v').textContent='θᵥ = '+angleLabel(s.theta+Math.PI/2);get('phase-a').textContent='θₐ = '+angleLabel(s.theta+Math.PI);
  scrub.value=u;get('time').textContent='t/T = '+u.toFixed(3);play.textContent=frame?'暂停':u===1?'重播':u===0?'播放':'继续播放';
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(t){stop();drawPhase(t)}
 play.addEventListener('click',()=>{if(frame){seek(u);play.blur();return}const from=u===1?0:u,begin=performance.now();function tick(now){const t=Math.min(1,from+(now-begin)/6500);frame=t<1?requestAnimationFrame(tick):0;drawPhase(t)}frame=requestAnimationFrame(tick);drawPhase(from);play.blur()});
 scrub.addEventListener('input',()=>seek(Number(scrub.value)));get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 function rebuildGrid(){
  const norm=step===3,scale=norm?150:25,labels=norm?[-1,0,1]:[-6,-3,0,3,6],waveScale=GAMP/(norm?1:9);
  const grids=get('state-gridlines'),ticks=get('state-ticks'),wg=get('wave-grid'),wt=get('wave-ticks');grids.replaceChildren();ticks.replaceChildren();wg.replaceChildren();wt.replaceChildren();
  for(const n of labels){const px=O[0]+scale*n,py=O[1]-scale*n;if(n!==0){grids.append(node('path',{d:`M${px} 120V420 M79 ${py}H379`}));ticks.append(node('text',{x:px,y:O[1]+33,'text-anchor':'middle'},n),node('text',{x:O[0]-11,y:py+9,'text-anchor':'end'},n))}}
  ticks.append(node('text',{x:O[0]-13,y:O[1]+28,'text-anchor':'end'},'0'));
  get('axis-x').textContent=norm?'x₀/A':'x₀/cm';get('axis-q').textContent=norm?'−v₀/(Aω)':'−v₀/(ω cm)';get('wave-unit').textContent=norm?'x/A':'x/cm';
  for(const n of norm?[-1,0,1]:[-9,0,9]){const y=GY-waveScale*n;wg.append(node('path',{d:`M493 ${y}H799`}));wt.append(node('text',{x:480,y:y+9,'text-anchor':'end'},n))}
  for(let n=0;n<=3;n++){const px=GX+GW*n/3;wg.append(node('path',{d:`M${px} 108V428`}));wt.append(node('text',{x:px,y:466,'text-anchor':'middle'},n/2))}
 }
 function drawInitial(){
  const norm=step===3,scale=norm?150:25,wScale=GAMP/(norm?1:9),s=initialState(x,q);
  slide.dataset.initialX=x.toFixed(6);slide.dataset.initialQ=q.toFixed(6);slide.dataset.amplitude=s.amplitude.toFixed(6);slide.dataset.phi=s.phi===null?'undefined':s.phi.toFixed(6);
  const px=O[0]+scale*x,py=O[1]+scale*q,origin=O.join(' ');
  get('triangle').setAttribute('d',`M${origin} L${px} ${O[1]} L${px} ${py}Z`);get('comp-x').setAttribute('d',`M${origin} H${px}`);get('comp-q').setAttribute('d',`M${px} ${O[1]}V${py}`);
  get('hyp').setAttribute('d',`M${origin} L${px} ${py}`);get('state-dot').setAttribute('cx',px);get('state-dot').setAttribute('cy',py);
  const length=Math.hypot(px-O[0],py-O[1]),side=q<0?-1:1,nx=length?-(py-O[1])/length*side:0,ny=length?(px-O[0])/length*side:0;get('A-tag').textContent=norm?'1':'A';get('A-tag').setAttribute('x',(px+O[0])/2+nx*24);get('A-tag').setAttribute('y',(py+O[1])/2+ny*24+10);
  const ph=s.phi===null?0:s.phi,r=norm?53:Math.min(53,scale*s.amplitude*.56);
  get('angle').setAttribute('d',s.phi===null?'':arc(O,r,0,ph));const [lx,ly]=polar(O,ph/2,r+22);get('phi-tag').setAttribute('x',lx-7);get('phi-tag').setAttribute('y',ly+9);
  const show=step===2||(step===3&&revealed);for(const id of ['A-tag','angle','phi-tag'])get(id).setAttribute('visibility',show&&s.phi!==null&&(norm||s.amplitude>=1.7)?'visible':'hidden');
  get('construction').style.display=step===3&&!revealed?'none':'';
  const points=Array.from({length:361},(_,i)=>{const u=1.5*i/360,z=x*Math.cos(2*Math.PI*u)+q*Math.sin(2*Math.PI*u);return [GX+GW*u/1.5,GY-wScale*z]});
  get('wave').setAttribute('d',path(points));const sy=GY-wScale*x,slope=-wScale*2*Math.PI*q/(GW/1.5),dx=43;
  // Clip the unbounded tangent to the graph height while retaining its exact slope.
  const available=slope>0?428-sy:sy-108,tangentDx=Math.abs(slope)<1e-10?dx:Math.max(0,Math.min(dx,available/Math.abs(slope)));
  get('tangent').setAttribute('d',`M${GX} ${sy}l${tangentDx} ${slope*tangentDx}`);get('start-point').setAttribute('cx',GX);get('start-point').setAttribute('cy',sy);
  get('x-val').textContent=sign(x,0)+' cm';get('q-val').textContent=sign(q,0)+' cm';
  get('out-x').textContent=norm?'x₀/A = '+sign(x,2):'x₀ = '+sign(x,1)+' cm';
  get('out-q').textContent=norm?'−v₀/(Aω) = '+sign(-q,3):'−v₀/ω = '+sign(-q,1)+' cm';
  get('out-A').textContent='A = '+s.amplitude.toFixed(2)+' cm';get('out-phi').textContent='φ = '+angleLabel(s.phi);
  get('out-A').hidden=step!==2;get('out-phi').hidden=!show;
  get('values').hidden=step===3&&!revealed;get('state-caption').textContent=step===3&&!revealed?'先由右图判断象限':'静态初值点，不是运动轨迹';
  get('note').textContent=step===3?(revealed?'已依据初始位移与速度方向核对象限。':'依据位移与初始斜率选择初相。'):s.amplitude===0?'A=0，无非零振动；初相未定义。':'固定 ω；改变初始条件，选择的是另一个运动。';
  get('wave-title').textContent=norm?'想6.6 · 图 '+quizCase:'由初值生成的运动';
 }
 get('x-slider').addEventListener('input',()=>{x=Number(get('x-slider').value);drawInitial()});
 get('q-slider').addEventListener('input',()=>{q=Number(get('q-slider').value);drawInitial()});
 function quizUpdate(){
  const correct=quizCase==='I'?-2:1;
  for(const b of quizButtons){const n=Number(b.dataset.angle);b.setAttribute('aria-pressed',String(choice===n));b.disabled=revealed;if(revealed)b.dataset.result=n===correct?'yes':'no';else delete b.dataset.result}
  get('case-I').setAttribute('aria-pressed',String(quizCase==='I'));get('case-II').setAttribute('aria-pressed',String(quizCase==='II'));get('quiz-reveal').textContent=revealed?'重新判断':'揭晓';
  x=quizCase==='I'?-.5:.5;q=quizCase==='I'?Math.sqrt(3)/2:-Math.sqrt(3)/2;drawInitial();
 }
 for(const name of ['I','II'])get('case-'+name).addEventListener('click',()=>{quizCase=name;choice=null;revealed=false;quizUpdate();get('case-'+name).blur()});
 for(const b of quizButtons)b.addEventListener('click',()=>{if(!revealed){const n=Number(b.dataset.angle);choice=choice===n?null:n;quizUpdate()}b.blur()});
 get('quiz-reveal').addEventListener('click',()=>{revealed=!revealed;if(!revealed)choice=null;quizUpdate();get('quiz-reveal').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
  get('relations').hidden=step!==0;get('initial').hidden=step===0;get('inputs').hidden=step===3;get('quiz-buttons').hidden=step!==3;get('quiz-choices').hidden=step!==3;
  if(step===0){drawPhase(.125);return}
  rebuildGrid();if(step===3){quizCase='I';choice=null;revealed=false;quizUpdate();return}
  x=Number(get('x-slider').value);q=Number(get('q-slider').value);drawInitial();
 }
 update();for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
