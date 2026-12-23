const m=1,k=20,A=.2,w=Math.sqrt(k/m),T=2*Math.PI/w,E=.5*k*A*A;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export function energyAverageState(start,duration){
  const end=start+duration,dt=duration*T;
  const I=E*T*(duration/2+(Math.sin(4*Math.PI*end)-Math.sin(4*Math.PI*start))/(8*Math.PI));
  const Ip=I,Ik=E*dt-Ip,avgP=Ip/dt,avgK=Ik/dt;
  return {start,duration,end,dt,Ip,Ik,avgP,avgK,E,T,m,k,A,w};
}
export function initEnergyAverage(deck){
  const slide=document.getElementById('mk-6-1-21'),get=id=>slide.querySelector('#vavg-'+id),panels=slide.querySelectorAll('.vavg-story>div'),choices=slide.querySelectorAll('[data-avg-length]');
  let step=0,start=0,duration=.125,frame=0;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const x=u=>100+470*u,yP=e=>240-150*e/E,yK=e=>453-150*e/E;
  const ep=u=>E*Math.cos(2*Math.PI*u)**2,ek=u=>E*Math.sin(2*Math.PI*u)**2;
  const path=(fn,y,a,b)=>Array.from({length:241},(_,i)=>{const u=a+(b-a)*i/240;return `${i?'L':'M'}${x(u).toFixed(3)} ${y(fn(u)).toFixed(3)}`}).join(' ');
  set('curve-p',{d:path(ep,yP,0,1.5)});set('curve-k',{d:path(ek,yK,0,1.5)});
  function draw(){
    const s=energyAverageState(start,duration);Object.entries(s).forEach(([key,v])=>slide.dataset[key]=String(v));
    const left=x(s.start),right=x(s.end),width=right-left;
    set('window',{x:left,width});set('edges',{d:`M${left} 76V240M${right} 76V240M${left} 303V453M${right} 303V453`});
    set('window-bracket',{d:`M${left} 68v-8H${right}v8`});
    set('area-p',{d:path(ep,yP,s.start,s.end)+`L${right} 240H${left}Z`});set('area-k',{d:path(ek,yK,s.start,s.end)+`L${right} 453H${left}Z`});
    set('rect-p',{x:left,y:yP(s.avgP),width,height:240-yP(s.avgP)});set('rect-k',{x:left,y:yK(s.avgK),width,height:453-yK(s.avgK)});
    set('mean-p',{d:`M${left} ${yP(s.avgP)}H${right}`});set('mean-k',{d:`M${left} ${yK(s.avgK)}H${right}`});
    get('start').value=Math.round(start*1000);get('start-read').textContent=`t₀/T = ${start.toFixed(3)}`;
    get('play').textContent=frame?'暂停':start===.5?'重扫':'扫描';
    get('window-read').textContent=`Δt/T = ${duration===.125?'1/8':duration===.5?'1/2':'1'}`;
    get('p-area').innerHTML=`I<sub>p</sub> = ${s.Ip.toFixed(4)} J·s`;get('k-area').innerHTML=`I<sub>k</sub> = ${s.Ik.toFixed(4)} J·s`;
    get('p-mean').innerHTML=`Ē<sub>p</sub> = ${s.avgP.toFixed(4)} J`;get('k-mean').innerHTML=`Ē<sub>k</sub> = ${s.avgK.toFixed(4)} J`;
    get('total').innerHTML=`Ē = ${(s.avgP+s.avgK).toFixed(4)} J`;
    choices.forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.avgLength)===duration)));
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(q){stop();start=clamp(q,0,.5);draw()}
  get('start').addEventListener('input',()=>seek(Number(get('start').value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  get('play').addEventListener('click',()=>{if(frame){seek(start);get('play').blur();return}const q=start===.5?0:start,clock=performance.now();start=q;const tick=now=>{start=clamp(q+(now-clock)/12000,0,.5);frame=start<.5?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
  choices.forEach(btn=>btn.addEventListener('click',()=>{stop();duration=Number(btn.dataset.avgLength);draw();btn.blur()}));
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    show('mean-guides',step>0);show('shift',step>=2);show('guide-key',step===1);get('area-read').hidden=step===0;get('mean-read').hidden=step===0;get('total').hidden=step<3;
    get('note').hidden=step!==0;get('lengths').hidden=step===0;choices.forEach(btn=>btn.hidden=step===2&&Number(btn.dataset.avgLength)===.125);
    get('note').textContent=['阴影：选定时间窗内的曲线下面积。','虚线矩形与阴影等面积；积分读数已乘 T。','两曲线平移 T/4 相合，完整周期内面积相等。','拖动起点；短窗的两种平均值不一定相等。'][step];
    start=step===3?.125:0;duration=step===2?1:step===3?.5:.125;draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
