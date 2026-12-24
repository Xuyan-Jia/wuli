// Independent equilibrium snapshots. Use the same coordinates for display and counts.
export function bindFluctuations(deck){
 const page=document.getElementById('th-8-1-03');
 const el=id=>page.querySelector('#fl-'+id);
 const sizes=[16,256,4096];
 const gold='#ffca80',cyan='#90e8e4';
 let seed,rows,phase=0;
 function random(){
  let z=seed=(seed+0x6D2B79F5)|0;
  z=Math.imul(z^z>>>15,z|1);
  z^=z+Math.imul(z^z>>>7,z|61);
  return ((z^z>>>14)>>>0)/4294967296;
 }
 function sample(n){
  const points=new Float64Array(n*2);
  let left=0;
  for(let i=0;i<n;i++){
   const x=random();points[i*2]=x;points[i*2+1]=random();
   if(x<.5)left++;
  }
  return {points,left,n};
 }
 function context(id){
  const c=el(id).getContext('2d');
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,c.canvas.width/2,c.canvas.height/2);return c;
 }
 function point(c,x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
 }
 function plot(active){
  const c=context('chart');
  const X=f=>125+490*f, gap=245/phase;
  c.textAlign='center';c.font='25px Georgia,serif';
  for(const p of [0,25,50,75,100]){
   const x=X(p/100);
   c.fillStyle=p===50?gold:'#c3d8df';c.fillText(p+'%',x,287);
   c.fillStyle=p===50?'#e1bd7d':'#41606b';c.fillRect(x-0.7,4,1.4,250);
  }
  for(let i=0;i<phase;i++){
   const y=7+(i+.5)*gap;
   c.textAlign='left';c.font='30px Georgia,serif';c.fillStyle=i===phase-1?gold:'#e4f3ef';
   c.fillText('N = '+sizes[i],0,y+10);
   c.fillStyle='#46646a';c.fillRect(125,y,490,1);
   const radius=phase===1?6:phase===2?4.5:3.6;
   const data=rows[i];
   const height=gap-16;
   const Y=k=>y+(((k*13+12)%24)-11.5)*height/24;
   c.globalAlpha=.84;
   for(let k=0;k<data.length;k++){
    const a=data[k];point(c,X(a.left/a.n),Y(k),radius,cyan);
   }
   c.globalAlpha=1;
   if(i===phase-1){
    const x=X(active.left/active.n);
    point(c,x,Y(0),11,gold);point(c,x,Y(0),7,'#0a202a');point(c,x,Y(0),3,gold);
   }
  }
  el('chart').setAttribute('aria-label',rows.slice(0,phase).map(r=>'总数'+r[0].n+'，左侧计数'+r.map(a=>a.left).join('、')).join('。'));
 }
 function draw(){
  const idx=Math.max(0,phase-1);
  const a=rows[idx][0],{left,n,points}=a;
  const c=context('box'),r=[9,4.6,2][idx];
  c.setLineDash([9,9]);c.strokeStyle='#c2d7da';c.lineWidth=1.5;
  c.beginPath();c.moveTo(360,0);c.lineTo(360,320);c.stroke();
  c.globalCompositeOperation='lighter';
  for(let i=0;i<n;i++){
   const x=points[2*i],y=points[2*i+1],color=x<.5?gold:cyan;
   const u=720*x,v=320*y;
   c.globalAlpha=.085;point(c,u,v,r*2.5,color);
   c.globalAlpha=.18;point(c,u,v,r*1.5,color);
   c.globalAlpha=.86;point(c,u,v,r,color);
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
  el('l').textContent='左　'+left;el('r').textContent=n-left+'　右';
  const percent=100*left/n,rounded=Number(percent.toFixed(2));
  el('value').textContent=left+' / '+n+(rounded===percent?' = ':' ≈ ')+rounded+'%';
  el('box').setAttribute('aria-label','左侧 '+left+'，右侧 '+(n-left));
  if(phase)plot(a);
 }
 function batch(){
  rows=sizes.map(n=>Array.from({length:24},()=>sample(n)));draw();
 }
 function reset(){seed=8158;batch()}
 function sync(){
  if(deck.getCurrentSlide()!==page)return;
  phase=page.querySelectorAll('.fl-beats .visible').length;
  page.dataset.phase=String(phase);draw();
 }
 for(const [id,act] of [['again',()=>{
  const i=Math.max(0,phase-1);
  rows[i].unshift(sample(sizes[i]));rows[i].pop();draw();
 }],['batch',batch],['reset',reset]]){
  el(id).onclick=e=>{act();e.currentTarget.blur()};
 }
 for(const evt of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(evt,sync);
 reset();sync();
}
