export function bindPaths(deck){
 const root=document.getElementById('th-8-4-03');
 const el=id=>root.querySelector('#pa-'+id);
 const nav=[...el('nav').children],choices=[...el('choices').children];
 const Y=p=>445-1.16*p;
 let vote=null;
 function shade(top,bottom,ink){
   const height=Y(bottom)-Y(top);
   for(const r of [el('block'),el('hatch')]){
     r.setAttribute('y',Y(top));r.setAttribute('height',height);
   }
   el('block').setAttribute('fill','url(#pa-'+ink+')');
   el('area').setAttribute('y',Y(top)+height/2+21);
   el('area').textContent=(top-bottom)*2+' J';
 }
 function choose(i){
   const p=150+50*i,y=Y(p);
   shade(p,0,'teal');
   el('trace').setAttribute('d','M310 97V'+y+'H710V329');
   el('direction').setAttribute('y',y);
   el('guide').setAttribute('d','M110 '+y+'H310');
   el('down1').setAttribute('transform','translate(310 '+((97+y)/2+6)+') rotate(90)');
   el('down2').setAttribute('transform','translate(710 '+((329+y)/2+6)+') rotate(90)');
   choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   el('answer').textContent=['还差 100 J，试着升高水平段。','正好！200 kPa × 2 L = 400 J。','多了 100 J，试着降低水平段。'][i];
 }
 function sync(){
   const step=el('steps').querySelectorAll('.visible').length;
   root.dataset.route=String(step);
   if(step===0)vote=null;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
   el('status').textContent=step!==3||vote===null?'':vote===0?'判断正确，路径Ⅰ做功更多':'比较两条水平线下的面积';
   if(step===4)choose(0);
   else shade(step===2?100:300,step===3?100:0,step===2?'teal':'copper');
 }
 function go(b,i){b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()}
 nav.forEach((b,i)=>b.onclick=()=>go(b,i));
 [...el('vote').children].forEach((b,i)=>b.onclick=()=>{vote=i;go(b,1)});
 choices.forEach((b,i)=>b.onclick=()=>{b.blur();choose(i)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
