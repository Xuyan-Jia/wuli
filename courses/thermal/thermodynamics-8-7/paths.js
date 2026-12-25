export function bindPaths(deck){
 const root=document.getElementById('th-8-7-05'),el=id=>root.querySelector('#pc-'+id);
 const nav=[...el('nav').children],answers=[...el('pick').children],check=answers.pop();
 const x=v=>164+360*(v-1),y=(v,k)=>481-420/v**k;
 const paths=[['A',.48,'#9a4419'],['T',1,'#45652c'],['B',1.3,'#a12744'],['D',5/3,'#136b77'],['C',2.6,'#294580']];
 function line(k,reverse=false){
   return Array.from({length:131},(_,j)=>{
     const v=1+(reverse?130-j:j)/100;
     return (j||reverse?'L':'M')+x(v)+' '+y(v,k);
   }).join('');
 }
 el('curves').innerHTML='<path id="pc-band" fill="#ffab48" d="'+line(1.3)+line(5/3,true)+'Z"/>'+
 paths.map(([id,k,color],i)=>{
   const v=1.72,at=y(2.3,k),angle=Math.atan2(420*k/v**(k+1),360)*180/Math.PI;
   return `<g id="pc-${id}" fill="${color}">
   <path d="${line(k)}" stroke="${color}" stroke-width="${i%2?4:6}" fill="none" ${i%2?'stroke-dasharray="13 9"':''}/>
   ${i%2?'':`<path d="M-17 0L16 -11L10 0L16 11Z" transform="translate(${x(v)} ${y(v,k)}) rotate(${angle})"/>`}
   <circle cx="632" cy="${at}" r="7"/>
   <text x="651" y="${at+11}" font-size="36" font-style="italic">${id}</text>
   ${i%2?`<text x="699" y="${at+10}" font-size="30">${i===1?'等温':'绝热'}</text>`:''}</g>`;
 }).join('');
 const jump=i=>deck.slide(deck.getIndices(root).h,0,i-1);
 const mode=()=>Number(root.dataset.mode);
 const foot=el('foot').children,original=[foot[0].textContent,foot[2].innerHTML];
 function reset(n){
   answers.forEach(b=>b.setAttribute('aria-pressed','false'));
   if(n===0||n===2)foot[n].innerHTML=original[n/2];
 }
 answers.forEach(b=>b.onclick=()=>{
   b.blur();b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));
   foot[mode()].innerHTML=original[mode()/2];
 });
 check.onclick=()=>{
   check.blur();
   const n=mode(),correct=answers.every((b,i)=>(b.getAttribute('aria-pressed')==='true')===(i<=n/2));
   if(correct)jump(n+1);
   else foot[n].textContent=n?'再试一次。升温时，外界做的功会不会比内能增加量更大？':'再试一次。先找出比等温线上的 T 点更热的初态。';
 };
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.mode=n;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   reset(n);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();jump(i)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
