export function bindMotionArchive(deck) {
 const slide=document.getElementById('mk-1-1-02');if(!slide)return;
 const frame=slide.querySelector('#motion-current'),number=slide.querySelector('#motion-number'),seek=slide.querySelector('#motion-seek'),play=slide.querySelector('#motion-play');
 let index=4,timer=null;
 function render(i){index=(i+11)%11;frame.style.backgroundPosition=(index*10)+'% 0';frame.setAttribute('aria-label','历史运动摄影，当前第'+(index+1)+'帧');number.textContent=String(index+1).padStart(2,'0')+' / 11';seek.value=String(index);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='▶ 播放';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}timer=setInterval(()=>render(index+1),140);play.textContent='Ⅱ 暂停';play.setAttribute('aria-pressed','true');});
 slide.querySelector('#motion-prev').addEventListener('click',()=>{stop();render(index-1)});
 slide.querySelector('#motion-next').addEventListener('click',()=>{stop();render(index+1)});
 seek.addEventListener('input',()=>{stop();render(Number(seek.value))});
 for(const el of slide.querySelectorAll('.play-controls button,.play-controls input'))el.addEventListener('keydown',e=>e.stopPropagation());
 deck.on('slidechanged',e=>{if(e.currentSlide!==slide)stop()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});stop();render(index);
}
