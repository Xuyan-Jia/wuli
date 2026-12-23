const rho=1000,g=9.8,S=20,A=.25,clean=x=>Math.abs(x)<1e-10?0:x;
const signed=(x,d=2)=>clean(x)===0?(0).toFixed(d):`${x<0?'−':'+'}${Math.abs(x).toFixed(d)}`;
export function heaveState(h,y,t,step){
  const m=rho*S*h,k=rho*g*S,w=Math.sqrt(k/m),T=2*Math.PI/w;
  const z=step===0?0:step===3?clean(A*Math.cos(w*t)):y,draft=h+z,V=S*draft,mg=m*g,Fb=rho*g*V,Fy=-k*z;
  return {h,y:z,t,draft,V,delta:S*z,m,k,w,T,mg,Fb,Fy};
}
export function initHeave(deck){
  const slide=document.getElementById('mk-6-1-18'),get=id=>slide.querySelector('#vhe-'+id),panels=slide.querySelectorAll('.vhe-story>div');
  let step=0,h=1,y=.2,t=0,frame=0;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const visible=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const gx=z=>675+540*z,gy=f=>266-3*f/1000,tx=t=>540+54*t,ty=z=>266-600*z;
  set('force-line',{d:`M${gx(-A)} ${gy(rho*g*S*A)}L${gx(A)} ${gy(-rho*g*S*A)}`});
  function arrow(id,x,y,dy){
    const end=y+dy,h=Math.min(13,Math.abs(dy)*.5),dir=Math.sign(dy);
    set(id,{d:Math.abs(dy)<.001?'':`M${x} ${y}V${end} M${x-h*.6} ${end-dir*h}L${x} ${end}L${x+h*.6} ${end-dir*h}`});
  }
  function dimension(id,x,start,end){
    set(id,{d:Math.abs(end-start)<.001?'':`M${x-6} ${start}H${x+6} M${x} ${start}V${end} M${x-6} ${end}H${x+6}`});
  }
  function draw(){
    const s=heaveState(h,y,t,step);Object.entries(s).forEach(([key,v])=>slide.dataset[key]=String(v));
    const eq=270+120*h,bottom=270+120*s.draft,top=bottom-240,P=270+120*s.y;
    set('hull',{transform:`translate(0 ${top})`});set('submerged',{height:bottom-270});set('outline',{d:`M120 ${top}V${bottom}H360V${top}`});
    set('delta',{y:Math.min(bottom,eq),height:Math.abs(bottom-eq),'stroke-dasharray':s.y<0?'5 4':'none'});visible('delta',Math.abs(s.y)>1e-10);
    set('equilibrium',{d:`M100 ${eq}H387`});set('P',{cy:P});set('P-label',{y:P-12});
    dimension('y-dim',93,270,P);dimension('draft-dim',390,270,bottom);set('draft-label',{x:402,y:(270+bottom)/2+8});get('draft-label').textContent=step===0?'h':'h+y';
    arrow('b-arrow',550,310,-.32*s.Fb/1000);arrow('g-arrow',660,310,.32*s.mg/1000);arrow('net-arrow',777,310,.32*s.Fy/1000);visible('net-zero',step<2&&Math.abs(s.Fy)<1e-6);
    get('volume-read').textContent=`V = ${s.V.toFixed(2)} m³`;get('volume-note').textContent=step===0?'平衡时排水体积 Sh':`ΔV = Sy = ${signed(s.delta)} m³`;
    set('force-dot',{cx:gx(s.y),cy:gy(s.Fy)});set('force-cursor',{d:`M${gx(s.y)} 266V${gy(s.Fy)}`});
    const trace=Array.from({length:241},(_,i)=>{const q=5*i/240,z=A*Math.cos(s.w*q);return `${i?'L':'M'}${tx(q).toFixed(3)} ${ty(z).toFixed(3)}`}).join(' ');
    set('time-curve',{d:trace});set('time-dot',{cx:tx(t),cy:ty(s.y)});set('time-cursor',{d:`M${tx(t)} 100V432`});
    set('period-bracket',{d:`M540 110V101H${tx(s.T)}V110`});set('period-label',{x:(540+tx(s.T))/2,y:87});
    get('h-slider').value=Math.round(h*100);get('h-read').textContent=`${h.toFixed(2)} m`;get('y-slider').value=Math.round(y*100);get('y-read').textContent=`${signed(s.y)} m`;
    get('mg-read').textContent=`mg = ${(s.mg/1000).toFixed(1)} kN`;get('b-read').innerHTML=`F<sub>b</sub> = ${(s.Fb/1000).toFixed(1)} kN`;get('net-read').innerHTML=`F<sub>y</sub> = ${signed(s.Fy/1000,1)} kN`;
    get('f-read').innerHTML=`F<sub>y</sub> = ${signed(s.Fy/1000,1)} kN`;get('k-read').textContent=`k = ${(s.k/1000).toFixed(1)} kN/m`;
    get('m-read').textContent=`m = ${(s.m/1000).toFixed(1)} t`;get('d-read').textContent=`y = ${signed(s.y)} m`;get('T-read').textContent=`T = ${s.T.toFixed(3)} s`;
    if(step===1)get('note').textContent=s.y>0?'金带：新增排水截面，合力向上。':s.y<0?'金带：减少的排水截面，合力向下。':'平衡：浮力与重力相等，合力为零。';
    get('time-slider').value=Math.round(t*1000);get('time-read').textContent=`t = ${t.toFixed(3)} s`;get('play').textContent=frame?'暂停':t>=5?'重播':t===0?'释放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(q){stop();t=Math.max(0,Math.min(5,q));draw()}
  get('h-slider').addEventListener('input',()=>{stop();h=Number(get('h-slider').value)/100;t=0;draw()});
  get('y-slider').addEventListener('input',()=>{stop();y=Number(get('y-slider').value)/100;draw()});
  get('time-slider').addEventListener('input',()=>seek(Number(get('time-slider').value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  get('play').addEventListener('click',()=>{
    if(frame){seek(t);get('play').blur();return}
    const q=t>=5?0:t,start=performance.now(),tick=now=>{t=Math.min(5,q+(now-start)/1800);frame=t<5?requestAnimationFrame(tick):0;draw()};
    t=q;frame=requestAnimationFrame(tick);draw();get('play').blur();
  });
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return}
    stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    visible('force-panel',step<2);visible('force-plot',step===2);visible('time-plot',step===3);
    get('y-row').hidden=step===0||step===3;get('time-row').hidden=step!==3;
    get('force-read').hidden=step>=2;get('slope-read').hidden=step!==2;get('motion-read').hidden=step!==3;
    get('note').textContent=['ρ = 1000 kg/m³，S = 20 m²；调吃水等于改变载重。','金色条带为排水截面增减。','水线面积不变，等效刚度不变；改变吃水比较。','同一物理秒；改变载重，观察周期。'][step];
    if(step===0){h=1;y=.2}if(step===1)y=.2;t=0;draw();
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);update();
}
