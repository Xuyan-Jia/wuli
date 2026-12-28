export function bindRoom(deck){
 const root=document.getElementById('th-8-11-05');
 const el=id=>document.getElementById('cr-'+id);
 const nav=[...el('nav').children],votes=[...el('vote').children],slider=el('range');
 const mark=(buttons,n)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 function draw(n,t){
   // 15 kJ/s and the integer kelvin temperatures used on the teaching slide.
   const work=15*t/1000, cold=work*263/30;
   const a=work.toFixed(2),q2=cold.toFixed(2),q1=(cold+work).toFixed(2);
   el('work').textContent=n?'输入功 '+a+' MJ':'输入 15 kW';
   el('in').textContent=n>=2?q2+' MJ':'吸热';
   el('out').textContent=n===3?q1+' MJ':'放热';
   el('clock').textContent=t+' s';
   el('ledger').textContent='('+q2+' + '+a+') MJ = '+q1+' MJ';
   slider.value=t;
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;
   mark(nav,n);mark(votes,-1);el('reply').textContent='';
   draw(n,60);
 }
 votes.forEach((b,i)=>b.onclick=()=>{
   b.blur();mark(votes,i);
   el('reply').textContent=['再想想，求吸热量还要用制冷系数。','正确。输入功率乘时间，得到输入功。','放热量还包括从冷藏室吸收的热量。'][i];
 });
 slider.oninput=()=>draw(3,slider.valueAsNumber);
 slider.onkeydown=e=>e.stopPropagation();
 slider.onpointerup=()=>slider.blur();
 el('reset').onclick=()=>{el('reset').blur();draw(3,60)};
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
