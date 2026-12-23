const M=1,R=.15,k=8,A=.225,I=M*R*R,w=Math.sqrt(k/(M+I/R**2)),w0=Math.sqrt(k/M),T=2*Math.PI/w,E=.5*k*A*A;
const clean=z=>Math.abs(z)<1e-10?0:z,clamp=(z,a,b)=>Math.min(b,Math.max(a,z));
export function rollingHoopState(u){
  const t=u*T,x=clean(A*Math.cos(w*t)),v=clean(-A*w*Math.sin(w*t)),a=-w*w*x,theta=x/R,rate=v/R,Kt=.5*M*v*v,Kr=.5*I*rate*rate,U=.5*k*x*x,contact=v-R*rate,top=v+R*rate,x0=A*Math.cos(w0*t);
  return {M,R,k,I,A,w,w0,T,T0:2*Math.PI/w0,E,u,t,x,v,a,theta,rate,Kt,Kr,U,contact,top,x0};
}
export function initRollingHoop(deck){
  const slide=document.getElementById('mk-6-1-26'),get=id=>slide.querySelector('#vroll-'+id),panels=slide.querySelectorAll('.vroll-story>div');
  let step=0,u=0,frame=0;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)},show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const X=t=>100+715*t/3.2,Y=x=>445-65*x/A,px=x=>475+500*x;
  const path=(a,b,n,fn)=>Array.from({length:n+1},(_,i)=>{const q=a+(b-a)*i/n,[x,y]=fn(q);return (i?'L':'M')+x.toFixed(3)+' '+y.toFixed(3)}).join(' ');
  set('trace',{d:path(-A,A,160,x=>[px(x)-500*R*Math.sin(x/R),168+500*R*Math.cos(x/R)])});
  set('hoop-curve',{d:path(0,3.2,320,t=>[X(t),Y(A*Math.cos(w*t))])});
  set('mass-curve',{d:path(0,3.2,320,t=>[X(t),Y(A*Math.cos(w0*t))])});
  function draw(){
    const s=rollingHoopState(u),cx=px(s.x),deg=s.theta*180/Math.PI;
    for(const [k,v] of Object.entries(s))slide.dataset[k]=String(v);
    set('wheel',{transform:`translate(${cx} 168) rotate(${deg})`});
    const end=cx-95,points=['M65 168H80'];for(let i=1;i<=200;i++){const q=i/200;points.push(`L${(80+(end-80)*q).toFixed(3)} ${(168+16*Math.sin(20*Math.PI*q)).toFixed(3)}`)}points.push(`H${cx-75}`);
    set('spring',{d:points.join(' ')});set('axle-link',{d:`M${cx-75} 168H${cx}`});set('axle-hub',{cx});set('position-dot',{cx});set('contact',{cx});
    set('radius',{d:`M${cx} 168l53.033 -53.033`});set('radius-text',{x:cx+31,y:133});
    set('vcenter',{d:`M${cx} 168h${70*s.v/(A*w)}`});set('vtop',{d:`M${cx} 93h${70*s.top/(A*w)}`});
    show('vcenter',step===1&&Math.abs(s.v)>1e-9);show('vtop',step===1&&Math.abs(s.v)>1e-9);
    set('dist',{d:`M475 400H${px(s.x)}`});set('arc',{d:`M475 463H${px(R*s.theta)}`});set('dist-dot',{cx:px(s.x)});set('arc-dot',{cx:px(R*s.theta)});
    get('dist-val').textContent=s.x.toFixed(3)+' m';get('arc-val').textContent=(R*s.theta).toFixed(3)+' m';
    for(const [id,val] of [['U',s.U],['Kt',s.Kt],['Kr',s.Kr]]){set('bar-'+id,{width:490*val/E});get(id).textContent=val.toFixed(5)+' J'}
    set('time-cursor',{d:`M${X(s.t)} 380V510`});set('hoop-dot',{cx:X(s.t),cy:Y(s.x)});set('mass-dot',{cx:X(s.t),cy:Y(s.x0)});
    get('time').value=Math.round(u*1000);get('time-read').textContent='t = '+s.t.toFixed(3)+' s';
    get('v-read').textContent='v = '+s.v.toFixed(3)+' m/s';get('theta-read').textContent='θ = '+s.theta.toFixed(3)+' rad';get('rate-read').textContent='θ̇ = '+s.rate.toFixed(3)+' rad/s';
    get('total').textContent='E = '+E.toFixed(4)+' J';get('kinetic').textContent='K = '+(s.Kt+s.Kr).toFixed(4)+' J';
    get('play').textContent=frame?'暂停':u===1?'重播':u===0?'播放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(v){stop();u=clamp(v,0,1);draw()}
  get('time').addEventListener('input',()=>seek(Number(get('time').value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const q=u===1?0:u,start=performance.now();u=q;const tick=now=>{u=Math.min(1,q+(now-start)/6000);frame=u<1?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    for(const [id,n] of [['puzzle',0],['rolling',1],['energy',2],['comparison',3],['trace',1],['contact-group',1],['radius-group',0]])show(id,step===n);
    get('time-row').hidden=step===0;get('motion-read').hidden=step!==1;get('energy-read').hidden=step!==2;get('period-read').hidden=step!==3;
    get('note').textContent=['轮子质量集中于轮缘。图示参数仅用于演示。','瞬时速度箭头同一比例；慢放可检查纯滚动约束。','同一总能量标尺，拖动时刻比较三项能量。','同物理时间慢放；半径抵消，惯性仍增加。'][step];
    u=[0,.125,.25,.5][step];draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
