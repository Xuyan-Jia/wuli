const T=5,w=2*Math.PI/T,p1=Math.PI/4,p2=Math.PI,dphi=p2-p1,t1=T/8,t2=T/4,clean=z=>Math.abs(z)<1e-10?0:z,clamp=(z,a,b)=>Math.min(b,Math.max(a,z));
export function firstCrossingState(u){
 const t=T*u,theta1=p1+w*t,theta2=p2+w*t,x1=clean(Math.cos(theta1)),x2=clean(Math.cos(theta2)),v1=clean(-Math.sin(theta1)),v2=clean(-Math.sin(theta2));
 return {u,t,T,w,p1,p2,dphi,t1,t2,theta1,theta2,x1,x2,v1,v2};
}
export function initFirstCrossing(deck){
 const slide=document.getElementById('mk-6-1-30'),get=id=>slide.querySelector('#vcross-'+id),panels=slide.querySelectorAll('.vcross-story>div');
 let step=0,u=0,frame=0,choice=0;
 const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)},show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
 const P=(r,t)=>[212+r*Math.cos(t),210-r*Math.sin(t)],X=t=>100+142*t,Y=x=>498-68*x,fmt=z=>(z<0?'−':z>0?'+':'')+Math.abs(z).toFixed(3);
 function arc(r,a,b){const [x,y]=P(r,a),[xx,yy]=P(r,b);return `M${x} ${y}A${r} ${r} 0 ${b-a>Math.PI?1:0} 0 ${xx} ${yy}`}
 for(const [i,p] of [[1,p1],[2,p2]]){
  const [x,y]=P(135,p);set('start'+i,{d:`M212 210L${x} ${y}`});
  set('wave'+i,{d:Array.from({length:241},(_,k)=>{const t=T*k/240;return `${k?'L':'M'}${X(t).toFixed(3)} ${Y(Math.cos(w*t+p)).toFixed(3)}`}).join(' ')})
 }
 set('arc1',{d:arc(150,p1,Math.PI/2)});set('arc2',{d:arc(153,p2,3*Math.PI/2)});
 for(const [i,t] of [[1,t1],[2,t2]]){set('firstline'+i,{d:`M${X(t)} 430V566`});set('firstdot'+i,{cx:X(t),cy:498});set('firsttext'+i,{x:X(t)})}
 function draw(){
  const s=firstCrossingState(u);for(const [k,v] of Object.entries(s))slide.dataset[k]=String(v);slide.dataset.choice=String(choice);
  for(const [i,th,x,v,y] of [[1,s.theta1,s.x1,s.v1,160],[2,s.theta2,s.x2,s.v2,290]]){
   const [xx,yy]=P(135,th),[tx,ty]=P(104,th),cx=650+150*x;
   set('vector'+i,{d:`M212 210L${xx} ${yy}`});set('label'+i,{x:tx+16*Math.sin(th),y:ty+16*Math.cos(th)+6});
   set('body'+i,{cx});set('velocity'+i,{d:`M${cx} ${y-28}h${80*v}`});show('velocity'+i,Math.abs(v)>1e-9);
   set('dot'+i,{cx:X(s.t),cy:Y(x)});get('x'+i).textContent='x'+(i===1?'₁':'₂')+'/A = '+fmt(x);
  }
  set('phase-arc',{d:arc(47,s.theta1,s.theta2)});
  set('cursor',{d:`M${X(s.t)} 430V566`});
  get('time').value=Math.round(u*1200);get('time-read').textContent='t = '+s.t.toFixed(3)+' s';get('play').textContent=frame?'暂停':u===0?'播放':u===1?'重播':'继续';
  for(const b of get('choose').querySelectorAll('button[data-choice]'))b.setAttribute('aria-pressed',String(choice===Number(b.dataset.choice)));
  get('choice-read').textContent=choice===1?'已选质点 1':choice===2?'已选质点 2':choice===3?'已选同时':'先选择，再比较。';
  get('first1').setAttribute('aria-pressed',String(Math.abs(s.t-t1)<1e-9));get('first2').setAttribute('aria-pressed',String(Math.abs(s.t-t2)<1e-9));
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();u=clamp(q,0,1);draw()}
 for(const b of get('choose').querySelectorAll('button[data-choice]'))b.addEventListener('click',()=>{choice=Number(b.dataset.choice);draw();b.blur()});
 get('first1').addEventListener('click',()=>{seek(1/8);get('first1').blur()});get('first2').addEventListener('click',()=>{seek(1/4);get('first2').blur()});
 get('time').addEventListener('input',()=>seek(Number(get('time').value)/1200));get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const q=u===1?0:u,start=performance.now();u=q;const tick=now=>{u=Math.min(1,q+(now-start)/6500);frame=u<1?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
  for(const [id,on] of [['question',step===0],['predict',step===0],['phasor',step>0],['omega',step===1||step===2],['phase-info',step===1],['phase-arc',step>=2],['graph',step>=2],['cross-arcs',step===3],['firsts',step===3]])show(id,on);
  get('choose').hidden=step!==0;get('time-row').hidden=step<2;get('first-row').hidden=step!==3;
  get('note').textContent=['两个位置标尺相同；箭头为归一化速度，分别沿 x 方向。','用初始位移与速度定象限，二者同角频率。','内弧为固定相差；拖动时刻，两矢量同步旋转。',choice===2||choice===3?'应选质点1：两外弧各指向下一次过零方向。':'质点1先过 O；两外弧是从初态到各自首次过零。'][step];
  u=0;draw();
 }
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
