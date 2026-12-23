const ink='#1d3235',paper='#f8efd8',blue='#154ba8',red='#b62e14',teal='#006155',brass='#ad7734';
const tau=2*Math.PI,rx=240,ry=195,e=Math.sqrt(1-(ry/rx)**2);
const center=[1202,420],F=[center[0]+rx*e,center[1]];
const P=tau/3,Q=5*tau/6;
const add=([x,y],[u,v])=>[x+u,y+v];
const polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
const position=a=>add(center,[rx*Math.cos(a),-ry*Math.sin(a)]);
const label=([x,y],s,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
const line=(p,q,c,w=2,dash='')=>`<path d="M${p}L${q}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const disk=([x,y],r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function arrow(p,a,c,id,r=132){
  return `<path data-fo="${id}" transform="translate(${p}) rotate(${a*360/tau})" d="M0 -5H${r-25}V-15L${r} 0l-25 15V5H0Z" fill="${c}" stroke="${paper}" stroke-width="5" paint-order="stroke"/>`;
}
function plate(){
  const ray=(a,r)=>add(center,polar(r,a));
  return `
    ${[284,299,304].map(r=>`<circle cx="1202" cy="420" r="${r}" stroke="${brass}" stroke-width="1.7" fill="none"/>`).join('')}
    ${repeat(180,i=>line(ray(tau*i/180,i%5?290:284),ray(tau*i/180,299),brass,i%5?1.2:2.6))}
    ${repeat(8,i=>disk(ray(tau*i/8,304),6,ink))}
    ${repeat(72,i=>{
      const p=ray(2.4*i,205+(i*29)%69);
      return disk(p,i%6?1.7:3.8,brass)+(i%6?'':line(add(p,[-9,0]),add(p,[9,0]),brass)+line(add(p,[0,-9]),add(p,[0,9]),brass));
    })}
    ${line([928,420],[1476,420],brass,1.5,'8 8')}
    ${line([1202,146],[1202,694],brass,1.5,'8 8')}
    <ellipse cx="1202" cy="420" rx="${rx}" ry="${ry}" fill="${paper}" fill-opacity=".8" stroke="${ink}" stroke-width="4"/>
    ${repeat(40,i=>line(add(F,polar(14,i*tau/40)),add(F,polar(i%2?23:32,i*tau/40)),brass,2.6))}
    ${disk(F,13,brass)}${disk(F,6,ink)}
    ${label([1040,76],'速度方向',blue)}${label([1370,76],'加速度方向',red)}
    <g class="fo-live"></g>`;
}
// Normalized time is the mean anomaly divided by 2π.
const phase=a=>(a-e*Math.sin(a))/tau;
function anomaly(t){
  const m=t*tau;
  let a=m;
  for(let i=0;i<8;i++)a-=(a-e*Math.sin(a)-m)/(1-e*Math.cos(a));
  return a;
}
export function bindFolio(deck){
  const el=document.querySelector('#mk-1-4-13'),get=s=>el.querySelector(s),play=get('#fo-play'),slider=get('#fo-time');
  get('.fo-map').innerHTML=plate();
  let step=0,along=true,t=phase(P),frame=0;
  function draw(){
    const E=anomaly(t),p=position(E);
    const v=Math.atan2(-ry*Math.cos(E),-rx*Math.sin(E)),a=Math.atan2(F[1]-p[1],F[0]-p[0]);
    const delta=Math.atan2(Math.sin(a-v),Math.cos(a-v));
    const angle=Math.abs(delta)*360/tau;
    let g=line(p,F,red,2.2,'9 8')+label(add(F,[0,p[1]>F[1]+0.001?-40:62]),'O');
    if(step>=2){
      const u=add(p,polar(64,v)),w=add(p,polar(64,a));
      g+=`<path d="M${p}L${u}A64 64 0 0 ${delta>0?1:0} ${w}Z" fill="#efb646" fill-opacity=".55" stroke="#ae6f22" stroke-width="2"/>`;
    }
    if(step!==4){
      g+=disk(position(P),8,ink)+disk(position(Q),8,ink)+label(add(position(P),step===1?[41,-25]:[-9,-23]),'P')+label(add(position(Q),[8,50]),'Q');
    }
    if(step===1){
      const offset=polar(43,v+Math.PI/2);
      g+=arrow(add(p,offset),along?v:v+Math.PI,teal,'positive',103);
      g+=label([1202,801],'绿色箭头　切线正方向',teal);
      get('#fo-sign').innerHTML=along?'v<sub>τ</sub> &gt; 0　　a<sub>τ</sub> &lt; 0　　减速':'v<sub>τ</sub> &lt; 0　　a<sub>τ</sub> &gt; 0　　减速';
    }else if(step===0)g+=label([1202,801],'O 为右焦点　·　逆时针');
    else g+=label([1202,801],'θ ≈ '+angle.toFixed(1)+'°　　'+(Math.abs(angle-90)<1e-7?'直角':angle>90?'钝角':'锐角'));
    g+=arrow(p,v,blue,'v',step===4?110:132)+arrow(p,a,red,'a',Math.min(132,Math.hypot(p[0]-F[0],p[1]-F[1])-25));
    g+=disk(p,14,paper)+disk(p,10,ink);
    get('.fo-live').innerHTML=g;
    get('#fo-read').textContent=t===0||t===1?'最近点　·　速率最大':t===0.5?'最远点　·　速率最小':t<0.5?'远离焦点　·　减速':'靠近焦点　·　加速';
    slider.value=t;
    el.querySelectorAll('[data-axis]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.axis==='along')===along));
    el.querySelectorAll('[data-stop]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.stop==='near'?t===0||t===1:t===.5));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='播放';
  }
  function start(){
    const begin=performance.now(),initial=t;
    play.textContent='暂停';
    function tick(now){
      const f=Math.max(0,now-begin)/12000;
      t=f>=1?initial:(initial+f)%1;
      draw();
      if(f<1)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  slider.oninput=()=>{stop();t=Number(slider.value);draw()};
  slider.onpointerup=()=>slider.blur();
  el.addEventListener('click',event=>{
    const b=event.target.closest('button');
    if(!b)return;
    b.blur();
    if(b===play){if(frame)stop();else start();return}
    const {signTest,axis,qTest,stop:where}=b.dataset;
    if(signTest||qTest){
      b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
      if(signTest)get('#fo-hint').textContent=signTest==='no'?'对，还要知道速度投影的符号。':'若速度也沿负方向，结果会怎样？';
      if(qTest)get('#fo-reply').textContent={slow:'减速时两箭头应成钝角。',same:'速率变化率为零时，两箭头应垂直。',fast:'对。夹角为锐角，点积为正。'}[qTest];
    }
    if(axis)along=axis==='along';
    if(where){stop();t=where==='near'?0:.5}
    draw();
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.fo-story>div').forEach((x,i)=>x.hidden=i!==step);
    el.querySelectorAll('button').forEach(b=>b.removeAttribute('aria-pressed'));
    get('#fo-hint').textContent=get('#fo-reply').textContent='';
    along=true;t=phase(step===3?Q:P);draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
