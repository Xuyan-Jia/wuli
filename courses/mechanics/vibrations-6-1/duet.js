// q counts π/4 steps. t is measured in periods.
export function pair(q,t){
  const a=2*Math.PI*t;
  return [Math.cos(a),.7*Math.cos(a+q*Math.PI/4)];
}
export const peak=q=>1-q/8;
export function mountDuet(deck){
  const s=document.getElementById('mv-6-1-07'),el=id=>s.querySelector('#du-'+id);
  const slider=el('shift'),fractions=['0','π/4','π/2','3π/4','π'];
  function draw(q){
    const n=Math.abs(q),x=60+520*peak(q),early=q>0;
    slider.value=q;
    el('read').value='Δφ = '+(q<0?'−':'')+fractions[n];
    const paths=['',''];
    for(let j=0;j<=422;j++){
      const t=1.625*j/422;
      pair(q,t).forEach((v,i)=>paths[i]+=(j?'L':'M')+(60+520*t)+' '+(250-160*v));
    }
    el('one').setAttribute('d',paths[0]);
    el('two').setAttribute('d',paths[1]);
    el('dot').setAttribute('cx',x);
    el('gap').setAttribute('d',n?'M580 74V46H'+x+'V122':'M580 104V124');
    el('distance').setAttribute('x',(x+580)/2);
    el('distance').textContent=['','T/8','T/4','3T/8','T/2'][n];
    s.dataset.result=s.dataset.beat==='0'?0:q===2?1:!n?2:n===4?3:4;
    el('title').textContent='振动 2 '+(early?'超前':'落后');
    el('text').textContent='橙色波峰'+(early?'提前':'推迟')+'了 '+el('distance').textContent+'。';
  }
  function sync(){
    if(deck.getCurrentSlide()!==s)return;
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;draw([2,2,0,4][beat]);
  }
  slider.oninput=()=>draw(+slider.value);
  el('reset').onclick=sync;
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
