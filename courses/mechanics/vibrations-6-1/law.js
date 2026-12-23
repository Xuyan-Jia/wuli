// The probe and all coordinates share the same ideal spring model.
export function harmonicLawState({k,m,x,t,timeMode}){
  const omega=Math.sqrt(k/m),position=timeMode?.2*Math.cos(omega*t):x;
  const clean=v=>Math.abs(v)<1e-10?0:v;
  return {omega,x:clean(position),force:clean(-k*position)};
}
export function initHarmonicLaw(deck){
  const slide=document.getElementById('mk-6-1-02');if(!slide)return;
  const get=id=>slide.querySelector('#hl-'+id),probe=get('probe'),ks=get('k'),ms=get('m');
  const panels=slide.querySelectorAll('.hl-story>div');
  let step=0,x=.10,t=0,k=20,m=1,samples=new Set([.10]);
  const origin=452,amp=220,gx=130,gw=650,gy=342;
  const sign=(v,n)=>Math.abs(v)<Math.pow(10,-n)/2?(0).toFixed(n):(v>0?'+':'−')+Math.abs(v).toFixed(n);
  const fpoint=(x,F)=>[gx+gw*(x+.2)/.4,gy-15*F];
  const tpoint=(t,x)=>[gx+gw*t/4,gy-600*x];
  function makePath(points){return 'M'+points.map(p=>p.map(v=>v.toFixed(2)).join(' ')).join(' L')}
  function spring(end){const from=72,to=end-48,cy=124;const points=[[61,cy],[from,cy]];for(let i=1;i<=200;i++){const r=i/200;points.push([from+(to-from)*r,cy+12*Math.sin(20*Math.PI*r)])}points.push([end-38,cy]);return makePath(points)}
  function draw(){
    const timeMode=step===3,s=harmonicLawState({k,m,x,t,timeMode});
    slide.dataset.x=s.x.toFixed(6);slide.dataset.force=s.force.toFixed(6);slide.dataset.k=k;slide.dataset.m=m;slide.dataset.omega=s.omega.toFixed(6);slide.dataset.t=t.toFixed(3);
    const center=origin+amp*s.x/.2;
    get('block').setAttribute('transform',`translate(${center} 0)`);get('block').setAttribute('data-model-x',center.toFixed(6));
    const coil=spring(center);get('coil').setAttribute('d',coil);get('coil-shadow').setAttribute('d',coil);
    const arrow=get('force-arrow'),zero=get('force-zero'),length=16*s.force,head=get('arrow-head');
    arrow.setAttribute('x1',center);arrow.setAttribute('x2',center+length);arrow.setAttribute('visibility',length===0?'hidden':'visible');zero.setAttribute('cx',center);zero.setAttribute('visibility',length===0?'visible':'hidden');
    const size=Math.min(22,Math.abs(length)*.72);head.setAttribute('markerWidth',Math.max(.01,size));head.setAttribute('markerHeight',Math.max(.01,size*.9));
    get('x').textContent=`x = ${sign(s.x,3)} m`;get('f').textContent=`Fₓ = ${sign(s.force,2)} N`;get('omega').textContent=`ω = ${s.omega.toFixed(2)} rad/s`;
    get('force-plot').style.display=timeMode?'none':'';get('time-plot').style.display=timeMode?'':'none';
    if(timeMode){
      get('wave').setAttribute('d',makePath(Array.from({length:321},(_,i)=>{const t=4*i/320;return tpoint(t,.2*Math.cos(s.omega*t))})));const [px,py]=tpoint(t,s.x);
      get('time-cursor').setAttribute('d',`M${px} 222V462 M130 ${py}H${px}`);get('time-dot').setAttribute('cx',px);get('time-dot').setAttribute('cy',py);get('probe-value').textContent=`${t.toFixed(2)} s`;
    }else{
      const [px,py]=fpoint(x,s.force),a=fpoint(-.2,.2*k),b=fpoint(.2,-.2*k);
      get('law-line').setAttribute('d',makePath([a,b]));get('law-line').setAttribute('visibility',step===0?'hidden':'visible');
      get('samples').replaceChildren(...[...samples].map(value=>{const [sx,sy]=fpoint(value,-k*value),dot=document.createElementNS('http://www.w3.org/2000/svg','circle');dot.setAttribute('cx',sx);dot.setAttribute('cy',sy);dot.setAttribute('r','4.5');dot.setAttribute('fill','#b78260');return dot}));
      get('projection').setAttribute('d',`M${px} 342V${py}H455`);get('force-dot').setAttribute('cx',px);get('force-dot').setAttribute('cy',py);get('probe-value').textContent=`${sign(x,3)} m`;
    }
  }
  function update(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
    const timeMode=step===3;if(!timeMode)t=0;ks.disabled=step<2;ms.disabled=step<2;get('omega').hidden=step<2;
    if(step<2){k=20;m=1;ks.value='20';ms.value='1';}
    if(step===0){x=.10;samples=new Set([.10])}else if(step===1){x=-.10;samples.add(-.10)}else if(step===2){x=.10;samples.add(.10)}else{t=0;}
    probe.min=timeMode?'0':'-0.2';probe.max=timeMode?'4':'0.2';probe.step=timeMode?'0.01':'0.02';probe.value=timeMode?t:x;
    get('probe-label').textContent=timeMode?'时刻探针':'位移探针';probe.setAttribute('aria-label',timeMode?'时刻探针':'位移探针');
    get('note').textContent=['固定 k、m；改变位移，读出回复力。','固定 k 时，力—位移图的斜率为 −k。','改变 k 或 m，观察角频率 ω。','示例：x(0) = +0.20 m，v(0) = 0。'][step];draw();
  }
  if(deck.getCurrentSlide()!==slide)draw();
  probe.addEventListener('input',()=>{if(step===3)t=Number(probe.value);else{x=Number(probe.value);samples.add(x)}draw()});
  ks.addEventListener('change',()=>{k=Number(ks.value);samples=new Set([x]);draw();ks.blur()});
  ms.addEventListener('change',()=>{m=Number(ms.value);draw();ms.blur()});
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
