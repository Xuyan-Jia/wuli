export function bindReturn(deck){
 const root=document.getElementById('th-8-8-04'),el=id=>root.querySelector('#rt-'+id);
 const nav=[...el('nav').children],pick=[...el('pick').children],verify=[...el('switch').children];
 const curve=Array.from({length:401},(_,i)=>(i?'L':'M')+(198+456*i/400)+' '+(465-.9*8300/(20+i/40))).join('');
 el('curve').setAttribute('d',curve);
 el('return').setAttribute('d',curve+'V465H198Z');
 el('net').setAttribute('d',curve+'V91.5Z');
 const loss=8300*Math.log(1.5),net=4150-loss;
 function choose(buttons,i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
 function guess(i){
   choose(pick,i);
   el('hint').textContent=['对。气体升温又对外做功，需要吸热。','体积不变，压强下降。想想内能怎样变化。','外界做功，内能不变。能量去哪了？'][i]||'选一段，再用第一定律验证。';
 }
 function check(i){
   choose(verify,i);
   el('check').textContent=i?'净吸热量（J）\n10375 − 6225 − '+loss.toFixed(2)+' ≈ '+net.toFixed(2):'净功（J）\n4150 − '+loss.toFixed(2)+' ≈ '+net.toFixed(2);
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;choose(nav,n);guess(-1);check(0);
   el('label').textContent=['','膨胀功','等容过程做功','气体做功','循环净功'][n];
   el('value').textContent=['','+4150 J','0 J','−'+loss.toFixed(2)+' J','+'+net.toFixed(2)+' J'][n];
 }
 pick.forEach((b,i)=>b.onclick=()=>{b.blur();guess(i)});
 verify.forEach((b,i)=>b.onclick=()=>{b.blur();check(i)});
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const ev of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(ev,sync);
 sync();
}
