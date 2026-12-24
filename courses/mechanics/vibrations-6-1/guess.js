const tau=2*Math.PI;
export const angle=i=>(i?1:-2)*Math.PI/3;
export const displacement=(i,t,sign=1)=>Math.cos(tau*t+sign*angle(i));
const Y=x=>172-112*x;
function curve(i,sign=1){
  return Array.from({length:401},(_,j)=>(j?'L':'M')+(102+540*j/400)+' '+Y(displacement(i,j/300,sign))).join('');
}
export function mountGuess(deck){
  const s=document.getElementById('mv-6-1-12'),slider=s.querySelector('#gs-time'),play=s.querySelector('#gs-play');
  const charts=[...s.querySelectorAll('.gs-case')].map((box,i)=>{
    const q=name=>box.querySelector('.gs-'+name);
    const path=(name,d)=>q(name).setAttribute('d',d);
    path('curve',curve(i));path('tint',curve(i)+'V172H102Z');
    const y=Y(displacement(i,0)),m=112*tau*Math.sin(angle(i))/405;
    path('tangent','M90 '+(y-12*m)+'L192 '+(y+90*m));
    const buttons=[...box.querySelectorAll('button')];
    function select(choice){
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===choice)));
      path('trial',choice<0?'':curve(i,choice===i?1:-1));
    }
    buttons.forEach((b,j)=>b.onclick=()=>select(b.getAttribute('aria-pressed')==='true'?-1:j));
    return {select,seek(t){
      q('scan').setAttribute('transform','translate('+(102+405*t)+' 0)');
      q('scan').querySelector('circle').setAttribute('cy',Y(displacement(i,t)));
    }};
  });
  let frame=0,t=0;
  function draw(v){t=v;slider.value=v*100;charts.forEach(c=>c.seek(v))}
  function pause(){cancelAnimationFrame(frame);frame=0;play.textContent=t===1?'重新检验':'同步检验'}
  function sync(){
    pause();if(deck.getCurrentSlide()!==s)return;
    s.dataset.beat=s.querySelectorAll('.fragment.visible').length;
    charts.forEach(c=>c.select(-1));draw(0);pause();
  }
  slider.oninput=()=>{draw(+slider.value/100);pause()};
  play.onclick=()=>{
    if(frame){pause();return}
    if(t===1)draw(0);
    const start=performance.now()-7000*t;
    function tick(now){
      draw(Math.min(1,Math.max(0,(now-start)/7000)));
      if(t===1)pause();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停检验';frame=requestAnimationFrame(tick);
  };
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
