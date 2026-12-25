export function bindSlopes(deck){
 const root=document.getElementById('th-8-7-03'),el=id=>root.querySelector('#sl-'+id);
 const nav=[...el('nav').children],choices=[...el('choices').children];
 const x=v=>270+42*(v-10),y=p=>435-1.8*p,p=(v,g)=>100*(10/v)**g;
 const set=(id,attrs)=>Object.entries(attrs).forEach(([k,v])=>el(id).setAttribute(k,v));
 let vote=null;
 for(const [id,g] of [['iso',1],['adi',1.4]]){
   set(id,{d:Array.from({length:401},(_,i)=>{
     const v=6.2+15.6*i/400;
     return (i?'L':'M')+x(v)+' '+y(p(v,g));
   }).join('')});
 }
 function show(v){
   const t=p(v,1),s=p(v,1.4),a=x(v),slope=root.dataset.mode==='2';
   set('guide',{d:'M'+a+' 174V435'});
   set('gap',{d:'M'+a+' '+y(t)+'V'+y(s)});
   set('hot',{cx:a,cy:y(t)});set('cold',{x:a-8.5,y:y(s)-8.5});
   el('t').textContent=slope?'−10 kPa/L':t.toFixed(1)+' kPa';
   el('s').textContent=slope?'−14 kPa/L':s.toFixed(1)+' kPa';
   el('result').textContent='绝热末压'+(s>t?'高':'低')+'约 '+Math.abs(s-t).toFixed(1)+' kPa。';
   el('why').textContent=s>t?'压缩时，外界对气体做功。绝热压缩时温度升高，压强升得更多。':'膨胀时，气体对外做功。绝热膨胀时温度降低，压强降得更多。';
   choices.forEach(b=>b.setAttribute('aria-pressed',String(parseFloat(b.textContent)===v)));
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.mode=n;
   if(!n)vote=null;
   el('status').textContent=n===1&&vote?'你的预测：'+vote+'　·　绝热末压更低':'';
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   show(n===3?7.5:20);
 }
 function go(b,i){b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()}
 nav.forEach((b,i)=>b.onclick=()=>go(b,i));
 for(const b of el('vote').children)b.onclick=()=>{vote=b.textContent;go(b,1)};
 for(const b of choices)b.onclick=()=>{b.blur();show(parseFloat(b.textContent))};
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
