export function bindSlope(deck){
  const page=document.getElementById('rb-5-1-07'),get=id=>page.querySelector('#rb7-'+id);
  const X=t=>85+160*t,Y=a=>505-192*a,theta=t=>t*(2-t/2);
  const point=t=>X(t)+' '+Y(theta(t));
  const slide=get('slide'),play=get('play'),options=[...get('options').children],note=get('feedback'),prompt=note.textContent;
  function add(id,tag,attrs,label=''){
    const e=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))e.setAttribute(key,value);
    e.textContent=label;get(id).append(e);
  }
  for(let n=1;n<=8;n++){
    add('grid','path',{d:'M'+X(n/2)+' 505V121M85 '+Y(n/4)+'H725',stroke:n%2?'#dfdfd1':'#bbc7bf','stroke-width':2});
    if(n%2===0){
      add('grid','text',{x:X(n/2),y:560},n/2);
      add('grid','text',{x:40,y:Y(n/4)+13},n/4);
    }
  }
  add('grid','text',{x:54,y:550},0);
  for(let i=0;i<=4;i++)add('echo','path',{d:'M0 0H101',transform:'rotate('+(-theta(1+i/4)*180/Math.PI)+')',opacity:.55});
  let step=0,frame,start,running=false,revealed=false;
  const num=x=>Number(x.toFixed(2)).toString().replace('-','−');
  function dot(id,t,show=true){
    const e=get(id);
    e.setAttribute('cx',X(t));e.setAttribute('cy',Y(theta(t)));e.style.display=show?'':'none';
  }
  // Keep the mean bar attached to omega even if the browser changes Greek fonts.
  const symbol=document.createElement('span'),reading=document.createTextNode('');
  get('speed').replaceChildren(symbol,reading);
  function draw(value){
    slide.value=value;
    const u=value/200,dt=step===0?2:step===1?(200-value)/100:0;
    const t=step===0?1+2*u:step===1?1+dt:4*u;
    const p=step===2?t:1,q=p+dt;
    // For the quadratic, the secant slope equals the derivative at its midpoint.
    const m=2-(p+q)/2;
    const lineAt=x=>X(x)+' '+Y(theta(p)+m*(x-p));
    get('line').setAttribute('d','M'+lineAt(0)+'L'+lineAt(4));
    get('guides').setAttribute('d','M'+point(p)+'V505'+(dt?'M'+point(q)+'V505':''));
    dot('p',p);dot('q',q,dt>0);dot('now',t,step===0);
    get('needle').setAttribute('transform','rotate('+(-theta(t)*180/Math.PI)+')');
    get('echo').style.display=step===0?'':'none';
    get('time').textContent=step===1?(dt?'Δt = '+num(dt)+' s':'Δt → 0'):'t = '+num(t)+' s';
    symbol.textContent=step===0?'θ':'ω';
    symbol.classList.toggle('rb7-mean-speed',step===1&&dt>0);
    reading.data=' = '+(step===0?num(theta(t))+' rad':step===2&&!revealed?'?':num(m)+' rad/s');
    slide.setAttribute('aria-valuetext',get('time').textContent);
    play.textContent=running?'暂停':value===200?'重放':'播放';
  }
  function stop(){cancelAnimationFrame(frame);running=false;draw(+slide.value);}
  function tick(now){
    const value=Math.max(0,Math.min(200,Math.round((now-start)/25)));
    if(value===200)running=false;
    draw(value);
    if(running)frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(running)return stop();
    revealed=true;
    if(+slide.value===200)draw(0);
    start=performance.now()-25*slide.value;
    running=true;frame=requestAnimationFrame(tick);
  };
  slide.oninput=()=>{revealed=true;stop();};
  function answer(i){
    options.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
    note.textContent=['看切线的斜率，别只看高度。','斜率为零的是第 2 秒末。','第 3 秒末，指针顺时针转。'][i]||prompt;
    revealed=i>=0;
  }
  options.forEach((b,i)=>b.onclick=()=>{stop();answer(i);draw(150);});
  function reset(){stop();answer(-1);draw(step===2?150:0);}
  get('reset').onclick=reset;
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.rb7-cues .visible').length;
    page.dataset.step=step;reset();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
