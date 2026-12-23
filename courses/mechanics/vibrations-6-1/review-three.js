const tau=2*Math.PI,correct=[1,1,4,2,2],names=['劲度系数 k','频率 ν','总机械能 E','最大速度 vₘ','最大加速度 aₘ'],clean=z=>Math.abs(z)<1e-10?0:z,clamp=(z,a,b)=>Math.min(b,Math.max(a,z));
export function reviewThreeState(u){const theta=tau*u,x=clean(Math.cos(theta)),v=clean(-Math.sin(theta));return {u,theta,x,v,F:-x,doubleX:2*x,right:clean(Math.sin(theta)),left:clean(-Math.sin(theta))}}
export function initReviewThree(deck){
 const slide=document.getElementById('mk-6-1-31'),get=id=>slide.querySelector('#vrev-'+id),panels=slide.querySelectorAll('.vrev-story>div');
 let step=0,u=.125,frame=0,ratios=[0,0,0,0,0];
 const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)},show=(id,v)=>set(id,{visibility:v?'visible':'hidden'});
 const fmt=z=>(z<0?'−':z>0?'+':'')+Math.abs(z).toFixed(3),X1=q=>83+322*q,Y1=x=>474.5-82.5*x,X2=q=>100+710*q,Y2=x=>488-71*x;
 function path(x,y,fn){return Array.from({length:241},(_,i)=>{const q=i/240;return `${i?'L':'M'}${x(q).toFixed(3)} ${y(fn(q)).toFixed(3)}`}).join(' ')}
 set('defwave',{d:path(X1,Y1,q=>reviewThreeState(q).x)});
 set('clockwave1',{d:path(X2,Y2,q=>reviewThreeState(q).right)});set('clockwave2',{d:path(X2,Y2,q=>reviewThreeState(q).left)});
 function create(tag,a,parent){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(a))el.setAttribute(k,v);parent.append(el);return el}
 for(let i=0;i<5;i++){const parent=get('ratio-rows'),y=455+i*31;
  const label=create('text',{x:30,y:y+21,class:'vrev-axis'},parent);label.textContent=names[i];
  create('rect',{x:290,y,width:440,height:22,fill:'#34494c'},parent);
  create('rect',{id:'vrev-ratio-'+i,x:290,y,width:0,height:22,fill:'#edb77e'},parent);
  const text=create('text',{id:'vrev-ratio-label-'+i,x:824,y:y+21,'text-anchor':'end',class:'vrev-axis'},parent);text.textContent='?';
 }
 function drawRatios(){for(let i=0;i<5;i++){const showAnswer=step===2,n=showAnswer?correct[i]:ratios[i];
  set('ratio-'+i,{width:110*n,fill:showAnswer?(ratios[i]&&ratios[i]===correct[i]?'#a0d9d1':'#edb77e'):'#8da19b'});
  const a=get('ratio-label-'+i);a.textContent=n?(showAnswer&&ratios[i]?(ratios[i]===n?'✓ ':'原选 '+ratios[i]+' → '):'')+'×'+n:'?';a.setAttribute('class','vrev-axis '+(showAnswer&&ratios[i]?(ratios[i]===n?'vrev-ok':'vrev-adjust'):'vrev-ratio-choice'));
  slide.dataset['ratio'+i]=String(ratios[i]);
 }get('ratio-title').textContent=step===2?'答案：实际倍数':'预测：变为原来的几倍？'}
 function spring(id,tip,y){const end=tip-28,pts=['M42 '+y+'H58'];for(let i=1;i<=180;i++){const q=i/180;pts.push(`L${(58+(end-58)*q).toFixed(3)} ${(y+13*Math.sin(18*Math.PI*q)).toFixed(3)}`)}set('spring'+id,{d:pts.join(' ')});set('mass'+id,{x:tip-28});set('pos'+id,{cx:tip})}
 function draw(){
  const s=reviewThreeState(u);for(const [k,v] of Object.entries(s))slide.dataset[k]=String(v);
  const px1=510+100*s.x,px2=510+200*s.x;spring(1,px1,177);spring(2,px2,323);
  set('force1',{d:`M${px1} 127h${90*s.F}`});show('force1',step===0&&Math.abs(s.F)>1e-9);get('x').textContent='x/A = '+fmt(s.x);
  set('defcursor',{d:`M${X1(u)} 392V557`});set('defdot',{cx:X1(u),cy:Y1(s.x)});set('forcedot',{cx:645+165*s.x,cy:474.5-82.5*s.F});
  for(const [i,phase,cx] of [[1,3*Math.PI/2,213],[2,Math.PI/2,640]]){const th=s.theta+phase;set('phi'+i,{d:`M${cx} 198L${cx+82*Math.cos(th)} ${198-82*Math.sin(th)}`})}
  set('clockcursor',{d:`M${X2(u)} 417V559`});set('clockdot1',{cx:X2(u),cy:Y2(s.right)});set('clockdot2',{cx:X2(u),cy:Y2(s.left)});
  get('time').value=Math.round(u*1200);get('time-read').textContent='t/T = '+u.toFixed(3);get('play').textContent=frame?'暂停':u===0?'播放':u===1?'重播':'继续';drawRatios();
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();u=clamp(q,0,1);draw()}
 for(const sel of get('predictions').querySelectorAll('select[data-ratio]'))sel.addEventListener('change',()=>{ratios[Number(sel.dataset.ratio)]=Number(sel.value);drawRatios();sel.blur()});
 get('time').addEventListener('input',()=>seek(Number(get('time').value)/1200));get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const q=u===1?0:u,start=performance.now();u=q;const tick=now=>{u=Math.min(1,q+(now-start)/6500);frame=u<1?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);
  show('springs',step<3);show('lane1',step<3);show('lane2',step===1||step===2);show('def-note',step===0);show('definition',step===0);show('ratios',step===1||step===2);show('clocks',step===3);get('predictions').hidden=step!==1;
  get('note').textContent=['两图共用时钟；金箭头为回复力，慢放示意。','两个振子同质量、同劲度，同一位移标度；选择倍数。','倍数条为无量纲比值；绿表示预测正确。','同一运动的两个计时起点分别画出，非两个振子。'][step];
  u=step===0?.125:0;draw();
 }
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
