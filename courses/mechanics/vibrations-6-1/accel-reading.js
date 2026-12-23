const tau=2*Math.PI,phi=Math.PI/4,max=1.375,clean=z=>Math.abs(z)<1e-10?0:z,clamp=(z,a,b)=>Math.min(b,Math.max(a,z));
export function accelReadingState(u){const theta=tau*u+phi,a=clean(Math.sin(theta)),x=-a,v=clean(-Math.cos(theta));return {u,theta,a,x,v,slope:-v*tau}}
export function initAccelReading(deck){
 const slide=document.getElementById('mk-6-1-32'),get=id=>slide.querySelector('#vacc-'+id),panels=slide.querySelectorAll('.vacc-story>div');
 let step=0,u=0,frame=0;
 const set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)},show=(id,v)=>set(id,{visibility:v?'visible':'hidden'}),X=q=>118+700*q/max,Y=a=>203-123*a,fmt=z=>(z<0?'−':z>0?'+':'')+Math.abs(z).toFixed(3);
 set('wave',{d:Array.from({length:331},(_,i)=>{const q=-.125+(max+.125)*i/330;return `${i?'L':'M'}${X(q).toFixed(3)} ${Y(accelReadingState(q).a).toFixed(3)}`}).join(' ')});
 function el(tag,attrs){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);get('points').append(e);return e}
 for(let i=0;i<8;i++){const q=i/8,s=accelReadingState(q),x=X(q),y=Y(s.a);el('circle',{id:'vacc-point-'+i,cx:x,cy:y,r:5.8,fill:'#edb77e',stroke:'#213139','stroke-width':1.4});const t=el('text',{x:x+(i===0?15:0),y:y+(s.a<0?31:-15),'text-anchor':'middle',class:'vacc-axis'});t.textContent=String(i+1)}
 function stop(){cancelAnimationFrame(frame);frame=0}
 function draw(){
  const s=accelReadingState(u);for(const [k,v] of Object.entries(s))slide.dataset[k]=String(v);const gx=X(u),gy=Y(s.a);
  set('cursor',{d:`M${gx} 80V326`});const slope=-123*s.slope/(700/max),l=Math.max(118,gx-45),r=Math.min(818,gx+45);set('tangent',{d:`M${l} ${gy+slope*(l-gx)}L${r} ${gy+slope*(r-gx)}`});
  for(let i=0;i<8;i++){const active=Math.abs(u-i/8)<1e-9;set('point-'+i,{r:active?10:5.8,stroke:active?'#f5e1b6':'#213139','stroke-width':active?2.2:1.4})}
  set('x-dot',{cx:425+175*s.x});set('v-dot',{cx:425+160*s.v});set('v-bar',{d:`M425 585H${425+160*s.v}`});
  get('a-read').textContent='a/aₘ = '+fmt(s.a);get('x-read').textContent='x/A = '+fmt(s.x);get('v-read').textContent='v/(Aω) = '+fmt(s.v);
  for(const b of get('points-row').querySelectorAll('button[data-point]'))b.setAttribute('aria-pressed',String(Math.abs(u-(Number(b.dataset.point)-1)/8)<1e-9));
  get('time').value=Math.round(u*1200);get('time-read').textContent='t/T = '+u.toFixed(3);get('play').textContent=frame?'暂停':u===0?'播放':u===max?'重播':'继续'
 }
 function seek(q){stop();u=clamp(q,0,max);draw()}
 for(const b of get('points-row').querySelectorAll('button[data-point]'))b.addEventListener('click',()=>{seek((Number(b.dataset.point)-1)/8);b.blur()});
 get('time').addEventListener('input',()=>seek(Number(get('time').value)/1200));get('reset').addEventListener('click',()=>{seek([0,1/8,3/8,1/2][step]);get('reset').blur()});
 get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const q=u===max?0:u,start=performance.now();u=q;const tick=now=>{u=Math.min(max,q+(now-start)/6500);frame=u<max?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
 function update(){if(deck.getCurrentSlide()!==slide){stop();return}stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((el,i)=>el.hidden=i!==step);show('prompt',step===0);show('readout',step>0);show('v-group',step>=2);show('tangent',step>=2);get('time-row').hidden=step===0;get('note').textContent=['编号与教材一致；时刻为归一化示意，原题未给精确数据。','正加速度对应负位移，点2是负端点。','青色切线为解析斜率；点4在 O 向右运动。','点5位于正侧，尚未达到最大位移。'][step];u=[0,1/8,3/8,1/2][step];draw()}
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
