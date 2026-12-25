const tau=2*Math.PI;
export const envelope=(t,d)=>2*Math.abs(Math.cos(Math.PI*d*t));
export const sound=(t,d)=>.065*(Math.cos(tau*440*t)+Math.cos(tau*(440+d)*t));
export function mountBeats(deck){
  const s=document.getElementById('mv-6-2-04');
  const el=id=>s.querySelector('#bt-'+id);
  const range=el('range'),go=el('go'),choices=s.querySelectorAll('[data-diff]');
  let diff=2,ctx,source,frame=0,serial=0;
  function seek(ms){
    range.value=ms;
    el('time').value=(ms/1000).toFixed(3)+' s';
    el('pin').setAttribute('transform','translate('+(.66*ms)+' 0)');
    el('dot').setAttribute('cy',-60*envelope(ms/1000,diff));
  }
  function stop(){
    ++serial;cancelAnimationFrame(frame);
    if(source){source.stop();source.disconnect();source=null}
    go.textContent=+range.value===2000?'重听':+range.value?'续听':'试听';
  }
  function setup(d,ms=0,chosen=false){
    stop();diff=d;seek(ms);
    el('tone').value=440+d;
    let up='',down='';
    for(let i=0;i<=1320;i++){
      const h=60*envelope(i/660,d),cmd=i?'L':'M';
      up+=cmd+i+' '+(-h);down+=cmd+i+' '+h;
    }
    el('upper').setAttribute('d',up);el('lower').setAttribute('d',down);
    el('field').setAttribute('d',up+'L1320 0H0Z'+down+'L1320 0H0Z');
    choices.forEach(b=>b.setAttribute('aria-pressed',String(chosen&&+b.dataset.diff===d)));
    el('feedback').value=chosen?(d===3?'相差 3 Hz，两秒正好六拍。':'两秒只有'+(d===1?'两':'四')+'拍，再试一次。'):'';
    go.textContent=ms?'续听':'试听';
  }
  go.onclick=async()=>{
    if(source)return stop();
    const id=++serial;
    try{
      ctx??=new AudioContext();
      await ctx.resume();
      if(id!==serial)return;
      if(+range.value===2000)seek(0);
      const from=+range.value/1000,rate=ctx.sampleRate;
      const buffer=ctx.createBuffer(1,Math.round(rate*(2-from)),rate);
      const samples=buffer.getChannelData(0);
      for(let i=0;i<samples.length;i++){
        const edge=Math.min(1,i/(rate*.008),(samples.length-1-i)/(rate*.008));
        samples[i]=sound(from+i/rate,diff)*edge;
      }
      source=ctx.createBufferSource();source.buffer=buffer;source.connect(ctx.destination);
      const start=ctx.currentTime;
      source.onended=()=>{if(id===serial){seek(2000);stop()}};
      source.start(start);go.textContent='暂停';
      function tick(){
        if(id!==serial)return;
        seek(Math.min(2000,Math.round((from+ctx.currentTime-start)*1000)));
        frame=requestAnimationFrame(tick);
      }
      tick();
    }catch{stop();go.textContent='重试';el('time').value='无音频'}
  };
  range.oninput=()=>{seek(+range.value);stop()};
  for(const b of choices)b.onclick=()=>setup(+b.dataset.diff,0,true);
  el('reset').onclick=()=>{seek(0);stop()};
  function sync(){
    if(deck.getCurrentSlide()!==s)return stop();
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;setup(2,beat===1?250:0);
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
