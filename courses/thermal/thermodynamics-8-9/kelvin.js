export function bindKelvin(deck){
 const root=document.getElementById('th-8-9-02'),el=id=>root.querySelector('#kv-'+id);
 const nav=[...el('nav').children],pick=[...el('pick').children],toggle=[...el('switch').children];
 function select(list,n){list.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))}
 function vote(n){
   select(pick,n);
   el('hint').textContent=['吸热与做功相等，能量并未凭空产生。','对。能量守恒，但第二定律排除了这种循环。','能量守恒只是必要条件。再看热源数。'][n]||'';
 }
 const dots=Array.from({length:60},(_,i)=>{
   const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
   dot.setAttribute('r',5);dot.setAttribute('cy',143+Math.floor(i/10)*37+9*Math.cos(i*19));
   el('dots').append(dot);return dot;
 });
 function piston(n){
   select(toggle,n);
   const width=221*(1+n);
   el('gas').setAttribute('width',width);
   el('piston').setAttribute('transform','translate('+(99+width)+' 0)');
   dots.forEach((dot,i)=>dot.setAttribute('cx',99+width*(i%10+.5+.15*Math.sin(i*31))/10));
   el('heat').style.display=n?'':'none';
   el('volume').textContent=n?'膨胀后　体积 2V₁':'初态　体积 V₁';
   el('explain').textContent=n?'气体吸热做功，体积加倍。它还没有完成一个循环。':'记住活塞的位置，再看膨胀后的体积。';
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;select(nav,n);vote(-1);piston(1);
   el('work').textContent=n?'做功 100 J':'做功 40 J';
 }
 pick.forEach((b,i)=>b.onclick=()=>{b.blur();vote(i)});
 toggle.forEach((b,i)=>b.onclick=()=>{b.blur();piston(i)});
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const ev of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(ev,sync);
 sync();
}
