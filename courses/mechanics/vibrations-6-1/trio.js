export function components(deg){
  return [0,90,180].map(offset=>Math.cos((deg+offset)*Math.PI/180));
}
export function mountTrio(deck){
  const s=document.getElementById('mv-6-1-09'),el=id=>s.querySelector('#tri-'+id);
  const clock=el('clock'),run=el('run');
  function svg(parent,tag,attrs){
    const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
    parent.append(n);return n;
  }
  for(let j=0;j<72;j++)svg(el('marks'),'path',{d:'M232 0h'+(j%6?7:16),transform:'rotate('+j*5+')',stroke:j%6?'#7495ab':'#e6d5b7','stroke-width':j%6?2:4});
  const hands=['x','v','a'].map(key=>{
    const g=svg(el('hands'),'g',{class:'tri-'+key,fill:'currentColor'});
    const arrow=svg(g,'path',{d:'M0 -4H191V-14L226 0 191 14V4H0Z'});
    const label=svg(g,'text',{'text-anchor':'middle','font-size':48,'font-style':'italic'});
    label.textContent=key;
    const row=s.querySelector('.tri-copy .tri-'+key);
    return {arrow,label,bar:row.querySelector('i'),value:row.querySelector('output')};
  });
  let angle=0,frame=0;
  function draw(deg){
    angle=deg;clock.value=deg;el('angle').value='θ = '+deg+'°';
    const reply=deg===270?'速度达到正峰值。再前进四分之一周期，哪个量会达到正峰值？':
      deg===0||deg===360?'位移达到正峰值。三个正峰值依次出现，相邻两次相隔四分之一周期。':
      deg===90?'速度达到负峰值，此时位移和加速度都为零。':
      deg===180?'':'观察三个水平投影，向右伸到最远时，对应的量达到正峰值。';
    el('prompt').style.display=reply?'none':'inline';
    el('feedback').textContent=reply;
    el('fan').setAttribute('transform','rotate('+(-deg)+')');
    components(deg).forEach((v,i)=>{
      const {arrow,label,bar,value}=hands[i],a=deg+90*i;
      arrow.setAttribute('transform','rotate('+(-a)+')');
      label.setAttribute('x',278*v);label.setAttribute('y',14-278*Math.sin(a*Math.PI/180));
      bar.style.setProperty('--start',50+50*Math.min(0,v)+'%');
      bar.style.setProperty('--len',50*Math.abs(v)+'%');
      value.value=(Math.abs(v)<.005?'':v<0?'−':'+')+Math.abs(v).toFixed(2);
    });
  }
  function pause(){cancelAnimationFrame(frame);frame=0;run.textContent='播放'}
  function sync(){
    pause();if(deck.getCurrentSlide()!==s)return;
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;draw(beat===3?180:30);
  }
  clock.oninput=()=>{pause();draw(+clock.value)};
  el('quarter').onclick=()=>{pause();draw((angle+90)%360)};
  el('reset').onclick=sync;
  run.onclick=()=>{
    if(frame){pause();return}
    const start=performance.now(),from=angle;
    function tick(now){
      draw((from+Math.round(Math.max(0,now-start)*.045))%360);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);run.textContent='暂停';
  };
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
