const clean=x=>Math.abs(x)<1e-10?0:x;
const signed=(x,d=2)=>clean(x)===0?(0).toFixed(d):`${x<0?'−':'+'}${Math.abs(x).toFixed(d)}`;
export function horizontalPairState(x,u,moving){
  const a=clean(moving?Math.cos(2*Math.PI*u):x),b=clean(moving?Math.cos(4*Math.PI*u):x);
  return {x,u,a,b,a1:a/2,a2:a/2,b1:b,b2:-b,fa:-a/2,fb1:-b,fb2:-b,fb:-2*b,ka:.5,kb:2,nuRatio:2};
}
export function initHorizontalPair(deck){
  const slide=document.getElementById('mk-6-1-15'),get=id=>slide.querySelector('#vhp-'+id),panels=slide.querySelectorAll('.vhp-story>div'),choices=slide.querySelectorAll('[data-pair]');
  let step=0,x=.75,u=0,frame=0;
  const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)};
  const visible=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
  // Equal natural lengths; same geometric scale 64 px per A.
  function coil(start,end,y){
    const pts=[`M${start} ${y}`,`L${start+12} ${y}`];
    for(let i=1;i<=140;i++){const t=i/140;pts.push(`L${(start+12+(end-start-24)*t).toFixed(3)} ${(y+13*Math.sin(20*Math.PI*t)).toFixed(3)}`)}
    pts.push(`L${end} ${y}`);return pts.join(' ');
  }
  function arrow(id,start,y,length){
    const end=start+length,h=Math.min(14,Math.abs(length)*.48),sgn=Math.sign(length);
    set(id,{d:Math.abs(length)<.01?'':`M${start} ${y}H${end} M${end-sgn*h} ${y-h*.6}L${end} ${y}L${end-sgn*h} ${y+h*.6}`});
  }
  function trace(n){return Array.from({length:241},(_,i)=>{const t=i/240;return `${i?'L':'M'}${(94+656*t).toFixed(3)} ${(467-43*Math.cos(2*Math.PI*n*t)).toFixed(3)}`}).join(' ')}
  set('curve-a',{d:trace(1)});set('curve-b',{d:trace(2)});
  function draw(){
    const s=horizontalPairState(x,u,step===3),ac=674+64*s.a,bc=398+64*s.b,j=358+64*s.a1;
    Object.entries(s).forEach(([k,v])=>slide.dataset[k]=String(v));
    set('a1',{d:coil(82,j,112)});set('a2',{d:coil(j,ac-40,112)});set('joint',{cx:j});
    set('b1',{d:coil(82,bc-40,321)});set('b2',{d:coil(bc+40,714,321)});
    set('mass-a',{transform:`translate(${ac} 0)`});set('mass-b',{transform:`translate(${bc} 0)`});
    arrow('a-force',ac,191,84*s.fa);set('a-force-label',{x:ac+Math.sign(s.a)*31,y:200});visible('a-force-label',step===1&&Math.abs(s.fa)>.05);
    set('a-d1',{x:(82+j)/2});set('a-d2',{x:(j+ac-40)/2});get('a-d1').textContent=get('a-d2').textContent=Math.abs(s.a)<1e-9?'k · 原长':s.a>0?'k · 伸长 x/2':'k · 压缩 |x|/2';
    arrow('b-force1',bc,368,84*s.fb1);arrow('b-force2',bc,386,84*s.fb2);
    set('b-left-label',{x:(82+bc-40)/2});set('b-right-label',{x:(bc+40+714)/2});
    get('b-left-label').textContent=s.b>0?'k · 伸长 x':s.b<0?'k · 压缩 |x|':'k · 原长';
    get('b-right-label').textContent=s.b>0?'k · 压缩 x':s.b<0?'k · 伸长 |x|':'k · 原长';
    arrow('displacement',426,465,144*x);get('static-read').textContent=`x/A = ${signed(x)}`;
    const gx=94+656*u;set('cursor',{d:`M${gx} 414V520`});set('dot-a',{cx:gx,cy:467-43*s.a});set('dot-b',{cx:gx,cy:467-43*s.b});
    get('x-slider').value=Math.round(x*100);get('x-read').textContent=`x/A = ${signed(x)}`;
    get('time-slider').value=Math.round(u*1000);get('time-read').textContent=`t/Tₐ = ${u.toFixed(3)}`;
    get('read-a').textContent=`Fₐ/(kA) = ${signed(s.fa,3)}`;get('read-b').textContent=`Fᵦ/(kA) = ${signed(s.fb)}`;
    get('wave-a').textContent=`a : x/A = ${signed(s.a)}`;get('wave-b').textContent=`b : x/A = ${signed(s.b)}`;
    get('play').textContent=frame?'暂停':u===1?'重播':u===0?'释放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function seek(t){stop();u=Math.max(0,Math.min(1,t));draw()}
  get('x-slider').addEventListener('input',()=>{stop();x=Number(get('x-slider').value)/100;draw()});
  get('time-slider').addEventListener('input',()=>seek(Number(get('time-slider').value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  get('play').addEventListener('click',()=>{
    if(frame){seek(u);get('play').blur();return}
    const startU=u===1?0:u,start=performance.now();
    const tick=now=>{u=Math.min(1,startU+(now-start)/6500);frame=u<1?requestAnimationFrame(tick):0;draw()};
    u=startU;frame=requestAnimationFrame(tick);draw();get('play').blur();
  });
  choices.forEach(btn=>btn.addEventListener('click',()=>{choices.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));btn.blur()}));
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return}
    stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);
    panels.forEach((el,i)=>el.hidden=step!==i);
    visible('a-forces',step===1);visible('b-forces',step===2);for(const id of ['a-k1','a-k2'])visible(id,step!==1);for(const id of ['b-k1','b-k2'])visible(id,step!==2);set('a',{opacity:step===2?.55:1});set('b',{opacity:step===1?.55:1});visible('compare-static',step!==3);visible('time-plot',step===3);
    get('displacement-row').hidden=step===3;get('time-row').hidden=step!==3;get('force-read').hidden=step!==1&&step!==2;get('read-a').hidden=step!==1;get('read-b').hidden=step!==2;get('wave-read').hidden=step!==3;
    get('static-title').textContent=['同一位移','同一位移','同一位移',''][step];
    get('note').textContent=['两组分别在各自平衡点 O 取 x 向右为正。','中接点无质量；箭长按 kA 统一标度。','实线：左簧力；虚线：右簧力；变号时反向。','同步释放，青色轨迹在同一时窗内重复两次。'][step];
    if(step===0){x=.75;choices.forEach(btn=>btn.setAttribute('aria-pressed','false'))}
    u=0;
    draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
