// Vertical distances share the same SVG scale. Positions refer to the centre.
export const natural=190,release=274,rest=412;
export function state(t,sign=1){
  const amplitude=rest-release,ratio=-Math.cos(2*Math.PI*t);
  return {y:rest+amplitude*ratio,x:sign*amplitude*ratio,ratio:sign*ratio};
}
export function mountVertical(deck){
  const s=document.getElementById('mv-6-1-14'),el=id=>s.querySelector('#vt-'+id);
  const play=el('play'),clock=el('clock'),choices=[...s.querySelectorAll('.vt-vote button')];
  let f=0,frame=0,sign=1;
  function path(id,d){el(id).setAttribute('d',d)}
  function draw(t){
    f=t;clock.value=t*100;
    const {y,ratio}=state(t,sign);
    el('ball').setAttribute('cy',y);
    const pitch=(y-39-31-28)/12;
    let back='M309 39v10L269 53',front='';
    for(let i=0;i<12;i++){
      const top=53+i*pitch;
      back+='M269 '+top+'c0 -8 80 '+(pitch/2-8)+' 80 '+pitch/2;
      front+='M349 '+(top+pitch/2)+'c0 8 -80 '+(pitch/2+8)+' -80 '+pitch/2;
    }
    path('back',back);path('front',front+'l40 4v10');
    const r=Math.abs(ratio)<.005?0:ratio;
    el('read').value='t/T = '+t.toFixed(2)+'   x/A = '+r.toFixed(2).replace('-','−');
  }
  function direction(d){
    sign=d;s.dataset.sign=d;
    el('down').setAttribute('aria-pressed',String(d===1));el('up').setAttribute('aria-pressed',String(d===-1));
    path('dir','M586 412h28M600 '+(412-155*d)+'v'+310*d+'l-8 '+(-17*d)+'m8 '+17*d+'l8 '+(-17*d));
    el('label').setAttribute('y',d===1?600:239);
    draw(f);
  }
  function pause(){cancelAnimationFrame(frame);frame=0;play.textContent=f===1?'重播':f?'继续':'释放'}
  function vote(idx){
    choices.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===idx)));
    const segment=[[458,natural,release],[679,natural,rest],[458,release,rest]][idx];
    if(segment){
      const [x,y,z]=segment;
      path('choice','M'+(x-13)+' '+y+'h26m-13 0V'+z+'m-13 0h26');
    }else path('choice','');
    el('comment').value=['ac 是释放时弹簧的伸长量。','ab 是弹簧的静伸长。','cb 是释放点到平衡位置的距离。'][idx]||'选一段距离，看看它的两个端点。';
  }
  choices.forEach((b,i)=>b.onclick=()=>vote(i));
  function sync(){
    pause();if(deck.getCurrentSlide()!==s)return;
    const step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;vote(-1);f=step===1 ? .25 : 0;direction(1);pause();
  }
  el('up').onclick=()=>direction(-1);el('down').onclick=()=>direction(1);
  clock.oninput=()=>{draw(+clock.value/100);pause()};
  el('reset').onclick=()=>{draw(0);pause()};
  play.onclick=()=>{
    if(frame){pause();return}
    if(f===1)draw(0);
    const origin=performance.now()-8000*f;
    function tick(now){
      draw(Math.min(1,Math.max(0,(now-origin)/8000)));
      if(f===1)pause();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
