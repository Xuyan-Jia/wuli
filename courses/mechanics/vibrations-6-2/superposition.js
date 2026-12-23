import {createSlides} from '../../../shared/components/slides.js';
const TAU=2*Math.PI,clean=x=>Math.abs(x)<1e-10?0:x;
export function superpositionState(u,deg=90){
 const a=TAU*u,b=a+deg*Math.PI/180;
 const x1=clean(4*Math.cos(a)),y1=clean(4*Math.sin(a)),x2=clean(3*Math.cos(b)),y2=clean(3*Math.sin(b));
 return {u,deg,x1,y1,x2,y2,x:clean(x1+x2),y:clean(y1+y2),amp:Math.hypot(x1+x2,y1+y2)};
}
export function initSuperposition(deck){
 const slide=document.getElementById('mk-6-2-01'),get=id=>slide.querySelector('#vsum-'+id),panels=slide.querySelectorAll('.vsum-story>div');
 const N='http://www.w3.org/2000/svg',set=(id,a)=>{for(const [k,v] of Object.entries(a))get(id).setAttribute(k,v)},show=(id,b)=>set(id,{visibility:b?'visible':'hidden'});
 const group=get('tracks'),colors=['#efb976','#8ad7d0','#fff1cc'],names=['x₁','x₂','x'];
 const cx=208,cy=190,ps=16,tx=667,ts=27.5,graphX=u=>120+755*u,graphY=x=>509-89*x/7;
 const trackY=i=>105+i*89,fmt=x=>(x<0?'−':x>0?'+':'')+Math.abs(x).toFixed(2);
 function el(tag,attrs,parent,text){const e=document.createElementNS(N,tag);for(const [key,val] of Object.entries(attrs))e.setAttribute(key,val);if(text)e.textContent=text;parent.append(e);return e}
 for(let i=0;i<3;i++){
  const y=trackY(i),id=i+1,track=el('g',{id:'vsum-track'+id},group);
  el('text',{x:441,y:y-20,fill:colors[i],'font-size':33},track,names[i]);
  el('text',{x:890,y:y-20,fill:colors[i],'font-size':30,'text-anchor':'end',id:'vsum-value'+id},track,'');
  el('path',{d:`M${tx-7*ts} ${y}H${tx+7*ts}M${tx-7*ts} ${y-6}v12M${tx} ${y-10}v20M${tx+7*ts} ${y-6}v12`,stroke:'#92a8a3','stroke-width':1.6,fill:'none'},track);
  el('path',{id:'vsum-bar'+id,stroke:colors[i],'stroke-width':6,'stroke-linecap':'round',fill:'none'},track);
  el('circle',{id:'vsum-trackdot'+id,cy:y,r:6.5,fill:colors[i],stroke:'#1d343b','stroke-width':1.5},track);
  for(const [v,l] of [[-7,'−7'],[0,'O'],[7,'+7']])el('text',{x:tx+v*ts,y:y+30,class:'vsum-axis','text-anchor':'middle','font-size':22},track,l);
 }
 let u=.125,deg=90,step=0,frame=0;
 function point(x,y){return [cx+ps*x,cy-ps*y]}
 function lines(x1,y1,x2,y2){return `M${x1} ${y1}L${x2} ${y2}`}
 function trace(){
  for(let i=1;i<=3;i++){let d='';for(let j=0;j<=240;j++){let q=j/240,s=superpositionState(q,deg),x=i===1?s.x1:i===2?s.x2:s.x;d+=`${j?'L':'M'}${graphX(q).toFixed(3)} ${graphY(x).toFixed(3)}`}set('wave'+i,{d})}
 }
 function draw(){
  const s=superpositionState(u,deg);for(const [k,v] of Object.entries(s))slide.dataset[k]=v.toFixed(6);
  const vals=[[s.x1,s.y1],[s.x2,s.y2],[s.x,s.y]];
  vals.forEach(([x,y],i)=>{
   const id=i+1,[px,py]=point(x,y),ty=trackY(i),xx=tx+ts*x;
   set('vector'+id,{d:lines(cx,cy,px,py)});set('proj'+id,{d:lines(px,py,px,cy)});
   set('bar'+id,{d:lines(tx,ty,xx,ty)});set('trackdot'+id,{cx:xx});get('value'+id).textContent=fmt(x)+' cm';
   set('dot'+id,{cx:graphX(u),cy:graphY(x)});
  });
  const p1=point(s.x1,s.y1),p2=point(s.x2,s.y2),p3=point(s.x,s.y);
  set('tip3',{cx:p3[0],cy:p3[1]});get('amplitude').textContent='A = '+s.amp.toFixed(2)+' cm';
  set('parallelogram',{d:`M${p1.join(' ')}L${p3.join(' ')}L${p2.join(' ')}`});
  const angle=TAU*u,r=77,start=[cx+r*Math.cos(angle),cy-r*Math.sin(angle)],end=[cx+r*Math.cos(angle+deg*Math.PI/180),cy-r*Math.sin(angle+deg*Math.PI/180)];
  set('arc',{d:deg===0?'':`M${start.join(' ')}A${r} ${r} 0 0 0 ${end.join(' ')}`});
  const x=graphX(u);set('cursor',{d:lines(x,420,x,598)});
  get('time').value=Math.round(u*1200);get('time-read').textContent='t/T = '+u.toFixed(3);get('phase').value=deg;get('phase-read').textContent=deg+'°';
  get('play').textContent=frame?'暂停':u===1?'重播':'播放';
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();u=q;draw()}
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=step;panels.forEach((p,i)=>p.hidden=i!==step);
  for(const id of ['track3','wave3','dot3'])show(id,step>=1);
  for(const id of ['vector3','tip3','proj3','parallelogram','amplitude'])show(id,step===2);
  get('phase').disabled=step!==2;deg=90;trace();seek([.125,.125,.035][step]);
 }
 get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const startU=u===1?0:u,start=performance.now();const tick=now=>{u=Math.min(1,startU+(now-start)/6000);frame=u<1?requestAnimationFrame(tick):0;draw()};frame=requestAnimationFrame(tick);draw();get('play').blur()});
 get('reset').addEventListener('click',()=>{deg=90;trace();seek([.125,.125,.035][step]);get('reset').blur()});
 get('time').addEventListener('input',()=>seek(Number(get('time').value)/1200));
 get('phase').addEventListener('input',()=>{stop();deg=Number(get('phase').value);trace();draw()});
 for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
 update();
}
createSlides().then(initSuperposition).catch(error=>{const e=document.getElementById('failure');e.hidden=false;e.textContent='放映启动失败 · '+error.message;console.error(error)});
