import {sound,envelope} from './beats.js';
export function tuning(hz){
  const diff=hz-440;
  return {rate:Math.abs(diff),level:t=>envelope(t,diff)/2,sample:t=>sound(t,diff)};
}
export function mountTuner(deck){
  const slide=document.getElementById('mv-6-2-06');
  const el=id=>slide.querySelector('#tn-'+id);
  const clock=el('clock'),go=el('go'),choices=slide.querySelectorAll('[data-hz]');
  let ctx,source,raf=0,token=0,hz,model;
  function seek(ms){
    clock.value=ms;el('time').value=(ms/1000).toFixed(3)+' s';
    el('cursor').setAttribute('cx',25+.8*ms);
    el('cursor').setAttribute('cy',158-100*model.level(ms/1000));
  }
  function stop(){
    token++;cancelAnimationFrame(raf);
    if(source){source.stop();source.disconnect();source=null}
    go.textContent=+clock.value===1000?'重听':+clock.value?'续听':'试听';
  }
  function tune(value){
    hz=value;model=tuning(hz);seek(0);stop();
    const count=1440; // Includes every zero for integer beat rates 1 through 6.
    const d=Array.from({length:count+1},(_,i)=>(i?'L':'M')+(25+800*i/count).toFixed(3)+' '+(158-100*model.level(i/count)).toFixed(3)).join('');
    el('line').setAttribute('d',d);el('fill').setAttribute('d',d+'V158H25Z');
    choices.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.hz===hz)));
    el('f').value=hz+' Hz';
    el('down').disabled=hz===434;el('up').disabled=hz===446;
    el('feedback').textContent=model.rate===0?'两音同频，拍消失了。':'拍频 '+model.rate+' Hz　'+(hz<440?'已经偏低，试着拧紧。':'弦音偏高，试着放松。');
  }
  async function listen(){
    if(source)return stop();
    const id=++token;
    try{
      ctx??=new AudioContext();await ctx.resume();
      if(id!==token)return;
      if(+clock.value===1000)seek(0);
      const offset=+clock.value/1000,rate=ctx.sampleRate;
      const buffer=ctx.createBuffer(1,Math.round((1-offset)*rate),rate);
      const samples=buffer.getChannelData(0);
      for(let i=0;i<samples.length;i++){
        samples[i]=model.sample(offset+i/rate)*Math.min(1,i/(.008*rate),(samples.length-1-i)/(.008*rate));
      }
      source=ctx.createBufferSource();source.buffer=buffer;source.connect(ctx.destination);
      const start=ctx.currentTime;
      source.onended=()=>{if(id===token){seek(1000);stop()}};
      source.start(start);go.textContent='暂停';
      function tick(){
        if(id!==token)return;
        seek(Math.min(1000,Math.round(1000*(ctx.currentTime-start+offset))));
        raf=requestAnimationFrame(tick);
      }
      tick();
    }catch{stop();go.textContent='重试';el('time').value='无音频'}
  }
  go.onclick=listen;
  clock.oninput=()=>{seek(+clock.value);stop()};
  el('rewind').onclick=()=>{seek(0);stop()};
  for(const b of choices)b.onclick=()=>{tune(+b.dataset.hz);listen()};
  el('down').onclick=()=>{tune(hz-1);listen()};
  el('up').onclick=()=>{tune(hz+1);listen()};
  el('home').onclick=()=>tune(444);
  function sync(){
    stop();if(deck.getCurrentSlide()!==slide)return;
    const beat=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=beat;tune(444);
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
