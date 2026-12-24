export function bindCoast(deck){
  const slide=document.getElementById('dyn-2-1-11');
  const lab=slide.querySelector('.coast-lab');
  const el=id=>document.getElementById('coast-'+id);
  const time=el('time'),play=el('play');
  const options=lab.querySelectorAll('.coast-options button');
  function svg(parent,tag,attrs,label=''){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
    node.textContent=label;
    el(parent).append(node);
    return node;
  }
  for(let i=1;i<=155;i++){
    const x=(i*647)%1600,y=(i*i*31+17*i)%365;
    svg('stars','circle',{cx:x,cy:y,r:i%10===0?2.6:1.3,opacity:.25+i%5*.13,fill:'#fff5d9'});
  }
  const marks=Array.from({length:9},()=>svg('dots','circle',{r:7}));
  let step=0,frame=0;
  function state(t){
    if(step===3)return {x:2*t+t*t-t**3/6,v:2+2*t-t*t/2,a:2-t};
    if(t<2||step===0)return {x:2*t+t*t/2,v:2+t,a:1};
    return {x:6+4*(t-2),v:4,a:0};
  }
  const X=t=>190+86*state(t).x;
  function plot(){
    const acc=step===1;
    el('ticks').replaceChildren();
    for(let i=1;i<=4;i++){
      const x=88+135*i;
      svg('ticks','path',{d:'M'+x+' 276v-10',stroke:'#152749','stroke-width':3});
      svg('ticks','text',{x,y:316,'text-anchor':'middle'},i);
    }
    for(const n of acc?[1]:[2,4]){
      const y=276-n*(acc?173:51);
      svg('ticks','text',{x:48,y:y+11},n);
      svg('ticks','path',{d:'M88 '+y+'h540',stroke:'#bdb9ac','stroke-width':2,'stroke-dasharray':'5 6'});
    }
    el('unit').textContent=acc?'aₓ / (m/s²)':'vₓ / (m/s)';
    el('curve').setAttribute('d',acc?'M88 103H358M358 276H628':step===2?'M88 174L358 72H628':'M88 174Q358 -30 628 174');
    lab.querySelector('.coast-plot').setAttribute('aria-label',acc?'第 2 秒末加速度从 1 跳变到 0':step===2?'速度从 2 增至 4 米每秒后保持不变':'速度在第 2 秒末达到最大值 4 米每秒，随后减小');
  }
  function draw(){
    const t=time.valueAsNumber/100,{v,a}=state(t);
    el('ship').setAttribute('transform','translate('+X(t)+' 226)');
    // Scale the exhaust about the active nozzle, keeping the ship's attitude fixed.
    const power=Math.min(1,Math.abs(a)/2);
    el('jet').setAttribute('transform','scale('+(a<0?-1:1)+' 1) translate(-52 0) scale('+power+' 1) translate(52 0)');
    el('jet').style.opacity=Math.min(1,Math.abs(a)*2);
    marks.forEach((dot,i)=>{
      dot.style.display=i*.5<t?'':'none';
      dot.setAttribute('cx',X(i*.5));
      dot.setAttribute('cy',226);
    });
    const x=88+t*135,y=276-(step===1?a*173:v*51);
    const jump=step===1&&t===2;
    el('cursor').setAttribute('d',jump?'':'M'+x+' 276V'+y);
    el('point').style.display=jump?'none':'';
    el('point').setAttribute('cx',x);
    el('point').setAttribute('cy',y);
    el('clock').value='t = '+t.toFixed(2)+' s';
    el('reading').value=step===1?(jump?'aₓ　1 → 0 m/s²':'aₓ = '+a+' m/s²'):'vₓ = '+v.toFixed(2)+' m/s';
    if(step===3)el('reading').value+='　aₓ = '+a.toFixed(2).replace('-','−')+' m/s²';
    time.setAttribute('aria-valuetext',t.toFixed(2)+' 秒');
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='重演';
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame){stop();play.textContent='继续';return;}
    const start=performance.now()-(play.textContent==='继续'?time.valueAsNumber*10:0);
    play.textContent='暂停';
    function tick(now){
      time.value=Math.max(0,Math.round((now-start)/10));
      draw();
      if(time.valueAsNumber>=400)stop();
      else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{stop();draw();};
  time.onpointerup=()=>time.blur();
  function vote(index){
    options.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
    el('reply').value=['速度要在一瞬间跳变，需要多大的力？','对。关机后，速度还有多大？','合力决定速度的变化率。再想一想。'][index]??'先预测，再用图像检验。';
  }
  options.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();vote(i);});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    time.value=step===2?400:200;
    if(!step)vote(-1);
    plot();
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
