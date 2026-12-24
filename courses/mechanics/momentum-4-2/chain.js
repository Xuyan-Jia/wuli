// Hundredth-second ticks give at most four decimal places for x and forces.
const reading=n=>n.toFixed(4).replace(/(\.\d{2}\d?)0$/, '$1').replace(/(\.\d{2})0$/, '$1');
const cream='#fff7de', amber='#ffc077', jade='#95f1df';
const line=(d,c=cream,w=3,dash='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-dasharray="'+dash+'"/>';
const label=(x,y,v,c=cream,f=46)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-size="'+f+'">'+v+'</text>';
function arrow(x,y,h,t,c,off){
  const sign=Math.sign(h),head=Math.min(23,Math.abs(h)*.65);
  return line('M'+x+' '+y+'v'+(h-head*.76*sign),c,6)+
    '<path d="M'+x+' '+(y+h)+'l-11 '+(-head*sign)+'h22Z" fill="'+c+'"/>'+
    label(x+off,y+h/2+13,t,c);
}
const stage='<defs>'+
 '<linearGradient id="cn-metal"><stop stop-color="#869ba2"/><stop offset=".24" stop-color="#fffbe0"/><stop offset=".62" stop-color="#b4c7c7"/><stop offset=".83" stop-color="#fffceb"/><stop offset="1" stop-color="#7b9099"/></linearGradient>'+
 '<linearGradient id="cn-bronze"><stop stop-color="#c26132"/><stop offset=".45" stop-color="#fff0aa"/><stop offset="1" stop-color="#e68035"/></linearGradient>'+
 '<clipPath id="cn-lift"><rect width="560" height="550"/></clipPath></defs>'+
 Array.from({length:21},(_,i)=>line('M35 '+(550-i*20)+'h'+(i%5?13:31),'#87a2a9',i%5?2:4)).join('')+
 line('M35 150V550M35 550H525','#8da7aa',2)+
 Array.from({length:23},(_,i)=>line('M'+(52+21*i)+' 554l-14 21','#69848e',3)).join('');
function link(x,y,narrow,angle,hot){
  const w=narrow?4:24;
  return '<g transform="translate('+x+' '+y+') rotate('+angle+')"><rect x="'+(-w/2)+'" y="-16" width="'+w+'" height="32" rx="'+w/2+'" stroke="#12232b" fill="none" stroke-width="12"/>'+
    '<rect x="'+(-w/2)+'" y="-16" width="'+w+'" height="32" rx="'+w/2+'" stroke="url(#cn-'+(hot?'bronze':'metal')+')" fill="none" stroke-width="8"/></g>';
}
function diagram(step,t,focus,steady){
  const h=100*t*t,top=550-h,hot=focus||step===2||steady;
  let s=stage;
  const pile=[[301,92],[329,76],[356,91],[384,101],[411,88],[437,72],[462,89],[487,99],[508,67]];
  for(let i=0;i<Math.ceil((400-h)/20);i++){
    const [x,a]=pile[i%9];
    s+=link(x-3*Math.floor(i/9),530-15*Math.floor(i/9),i%3===1,a,false);
  }
  s+='<g clip-path="url(#cn-lift)">';
  for(let i=0;i<20;i++){
    const y=top+20+20*i;
    if(y-20>=550)break;
    s+=link(268,y,i%2,0,hot&&y>510);
  }
  s+='</g>';
  if(h>0){
    s+=line('M111 '+top+'H248',cream,2,'7 8')+
      line('M123 '+top+'V550M110 '+top+'h26M110 550h26',cream,3)+
      label(87,Math.min(517,top+h/2+13),'x');
    s+=arrow(268,top,-100,'F',amber,-48);
    if(step!==3&&t>=.3)s+=arrow(385,Math.min(top+54,396),-56*t,'v',jade,46);
  }
  if(step===3){
    s+=arrow(312,top+21,126,'λxg',cream,76)+arrow(471,505,-82,'N',jade,41)+
       arrow(404,540,88,'λ(ℓ−x)g',cream,-124);
  }
  if(step===1||step===2){
    s+=label(280,77,step===1?'整条链的动量':'动量变化率',cream,44);
    if(step===2){
      s+=line('M109 141H223',jade,22)+line('M223 141H451',amber,22)+
        label(164,201,'1',jade)+label(341,201,'2',amber);
    }else s+=label(280,158,'P = λxv',jade,54);
  }else if(step===3)s+=label(280,89,steady?'匀速上提':'匀加速上提',cream,44);
  else s+=label(280,62,'x = '+reading(t*t)+' m',cream,46);
  if(h===0)s+=label(277,335,'从静止开始',amber,44);
  if(hot&&!steady)s+=line('M287 512L342 479H498',amber,3)+label(426,463,'新链节',amber,43);
  return s;
}
export function bindChain(deck){
  const root=document.getElementById('sys-4-2-06'),get=s=>root.querySelector(s);
  const graph=get('svg'),clock=get('#cn-clock'),play=get('#cn-play'),focus=get('#cn-focus'),toggle=get('#cn-uniform');
  let step=0,inspect=false,uniform=false,frame=0;
  function show(t){
    graph.innerHTML=diagram(step,t,inspect,uniform);
    graph.setAttribute('aria-label',step===3?'整条链受到向上提力、支持力与向下重力':'从地面提起的长度为'+reading(t*t)+'米');
    get('.cn-caption').textContent=step===3?'力箭头仅示方向':step===2?'两项之比为 1 ∶ 2':step===0||step===4?'提力箭头仅示方向':'链堆形状示意';
    get('#cn-time').value=t.toFixed(2)+' s';
    get('#cn-read').textContent='x = '+reading(t*t)+' m　 v = '+(2*t).toFixed(2)+' m/s';
    const terms=[10*t*t,2*t*t,4*t*t];
    root.querySelectorAll('#cn-bars output').forEach((o,i)=>{
      o.value=reading(terms[i])+' N';
      o.parentNode.style.setProperty('--size',terms[i]*9+'px');
    });
    get('#cn-force').textContent='F = '+reading(16*t*t)+' N';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+clock.value===190?'重播':'慢放';
  }
  function set(k){
    clock.value=k;
    show(k/100);
  }
  play.onclick=()=>{
    if(frame)return stop();
    const t0=performance.now(),start=+clock.value===190?0:+clock.value;
    play.textContent='暂停';
    function advance(now){
      const k=Math.min(190,start+Math.floor((now-t0)/37));
      if(k!==+clock.value)show(k/100);
      clock.value=k;
      if(k===190)return stop();
      frame=requestAnimationFrame(advance);
    }
    advance(t0);
  };
  clock.oninput=()=>{set(+clock.value);stop()};
  clock.onpointerup=()=>clock.blur();
  get('#cn-reset').onclick=()=>{set(0);stop()};
  function redraw(){
    focus.setAttribute('aria-pressed',inspect);
    focus.textContent=inspect?'取消标记':'看新加入的链节';
    toggle.setAttribute('aria-pressed',uniform);
    toggle.textContent=uniform?'回到匀加速上提':'若改为匀速上提呢？';
    get('#cn-accel').hidden=uniform;
    get('#cn-steady').hidden=!uniform;
    set(150);stop();
  }
  focus.onclick=()=>{inspect=!inspect;redraw()};
  toggle.onclick=()=>{uniform=!uniform;redraw()};
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    inspect=uniform=false;
    redraw();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  sync();
}
