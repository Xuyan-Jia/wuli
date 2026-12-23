const L=1,g=9.8,amplitude=4,scale=140,clean=x=>Math.abs(x)<1e-10?0:x;
const signed=(x,d=2)=>clean(x)===0?(0).toFixed(d):`${x<0?'−':'+'}${Math.abs(x).toFixed(d)}`;
export function bifilarMeetingState(alpha,n,f,direction){
  const rad=alpha*Math.PI/180,R=L*Math.sin(rad),half=L*Math.cos(rad),w=Math.sqrt(g/R),T=2*Math.PI/w,tn=n*T/2,h=.5*g*tn*tn,t=f*tn,u=t/T;
  const theta=clean(direction*amplitude*Math.sin(2*Math.PI*u)),thetaRad=theta*Math.PI/180,z=R*Math.cos(thetaRad),x=R*Math.sin(thetaRad),fall=.5*g*t*t;
  return {alpha,n,f,direction,R,half,w,T,tn,h,t,u,theta,thetaRad,z,x,fall,remaining:Math.max(0,h-fall)};
}
export function initBifilarMeeting(deck){
  const slide=document.getElementById('mk-6-1-19'),get=id=>slide.querySelector('#vbm-'+id),panels=slide.querySelectorAll('.vbm-story>div'),choices=slide.querySelectorAll('[data-cross]');
  let step=0,alpha=45,n=1,f=0,direction=1,frame=0;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const visible=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const gx=q=>410+402*q,gy=theta=>430-66*theta/amplitude;
  function draw(){
    const s=bifilarMeetingState(alpha,n,f,direction),rad=alpha*Math.PI/180;Object.entries(s).forEach(([k,v])=>slide.dataset[k]=String(v));
    const al=210-scale*s.half,ar=210+scale*s.half,az=85+scale*s.z,eq=85+scale*s.R,sx=638+scale*s.x;
    set('support-l',{d:`M${al-27} 72H${al}V85H${al-27}Z`});set('support-r',{d:`M${ar} 72H${ar+27}V85H${ar}Z`});
    set('anchor-l',{cx:al});set('anchor-r',{cx:ar});set('axis',{d:`M${al} 85H${ar}`});
    set('string-l',{d:`M${al} 85L210 ${az}`});set('string-r',{d:`M${ar} 85L210 ${az}`});set('front-A',{cy:az});set('front-A-label',{y:az+8});
    set('R-front',{d:`M210 85V${eq}`});set('R-front-label',{y:(85+eq)/2+8});
    set('alpha-arc',{d:`M${ar-29} 85A29 29 0 0 0 ${ar-29*Math.cos(rad)} ${85+29*Math.sin(rad)}`});set('alpha-label',{x:ar-53,y:108+(alpha-30)*.3});
    set('L-label',{x:(ar+210)/2+30,y:(85+az)/2+29});
    set('vertical',{d:`M638 85V${eq+13}`});set('side-rope',{d:`M638 85L${sx} ${az}`});set('side-O',{cy:eq});set('side-A',{cx:sx,cy:az});set('side-A-label',{x:sx+19,y:az+8});
    const q=amplitude*Math.PI/180,rr=scale*s.R,x0=638-rr*Math.sin(q),x1=638+rr*Math.sin(q),aY=85+rr*Math.cos(q);
    set('side-arc',{d:`M${x0} ${aY}A${rr} ${rr} 0 0 0 ${x1} ${aY}`});set('R-side-label',{y:(85+eq)/2+8});set('swing-axis',{d:`M${638-rr*Math.sin(q)-28} ${eq+19}H${638+rr*Math.sin(q)+28} l-8 -5m8 5l-8 5`});
    const by=330+183*f*f;set('B',{cy:by});set('B-label',by>480?{x:111,y:by-15,'text-anchor':'middle'}:{x:132,y:by+8,'text-anchor':'start'});
    const curve=Array.from({length:241},(_,i)=>{const z=i/240;return `${i?'L':'M'}${gx(z).toFixed(3)} ${gy(direction*amplitude*Math.sin(Math.PI*n*z)).toFixed(3)}`}).join(' ');set('curve',{d:curve});
    const ticks=Array.from({length:n+1},(_,i)=>gx(i/n));set('ticks',{d:ticks.map(x=>`M${x} 350V510`).join(' ')});
    const svg='http://www.w3.org/2000/svg';get('tick-labels').replaceChildren(...ticks.map((x,i)=>{const a=document.createElementNS(svg,'text');a.setAttribute('x',x);a.setAttribute('y',535);a.setAttribute('text-anchor','middle');a.textContent=['0','½','1','1½'][i];return a}));
    set('cursor',{d:`M${gx(f)} 350V510`});set('dot',{cx:gx(f),cy:gy(s.theta)});
    get('alpha-slider').value=alpha;get('alpha-read').textContent=`${alpha}°`;get('radius').textContent=`R = ${s.R.toFixed(3)} m`;get('T-read').textContent=`T = ${s.T.toFixed(3)} s`;
    get('height').innerHTML=`h<sub>${n}</sub> = ${s.h.toFixed(3)} m`;get('theta').textContent=`θ = ${signed(s.theta)}°`;
    get('time-slider').value=Math.round(f*1000);get('time-read').textContent=`t = ${s.t.toFixed(3)} s`;
    get('play').textContent=frame?'暂停':f===1?'重播':f===0?'释放':'继续';
    get('direction').textContent=direction===1?'初速向右':'初速向左';
    choices.forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.cross)===n)));
    if(step>=2)get('note').textContent=f===1?`第 ${n} 次再次过零：B 到达平衡点，两球相遇。`:step===3?`初速向${direction===1?'右':'左'}，两球用同一物理时钟。`:'高度尺按 h 独立缩放；B 与 A 使用同一时钟。';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(q){stop();f=Math.min(1,Math.max(0,q));draw()}
  get('alpha-slider').addEventListener('input',()=>{stop();alpha=Number(get('alpha-slider').value);draw()});
  choices.forEach(btn=>btn.addEventListener('click',()=>{stop();n=Number(btn.dataset.cross);f=step===2?1:0;draw();btn.blur()}));
  get('direction').addEventListener('click',()=>{stop();direction=-direction;f=0;draw();get('direction').blur()});
  get('time-slider').addEventListener('input',()=>seek(Number(get('time-slider').value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  get('play').addEventListener('click',()=>{
    if(frame){seek(f);get('play').blur();return}
    const q=f===1?0:f,start=performance.now(),tick=now=>{f=Math.min(1,q+(now-start)/(3600*n));frame=f<1?requestAnimationFrame(tick):0;draw()};
    f=q;frame=requestAnimationFrame(tick);draw();get('play').blur();
  });
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return}
    stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    visible('before',step<2);visible('chart',step>=2);visible('samples',step>=2);visible('R-front',step>0);visible('R-front-label',step>0);visible('R-side-label',step>0);visible('alpha-arc',step<2);visible('alpha-label',step<2);visible('L-label',step<2);
    get('time-row').hidden=step<2;get('n-buttons').hidden=step<2;get('direction').hidden=step!==3;get('geo-read').hidden=step!==1;get('meet-read').hidden=step<2;
    get('note').textContent=['L = 1 m，θ₀ = 4° 作示意；两球视为质点。','两正交投影共用长度比例；高度尺另计。','',''][step];
    if(step===0){alpha=45;n=1;direction=1}if(step===1)direction=1;if(step===3)direction=1;
    f=step===2?1:0;draw();
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);update();
}
