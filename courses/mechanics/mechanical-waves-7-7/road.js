export function bindRoad(deck){
  const page=document.getElementById('mw-7-7-05');
  const buttons=[...page.querySelectorAll('button')];
  let audio,voice;
  function stop(){
    if(voice)voice.stop();
    voice=null;
    buttons.forEach(b=>b.classList.remove('playing'));
  }
  buttons.forEach((button,i)=>button.onclick=()=>{
    const playing=button.classList.contains('playing');
    button.blur();stop();if(playing)return;
    const [s,r]=page.dataset.step==='3'?[0,60]:[40,20];
    const hz=[400,400*340/(340-s),400*(340+r)/(340-s)][i];
    audio??=new AudioContext();
    audio.resume();
    const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
    osc.frequency.value=hz;
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.07,t+.025);
    gain.gain.setValueAtTime(.07,t+.97);
    gain.gain.linearRampToValueAtTime(0,t+1);
    osc.connect(gain).connect(audio.destination);
    voice=osc;button.classList.add('playing');
    osc.onended=()=>{if(voice===osc){voice=null;button.classList.remove('playing')}};
    osc.start();osc.stop(t+1);
  });
  function sync(){
    stop();
    if(deck.getCurrentSlide()===page)page.dataset.step=page.querySelectorAll('.fragment.visible').length;
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
