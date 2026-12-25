import {energyAt} from './energy.js';

// t is elapsed time in periods. Both plots share the same abscissa.
export function samples(t){
  const {x,p,k}=energyAt(t);
  return [100+800*t,136-90*x,478-180*p,478-180*k];
}

export function mountTwice(deck){
  const slide=document.getElementById('mv-6-1-16');
  const el=id=>slide.querySelector('#tw-'+id);
  const slider=el('time'),play=el('play'),votes=slide.querySelectorAll('.tw-vote button');
  const points=Array.from({length:801},(_,i)=>samples(i/800));
  ['x','p','k'].forEach((name,index)=>{
    const path=points.map((a,i)=>(i?'L':'M')+a[0]+' '+a[index+1].toFixed(3)).join('');
    el(name).setAttribute('d',path);
    if(index)el(index===1?'warm':'cool').setAttribute('d',path+'V478H100Z');
  });
  let step=0,frame=0;
  function mark(id,t){
    const [x,...ys]=samples(t);
    const g=el(id);
    g.setAttribute('transform','translate('+x+' 0)');
    g.children[1].setAttribute('r',step>=2&&Math.abs(ys[1]-ys[2])<15?19:14);
    ys.forEach((y,i)=>g.children[i].setAttribute('cy',y));
    return x;
  }
  function draw(n){
    slider.value=n;
    const t=+slider.value/1200,x=mark('a',t);
    if(step===3){
      mark('b',t+.5);
      el('pair').setAttribute('transform','translate('+x+' 0)');
    }else el('line').setAttribute('d','M'+x+' 46V'+(step?478:226));
    el('read').textContent='t / T = '+t.toFixed(3);
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;play.textContent='播放';
  }
  play.onclick=()=>{
    if(frame)return pause();
    if(slider.value===slider.max)draw(0);
    const start=performance.now()-slider.value/0.15;
    function tick(now){
      draw(Math.max(0,Math.min(+slider.max,Math.round((now-start)*.15))));
      if(slider.value===slider.max)pause();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{pause();draw(slider.value)};
  el('reset').onclick=()=>{pause();draw(0)};
  function vote(n){
    votes.forEach((button,i)=>button.setAttribute('aria-pressed',String(n===i)));
    el('hint').textContent=['到左端时，弹簧又被压缩了。','对。经过平衡位置时，弹簧恢复原长。','两端势能相同，途中也相同吗？'][n]||'先预测，再用能量曲线验证。';
  }
  votes.forEach((b,i)=>b.onclick=()=>vote(i));
  function sync(){
    pause();if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=step;slider.max=step===3?600:1200;
    slider.setAttribute('aria-label',step===3?'左游标时刻，范围为前半周期':'一周期内的时刻');
    el('grid').setAttribute('d',[300,500,700,900].map(x=>'M'+x+' 46V'+(step?478:226)).join(''));
    vote(-1);draw([0,600,300,100][step]);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
