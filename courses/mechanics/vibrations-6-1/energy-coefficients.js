const m=1,l=1,k=12,g=9.8,theta=Math.PI/36,L0=155/284;
const scale=284,pivotY=80,CL=220,CR=640;
export function energyCoefficientState(a){
  const C=m*l*l,Dg=m*g*l,Ds=2*k*a*a,D=Dg+Ds,w=Math.sqrt(D/C),nu=w/(2*Math.PI),T=1/nu,thetaDot=w*theta;
  const dx=a*Math.sin(theta),dy=a*(1-Math.cos(theta)),h=l*(1-Math.cos(theta));
  const dL=Math.hypot(L0+dx,dy)-L0,dR=Math.hypot(L0-dx,dy)-L0;
  const E=.5*D*theta*theta,Ug=m*g*h,Us=.5*k*(dL*dL+dR*dR);
  return {a,m,l,k,g,theta,C,Dg,Ds,D,w,nu,T,thetaDot,dx,dy,h,dL,dR,E,Ug,Us};
}
export function initEnergyCoefficients(deck){
  const slide=document.getElementById('mk-6-1-24'),get=id=>slide.querySelector('#vcoef-'+id),panels=slide.querySelectorAll('.vcoef-story>div');
  let step=0,a=.5;
  const set=(id,attrs)=>{for(const [k,v] of Object.entries(attrs))get(id).setAttribute(k,v)};
  const show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  function coil(id,x1,y1,x2,y2){
    const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
    const start=10,end=L-10,parts=[`M${x1} ${y1}L${x1+ux*start} ${y1+uy*start}`];
    for(let i=1;i<=120;i++){const r=i/120,d=start+(end-start)*r,z=10*Math.sin(14*Math.PI*r);parts.push(`L${(x1+ux*d-uy*z).toFixed(3)} ${(y1+uy*d+ux*z).toFixed(3)}`)}
    parts.push(`L${x2} ${y2}`);set(id,{d:parts.join(' ')});
  }
  function draw(){
    const s=energyCoefficientState(a);Object.entries(s).forEach(([key,v])=>slide.dataset[key]=String(v));
    const bottom=pivotY+scale*s.l,ey=pivotY+scale*a,ax=CR+scale*s.dx,ay=ey-scale*s.dy,bx=CR+scale*l*Math.sin(theta),by=bottom-scale*s.h;
    // Both views use exactly the same physical scale and spring anchors.
    set('left-attach',{cy:ey});set('right-attach',{cx:ax,cy:ay});
    set('right-rod',{d:`M${CR} ${pivotY}L${bx} ${by}`});set('right-bob',{cx:bx,cy:by});
    for(const [id,xx] of [['left-wall-l',CL-155],['left-wall-r',CL+155],['right-wall-l',CR-155],['right-wall-r',CR+155]]){
      set(id,{d:`M${xx} ${ey-24}V${ey+24}`});
    }
    coil('left-spring-l',CL-155,ey,CL,ey);coil('left-spring-r',CL,ey,CL+155,ey);
    coil('right-spring-l',CR-155,ey,ax,ay);coil('right-spring-r',ax,ay,CR+155,ey);
    set('a-bracket',{d:`M816 ${pivotY}h-10m10 0V${ey}h-10`});set('a-label',{y:(pivotY+ey)/2+8});
    for(const [id,xx] of [['left-k1',CL-82],['left-k2',CL+82],['right-k1',CR-82],['right-k2',CR+82]])set(id,{x:xx,y:ey-21});
    const dx4=4*scale*s.dx,dh40=40*scale*s.h;
    set('dx-end',{cx:88+dx4});set('dx-guide',{d:`M88 485H${88+dx4}`});set('dx-tick',{d:`M${88+dx4} 471V499`});
    set('lift-end',{cy:526-dh40});set('lift-guide',{d:`M512 526V${526-dh40}`});set('lift-tick',{d:`M495 ${526-dh40}H529`});
    get('dx-read').textContent=`a sin θₘ = ${(100*s.dx).toFixed(2)} cm`;
    get('lift-read').textContent=`Δh = ${(1000*s.h).toFixed(2)} mm`;
    get('C-read').textContent=`${s.C.toFixed(2)} kg·m²`;
    get('D-read').textContent=`${s.D.toFixed(2)} J`;
    const barW=320,Dmax=s.Dg+2*k*.8*.8,gW=barW*s.Dg/Dmax,sW=barW*s.Ds/Dmax;
    set('Dg-bar',{width:gW});set('Ds-bar',{x:479+gW,width:sW});
    get('a').value=Math.round(a*100);
    get('a-read').textContent=`a/l = ${a.toFixed(2)}`;
    get('freq-read').textContent=`ν = ${s.nu.toFixed(3)} Hz`;get('period-read').textContent=`T = ${s.T.toFixed(3)} s`;
    
  }
  get('a').addEventListener('input',()=>{a=Number(get('a').value)/100;draw()});
  function update(){if(deck.getCurrentSlide()!==slide)return;step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    show('velocity',step===1);show('initial',step===0);show('kinetic-text',step===1);show('geometry',step===2);show('coefficients',step===3);
    get('readout').hidden=step!==3;
    get('note').textContent=['示意 m=1 kg，l=1 m，k=12 N/m；摆角 5°。','最低点势能为零，能量全为动能。','两处几何量分别独立放大，主图按真实尺度。','移动弹簧连接点，比较惯性、回复系数和频率。'][step];
    a=.5;draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
