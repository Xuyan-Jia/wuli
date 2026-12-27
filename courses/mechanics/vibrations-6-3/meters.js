// q=x/x0, time in seconds, natural angular frequency 1 rad/s.
export function position(t,z){
  if(z===1)return (1+t)*Math.exp(-t);
  if(z<1){
    const w=Math.sqrt(1-z*z);
    return Math.exp(-z*t)*(Math.cos(w*t)+z*Math.sin(w*t)/w);
  }
  const a=Math.sqrt(z*z-1),slow=1/(z+a),fast=z+a;
  return (fast*Math.exp(-slow*t)-slow*Math.exp(-fast*t))/(fast-slow);
}
export function threshold(z){
  // First crossing of 5% on the two monotone traces.
  if(z!==1&&z!==2)throw RangeError('Use one of the two nonoscillating meters');
  let lo=0,hi=12;
  for(let i=0;i<50;i++){
    const mid=(lo+hi)/2;
    if(position(mid,z)>.05)lo=mid;else hi=mid;
  }
  return hi;
}
const X=t=>37+33*t,Y=q=>298-55*q;
function dial(z,color){
  const point=(i,r)=>[240+r*Math.sin(i*Math.PI/60),208-r*Math.cos(i*Math.PI/60)];
  let svg='<rect x="3" y="3" width="474" height="224" rx="15" fill="#f7efd7" stroke="#70878a" stroke-width="5"/>';
  svg+='<path d="M'+point(-20,153)+'A153 153 0 0 1 '+point(20,153)+'" fill="none" stroke="#42545a" stroke-width="2"/>';
  for(let i=-20;i<=20;i++){
    const [x,y]=point(i,182);
    svg+='<path d="M'+point(i,153)+'L'+point(i,i%5?144:130)+'" stroke="'+(i?'#243740':'#ae442b')+'" stroke-width="'+(i%5?2:4)+'"/>';
    if(i%10===0)svg+='<text x="'+x+'" y="'+(y+12)+'" fill="#162f39">'+String(i/20).replace('-','−')+'</text>';
  }
  svg+='<path class="mt-target" d="M'+point(1,158)+'L'+point(1,118)+'" stroke="#00856f" stroke-width="6"/>';
  svg+='<path class="mt-arm" d="M240 47L246 209H234Z" fill="#bc4022"/><circle cx="240" cy="208" r="15" fill="#293941"/><circle cx="240" cy="208" r="6" fill="#d5a85e"/>';
  svg+='<g fill="#153641" font-size="38"><text x="98" y="207">n/ω = '+z+'</text><text class="mt-read" x="381" y="207"/></g>';
  const curve=Array.from({length:601},(_,j)=>[X(j/50),Y(position(j/50,z))].join(' ')).join('L');
  svg+='<path d="M37 237V336M24 298H452l-12 -6m12 6l-12 6" stroke="#89a4b0" stroke-width="2" fill="none"/><text x="461" y="333" font-style="italic" fill="#c6dfe8">t</text>';
  return svg+'<path d="M'+curve+'" fill="none" stroke="'+color+'" stroke-width="4.5"/><path class="mt-guide" stroke="#fff7d5" stroke-dasharray="5 5" stroke-width="2"/><circle class="mt-dot" r="8" fill="'+color+'" stroke="#0d202b" stroke-width="2"/>';
}
export function mountMeters(deck){
  const s=document.getElementById('mv-6-3-04'),el=id=>s.querySelector('#mt-'+id);
  const clock=el('clock'),run=el('run'),choices=s.querySelectorAll('[data-usage]');
  const fastTick=Math.round(threshold(1)*100),slowTick=Math.round(threshold(2)*100);
  const meters=Array.from(s.querySelectorAll('#mt-bench svg'),(svg,i)=>{
    const z=[.2,1,2][i];
    svg.innerHTML=dial(z,['#ffae7f','#88f3d1','#a7cbff'][i]);
    const part=name=>svg.querySelector('.mt-'+name);
    return {z,arm:part('arm'),read:part('read'),guide:part('guide'),dot:part('dot')};
  });
  let frame=0;
  function draw(i){
    const t=i/100;
    clock.value=i;el('time').value=t.toFixed(2)+' s';
    el('fast').setAttribute('aria-pressed',String(i===fastTick));
    el('slow').setAttribute('aria-pressed',String(i===slowTick));
    for(const {z,arm,read,guide,dot} of meters){
      const q=position(t,z);
      arm.setAttribute('transform','rotate('+60*q+' 240 208)');
      read.textContent=Math.abs(q)<.001 && q!==0 ? (q>0?'＜0.001':'＞−0.001') : q.toFixed(3).replace('-','−');
      read.setAttribute('font-size',Math.abs(q)<.001?32:40);
      guide.setAttribute('d','M'+X(t)+' 238V336');
      dot.setAttribute('cx',X(t));dot.setAttribute('cy',Y(q));
    }
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    run.textContent=+clock.value===1200?'重播':+clock.value?'继续':'播放';
  }
  function seek(i){draw(i);stop()}
  run.onclick=()=>{
    if(frame)return stop();
    if(+clock.value===1200)draw(0);
    const start=performance.now()-10*clock.value;
    function tick(now){
      const i=Math.min(1200,Math.max(0,Math.round((now-start)/10)));
      draw(i);
      if(i===1200)stop();else frame=requestAnimationFrame(tick);
    }
    run.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  clock.oninput=()=>seek(+clock.value);el('back').onclick=()=>seek(0);
  for(const [id,z,title] of [['fast',1,'临界阻尼'],['slow',2,'过阻尼']]){
    const i=Math.round(threshold(z)*100);
    el(id).textContent=title+'　约 '+(i/100).toFixed(2)+' s';
    el(id).onclick=()=>seek(i);
  }
  function choose(k){
    choices.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.usage===k)));
    el('why').innerHTML=k===0?'指针既要尽快接近读数，又不能越过目标来回摆动。<br>在本例的静止释放条件下，临界阻尼满足这一要求。':'弹簧门要避免来回摆动，也要给人留出通行时间。<br>可以用油压阻尼器让门在过阻尼状态下缓慢关闭。';
    seek(k===0?fastTick:600);
  }
  for(const b of choices)b.onclick=()=>choose(+b.dataset.usage);
  function sync(){
    stop();if(deck.getCurrentSlide()!==s)return;
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;
    if(beat===3)choose(0);else seek([110,320,fastTick][beat]);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
