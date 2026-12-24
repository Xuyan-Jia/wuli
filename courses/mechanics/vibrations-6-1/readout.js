// t in periods. Shift the dashed trace toward I by a fraction of T/4.
export function readPair(b,t,shift=0){
  const a=2*Math.PI*t, d=shift*Math.PI/2;
  return b?[-Math.cos(a),-Math.sin(a+d)]:[Math.sin(a),Math.cos(a-d)];
}
export function mountReadout(deck){
  const s=document.getElementById('mv-6-1-08'),slider=s.querySelector('#ro-slide'),run=s.querySelector('#ro-run');
  const ink='#163b40',green='#00695f',red='#bf411e';
  const charts=[...s.querySelectorAll('.ro-case')].map((box,b)=>{
    const svg=box.querySelector('svg');
    function add(tag,attrs,label){
      const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
      if(label!=null)n.textContent=label;
      svg.append(n);return n;
    }
    const path=(d,stroke,width,extra={})=>add('path',{d,stroke,'stroke-width':width,fill:'none',...extra});
    const label=(x,y,str,fill=ink)=>add('text',{x,y,fill,'text-anchor':'middle'},str);
    label(40,40,b?'(b)':'(a)');
    for(let i=0;i<=6;i++){
      const x=70+95*i;
      path('M'+x+' 94V318','#cdd1c4',2);
      label(x,361,['0','T/4','T/2','3T/4','T','5T/4','3T/2'][i]);
    }
    path('M70 321V65l-6 13m6-13 6 13M70 200H665l-13-6m13 6-13 6',ink,2.5);
    label(43,86,'x');label(684,210,'t');
    const line=(i,f=0)=>Array.from({length:361},(_,j)=>(j?'L':'M')+(70+570*j/360)+' '+(200-106*readPair(b,j/240,f)[i])).join('');
    path(line(0),green,7);
    const ghost=path(line(1),red,3,{'stroke-dasharray':'5 6',opacity:0});
    const dashed=path(line(1),red,5,{'stroke-dasharray':'15 9'});
    const x1=b?260:545,x2=b?355:450;
    label(x1,78,'Ⅰ',green);label(x2,78,'Ⅱ',red);
    const tag=path('M'+x1+' 49V38H'+x2+'V49',ink,2.5);
    const gap=label((x1+x2)/2,28,'T/4');
    const dots=[x1,x2].map((cx,i)=>add('circle',{cx,cy:94,r:9,fill:i?red:green,stroke:'#fff9e8','stroke-width':3}));
    const buttons=[...box.querySelectorAll('button')];
    buttons.forEach(btn=>btn.onclick=()=>buttons.forEach(other=>other.setAttribute('aria-pressed',String(btn===other))));
    return {reveal(visible){
      box.classList.toggle('ro-solved',visible);
      for(const el of [tag,gap,...dots])el.style.visibility=visible?'visible':'hidden';
    },move(f){
      ghost.setAttribute('opacity',f ? .42 : 0);
      dashed.setAttribute('d',line(1,f));
    }};
  });
  let frame=0;
  function move(v){
    slider.value=v;charts.forEach(c=>c.move(v/100));
    if(!frame)run.textContent=v===100?'重播':'平移验证';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;charts.forEach((c,i)=>c.reveal(beat>i));move(0);
    if(!beat)s.querySelectorAll('.ro-choices button').forEach(b=>b.setAttribute('aria-pressed','false'));
  }
  slider.oninput=()=>{stop();move(+slider.value)};
  run.onclick=()=>{
    if(frame){stop();move(+slider.value);return}
    if(+slider.value===100)move(0);
    const start=performance.now()-20*slider.value;
    function tick(now){
      const v=Math.min(100,Math.max(0,Math.round((now-start)/20)));
      if(v===100)stop();else frame=requestAnimationFrame(tick);
      move(v);
    }
    frame=requestAnimationFrame(tick);run.textContent='暂停';
  };
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){stop();move(+slider.value)}});
  sync();
}
