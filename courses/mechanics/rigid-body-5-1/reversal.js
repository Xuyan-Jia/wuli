export function bindReversal(deck){
  const page=document.getElementById('rb-5-1-08'),el=id=>page.querySelector('#rb8-'+id);
  const slider=el('progress'),play=el('play'),buttons=[...el('quiz').children],note=el('answer'),prompt=note.textContent;
  const svg='http://www.w3.org/2000/svg';
  function add(parent,name,attrs){
    const node=document.createElementNS(svg,name);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    parent.append(node);
    return node;
  }
  function instrument(id){
    const face=add(el(id),'svg',{viewBox:'-210 -210 420 420',role:'img','aria-label':'逆时针为正。弧箭头表示转向，弧长正比于角速率。'});
    add(face,'circle',{r:160,fill:'#0b2336',stroke:'#b58853','stroke-width':4});
    const rotor=add(face,'g',{'data-rotor':id});
    for(let i=0;i<36;i++){
      add(rotor,'path',{d:'M17 0 Q46 -125 139 0Q46 73 17 0',transform:'rotate('+10*i+')',stroke:i%3?'#356375':'#89b3af',fill:'none','stroke-width':1.3});
    }
    add(rotor,'circle',{r:125,stroke:'#e8c28b','stroke-width':1.6,fill:'none'});
    add(rotor,'circle',{cx:-80,r:18,fill:'#f3b463',stroke:'#102c3a','stroke-width':4});
    add(face,'circle',{r:150,stroke:'#ffe2a4','stroke-width':9,'stroke-dasharray':'2.2 13.508',fill:'none'});
    add(face,'path',{d:'M0 0H160',stroke:'#dfedf1','stroke-width':2.5,'stroke-dasharray':'6 6'});
    const needle=add(face,'g',{});
    add(needle,'path',{d:'M-26 -7L18 -12 149 0 18 12 -26 7Z',fill:'#ffdd93',stroke:'#102332','stroke-width':2});
    add(needle,'path',{d:'M17 0H146L18 10Z',fill:'#c97e38'});
    add(face,'circle',{r:13,fill:'#112a38',stroke:'#fbd591','stroke-width':5});
    const arc=add(face,'path',{fill:'none','stroke-width':8,'stroke-linecap':'round'});
    const head=add(face,'path',{d:'M0 0L-22 -11 -22 11Z'});
    return t=>{
      const angle=-(2*t-t*t/2)*180/Math.PI,omega=2-t;
      for(const g of [rotor,needle])g.setAttribute('transform','rotate('+angle+')');
      const color=omega>0?'#7de1d3':'#ff9874';
      const a=Math.PI/2+omega*1.35,x=188*Math.cos(a),y=-188*Math.sin(a);
      arc.setAttribute('d','M0 -188A188 188 0 0 '+(omega>0?0:1)+' '+x+' '+y);
      arc.setAttribute('stroke',color);
      // Keep the round stroke inside the arrowhead, including near reversal.
      const length=188*1.35*Math.abs(omega);
      arc.setAttribute('stroke-dasharray',Math.max(0,length-17)+' 600');
      head.setAttribute('fill',color);
      head.setAttribute('transform','translate('+x+' '+y+') rotate('+(-a*180/Math.PI-Math.sign(omega)*90)+') scale('+Math.min(1,Math.abs(omega)*8)+')');
      arc.style.display=length<17?'none':'';
    };
  }
  const single=instrument('single'),left=instrument('left'),right=instrument('right');
  let step=0,running=false,frame,epoch;
  const num=x=>Number(x.toFixed(2)).toString().replace('-','−');
  function read(t,gap){return 't = '+num(t)+' s'+gap+'ω = '+num(2-t)+' rad/s';}
  function draw(v){
    slider.value=v;
    if(step===2){
      left(v/100);right(2+v/100);
      el('readL').textContent=read(v/100,'\n');
      el('readR').textContent=read(2+v/100,'\n');
    }else if(step===0){
      single(v/50);el('read').textContent=read(v/50,'　 ');
    }
    play.textContent=running?'暂停':v===200?'重放':'播放';
  }
  function stop(){running=false;cancelAnimationFrame(frame);draw(+slider.value);}
  function tick(now){
    const v=Math.max(0,Math.min(200,Math.round((now-epoch)/40)));
    if(v===200)running=false;
    draw(v);
    if(running)frame=requestAnimationFrame(tick);
  }
  let fresh=true;
  play.onclick=()=>{
    if(running)return stop();
    if(fresh||+slider.value===200)draw(0);
    fresh=false;epoch=performance.now()-40*slider.value;
    running=true;frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{fresh=false;stop();};
  function answer(i){
    buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
    note.textContent=['反转前，角速率逐渐减到零。','反转后，角速度与角加速度同号。','比较角速度的绝对值，看它怎样变。'][i]||prompt;
  }
  buttons.forEach((b,i)=>b.onclick=()=>answer(i));
  el('reset').onclick=()=>{stop();answer(-1);draw(0);};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.rb8-cues .visible').length;
    page.dataset.step=step;fresh=true;answer(-1);draw(100);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
