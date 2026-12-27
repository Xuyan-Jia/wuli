export function bindLimits(deck){
 const root=document.getElementById('th-8-11-03');
 const el=id=>document.getElementById('lm-'+id);
 const nav=[...el('nav').children], votes=[...el('vote').children];
 const hot=el('hot'),cold=el('cold'), prompt=el('prompt').textContent;
 const mark=(arr,index)=>arr.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 const fmt=x=>Number(x.toFixed(1)).toString();
 function draw(h,c){
   const rejected=120*c/h, work=120-rejected, w=2*work;
   const x=346-w,r=20+w;
   // Two concentric quarter circles keep the width of the work stream constant.
   const gold=`M${x} 205H346A20 20 0 0 0 366 225H666V213L723 ${225+w/2}L666 ${237+w}V${225+w}H366A${r} ${r} 0 0 1 ${x} 205Z`;
   el('goldband').setAttribute('d',gold);
   el('stripe').setAttribute('d',gold);
   el('coldband').setAttribute('d',`M106 205H${x}V466H106Z`);
   el('guide').setAttribute('d',`M${x} 440H389`);
   el('th').textContent='高温热源　'+h+' K';
   el('tc').textContent='低温热源　'+c+' K';
   el('waste').textContent='放热 '+fmt(rejected)+' J';
   el('work').textContent='净功 '+fmt(work)+' J';
 }
 function experiment(){
   const h=hot.valueAsNumber,c=cold.valueAsNumber;
   draw(h,c);
   el('hval').textContent=h+' K';
   el('cval').textContent=c+' K';
   el('eff').textContent=fmt(100*(1-c/h))+'%';
   el('hint').textContent= h===2*c
     ? (h===450||c===300?'达到 50%！复位后试试另一种办法。':'比值正确。再试试只改变一端的温度。')
     : (h!==450&&c!==300?'两端都变了。复位后只动一个滑块。':'想一想，热端温度应是冷端的几倍？');
 }
 function reset(){hot.value=450;cold.value=300;experiment()}
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;
   mark(nav,n);mark(votes,-1);el('prompt').textContent=prompt;
   if(n===2)reset();else draw(...[[450,300],[600,450],null,[900,300]][n]);
 }
 for(const input of [hot,cold]){
   input.oninput=experiment;
   input.onkeydown=e=>e.stopPropagation();
   input.onpointerup=()=>input.blur();
 }
 el('reset').onclick=()=>{el('reset').blur();reset()};
 votes.forEach((b,i)=>b.onclick=()=>{
   b.blur();mark(votes,i);
   el('prompt').textContent='你的预测是净功'+b.textContent+'。进入下一步，比较两次放出的热量。';
 });
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
