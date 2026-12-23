const g=9.8,L=1,S=270;
export function physicalPendulumState(h,t,step){
  const J=1/12+h*h,w2=h/J,w=Math.sqrt(g*w2/L),Le=h===0?Infinity:J/h,T=h===0?Infinity:2*Math.PI/w;
  const wa=Math.sqrt(g*1.5/L),Ta=2*Math.PI/wa;
  const theta=step===0?25:step===3?5*Math.cos(w*t):5,thetaA=5*Math.cos(wa*t),rad=theta*Math.PI/180;
  return {h,t,J,w2,w,Le,T,Ta,theta,thetaA,rad,arm:h*Math.sin(rad),torque:-h*Math.sin(rad)};
}
export function initPhysicalPendulum(deck){
  const slide=document.getElementById('mk-6-1-17'),get=id=>slide.querySelector('#vph-'+id),panels=slide.querySelectorAll('.vph-story>div');
  let step=0,h=.5,t=0,frame=0;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const visible=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const px=h=>455+704*h,py=v=>447-163.5*v;
  const curve=Array.from({length:181},(_,i)=>{const q=i/360;return `${i?'L':'M'}${px(q).toFixed(3)} ${py(q/(1/12+q*q)).toFixed(3)}`}).join(' ');
  set('frequency-curve',{d:curve});
  function arrow(id,x,y,dx,dy){
    const n=Math.hypot(dx,dy),h=Math.min(13,n*.42);if(n<.001){set(id,{d:''});return}
    const ux=dx/n,uy=dy/n,ex=x+dx,ey=y+dy;
    set(id,{d:`M${x} ${y}L${ex} ${ey} M${ex-ux*h-uy*h*.56} ${ey-uy*h+ux*h*.56}L${ex} ${ey}L${ex-ux*h+uy*h*.56} ${ey-uy*h-ux*h*.56}`});
  }
  function effective(id,x,theta,length){
    const valid=Number.isFinite(length)&&length<=1.08,rad=theta*Math.PI/180,ox=x+35*Math.cos(rad),oy=215-35*Math.sin(rad);
    visible('effective-'+id,step===3&&valid);
    if(valid){const ex=ox+S*length*Math.sin(rad),ey=oy+S*length*Math.cos(rad);set('eq-'+id,{d:`M${ox} ${oy}L${ex} ${ey}`});set('eq-dot-'+id,{cx:ex,cy:ey})}
  }
  function draw(){
    const s=physicalPendulumState(h,t,step);Object.entries(s).forEach(([k,v])=>slide.dataset[k]=String(v));
    const x=183+S*h*Math.sin(s.rad),y=215+S*h*Math.cos(s.rad);
    set('rod',{transform:`translate(183 215) rotate(${-s.theta})`});set('body',{transform:`translate(0 ${-S*(.5-h)})`});
    set('c-label',{x:x+20,y:y-10});get('c-label').textContent=h===0?'C = O':'C';visible('c-label',step<3);
    const dx=-31*Math.cos(s.rad),dy=31*Math.sin(s.rad);
    set('h-line',{d:h===0?'':`M${183+dx} ${215+dy}L${x+dx} ${y+dy}`});set('h-label',{x:(183+x)/2+dx-12,y:(215+y)/2+dy+8});visible('h-label',step<3&&h>=.10);
    const r=59,ex=183+r*Math.sin(s.rad),ey=215+r*Math.cos(s.rad);set('angle-arc',{d:`M183 ${215+r}A${r} ${r} 0 0 0 ${ex} ${ey}`});
    arrow('gravity',x,y,0,85);set('gravity-label',{x:x-14,y:y+77});set('lever',{d:h===0?'':`M183 ${y}H${x}`});
    set('h-bar',{d:`M412 151H${412+794*h}`});set('arm-bar',{d:`M412 286H${412+794*s.arm}`});
    get('height-ratio').textContent=`h/L = ${h.toFixed(3)}`;get('lever-ratio').textContent=`${s.arm.toFixed(3)} L`;get('torque-read').textContent=`M/(mgL) = ${s.torque===0?'0.000':'−'+Math.abs(s.torque).toFixed(3)}`;
    set('plot-dot',{cx:px(h),cy:py(s.w2)});set('plot-cursor',{d:`M${px(h)} 447V${py(s.w2)}`});
    set('rod-a',{transform:`translate(210 215) rotate(${-s.thetaA})`});set('rod-b',{transform:`translate(640 215) rotate(${-s.theta})`});set('body-b',{transform:`translate(0 ${-S*(.5-h)})`});
    effective('a',210,s.thetaA,2/3);effective('b',640,s.theta,s.Le);
    get('h-a').textContent='h/L = 0.500';get('h-b').textContent=`h/L = ${h.toFixed(3)}`;
    get('same').textContent=h===0?'B 无回复振动':Math.abs(s.T-s.Ta)<1e-6?'等效摆长相等':'周期随转轴改变';
    get('h-slider').value=Math.round(h*60);get('h-read').textContent=h.toFixed(3);get('J-read').textContent=`J/(mL²) = ${s.J.toFixed(3)}`;get('Le-read').textContent=h===0?'lₑ 不定义':`lₑ/L = ${s.Le.toFixed(3)}`;
    get('T-read').textContent=h===0?'无回复振动':`T = ${s.T.toFixed(3)} s`;
    get('Ta').innerHTML=`T<sub>A</sub> = ${s.Ta.toFixed(3)} s`;get('Tb').innerHTML=h===0?'B 无周期':`T<sub>B</sub> = ${s.T.toFixed(3)} s`;
    get('time-slider').value=Math.round(t*1000);get('time-read').textContent=`t = ${t.toFixed(3)} s`;get('play').textContent=frame?'暂停':t>=3.3?'重播':t===0?'释放':'继续';
    if(step===3)get('note').textContent=h===0?'B 轴过质心：无回复力矩，静止释放后保持原角度。':s.Le>1.08?'B 等效摆长超出图幅；图外长度仍按公式计算。':'同一物理秒；杆旁虚线表示等效摆长。';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(q){stop();t=Math.max(0,Math.min(3.3,q));draw()}
  function choose(v){stop();h=v/60;t=0;draw()}
  get('h-slider').addEventListener('input',()=>choose(Number(get('h-slider').value)));
  slide.querySelectorAll('[data-pivot]').forEach(btn=>btn.addEventListener('click',()=>{choose(Number(btn.dataset.pivot));btn.blur()}));
  get('time-slider').addEventListener('input',()=>seek(Number(get('time-slider').value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  get('play').addEventListener('click',()=>{
    if(frame){seek(t);get('play').blur();return}
    const q=t>=3.3?0:t,start=performance.now();const tick=now=>{t=Math.min(3.3,q+(now-start)/1800);frame=t<3.3?requestAnimationFrame(tick):0;draw()};
    t=q;frame=requestAnimationFrame(tick);draw();get('play').blur();
  });
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return}
    stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    visible('single',step<3);visible('divider',step<3);visible('moment',step===0);visible('plot',step===1||step===2);visible('equivalent-marks',step===2);visible('double',step===3);
    get('time-row').hidden=step!==3;get('periods').hidden=step!==3;get('properties').hidden=step===3;get('Le-read').hidden=step!==2;get('T-read').hidden=step!==1;
    get('single-caption').textContent=step===0?'θ = 25° · 精确重力矩':'θ = 5° · 小角度模型';
    get('note').textContent=['L = 1 m，理想均匀杆；拖动转轴观察重力力臂。','小角度，转动惯量与重力回复力矩共同决定周期。','图中两点 h/L = 1/6 与 1/2 的角频率相同。',''][step];
    if(step===0)h=.5;if(step===3)h=1/6;t=0;draw();
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);update();
}
