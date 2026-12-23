const m=1,M=2,k=12,g=9.8,v0=.5,w=Math.sqrt(k/(m+M)),A=v0/w,T=2*Math.PI/w,muMin=v0*w/g;
const clean=z=>Math.abs(z)<1e-10?0:z,clamp=(z,a,b)=>Math.min(b,Math.max(a,z));
export function stickingBlocksState(u,mu){
  const theta=2*Math.PI*u,x=clean(A*Math.sin(theta)),v=clean(v0*Math.cos(theta)),acc=clean(-w*w*x),f=m*acc,limit=mu*m*g,need=m*v0*w;
  const KA=.5*m*v*v,KB=.5*M*v*v,Ep=.5*k*x*x,Ek=KA+KB,E=.5*(m+M)*v0*v0;
  return {u,mu,m,M,k,g,v0,w,A,T,x,v,acc,f,limit,need,muMin,KA,KB,Ek,Ep,E,safe:mu>=muMin-1e-10?1:0,instant:Math.abs(f)<=limit+1e-10?1:0};
}
export function initStickingBlocks(deck){
  const slide=document.getElementById('mk-6-1-25'),get=id=>slide.querySelector('#vstick-'+id),panels=slide.querySelectorAll('.vstick-story>div');
  let step=0,u=0,mu=.12,frame=0;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const X=q=>100+700*q,Yx=x=>402-72*x/A,Yf=f=>485-80*f;
  function path(fn,Y){return Array.from({length:241},(_,i)=>{const q=i/240;return `${i?'L':'M'}${X(q).toFixed(3)} ${Y(fn(q)).toFixed(3)}`}).join(' ')}
  set('x-curve',{d:path(q=>stickingBlocksState(q,.12).x,Yx)});
  set('force-curve',{d:path(q=>Math.abs(stickingBlocksState(q,.12).f),Yf)});
  function draw(){
    const s=stickingBlocksState(u,mu);Object.entries(s).forEach(([k,v])=>slide.dataset[k]=String(v));
    const px=445+600*s.x,stopX=px-66;
    const points=['M65 192H79'];const end=stopX-12;
    for(let i=1;i<=180;i++){const q=i/180;points.push(`L${(79+(end-79)*q).toFixed(3)} ${(192+15*Math.sin(18*Math.PI*q)).toFixed(3)}`)}points.push(`H${stopX}`);
    set('spring',{d:points.join(' ')});set('blocks',{transform:`translate(${px} 0)`,opacity:s.safe?'1':'.48'});set('body-probe',{cx:px});
    set('velocity',{d:`M${px} 65h${130*s.v/v0}`});show('velocity',Math.abs(s.v)>1e-9);
    set('friction',{d:`M${px} 95h${115*s.f}`});show('friction',step===2&&Math.abs(s.f)>1e-9);
    set('warning',{visibility:!s.safe&&step===2?'visible':'hidden'});
    set('cursor-x',{d:`M${X(u)} 330V474`});set('dot-x',{cx:X(u),cy:Yx(s.x)});
    set('cursor-f',{d:`M${X(u)} 325V485`});set('dot-f',{cx:X(u),cy:Yf(Math.abs(s.f))});set('limit-line',{d:`M100 ${Yf(s.limit)}H800`});
    let excess='';
    if(!s.safe){
      const q0=Math.asin(s.limit/s.need)/(2*Math.PI),q1=.5-q0;
      for(const shift of [0,.5]){
        const left=q0+shift,right=q1+shift;
        excess+=`M${X(left)} ${Yf(s.limit)}`+
          Array.from({length:121},(_,i)=>{const q=left+(right-left)*i/120;return `L${X(q).toFixed(3)} ${Yf(needAt(q)).toFixed(3)}`}).join('')+
          `L${X(right)} ${Yf(s.limit)}Z`;
      }
    }
    set('excess',{d:excess});
    const e0=100,ew=700,pW=ew*s.Ep/s.E,aW=ew*s.KA/s.E,bW=ew*s.KB/s.E;
    set('potential-bar',{width:pW});set('top-bar',{x:e0+pW,width:aW});set('bottom-bar',{x:e0+pW+aW,width:bW});
    get('force-status').textContent=s.safe?'整周期不滑动':'整周期条件不成立';get('force-status').setAttribute('class',s.safe?'vstick-small vstick-kin':'vstick-small vstick-alert');
    get('force-value').textContent=`|fₛ| = ${Math.abs(s.f).toFixed(3)} N`;
    get('limit-value').textContent=`μₛmg = ${s.limit.toFixed(3)} N`;
    get('KA-value').textContent=`Kₐ = ${s.KA.toFixed(4)} J`;get('KB-value').textContent=`Kᵦ = ${s.KB.toFixed(4)} J`;get('U-value').textContent=`Eₚ = ${s.Ep.toFixed(4)} J`;
    get('time').value=Math.round(u*1000);get('time-read').textContent=`t/T = ${u.toFixed(3)}`;get('mu').value=Math.round(mu*1000);get('mu-read').textContent=`μₛ = ${mu.toFixed(4)}`;
    get('play').disabled=!s.safe;get('play').textContent=frame?'暂停':u===1?'重播':u===0?'播放':'继续';
    get('x-read').textContent=`x = ${s.x.toFixed(3)} m`;get('v-read').textContent=`v(t) = ${s.v.toFixed(3)} m/s`;
    get('Ek-read').innerHTML=`E<sub>k</sub> = ${s.Ek.toFixed(4)} J`;get('Ep-read').innerHTML=`E<sub>p</sub> = ${s.Ep.toFixed(4)} J`;get('E-read').textContent=`E = ${s.E.toFixed(4)} J`;
  }
  function needAt(q){return m*v0*w*Math.abs(Math.sin(2*Math.PI*q))}
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(q){stop();u=clamp(q,0,1);draw()}
  get('time').addEventListener('input',()=>seek(Number(get('time').value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  get('mu').addEventListener('input',()=>{stop();mu=Number(get('mu').value)/1000;draw()});
  get('critical').addEventListener('click',()=>{stop();mu=muMin;draw();get('critical').blur()});
  get('play').addEventListener('click',()=>{if(!stickingBlocksState(u,mu).safe)return;if(frame){seek(u);get('play').blur();return}const q=u===1?0:u,start=performance.now();u=q;const tick=now=>{u=Math.min(1,q+(now-start)/5500);frame=u<1?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    show('initial',step===0);show('position-graph',step===1);show('force-graph',step===2);show('friction-key',step===2);show('energy',step===3);
    get('time-row').hidden=step===0;get('mu-row').hidden=step!==2;get('kinematic-read').hidden=step!==1;get('energy-read').hidden=step!==3;
    get('note').textContent=['光滑地面；上、下物块间有静摩擦。','把两物块看作整体，播放为慢放示意。','不足时仅显示共同运动所需力的试算，不模拟滑动。','静摩擦内力做功相消，系统机械能守恒。'][step];
    mu=.12;u=[0,0,.25,.125][step];draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
