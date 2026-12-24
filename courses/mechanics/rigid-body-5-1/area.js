export function bindArea(deck){
  const page=document.getElementById('rb-5-1-11'),el=id=>page.querySelector('#rb11-'+id);
  const slider=el('time'),play=el('play'),choices=[...el('options').children],hint=el('hint'),prompt=hint.innerHTML;
  let step=0,frame,start,running=false,reveal=false;
  const alpha=()=>[0,1,1,-1][step],X=t=>100+160*t,Y=w=>step===3?280-99*w:480-66*w;
  const speed=t=>2+alpha()*t,point=t=>X(t)+' '+Y(speed(t)),axis=t=>X(t)+' '+Y(0);
  function label(id,x,y,value){
    const e=el(id);e.setAttribute('x',x);e.setAttribute('y',y);e.textContent=value;
  }
  function path(id,d){el(id).setAttribute('d',d);}
  function grid(){
    const z=Y(0);
    el('grid').replaceChildren();el('ticks').replaceChildren();
    function add(tag,attrs,content=''){
      const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
      node.textContent=content;
      el(tag==='text'?'ticks':'grid').append(node);
    }
    function rule(d){add('path',{d,stroke:'#bec7bd','stroke-width':2});}
    for(let i=1;i<=4;i++){
      rule('M'+X(i)+' 84V480');
      add('text',{x:X(i),y:z+(step===3&&i>2?-20:49)},i);
    }
    for(let i=step===3?-2:0;i<=(step===3?2:6);i++){
      rule('M100 '+Y(i)+'H740');
      add('text',{x:59,y:Y(i)+13},String(i).replace('-','−'));
    }
    path('outline','M100 487V54M95 '+z+'H802');
    path('tips','M100 34l-10 23h20ZM824 '+z+'l-25 -10v20Z');
    el('timeAxis').setAttribute('y',z-48);
    path('line','M'+point(0)+'L'+point(4));
  }
  function draw(v){
    slider.value=v;
    const t=v/10,x=X(t),y=Y(speed(t)),z=Y(0),cut=Math.min(2,t);
    const area=2*t+alpha()*t*t/2;
    const trapezoid=end=>'M'+axis(0)+'L'+point(0)+'L'+point(end)+'L'+axis(end)+'Z';
    path('base',step===3?trapezoid(cut):step===2?trapezoid(t):'M'+axis(0)+'V'+Y(2)+'H'+x+'V'+z+'Z');
    const below=step===3&&t>2?'M'+axis(2)+'L'+point(t)+'L'+axis(t)+'Z':'';
    path('tri',step===1?'M'+point(0)+'L'+point(t)+'V'+Y(2)+'Z':below);
    path('negative',below);
    path('divider',step===1?'M'+point(0)+'H'+x:'');
    path('cut','M'+point(t)+'V'+z);
    el('dot').setAttribute('cx',x);el('dot').setAttribute('cy',y);
    if(step===1)label('mainArea',X(t/2),z-49,t>=1.4?'ω₀ t':'');
    label('extraArea',X(t*.70),Y(2+t*.24)+13,step===1&&t>=2.4?'½ αt²':'');
    if(step===0)label('mainArea',X(t/2),z-49,t>=1?'ω t':'');
    if(step===2)label('mainArea',X(t/2),z-61,t>=1?'Δθ':'');
    if(step===3){
      label('mainArea',X(.57),z-48,t>=1?'+':'');
      label('extraArea',X(3.38),z+87,t>=3.65?'−':'');
    }
    const value=step===3&&!reveal?'?':Number(area.toFixed(4))+' rad';
    el('read').textContent='t = '+Number(t.toFixed(2))+' s　　Δθ = '+value;
    slider.setAttribute('aria-valuetext',t+' 秒');
    play.textContent=running?'暂停':v===40?'重放':'播放';
  }
  function stop(){cancelAnimationFrame(frame);running=false;draw(+slider.value);}
  function tick(now){
    const v=Math.max(0,Math.min(40,Math.round((now-start)/30)/5));
    if(v===40)running=false;
    draw(v);if(running)frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(running)return stop();
    reveal=true;
    if(+slider.value===40)draw(0);
    start=performance.now()-150*slider.value;running=true;frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{reveal=true;stop();};
  function answer(i){
    choices.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
    if(i<0)hint.innerHTML=prompt;
    else hint.innerHTML=['两段角位移分别为 +2 rad 和 −2 rad，<br>相加恰好为零。','2 rad 只计入了前两秒。<br>后两秒的转向变了。','4 rad 是累计转过的角度。<br>求角位移时要保留正负号。'][i];
    reveal=i>=0;
  }
  choices.forEach((b,i)=>b.onclick=()=>{stop();answer(i);draw(40);});
  el('reset').onclick=()=>{stop();answer(-1);reveal=true;draw(0);};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.rb11-cues .visible').length;
    page.dataset.step=step;answer(-1);grid();draw(40);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
