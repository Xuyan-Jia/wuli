const mint='#82f7dc',gold='#ffcd80',ice='#e2f0ef',sky='#7b9fb0';
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const path=(d,c,w=2,fill='none',extras='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" '+extras+'/>';
const text=(x,y,t,c=ice)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle">'+t+'</text>';
const tau=2*Math.PI;
export function section(u,phase,twist=true){
  const a=Math.cos(phase*Math.PI/180);
  const angle=twist ? .61*Math.sin(tau*u)*a:0;
  const lift=twist?0:48*Math.sin(Math.PI*u)*a;
  return side=>[750+1080*(u-.5)+side*47*Math.cos(angle),276-lift+side*(22*Math.cos(angle)-88*Math.sin(angle))];
}
function landscape(){
  let s='<defs><linearGradient id="tc-sky" x2="0" y2="1"><stop stop-color="#102439"/><stop offset="1" stop-color="#99705b"/></linearGradient></defs><rect width="1500" height="332" fill="url(#tc-sky)"/><circle cx="1120" cy="144" r="86" fill="#ffd796"/>';
  for(let k=0;k<3;k++){
    s+=path('M0 340'+seq(151,i=>'L'+10*i+' '+(182+k*43+31*Math.sin(i*.08+k)+19*Math.cos(i*.18+3*k)+7*Math.sin(i*.52)+4*Math.cos(i*4)))+'V340Z','none',0,['#5b5960','#374358','#192f42'][k]);
  }
  s+=seq(130,i=>path('M'+(i*277%1470)+' '+(338+i*33%94)+'h'+(10+i*59%78),i*277%1470>1000&&i*277%1470<1200?gold:sky,1.4,'none','opacity=".36"'));
  for(const x of [210,1290]){
    s+=path('M'+(x-75)+' 385v-30h150v30Z',sky,2,'#142a3d');
    s+=path('M'+(x-47)+' 45l94 44m-94 -16l94 44m-94 0l94 -28',ice,5);
  }
  return s;
}
const backdrop=landscape();
function span(phase,twist){
  const edge=(u,k)=>section(u,phase,twist)(k);
  let s='';
  for(const k of [-1,1]){
    const offset=k*47,h=61+k*22,c=k===1?ice:sky;
    for(const x of [210+offset,1290+offset]){
      s+=path('M'+x+' '+(h-10)+'V'+(352+k*19),'#0b192b',17)+path('M'+x+' '+(h-10)+'V'+(352+k*19),c,5);
    }
    s+=path('M0 '+(276+k*22)+'L'+(210+offset)+' '+h+'Q'+(750+offset)+' '+(h+236)+' '+(1290+offset)+' '+h+'L1500 '+(276+k*22),c,4);
    s+=seq(35,i=>{
      const u=(i+1)/36;
      return path('M'+(210+1080*u+offset)+' '+(h+472*u*(1-u))+'L'+edge(u,k),c,1.4);
    });
  }
  for(const x of [0,1290])s+=path('M'+(x-47)+' 254h210l94 44h-210Z',sky,2,'#17293c');
  s+=path('M210 276H1290','#b4d7da',2,'none','stroke-dasharray="10 10"');
  const trace=k=>seq(121,i=>(i?'L':'M')+edge(i/120,k));
  for(let i=0;i<120;i++){
    const a=i/120,b=(i+1)/120;
    s+=path('M'+edge(a,-1)+'L'+edge(b,-1)+'L'+edge(b,1)+'L'+edge(a,1)+'Z','#213848',1,'#213848');
  }
  s+=seq(31,i=>path('M'+edge(i/30,-1)+'L'+edge(i/30,1),sky,1.6));
  s+=path(trace(0),ice,2,'none','stroke-dasharray="13 7"')+path(trace(-1),mint,6)+path(trace(1),gold,6);
  for(const k of [-1,1]){
    const [x,y]=edge(.25,k);
    const rest=section(.25,90)(k);
    s+=path('M'+rest+'L'+x+' '+y,ice,3,'none','stroke-dasharray="5 4"')+path('M'+(rest[0]-12)+' '+rest[1]+'h24',ice,3);
    s+='<circle cx="'+x+'" cy="'+y+'" r="10" stroke="#0b192b" stroke-width="4" fill="'+(k===1?gold:mint)+'"/>';
  }
  return s;
}
export function flutter(t,rate){
  const b=rate*.14,w=Math.sqrt(tau*tau-b*b);
  return tau/w*Math.exp(-b*t)*Math.sin(w*t);
}
export function forced(t){
  const b=.68,w=Math.sqrt(tau*tau-b*b);
  return Math.sin(tau*t)-tau/w*Math.exp(-b*t)*Math.sin(w*t);
}
function record(x,width,fn,scale,c){
  let s=seq(9,i=>path('M'+(x+i*width/8)+' 88V376','#3a5669',1.4));
  s+=path('M'+x+' 232h'+width,sky);
  const d=seq(801,i=>(i?'L':'M')+(x+i*width/800).toFixed(2)+' '+(232-scale*fn(i/100)).toFixed(2));
  return s+path(d,c,11,'none','opacity=".12"')+path(d,c,4)+text(x+width-70,417,'时间 →');
}
function energy(rate){
  const scale=45,c=rate===-1?gold:mint;
  return text(750,48,'扭转角随时间的变化　·　相同初始扰动',c)+record(88,1320,t=>flutter(t,rate),scale,c)+
    [-1,1].map(sign=>path(seq(101,i=>(i?'L':'M')+(88+13.2*i)+' '+(232+sign*scale*tau/Math.sqrt(tau*tau-(rate*.14)**2)*Math.exp(-rate*.14*.08*i))),ice,2,'none','stroke-dasharray="8 7"')).join('');
}
export function mountFlutter(deck){
  const slide=document.getElementById('mv-6-3-11'),el=id=>document.getElementById('tc-'+id);
  const plot=el('plot'),range=el('phase'),play=el('play');
  let frame=0;
  function select(key,v){
    for(const b of slide.querySelectorAll('[data-'+key+']'))b.setAttribute('aria-pressed',+b.dataset[key]===v);
  }
  function bridge(k){
    select('mode',k);
    plot.innerHTML=backdrop+span(0,k)+text(750,56,'振型示意');
    el('motion').textContent=k?'扭转时，两端一升一降。':'竖向弯曲时，两端同升同降。';
  }
  function seek(p){
    range.value=p;
    el('deck').innerHTML=span(p,true);
    el('value').textContent='相位 '+p+'°　　转角示意，非实测回放';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+range.value===360?'重播':+range.value?'继续':'播放';
  }
  range.oninput=()=>{seek(+range.value);stop()};
  el('reset').onclick=()=>{seek(0);stop()};
  play.onclick=()=>{
    if(frame)return stop();
    const start=performance.now()-20*(+range.value%360);
    function tick(now){
      const p=Math.max(0,Math.min(360,Math.round((now-start)/20)));
      if(+range.value!==p)seek(p);
      if(p===360)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function rate(k){
    select('rate',k);plot.innerHTML=energy(k);
    el('energy').textContent=['等效阻尼为负，振幅增长。','等效阻尼为零，振幅不变。','等效阻尼为正，振幅衰减。'][k+1];
  }
  for(const b of slide.querySelectorAll('[data-mode]'))b.onclick=()=>bridge(+b.dataset.mode);
  for(const b of slide.querySelectorAll('[data-rate]'))b.onclick=()=>rate(+b.dataset.rate);
  function sync(){
    stop();if(deck.getCurrentSlide()!==slide)return;
    const j=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=j;
    if(!j)bridge(1);
    if(j===1){
      plot.innerHTML=backdrop+'<g id="tc-deck"></g>'+text(750,52,'跨中节点')+path('M750 68V264',ice,2,'none','stroke-dasharray="8 9"');
      seek(0);stop();
    }
    if(j===2)plot.innerHTML=text(372,53,'位移　·　逐渐进入稳态',mint)+record(32,680,forced,111,mint)+text(1124,53,'转角　·　失稳初期',gold)+record(786,680,t=>flutter(t,-1),45,gold);
    if(j===3)rate(-1);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
