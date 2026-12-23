const k=20,m=1,w=Math.sqrt(k/m),T=2*Math.PI/w,Amax=.2,Emax=.5*k*Amax*Amax;
const clean=x=>Math.abs(x)<1e-10?0:x;
export function energyExchangeState(A,u){
  const theta=2*Math.PI*u,x=clean(A*Math.cos(theta)),v=clean(-A*w*Math.sin(theta));
  const Ek=.5*m*v*v,Ep=.5*k*x*x,E=.5*k*A*A;
  return {A,u,theta,x,v,Ek,Ep,E,T,t:u*T,k,m,w};
}
export function initEnergyExchange(deck){
  const slide=document.getElementById('mk-6-1-20'),get=id=>slide.querySelector('#ven-'+id),panels=slide.querySelectorAll('.ven-story>div'),amps=slide.querySelectorAll('[data-energy-amp]');
  let step=0,A=.2,u=0,frame=0;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const gx=q=>95+705*q,gy=E=>545-202*E/Emax,xy=x=>444-101*x/Amax;
  const mount=85,origin=435,scale=820,coilY=102;
  function draw(){
    const s=energyExchangeState(A,u);Object.entries(s).forEach(([k,v])=>slide.dataset[k]=String(v));
    const px=origin+scale*s.x,stop=px-43,from=mount+14,to=stop-15;
    const p=[`M${mount} ${coilY}H${from}`];
    for(let i=1;i<=144;i++){const q=i/144;p.push(`L${(from+(to-from)*q).toFixed(3)} ${(coilY+18*Math.sin(18*Math.PI*q)).toFixed(3)}`)}
    p.push(`H${stop}`);set('coil',{d:p.join(' ')});
    set('mass',{transform:`translate(${px} 0)`});set('probe',{cx:px});
    set('limit-l',{x1:origin-scale*A,x2:origin-scale*A});set('limit-r',{x1:origin+scale*A,x2:origin+scale*A});
    set('limit-l-text',{x:origin-scale*A});set('limit-r-text',{x:origin+scale*A});
    const bv=scale*s.v/(w*Amax)*.23;set('vel',{d:`M${px} 64h${bv}`});show('vel',Math.abs(bv)>1);
    const bar0=95,barW=705,pW=barW*s.Ep/Emax,kW=barW*s.Ek/Emax,totalW=barW*s.E/Emax;
    set('potential-bar',{width:pW});set('kinetic-bar',{x:bar0+pW,width:kW});set('budget-end',{x1:bar0+totalW,x2:bar0+totalW});
    const path=(fn,ys)=>Array.from({length:241},(_,i)=>{const q=i/240;return `${i?'L':'M'}${gx(q).toFixed(3)} ${ys(fn(energyExchangeState(A,q))).toFixed(3)}`}).join(' ');
    set('potential-curve',{d:path(z=>z.Ep,gy)});set('kinetic-curve',{d:path(z=>z.Ek,gy)});set('position-curve',{d:path(z=>z.x,xy)});
    set('potential-area',{d:path(z=>z.Ep,gy)+` L800 545H95Z`});
    set('total-line',{d:`M95 ${gy(s.E)}H800`});
    set('total-label',{y:gy(s.E)+8});
    set('cursor',{d:`M${gx(u)} 342V545`});set('potential-dot',{cx:gx(u),cy:gy(s.Ep)});set('kinetic-dot',{cx:gx(u),cy:gy(s.Ek)});set('position-dot',{cx:gx(u),cy:xy(s.x)});
    set('period-bracket',{d:`M447.5 333v-9H800v9`});
    get('time').value=Math.round(u*1000);get('time-read').textContent=`t/T = ${u.toFixed(3)}`;
    get('play').textContent=frame?'暂停':u===1?'重播':u===0?'释放':'继续';
    get('Ep-read').innerHTML=`E<sub>p</sub> = ${s.Ep.toFixed(3)} J`;get('Ek-read').innerHTML=`E<sub>k</sub> = ${s.Ek.toFixed(3)} J`;
    get('E-read').innerHTML=`E = ${s.E.toFixed(3)} J`;get('x-read').textContent=`x = ${s.x.toFixed(3)} m`;
    amps.forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.energyAmp)===A)));
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(q){stop();u=Math.min(1,Math.max(0,q));draw()}
  get('time').addEventListener('input',()=>seek(Number(get('time').value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const q=u===1?0:u,start=performance.now();u=q;const tick=now=>{u=Math.min(1,q+(now-start)/6500);frame=u<1?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
  amps.forEach(btn=>btn.addEventListener('click',()=>{stop();A=Number(btn.dataset.energyAmp);draw();btn.blur()}));
  function update(){if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    show('position-graph',step===0);show('energy-graph',step>0);show('energy-bars',step>0);show('energy-blank',step===0);show('total',step>=2);show('period',step===3);
    get('energy-read').hidden=step===0;get('position-read').hidden=step!==0;get('amp-row').hidden=step!==3;
    get('E-read').hidden=step<2;get('note').hidden=step===3;
    get('note').textContent=step===0?'光滑水平面，轻弹簧；由右端静止释放。':step===1?'铜色：弹性势能；青色：动能。':'同一纵轴标度，能量条总长不随时间变。';
    A=.2;u=[0,.125,.25,0][step];draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
