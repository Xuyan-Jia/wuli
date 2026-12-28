import {prepareArt,finishArt} from '../../../shared/components/prepare-art.js';

const el=id=>document.getElementById('lm-'+id);
const ivory='#fff1c9',gold='#ffc76f',mint='#7af3e4';
const line=(d,c,w=2,dash='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const label=(x,y,t,c=ivory)=>`<text x="${x}" y="${y}" style="fill:${c}">${t}</text>`;
let curve;
function graph(){
  const b=Number(el('beta').value)/100;
  const x=v=>105+585*v,y=p=>592-152*p,rel=v=>v/Math.sqrt(1-v*v);
  let d=label(135,54,'p / (mc)')+label(694,681,'v / c');
  for(let i=0;i<=3;i++)d+=line(`M105 ${y(i)}H690`,'#496173')+label(66,y(i)+11,i);
  for(let i=0;i<=5;i++){
    d+=line(`M${x(i/5)} 94V592`,'#496173');
    if(i)d+=label(x(i/5),631,i/5);
  }
  d+=line('M105 94V592H690',ivory,3);
  if(!curve){
    curve='M105 592';
    for(let i=1;i<=950;i++)curve+=`L${x(i/1000)} ${y(rel(i/1000))}`;
  }
  d+=line(`M105 592L${x(.95)} ${y(.95)}`,mint,5)+line(curve,gold,5)
    +line(`M${x(b)} 94V592`,ivory,2,'7 8')
    +line('M126 683H195',mint,6)+label(265,696,'牛顿',mint)
    +line('M365 683H434',gold,6)+label(517,696,'相对论',gold);
  for(const [p,c] of [[rel(b),gold],[b,mint]])d+=`<circle cx="${x(b)}" cy="${y(p)}" r="10" fill="${c}"/>`;
  el('graph').innerHTML=d;
  el('speed').textContent=b.toFixed(2)+' c';
  const pct=100*(1-Math.sqrt(1-b*b));
  el('error').textContent=`牛顿值比相对论值低 ${+pct.toFixed(pct<1?3:2)}%。`;
}
// Fraunhofer distribution for two equal slits, cropped to the detector.
function detector(){
  const ctx=el('screen').getContext('2d'),points=[];
  let seed=47;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function sample(n){
    while(points.length<n){
      const x=rand()*2-1,y=rand()*2-1;
      if(x*x+y*y>1)continue;
      const u=1.1*Math.PI*x;
      if(rand()<(Math.sin(u)/u*Math.cos(5*Math.PI*x))**2)points.push([x,y]);
    }
  }
  // Both replay and the preset use the same seeded stream. Construct a
  // snapshot independently, so entering the final state is one image copy.
  function paint(ctx,from,n){
    sample(n);
    ctx.globalCompositeOperation='lighter';
    for(let i=from;i<n;i++){
      const [x,y]=points[i];
      ctx.fillStyle='#3acbe636';
      ctx.beginPath();ctx.arc(x*325,y*325,4.2,0,2*Math.PI);ctx.fill();
      ctx.fillStyle=i%5?'#a2e6ec':'#ffda85';
      ctx.beginPath();ctx.arc(x*325,y*325,1.65,0,2*Math.PI);ctx.fill();
    }
    ctx.globalCompositeOperation='source-over';
  }
  let snapshot;
  prepareArt(function*(){
    const layer=document.createElement('canvas');
    layer.width=layer.height=1400;
    const ink=layer.getContext('2d');
    ink.setTransform(2,0,0,2,700,700);
    for(let i=0;i<10000;i+=100){
      paint(ink,i,i+100);
      yield;
    }
    snapshot=layer;
  });
  let shown=0;
  return n=>{
    if(n<shown||shown===0||(snapshot && n===10000 && shown<10000)){
      ctx.setTransform(2,0,0,2,700,700);
      ctx.clearRect(-350,-350,700,700);
      ctx.fillStyle='#040c1b';
      ctx.beginPath();ctx.arc(0,0,329,0,2*Math.PI);ctx.fill();
      ctx.strokeStyle='#7d9da7';ctx.lineWidth=1.2;ctx.stroke();
      for(let j=0;j<120;j++){
        ctx.rotate(Math.PI/60);
        ctx.fillStyle=j%5?'#416072':gold;
        ctx.fillRect(-1,334,2,j%5?5:13);
      }
      shown=0;
    }
    if(snapshot && n>=10000 && shown===0){
      ctx.globalCompositeOperation='lighter';
      ctx.drawImage(snapshot,-350,-350,700,700);
      ctx.globalCompositeOperation='source-over';
      shown=10000;
    }
    paint(ctx,shown,n);
    shown=n;
    el('count').textContent=`双缝模拟　 /　 ${String(n).replace(/(\d)(\d{3})$/, '$1,$2')} 个电子`;
    el('add').disabled=n>=15000;
  };
}
export function bindLimits(deck){
  const lab=document.querySelector('.limits');
  const choices=[...el('vote').children],run=el('run');
  choices.forEach(b=>b.onclick=()=>{
    choices.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
    b.blur();
  });
  el('beta').oninput=graph;
  let draw,n=0,frame=0;
  if(document.querySelector('.instant-navigation'))draw=detector();
  function show(value){
    draw??=detector();
    n=value;draw(n);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    run.textContent=n>32&&n<10000?'继续':'重演';
  }
  run.onclick=()=>{
    run.blur();
    if(frame){stop();return}
    if(n>=10000)show(32);
    const start=performance.now(),initial=n;
    function tick(now){
      const t=Math.min(1,Math.max(0,(now-start)/5400));
      show(Math.round(initial+(10000-initial)*t*t));
      if(t===1)stop();
      else frame=requestAnimationFrame(tick);
    }
    run.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  el('add').onclick=()=>{show(Math.min(15000,n+500));stop();el('add').blur()};
  el('clear').onclick=()=>{show(32);stop();el('clear').blur()};
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(step===1){el('beta').value=80;graph()}
    if(step===2||step===3){show(step===2?32:10000);stop()}
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}

