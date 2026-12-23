const clean=x=>Math.abs(x)<1e-10?0:x;
const T1={1:.25,2:.5,3:.75,4:1,5:1.25,6:1.5};
const T2={a:.38,b:.61,c:.89,d:1.11};
export function energyGraphState(mode,u){
  const theta=2*Math.PI*u;
  const x=clean(mode===1?-Math.cos(theta):Math.sin(theta)),v=clean(mode===1?Math.sin(theta):Math.cos(theta));
  const Ep=x*x,Ek=v*v,trend=clean(x*v);
  return {mode,u,x,v,Ep,Ek,trend};
}
export function initEnergyGraph(deck){
  const slide=document.getElementById('mk-6-1-23'),get=id=>slide.querySelector('#vengraph-'+id),panels=slide.querySelectorAll('.vengraph-story>div'),buttons=slide.querySelectorAll('[data-energy-graph-point]');
  let step=0,mode=1,u=.25;
  const X=t=>182.5+330*t,Y=x=>206-120*x;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  const points=()=>mode===1?T1:T2;
  const path=(mode,a,b)=>Array.from({length:321},(_,i)=>{const t=a+(b-a)*i/320;return `${i?'L':'M'}${X(t).toFixed(3)} ${Y(energyGraphState(mode,t).x).toFixed(3)}`}).join(' ');
  set('curve-one',{d:path(1,-.25,1.9)});set('curve-two',{d:path(2,0,1.9)});
  for(const [m,ps] of [[1,T1],[2,T2]])for(const [id,t] of Object.entries(ps)){
    const sx=X(t),sy=Y(energyGraphState(m,t).x);set('point-'+id,{cx:sx,cy:sy});
    const offsets={1:[16,26],2:[23,-9],3:[17,-15],4:[49,20],5:[16,26],6:[23,-9],a:[17,-14],b:[-16,28],c:[16,28],d:[-22,-14]};
    const [dx,dy]=offsets[id];set('label-'+id,{x:sx+dx,y:sy+dy});
  }
  const sign=z=>z===0?' = 0':z>0?' > 0':' < 0';
  const mag=z=>z<1e-9?'零':1-z<1e-9?'最大':'介于零与最大';
  function draw(){
    const s=energyGraphState(mode,u);Object.entries(s).forEach(([k,v])=>slide.dataset[k]=String(v));
    const x=X(u),y=Y(s.x),d=.12,dy=120*2*Math.PI*s.v*d;
    set('probe',{cx:x,cy:y});set('guide',{d:`M${x} 66V346`});
    set('tangent',{d:`M${X(u-d)} ${y+dy}L${X(u+d)} ${y-dy}`});
    set('x-line',{d:`M${x} 206V${y}`});show('x-line',Math.abs(s.x)>1e-9);
    set('potential-bar',{width:345*s.Ep});set('kinetic-bar',{width:345*s.Ek});
    const lab=Object.entries(points()).find(([key,t])=>Math.abs(t-u)<1e-7)?.[0]||'探针';
    get('selected').textContent=lab==='探针'?'当前探针':`点 ${lab}`;
    get('x-sign').textContent=`x${sign(s.x)}`;
    get('v-sign').textContent=`v${sign(s.v)}`;
    const modeText=step===1?mag(s.Ep):s.trend>0?'增大 ↑':s.trend<0?'减小 ↓':'变化率为零';
    const kineticText=step===1?mag(s.Ek):s.trend>0?'减小 ↓':s.trend<0?'增大 ↑':'变化率为零';
    get('p-result').textContent=modeText;get('k-result').textContent=kineticText;
    get('time').value=Math.round(u*1000);get('time-read').textContent=`t/T = ${u.toFixed(3)}`;
    buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(Object.hasOwn(points(),btn.dataset.energyGraphPoint)&&Math.abs(points()[btn.dataset.energyGraphPoint]-u)<1e-8)));
  }
  function seek(t){u=Math.min(1.75,Math.max(0,t));draw()}
  get('time').addEventListener('input',()=>seek(Number(get('time').value)/1000));
  buttons.forEach(btn=>btn.addEventListener('click',()=>{const t=points()[btn.dataset.energyGraphPoint];if(t!==undefined)seek(t);btn.blur()}));
  function update(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;mode=step<2?1:2;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
    show('group-one',mode===1);show('group-two',mode===2);show('answers',step===1||step===3);show('question',step===0||step===2);
    get('title').textContent=mode===1?'想 6.11 · 位移—时间图':'想 6.12 · 位移—时间图';
    get('question').querySelector('text').textContent=step===0?'动能、势能各有多大？':'动能、势能如何变化？';
    get('buttons-one').hidden=mode!==1;get('buttons-two').hidden=mode!==2;
    get('note').textContent=['点击题中点，分别读高度和切线斜率。','条宽为该能量占总能量的比例，非时间图。','按原题定性重绘，不从示意点读取精确量值。','在过零或转向时，瞬时能量变化率为零。'][step];
    seek(mode===1?.25:.38);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
