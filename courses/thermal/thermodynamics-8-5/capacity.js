export function bindCapacity(deck){
 const root=document.getElementById('th-8-5-02'),el=id=>root.querySelector('#cv-'+id);
 const x=t=>335+3.3*(t-300),c=t=>20+.1*(t-300),delta=t=>(t-300)*(20+c(t))/2;
 const e=t=>151-.039*delta(t),y=t=>438-4*c(t);
 const set=(id,attrs)=>Object.entries(attrs).forEach(([k,v])=>el(id).setAttribute(k,v));
 const path=(id,d)=>set(id,{d});
 for(const [id,f] of [['e',e],['c',y]])path(id,Array.from({length:171},(_,i)=>(i?'L':'M')+x(240+i)+' '+f(240+i)).join(' '));
 function draw(t){
   const mode=+root.dataset.mode,band=mode>=2,X=x(t),Y=e(t);
   const d=band?'M335 438V358L'+X+' '+y(t)+'V438Z':'';
   path('fill',d);path('stripes',d);set('fill',{fill:t<300?'#5364ba':'#c66c2e'});
   path('guide','M'+X+' '+Y+'V222M'+X+' 310V438');
   const tangent=u=>x(u)+' '+(Y-.039*c(t)*(u-t));
   path('slope','M'+tangent(Math.max(245,t-88))+'L'+tangent(Math.min(412,t+88)));
   set('top',{cx:X,cy:Y});set('bottom',{cx:X,cy:y(t)});
   el('caption').textContent=mode===1?'斜率 = '+c(t)+' J/(mol·K)':'摩尔内能';
   el('area').textContent=band?'积分方向　300 K → '+t+' K':'定容摩尔热容';
   el('out').textContent='ΔE = '+String(delta(t)).replace('-','−')+' J';
   el('why').textContent=t<300?'积分上限低于下限，内能减少。':t===300?'初末温度相同，内能不变。':'积分上限高于下限，内能增加。';
   for(const id of ['at','to'])[...el(id).children].forEach(b=>b.setAttribute('aria-pressed',String(parseInt(b.textContent)===t)));
 }
 const nav=[...el('nav').children];
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.mode=n;
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   draw([300,300,400,250][n]);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const id of ['at','to'])for(const b of el(id).children)b.onclick=()=>{b.blur();draw(parseInt(b.textContent))};
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
