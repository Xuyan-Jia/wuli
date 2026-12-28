export function bindDuet(deck){
  const page=document.getElementById('mw-7-7-04');
  const rows=[...page.querySelectorAll('.tracks77 button')];
  const sliders=[...page.querySelectorAll('input')];
  const result=page.querySelector('.duet77 output');
  let audio,voice,frequencies;
  function trace(row,hz){
    const c=row.querySelector('canvas').getContext('2d');
    const color=getComputedStyle(row).color;
    c.setTransform(2,0,0,2,0,0);
    c.clearRect(0,0,920,120);
    c.fillStyle='#fff7df40';
    c.fillRect(10,60,900,1);
    for(let i=0;i<=4;i++)c.fillRect(10+225*i,4,1,112);
    // Equal time windows. A fan of fine strokes surrounds the central cosine.
    c.strokeStyle=color;
    for(let j=-12;j<=12;j++){
      c.globalAlpha=j===0?1:.24;
      c.lineWidth=j===0?3.5:1;
      c.beginPath();
      for(let x=0;x<=900;x++){
        const phase=2*Math.PI*x/900*4*hz/600;
        c.lineTo(10+x,60-43*Math.cos(phase)-j*1.32*Math.sin(phase));
      }
      c.stroke();
    }
    c.globalAlpha=1;
    row.querySelector('output').value=(Number.isInteger(hz)?'':'≈ ')+Math.round(hz)+' Hz';
  }
  function silence(){
    if(voice){voice.stop();voice=null}
    rows.forEach(row=>row.classList.remove('playing'));
  }
  function draw(){
    silence();
    const [s,r]=sliders.map(el=>{
      const v=Number(el.value);
      el.nextElementSibling.value=(v<0?'−':v>0?'+':'')+(Math.abs(v)/100).toFixed(2)+' u';
      return v;
    });
    frequencies=[600,60000/(100-s),600*(100+r)/(100-s)];
    rows.forEach((row,i)=>trace(row,frequencies[i]));
    result.value=s+r===0?'音调相同':s+r>0?'音调升高':'音调降低';
  }
  rows.forEach((row,i)=>row.onclick=()=>{
    row.blur();
    const active=row.classList.contains('playing');
    silence();if(active)return;
    audio??=new AudioContext();
    audio.resume();
    const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
    osc.frequency.value=frequencies[i];
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.07,t+.03);
    gain.gain.setValueAtTime(.07,t+.95);
    gain.gain.linearRampToValueAtTime(0,t+1);
    osc.connect(gain).connect(audio.destination);
    voice=osc;row.classList.add('playing');
    osc.onended=()=>{if(voice===osc){voice=null;row.classList.remove('playing')}};
    osc.start();osc.stop(t+1);
  });
  function sync(){
    silence();if(deck.getCurrentSlide()!==page)return;
    const i=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=i;
    sliders.forEach((el,k)=>{el.disabled=i!==3;el.value=i>k?20:0});
    draw();
  }
  sliders.forEach(el=>{el.oninput=draw;el.onpointerup=()=>el.blur()});
  page.querySelector('.mix77 button').onclick=e=>{e.currentTarget.blur();sync()};
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
  sync();
}
