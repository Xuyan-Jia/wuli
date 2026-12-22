import {initXian} from './xian.js';
import {initVinyl} from './vinyl.js';
import {initConcave} from './concave.js';
import {initAcceleration} from './accel.js';
import {initBend} from './bend.js';
import {initInstant} from './instant.js';
import {initSwim} from './swim.js';
import {initOrbit} from './orbit.js';
import {createSlides} from '../../../shared/components/slides.js';
import {initDisplacement} from './displacement.js';

async function start(){
  const deck=await createSlides();
  initDisplacement(deck);
  initOrbit(deck);
  initSwim(deck);
  initInstant(deck);
  initBend(deck);
  initAcceleration(deck);
  initConcave(deck);
  initVinyl(deck);
  initXian(deck);
  const slide=document.querySelector('#mk-1-2-01');
  const get=id=>slide.querySelector('#'+id);
  const lap=get('lap'), length=lap.getTotalLength();
  const panels=slide.querySelectorAll('.story>div');
  let meters=0, frame;
  function paint(m){
    meters=m;
    const s=length*m/400;
    const p=lap.getPointAtLength(s);
    lap.style.strokeDasharray=s+' '+(length+1);
    get('runner').setAttribute('cx',p.x);
    get('runner').setAttribute('cy',p.y);
    get('distance').textContent=Math.round(m)+' m';
  }
  function show(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    panels.forEach((el,i)=>el.hidden=i!==step);
    const target=[0,200,200,400][step];
    const from=meters;
    function draw(t){
      const done=t===1;
      paint(from+(target-from)*t);
      get('chord').style.visibility=done&&step===2?'visible':'hidden';
      get('endLabel').style.visibility=done&&(step===1||step===2)?'visible':'hidden';
      get('magnitude').textContent=done?['0 m','?','80 m','0 m'][step]:'…';
      panels[step].style.visibility=done?'visible':'hidden';
    }
    if(target<=from||matchMedia('(prefers-reduced-motion: reduce)').matches){draw(1);return}
    const start=performance.now();
    function tick(now){
      const t=Math.min(1,Math.max(0,(now-start)/1600));
      draw(t);
      if(t<1)frame=requestAnimationFrame(tick);
    }
    tick(start);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,show);
  show();
}
start().catch(error=>{
  const message=document.querySelector('#failure');
  message.hidden=false;
  message.textContent='放映启动失败 · '+error.message;
  console.error(error);
});
