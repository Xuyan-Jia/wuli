export function initConcave(deck){
  const slide=document.getElementById('mk-1-2-08');
  const get=id=>slide.querySelector('#cc-'+id);
  const buttons=slide.querySelectorAll('[data-trend]');
  let frame;
  function compare(sign){
    const i=sign+1;
    buttons.forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.trend)===sign)));
    get('heading').textContent=['减速时，加速度斜向左上。','速率不变，加速度竖直向上。','加速时，加速度斜向右上。'][i];
    get('reason').textContent=['向左的分量使速率减小。','此时加速度没有水平分量。','向右的分量使速率增大。'][i];
    const dx=205*sign,len=Math.hypot(dx,205);
    get('proj').setAttribute('d','M1160 570V365h'+dx+'V570');
    get('arrow').setAttribute('transform','translate(1160 570) rotate('+(45*sign-90)+')');
    get('line').setAttribute('d','M0 0H'+(len-24));
    get('tip').setAttribute('transform','translate('+len+' 0)');
    get('a').setAttribute('x',1145+dx);
    get('a').setAttribute('y',333);
  }
  function shift(t){
    get('next').setAttribute('transform','translate('+(1260-100*t)+' '+(545+25*t)+') rotate(-26.565051)');
    get('change').style.opacity=t===1?'1':'0';
  }
  function update(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    for(const selector of ['.cc-story>div','.cc-foot>span']){
      slide.querySelectorAll(selector).forEach((el,i)=>el.hidden=i!==step);
    }
    compare(-1);
    if(step!==2||matchMedia('(prefers-reduced-motion: reduce)').matches){shift(step===2?1:0);return;}
    const start=performance.now();
    function tick(now){
      const t=Math.min(1,Math.max(0,(now-start)/950));
      shift(t);
      if(t<1)frame=requestAnimationFrame(tick);
    }
    tick(start);
  }
  buttons.forEach(el=>el.onclick=e=>{compare(Number(el.dataset.trend));if(e.detail)el.blur();});
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
