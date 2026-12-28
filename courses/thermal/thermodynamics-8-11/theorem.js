export function bindTheorem(deck){
 const root=document.getElementById('th-8-11-06');
 const el=id=>document.getElementById('ct-'+id);
 const nav=[...el('nav').children],options=[...el('try').children];
 const mark=(arr,n)=>arr.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 function trial(i){
   const qx=40/[.25,1/3,.4][i],net=120-qx;
   mark(options,i);
   el('netarrow').style.display=net?'':'none';
   el('netarrow').setAttribute('transform',net<0?'translate(0 520) scale(1 -1)':'translate(0 0)');
   el('netarrow').setAttribute('fill',net<0?'#086a81':'#b87a19');
   el('direction').textContent=['热源 → 冷源','无净传热','冷源 → 热源'][i];
   el('amount').textContent=Math.abs(net)+' J';
   el('balance').textContent='热源净得　120 − '+qx+' = '+(net<0?'−':'')+Math.abs(net)+' J';
   el('feedback').textContent=[
    '热量从热源流向冷源，符合第二定律。这台热机的效率低于卡诺效率。',
    '两个热源都复原了。若能这样抵消全部影响，X 本身就是可逆的。',
    '没有其他变化，热量却从冷源传向热源。这违反了克劳修斯表述，40% 的假设不成立。'
   ][i];
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;mark(nav,n);trial(2);
   const general=n===3;
   const values=general?['高温热源　T₁','低温热源　T₂','X','X','R','R','A']:
    ['高温热源　450 K','低温热源　300 K','100 J','60 J','120 J','80 J','40 J'];
   ['hot','cold','xh','xc','rh','rc','work'].forEach((k,i)=>{
     const label=el(k);
     label.textContent=values[i];
     if(general&&i>=2&&i<=5){
       label.textContent='Q';
       const sub=document.createElementNS('http://www.w3.org/2000/svg','tspan');
       sub.setAttribute('font-size','27');sub.setAttribute('dy','8');
       sub.textContent=values[i];label.append(sub);
       if(k.endsWith('c')){
         const term=sub.cloneNode(false);
         term.setAttribute('dy','-8');term.setAttribute('font-size','38');
         term.textContent=' − A';label.append(term);
       }
     }
   });
 }
 options.forEach((b,i)=>b.onclick=()=>{b.blur();trial(i)});
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
