// Example 6.1, cm and s. The new clock re-labels the same trajectory.
const NS='http://www.w3.org/2000/svg',A=12,W=Math.PI,PHI=-Math.PI/3,T=2,SHIFT=5/6;
const X0=99,XW=700,Y0=200,YS=115/A,BODY0=456,BODY_SCALE=259/A;
const clean=x=>Math.abs(x)<1e-9?0:x;
const signed=(n,d=1)=>Math.abs(n)<.5*10**(-d)?(0).toFixed(d):(n<0?'−':'+')+Math.abs(n).toFixed(d);
export function exampleState(t,phi=PHI){
 const theta=W*t+phi;
 const x=clean(A*Math.cos(theta)),v=clean(-A*W*Math.sin(theta)),a=clean(-W*W*x);
 return {t,theta,x,v,a,newTime:clean(t-SHIFT)};
}
const px=t=>X0+XW*t/T,py=x=>Y0-YS*x;
function node(tag,attrs={},content=''){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(content!=='')e.textContent=String(content);return e}
function wave(phi){return 'M'+Array.from({length:301},(_,i)=>{const t=T*i/300;return [px(t),py(exampleState(t,phi).x)].map(v=>v.toFixed(3)).join(' ')}).join(' L')}
export function initWorkedExample(deck){
 const slide=document.getElementById('mk-6-1-09');if(!slide)return;
 const get=id=>slide.querySelector('#vex-'+id),panels=[...slide.querySelectorAll('.vex-story>div')],choices=[...slide.querySelectorAll('[data-curve]')],scrub=get('scrub'),play=get('play');
 let step=0,t=0,frame=0,choice=null;
 get('wave').setAttribute('d',wave(PHI));get('wrong').setAttribute('d',wave(-PHI));
 for(let i=0;i<=8;i++){
  const q=i/4,x=px(q);get('grid').append(node('path',{d:`M${x} 85V315`}));
  if(i%2===0)get('old-ticks').append(node('path',{d:`M${x} 322v7`,stroke:'#b9c6bf','stroke-width':2}),node('text',{x,y:350},String(q)));
  const y=py(exampleState(q).x);get('samples').append(node('circle',{cx:x,cy:y,r:5,fill:'#e9d3a2',opacity:.8,stroke:'#223239','stroke-width':1.5}));
 }
 for(const value of [-12,-6,6,12])get('grid').append(node('path',{d:`M99 ${py(value)}H799`}));
 const ticks=get('new-ticks');ticks.append(node('path',{d:`M99 365H799`,stroke:'#d7a66d','stroke-width':1.7,opacity:.8}));
 for(const [q,label] of [[-SHIFT,'−5/6'],[0,'0'],[.5,'0.5'],[1,'1']]){
  const x=px(q+SHIFT);ticks.append(node('path',{d:`M${x} 361v9`,stroke:'#e7b67b','stroke-width':2}),node('text',{x,y:393,style:'fill:#e7b67b'},label));
 }
 const markerX=px(SHIFT);get('zero-line').setAttribute('d',`M${markerX} 75V365`);
 function setVisible(el,on){el.setAttribute('visibility',on?'visible':'hidden')}
 function vector(key,cx,y,val,max){
  const dx=val/max*99,zero=Math.abs(dx)<.001,line=get(key==='v'?'velocity':'acceleration'),dot=get(key+'zero'),label=get(key+'zero-text');
  line.setAttribute('d',`M${cx} ${y}H${cx+dx}`);setVisible(line,!zero);dot.setAttribute('cx',cx);label.setAttribute('x',cx+12);setVisible(dot,zero);setVisible(label,zero);
  // Scale arrowhead down near its zero so it cannot imply a large vector.
  const marker=get(key+'head');marker.setAttribute('markerWidth',Math.min(14,Math.max(.01,Math.abs(dx)*.8)));marker.setAttribute('markerHeight',Math.min(14,Math.max(.01,Math.abs(dx)*.8)));
 }
 function draw(value){
  t=Math.max(0,Math.min(T,value));const s=exampleState(t),gx=px(t),gy=py(s.x),bx=BODY0+BODY_SCALE*s.x;
  for(const k of ['t','theta','x','v','a','newTime'])slide.dataset[k]=s[k].toFixed(8);
  get('cursor').setAttribute('d',`M${gx} 75V329`);get('dot').setAttribute('cx',gx);get('dot').setAttribute('cy',gy);get('body').setAttribute('cx',bx);get('body-guide').setAttribute('d',`M${bx} 446V541`);
  vector('v',bx,493,s.v,A*W);vector('a',bx,530,s.a,A*W*W);
  scrub.value=Math.round(t/T*1200);get('time').textContent='t = '+t.toFixed(3)+' s';get('new-time').textContent='t′ = '+s.newTime.toFixed(3).replace('-','−')+' s';
  for(const [k,unit] of [['x','cm'],['v','cm/s'],['a','cm/s²']])get(k).textContent=k+' = '+signed(s[k])+' '+unit;
  play.textContent=frame?'暂停':t>=T?'重播':'播放';
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(value){stop();draw(value)}
 function reset(){seek([0,0,.5,SHIFT][step])}
 play.addEventListener('click',()=>{
  if(frame){seek(t);play.blur();return}
  const startT=t>=T?0:t,start=performance.now();
  function tick(now){const q=Math.min(T,startT+(now-start)/3200);frame=q<T?requestAnimationFrame(tick):0;draw(q)}
  frame=requestAnimationFrame(tick);draw(startT);play.blur();
 });
 scrub.addEventListener('input',()=>seek(Number(scrub.value)*T/1200));
 get('reset').addEventListener('click',()=>{reset();get('reset').blur()});
 for(const btn of choices)btn.addEventListener('click',()=>{
  choice=btn.dataset.curve;for(const b of choices)b.setAttribute('aria-pressed',String(b===btn));
  get('prediction').textContent='记下选择，翻到下一拍核对。';btn.blur();
 });
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);
  panels.forEach((p,i)=>p.hidden=i!==step);
  for(const id of ['wrong','candidate-labels'])setVisible(get(id),step===0);
  setVisible(get('samples'),step!==0);
  for(const id of ['zero-line','new-ticks','new-unit'])setVisible(get(id),step===3);
  get('choices').hidden=step!==0;get('controls').hidden=step===0;get('state').hidden=step===0;get('clock').hidden=step!==3;
  get('cap').textContent=['两条候选曲线 · 同一初始位置','曲线 I · 初始速度为正','等时采样 · 三个量同步探测','新旧时钟 · 同一条位移曲线'][step];
  get('note').textContent=['相同初始位置，不同的初始速度方向。',choice===null?'正确的是曲线 I；每个小点相隔 0.25 s。':choice==='I'?'预测正确：曲线 I 的初始斜率为正。':'正确的是曲线 I；注意初始斜率的方向。','拖动游标；箭长按各自最大幅值归一化，零为点。','新钟可以为负；物体的 x、v、a 不因改时钟而变。'][step];
  if(step===0){choice=null;for(const b of choices)b.setAttribute('aria-pressed','false');get('prediction').textContent='先根据 v₀ 的方向判断。'}
  reset();
 }
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
 update();
}
