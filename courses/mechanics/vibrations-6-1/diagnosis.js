// Chapter-local two-stage conceptual diagnostic. Miniature traces use normalized x and ordinate.
const NS='http://www.w3.org/2000/svg';
const colors=['#efa873','#b1bbc2','#89d5d1'],centers=[215,651],cy=254,rx=154,ry=130;
const kinds=[[-1,1],[-1,2],[1,1],[1,2],[1,1],[-1,2],[-1,1],[1,2]];
const correctLaw=new Set([1,7]),correctPlot={a:1,v:3};
const sign=n=>Math.abs(n)<.0005?'0.000':(n<0?'−':'+')+Math.abs(n).toFixed(3);
function node(tag,attrs={},content=''){
 const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(content)e.textContent=content;return e;
}
function path(points){return 'M'+points.map(p=>p.map(x=>x.toFixed(3)).join(' ')).join(' L')}
const pixel=(i,x,y)=>[centers[i]+rx*x,cy-ry*y];
export function initVibrationDiagnosis(deck,springState){
 const slide=document.getElementById('mk-6-1-04');if(!slide)return;
 const get=id=>slide.querySelector('#vd-'+id);
 const lawCards=[...slide.querySelectorAll('.vd-card')],plotButtons=[...slide.querySelectorAll('.vd-graph-options button')],panels=[...slide.querySelectorAll('.vd-story>div')];
 const curves=[],markers=[],cursors=[],graphs=get('plots'),lawSelection=new Set(),plotSelection={a:null,v:null};
 let step=0,u=.125,frame=0;
 for(const card of lawCards){
  const n=Number(card.dataset.law),[s,p]=kinds[n-1],svg=card.querySelector('svg');
  svg.append(node('path',{d:'M6 46H102 M54 6V86',stroke:'#87918a','stroke-width':1.25,fill:'none'}));
  svg.append(node('path',{d:path(Array.from({length:65},(_,j)=>{const x=-1+2*j/64;return [54+44*x,46-35*s*x**p]})),stroke:'#526f71','stroke-width':3.5,fill:'none','stroke-linecap':'round'}));
  card.addEventListener('click',()=>{if(step!==0)return;lawSelection.has(n)?lawSelection.delete(n):lawSelection.add(n);updateLaw();card.blur()});
 }
 for(let i=0;i<2;i++){
  const c=centers[i],g=node('g',{id:'vd-plot-'+i});
  g.append(node('text',{x:c,y:66,'text-anchor':'middle',class:'vd-plot-head'},i===0?'加速度—位移':'速度—位移'));
  g.append(node('path',{d:`M${c-rx} ${cy-ry}H${c+rx} M${c-rx} ${cy+ry}H${c+rx} M${c-rx} ${cy-ry}V${cy+ry} M${c+rx} ${cy-ry}V${cy+ry}`,stroke:'#9caaa8','stroke-opacity':'.34','stroke-dasharray':'5 6',fill:'none'}));
  g.append(node('path',{d:`M${c-rx-20} ${cy}H${c+rx+24}`,fill:'none',stroke:'#b8c5c4','stroke-width':2,'marker-end':'url(#vd-ar)'}),node('path',{d:`M${c} ${cy+ry+20}V${cy-ry-24}`,fill:'none',stroke:'#b8c5c4','stroke-width':2,'marker-end':'url(#vd-ar)'}));
  for(const xy of [[-1,0],[1,0],[0,-1],[0,1]]){
   const [x,y]=pixel(i,...xy);if(xy[0])g.append(node('line',{x1:x,x2:x,y1:y-6,y2:y+6,stroke:'#b8c5c4','stroke-width':2}),node('text',{x,y:cy+ry+29,class:'vd-tick','text-anchor':'middle'},xy[0]<0?'−1':'+1'));
   else g.append(node('line',{x1:x-6,x2:x+6,y1:y,y2:y,stroke:'#b8c5c4','stroke-width':2}),node('text',{x:c-rx-11,y:y+9,class:'vd-tick','text-anchor':'end'},xy[1]<0?'−1':'+1'));
  }
  g.append(node('text',{x:c-12,y:cy+27,class:'vd-tick','text-anchor':'end'},'0'),node('text',{x:c,y:cy+ry+43,class:'vd-axis-label','text-anchor':'middle'},'x/A'),node('text',{x:c+12,y:cy-ry-19,class:'vd-axis-label'},i===0?'a/(ω²A)':'v/(ωA)'));
  const paths=[
   path([pixel(i,-1,1),pixel(i,1,-1)]),
   path([pixel(i,-1,-1),pixel(i,1,1)]),
   path(Array.from({length:241},(_,j)=>{const t=2*Math.PI*j/240;return pixel(i,Math.cos(t),-Math.sin(t))}))
  ];
  const group=[];
  for(let j=0;j<3;j++){
   const line=node('path',{id:`vd-trace-${i}-${j+1}`,class:'vd-curve',stroke:colors[j],d:paths[j]});if(j===2)line.setAttribute('stroke-dasharray','9 6');g.append(line);group.push(line);
  }
  curves.push(group);
  const line=node('path',{id:'vd-guide-'+i,stroke:'#f2e4c7','stroke-width':1.75,'stroke-dasharray':'5 5',fill:'none',visibility:'hidden'});g.append(line);cursors.push(line);
  const circle=node('circle',{id:'vd-dot-'+i,r:9,fill:i===0?colors[0]:colors[2],stroke:'#202b31','stroke-width':2.6,visibility:'hidden'});g.append(circle);markers.push(circle);
  graphs.append(g);
 }
 for(const btn of plotButtons)btn.addEventListener('click',()=>{if(step!==2)return;const {plot,choice}=btn.dataset;plotSelection[plot]=plotSelection[plot]===Number(choice)?null:Number(choice);updatePlots();btn.blur()});
 function updateLaw(){
  for(const card of lawCards){
   const n=Number(card.dataset.law),show=step===1;
   card.setAttribute('aria-pressed',String(lawSelection.has(n)));card.disabled=show;
   if(show)card.dataset.result=correctLaw.has(n)?'yes':'no';else delete card.dataset.result;
   card.querySelector('.vd-badge').hidden=!show;
  }
  get('clear').hidden=step===1;get('count').textContent=step===1?'正确：①、⑦':'已选 '+lawSelection.size+' 项';
 }
 function updatePlots(){
  for(const btn of plotButtons){
   const {plot,choice}=btn.dataset,n=Number(choice);
   btn.setAttribute('aria-pressed',String(plotSelection[plot]===n));btn.disabled=step===3;
   if(step===3)btn.dataset.result=correctPlot[plot]===n?'yes':'no';else delete btn.dataset.result;
  }
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
   const actual=j===(i===0?0:2),e=curves[i][j];
   e.classList.toggle('vd-ghost',step===3&&!actual);
   if(j===2)e.setAttribute('stroke-dasharray',step===3&&actual?'none':'9 6');
  }
 }
 function draw(value){
  u=Math.min(1,Math.max(0,value));const s=springState(u);slide.dataset.u=u.toFixed(6);slide.dataset.x=s.x.toFixed(6);slide.dataset.a=s.F.toFixed(6);slide.dataset.v=s.v.toFixed(6);
  for(let i=0;i<2;i++){
   const [x,y]=pixel(i,s.x,i===0?s.F:s.v);markers[i].setAttribute('cx',x);markers[i].setAttribute('cy',y);markers[i].setAttribute('visibility',step===3?'visible':'hidden');
   cursors[i].setAttribute('d',`M${x} ${cy}V${y} H${centers[i]}`);cursors[i].setAttribute('visibility',step===3?'visible':'hidden');
  }
  get('x').textContent='x/A = '+sign(s.x);get('a').textContent='a/(ω²A) = '+sign(s.F);get('v').textContent='v/(ωA) = '+sign(s.v);
  get('scrub').value=Math.round(u*1000);get('time').textContent='t/T = '+u.toFixed(3);get('play').textContent=frame?'暂停':u===1?'重播':u===0?'播放一周':'继续播放';
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(t){stop();draw(t)}
 get('clear').addEventListener('click',()=>{lawSelection.clear();updateLaw();get('clear').blur()});
 get('scrub').addEventListener('input',()=>seek(Number(get('scrub').value)/1000));
 get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 get('play').addEventListener('click',()=>{if(frame){seek(u);get('play').blur();return}const startU=u===1?0:u,start=performance.now();function tick(now){const t=Math.min(1,startU+(now-start)/8000);frame=t<1?requestAnimationFrame(tick):0;draw(t)}frame=requestAnimationFrame(tick);draw(startU);get('play').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
  get('law-panel').hidden=step>1;get('graph-panel').hidden=step<2;get('probe').hidden=step!==3;get('readouts').hidden=step!==3;
  updateLaw();updatePlots();seek(.125);
 }
 update();for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
