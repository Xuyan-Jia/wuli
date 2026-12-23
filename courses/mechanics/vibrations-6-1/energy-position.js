const E=5,k=10000,A=Math.sqrt(10),equal=A/Math.sqrt(2); // x,A in cm; k in N/m; E in J
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),clean=v=>Math.abs(v)<1e-10?0:v;
export function energyPositionState(x){
  x=clamp(x,-A,A);
  const Ep=clean(.5*k*(x/100)**2),Ek=clean(E-Ep);
  return {x,A,equal,Ep,Ek,E,k,u:x/A};
}
export function initEnergyPosition(deck){
  const slide=document.getElementById('mk-6-1-22'),get=id=>slide.querySelector('#vposen-'+id),panels=slide.querySelectorAll('.vposen-story>div'),buttons=slide.querySelectorAll('[data-energy-position]');
  let step=0,x=2;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const X=q=>452.5+88.125*q,Y=e=>380-35*e;
  const turnL=X(-A),turnR=X(A),eqL=X(-equal),eqR=X(equal);
  const path=Array.from({length:321},(_,i)=>{const q=-4+8*i/320;return `${i?'L':'M'}${X(q).toFixed(3)} ${Y(.5*q*q).toFixed(3)}`}).join(' ');
  set('curve',{d:path});
  set('turn-lines',{d:`M${turnL} ${Y(E)}V380M${turnR} ${Y(E)}V380`});
  set('total-line',{d:`M100 ${Y(E)}H805`});
  set('shade-left',{x:100,width:turnL-100});set('shade-right',{x:turnR,width:805-turnR});
  set('turn-l',{cx:turnL,cy:Y(E)});set('turn-r',{cx:turnR,cy:Y(E)});
  set('a-l',{x:turnL});set('a-r',{x:turnR});
  set('equal-line',{d:`M${eqL} ${Y(E/2)}H${eqR}`});
  set('equal-guides',{d:`M${eqL} ${Y(E/2)}V380M${eqR} ${Y(E/2)}V380`});
  set('equal-l',{cx:eqL,cy:Y(E/2)});set('equal-r',{cx:eqR,cy:Y(E/2)});
  set('equal-l-text',{x:eqL});set('equal-r-text',{x:eqR});
  const values={'negA':-A,'neg2':-2,'0':0,'pos2':2,'posA':A,'negE':-equal,'posE':equal};
  function draw(){
    const s=energyPositionState(x);Object.entries(s).forEach(([k,v])=>slide.dataset[k]=String(v));
    const px=X(x),py=Y(s.Ep),ey=Y(E);
    set('probe-guide',{d:`M${px} ${ey}V380`});
    set('potential-segment',{d:`M${px} 380V${py}`});show('potential-segment',s.Ep>1e-9);
    set('kinetic-segment',{d:`M${px} ${py}V${ey}`});show('kinetic-segment',s.Ek>1e-9);
    set('potential-dot',{cx:px,cy:py});set('top-dot',{cx:px,cy:ey});set('position-dot',{cx:px});set('mass',{transform:`translate(${px} 0)`});
    const from=50,to=px-38,coil=[`M36 519H${from}`];
    for(let i=1;i<=160;i++){const q=i/160;coil.push(`L${(from+(to-from)*q).toFixed(3)} ${(519+15*Math.sin(18*Math.PI*q)).toFixed(3)}`)}coil.push(`H${px-30}`);
    set('coil',{d:coil.join(' ')});
    get('position').value=Math.round(1000*s.u);get('x-read').textContent=`x = ${s.x.toFixed(3)} cm`;
    get('Ep-read').innerHTML=`E<sub>p</sub> = ${s.Ep.toFixed(3)} J`;get('Ek-read').innerHTML=`E<sub>k</sub> = ${s.Ek.toFixed(3)} J`;get('total-read').textContent='E = 5.000 J';
    buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(Math.abs(s.x-values[btn.dataset.energyPosition])<1e-8)));
  }
  function seek(q){x=clamp(q,-A,A);draw()}
  get('position').addEventListener('input',()=>seek(A*Number(get('position').value)/1000));
  buttons.forEach(btn=>btn.addEventListener('click',()=>{seek(values[btn.dataset.energyPosition]);btn.blur()}));
  function update(){if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    show('landscape',step>0);show('equal-guides-group',step===3);show('mirror',step===2);
    get('probe-row').hidden=step===0;get('pos-buttons').hidden=step===0||step===3;get('equal-buttons').hidden=step!==3;get('total-read').hidden=step===0;
    get('note').textContent=['已知点 x = 2.0 cm；铜色势能，青色动能。','斜纹区 Eₚ > E，不可达；青段为动能。','两端为转向点；关于 O 的等距位置势能相同。','相等点成对出现；瞬时相等不是周期平均。'][step];
    seek([2,0,-A,equal][step]);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
