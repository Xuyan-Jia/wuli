export function bindTwins(deck){
  const page=document.getElementById('rb-5-2-06'),el=id=>document.getElementById('twin-'+id);
  const time=el('time'),play=el('play'),votes=[...el('vote').children],hint=el('hint'),prompt=hint.textContent;
  function add(parent,tag,attrs,label=''){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    node.textContent=label;parent.append(node);return node;
  }
  const rigs=['left','right'].map((id,i)=>{
    const g=el(id),r=i ? .50 : .25,m=2,J=2*m*r*r,alpha=1/J;
    add(g,'circle',{cy:6,r:205,fill:'#c9bea9'});
    add(g,'circle',{r:205,fill:'url(#twin-ivory)',stroke:'#173747','stroke-width':4});
    for(let n=0;n<60;n++){
      add(g,'path',{d:'M'+(n%5?182:170)+' 0H196',stroke:n===45?'#c74a24':'#234754','stroke-width':n%5?2:6,transform:'rotate('+n*6+')'});
    }
    add(g,'path',{d:'M0 -168V0H171',stroke:'#887e67','stroke-dasharray':'7 7','stroke-width':2,fill:'none'});
    add(g,'path',{d:'M-14 -215L0 -197 14 -215Z',fill:'#b33c1e'});
    const sweep=add(g,'path',{fill:'#eeaa70',opacity:.47});
    const arc=add(g,'path',{fill:'none',stroke:'#ce5129','stroke-width':6});
    const rod=add(g,'g',{'id':'twin-rod-'+i});
    add(rod,'rect',{x:-162,y:-10,width:324,height:20,rx:7,fill:'url(#twin-metal)'});
    for(let s of [-1,1]){
      add(rod,'circle',{cx:r*264*s,r:27,stroke:'#fff4d7','stroke-width':4,fill:s>0?'url(#twin-coral)':'url(#twin-jade)'});
    }
    add(g,'circle',{r:20,fill:'#133b50',stroke:'#fae4af','stroke-width':5});
    add(g,'circle',{r:6,fill:'#ffe3a1'});
    const dim=add(g,'g',{});
    add(dim,'path',{d:'M0 31V82M'+r*264+' 31V82M0 70H'+r*264,stroke:'#193848','stroke-width':3});
    add(dim,'path',{d:'M0 70l13 -6v12ZM'+r*264+' 70l-13 -6v12Z',fill:'#193848'});
    add(dim,'text',{x:r*132,y:121,'text-anchor':'middle',style:'font-style:italic'},'r');
    add(g,'text',{x:235,y:-73,class:'twin-name'},i?'乙':'甲');
    add(g,'text',{x:235,y:4},'r = '+r.toFixed(2)+' m');
    const a=add(g,'text',{x:235,y:81,class:'twin-data'});
    const b=add(g,'text',{x:235,y:148});
    return (t,step)=>{
      const angle=.5*alpha*t*t,end=R=>[R*Math.cos(angle),-R*Math.sin(angle)].join(' ');
      rod.setAttribute('transform','rotate('+(-angle*180/Math.PI)+')');
      dim.style.display=step===2?'none':'';
      sweep.setAttribute('d',angle?'M0 0H168A168 168 0 0 0 '+end(168)+'Z':'');
      arc.setAttribute('d',angle?'M168 0A168 168 0 0 0 '+end(168):'');
      a.textContent=step===0?'':step===1?'J = '+J.toFixed(2)+' kg·m²':'α = '+alpha+' rad/s²';
      b.textContent=step!==2?'':'θ = '+angle.toFixed(2)+' rad';
    };
  });
  let frame,start,step;
  function draw(n){
    time.value=n;el('clock').textContent=(n/100).toFixed(2)+' s';
    rigs.forEach(update=>update(n/100,step));
  }
  function stop(){cancelAnimationFrame(frame);frame=null;play.textContent=+time.value===100?'重放':'播放';}
  function tick(now){
    const n=Math.max(0,Math.min(100,Math.floor((now-start)/10)));
    draw(n);
    if(n===100)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(+time.value===100)draw(0);
    start=performance.now()-10*time.value;play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{draw(+time.value);stop();};
  el('reset').onclick=()=>{draw(0);stop();};
  votes.forEach((btn,i)=>btn.onclick=()=>{
    votes.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    hint.textContent=['甲的配重更靠近轴，怎样验证？','配重离轴更远，会更容易加速吗？','总质量相同，质量分布也相同吗？'][i];
  });
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.twin-cues .visible').length;
    page.dataset.step=step;
    votes.forEach(b=>b.removeAttribute('aria-pressed'));hint.textContent=prompt;
    draw(step===2?100:0);stop();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
