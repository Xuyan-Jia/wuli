const clean=x=>Math.abs(x)<1e-10?0:x;
const signed=(x,d=2)=>clean(x)===0?(0).toFixed(d):`${x<0?'−':'+'}${Math.abs(x).toFixed(d)}`;
export function pendulumPairState(angle,u){
  const c=clean(Math.cos(2*Math.PI*u)),s=clean(Math.sin(2*Math.PI*u)),r=angle*Math.PI/180;
  return {angle,u,a:-angle*c,b:2*angle*c,va:s,vb:-2*s,radA:-r*c,radB:2*r*c,delta:3*angle*c};
}
export function initPendulumPair(deck){
  const slide=document.getElementById('mk-6-1-16'),get=id=>slide.querySelector('#vpp-'+id),panels=slide.querySelectorAll('.vpp-story>div'),choices=slide.querySelectorAll('[data-meet]');
  let step=0,angle=2,u=0,frame=0;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const visible=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const pt=rad=>[149+310*Math.sin(rad),91+310*Math.cos(rad)];
  const gx=t=>382+832*t,gy=q=>354-18.2*q,rx=q=>582+43.2*q;
  function arrow(id,x,y,d){
    const h=Math.min(12,Math.abs(d)*.43),end=x+d,sgn=Math.sign(d);
    set(id,{d:Math.abs(d)<.01?'':`M${x} ${y}H${end} M${end-sgn*h} ${y-h*.55}L${end} ${y}L${end-sgn*h} ${y+h*.55}`});
  }
  function trace(f){return Array.from({length:161},(_,i)=>{const t=i/320,q=f*Math.cos(2*Math.PI*t);return `${i?'L':'M'}${gx(t).toFixed(3)} ${gy(q).toFixed(3)}`}).join(' ')}
  function draw(){
    const s=pendulumPairState(angle,u);Object.entries(s).forEach(([k,v])=>slide.dataset[k]=String(v));
    const [ax,ay]=pt(s.radA),[bx,by]=pt(s.radB);
    set('rope-a',{d:`M149 91L${ax} ${ay}`});set('rope-b',{d:`M149 91L${bx} ${by}`});set('bob-a',{cx:ax,cy:ay});set('bob-b',{cx:bx,cy:by});
    const [lx,ly]=pt(-2*angle*Math.PI/180),[rrx,rry]=pt(2*angle*Math.PI/180);
    set('arc',{d:`M${lx} ${ly}A310 310 0 0 0 ${rrx} ${rry}`});
    set('mark-a',{cx:rx(s.a)});set('mark-b',{cx:rx(s.b)});set('initial-a',{x:rx(s.a)});set('initial-b',{x:rx(s.b)});set('ruler-a',{d:`M582 89H${rx(s.a)}`});set('ruler-b',{d:`M582 148H${rx(s.b)}`});
    set('curve-a',{d:trace(-angle)});set('curve-b',{d:trace(2*angle)});set('cursor',{d:`M${gx(u)} 253V456`});set('dot-a',{cx:gx(u),cy:gy(s.a)});set('dot-b',{cx:gx(u),cy:gy(s.b)});
    visible('meeting',step>=2);arrow('velocity-a',595,505,53*s.va);arrow('velocity-b',595,535,53*s.vb);
    get('angle-slider').value=Math.round(angle*10);get('angle-read').textContent=`${angle.toFixed(1)}° / ${(2*angle).toFixed(1)}°`;
    get('time-slider').value=Math.round(u*1000);get('time-read').textContent=`t/T = ${u.toFixed(3)}`;
    get('read-a').innerHTML=`θ<sub>A</sub> = ${signed(s.a)}°`;get('read-b').innerHTML=`θ<sub>B</sub> = ${signed(s.b)}°`;
    if(step===3)get('note').textContent=Math.abs(s.va)<1e-10?'两摆均在端点，速度为零。':'速度箭表示切向速度，统一标度 lωθ₀。';
    get('play').textContent=frame?'暂停':u===.5?'重播':u===0?'释放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(t){stop();u=Math.min(.5,Math.max(0,t));draw()}
  get('angle-slider').addEventListener('input',()=>{stop();angle=Number(get('angle-slider').value)/10;draw()});
  get('time-slider').addEventListener('input',()=>seek(Number(get('time-slider').value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  get('play').addEventListener('click',()=>{
    if(frame){seek(u);get('play').blur();return}
    const startU=u===.5?0:u,start=performance.now();
    const tick=now=>{u=Math.min(.5,startU+(now-start)/10000);frame=u<.5?requestAnimationFrame(tick):0;draw()};
    u=startU;frame=requestAnimationFrame(tick);draw();get('play').blur();
  });
  choices.forEach(btn=>btn.addEventListener('click',()=>{choices.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));btn.blur()}));
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return}
    stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    visible('prompt',step===0);visible('initial-a',step===0);visible('initial-b',step===0);visible('plot',step>0);visible('velocity',step===3);visible('plot-note',step>0&&step<3);
    get('time-row').hidden=step===0;
    get('note').textContent=['两个单摆独立摆动；θ₀ 可调，最大摆角不超过 5°。','共同时间内，先预测再释放；两个角位移互为 −2 倍。','图中圆环标记首次相遇；拖动共同时间检验。','速度箭表示切向速度，统一标度 lωθ₀。'][step];
    if(step===0){angle=2;choices.forEach(btn=>btn.setAttribute('aria-pressed','false'))}
    u=step>=2?.25:0;draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
