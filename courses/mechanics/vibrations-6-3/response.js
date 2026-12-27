// Same mass, stiffness, viscous damping and force amplitude as P05.
// All computations use SI units. x(0) = ±0.08 m, v(0) = 0.
const n=.5,wd=Math.sqrt(16-n*n);
export function response(t,side=1,T=2){
  const w=2*Math.PI/T,lag=Math.atan2(w,16-w*w),A=1/Math.hypot(16-w*w,w);
  const steady=A*Math.cos(w*t-lag);
  const p=.08*side-A*Math.cos(lag),q=(n*p-A*w*Math.sin(lag))/wd;
  const transient=Math.exp(-n*t)*(p*Math.cos(wd*t)+q*Math.sin(wd*t));
  return {transient,steady,total:steady+transient,A,lag,force:Math.cos(w*t),delay:lag/w};
}
const blue='#9cd5ff',gold='#ffd18d',mint='#83ecd4',red='#ffa68e';
const X=t=>174+104*t;
const point=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="'+c+'" stroke="#0c1b2c" stroke-width="3"/>';
const path=(d,c,width=2,style='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+width+'" '+style+'/>';
const label=(x,y,str,c='#c7dfeb',align='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" fill="'+c+'">'+str+'</text>';
const data=Array.from({length:1201},(_,i)=>i/100);
function curve(fn){
  return data.map((t,i)=>(i?'L':'M')+X(t).toFixed(2)+' '+fn(t).toFixed(2)).join('');
}
function ink(d,c){
  return path(d,c,10,'opacity=".24" filter="url(#rs-glow)"')+path(d,c,5);
}
function scale(rows,labels){
  let svg='';
  for(let t=0;t<=12;t++){
    svg+=path('M'+X(t)+' 22V375','#385367',1.5);
    if(!(t%2))svg+=label(X(t),418,t);
  }
  svg+=label(1470,418,'t/s');
  rows.forEach((y,j)=>{
    svg+=path('M174 '+y+'H1460l-14 -6m14 6l-14 6','#829eae');
    if(labels)svg+=label(76,y+12,...labels[j]);
  });
  if(!labels){
    svg+=path('M174 375V20l-7 15m7 -15l7 15','#bdd6df');
    for(const v of [-10,0,10])svg+=label(148,210-v*7,String(v).replace('-','−'),'#c7dfeb','end')+path('M166 '+(198-v*7)+'h16','#bdd6df');
  }
  return svg;
}
export function mountResponse(deck){
  const s=document.getElementById('mv-6-3-06'),el=id=>s.querySelector('#rs-'+id);
  const plot=el('curves'),axes=el('axes'),probe=el('probe'),clock=el('time'),play=el('play');
  const starts=s.querySelectorAll('[data-release]'),periods=s.querySelectorAll('[data-period]');
  let frame=0;
  function read(i){
    const t=i/100,a=response(t).total,b=response(t,-1).total;
    clock.value=i;
    el('read').textContent=t.toFixed(2)+' s　位移相差 '+(100*Math.abs(a-b)).toFixed(2)+' cm';
    probe.innerHTML=path('M'+X(t)+' 20V375','#f8eeda',2,'stroke-dasharray="6 6"')+point(X(t),198-a*700,gold)+point(X(t),198-b*700,blue);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===1200?'重播':+clock.value?'继续':'播放';
  }
  function compare(){
    axes.innerHTML=scale([198])+label(68,43,'x/cm');
    plot.innerHTML=ink(curve(t=>198-700*response(t).total),gold)+path(curve(t=>198-700*response(t,-1).total),blue,5,'stroke-dasharray="13 8"');
    read(0);stop();
  }
  function split(side){
    starts.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.release===side)));
    axes.innerHTML=scale([68,197,326],[['瞬态',blue],['稳态',mint],['合位移',gold]]);
    plot.innerHTML=['transient','steady','total'].map((k,i)=>ink(curve(t=>68+129*i-240*response(t,side)[k]),[blue,mint,gold][i])).join('');
  }
  function difference(){
    axes.innerHTML=scale([198])+label(76,43,'Δx/cm');
    const amp=t=>.16*Math.hypot(1,n/wd)*Math.exp(-n*t);
    const up=curve(t=>198-700*amp(t)),down=curve(t=>198+700*amp(t));
    const area=up+'L'+data.map((_,i)=>{const t=(1200-i)/100;return X(t).toFixed(2)+' '+(198+700*amp(t)).toFixed(2)}).join('L')+'Z';
    plot.innerHTML='<path d="'+area+'" fill="url(#rs-fade)"/>'+path(up+down,blue,3,'stroke-dasharray="9 8"')+
      ink(curve(t=>198-700*(response(t).total-response(t,-1).total)),gold);
  }
  function periodsView(T){
    periods.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.period===T)));
    const {delay,A}=response(0,1,T);
    el('delay').textContent='稳态位移的峰值滞后约 '+delay.toFixed(3)+' s。';
    axes.innerHTML=scale([132,314],[['F/F₀',red],['x₂/A',mint]]);
    plot.innerHTML=ink(curve(t=>132-64*response(t,1,T).force),red)+ink(curve(t=>314-64*response(t,1,T).steady/A),mint);
    // Project corresponding maxima onto the same time axis.
    for(let t=3*T;t<12;t+=T){
      const l=X(t),r=X(t+delay);
      plot.innerHTML+='<rect x="'+l+'" y="68" width="'+(r-l)+'" height="182" fill="#ffdd99" opacity=".17"/>'+
        path('M'+l+' 68V250M'+r+' 68V250','#ffdc9c',2,'stroke-dasharray="6 5"')+
        point(l,68,red)+point(r,250,mint);
    }
    for(const [start,y,color] of [[T,68,red],[T+delay,250,mint]]){
      const l=X(start),r=X(start+T);
      plot.innerHTML+=path('M'+l+' '+y+'v-13H'+r+'v13',color,2)+point(l,y,color)+point(r,y,color)+label((l+r)/2,y-22,T+' s',color);
    }
  }
  starts.forEach(b=>b.onclick=()=>split(+b.dataset.release));
  periods.forEach(b=>b.onclick=()=>periodsView(+b.dataset.period));
  clock.oninput=()=>{read(+clock.value);stop()};el('zero').onclick=()=>{read(0);stop()};
  play.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===1200)read(0);
    const start=performance.now()-10*clock.value;
    function tick(now){
      const i=Math.max(0,Math.min(1200,Math.round((now-start)/10)));
      read(i);
      if(i===1200)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;probe.innerHTML='';
    [compare,()=>split(-1),difference,()=>periodsView(2)][beat]();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
