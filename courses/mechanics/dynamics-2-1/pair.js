export function bindPair(deck) {
  const slide=document.getElementById('dyn-2-1-07');
  const lab=slide.querySelector('.pair-lab');
  const el=name=>slide.querySelector('#pair-'+name);
  const clock=el('clock'), play=el('play');
  const choices=[...slide.querySelectorAll('.pair-prompt button')];
  const arrows=el('vectors').querySelectorAll('path');
  const labels=el('vectors').querySelectorAll('text');
  // mA=1, mB=2 kg, k=24 N/m. Relative speed 3 m/s, omega=6 rad/s.
  // u=t/T, T=pi/6 s. COM is stationary. 300 logical px/m.
  const wave=u=>u===1?0:Math.sin(Math.PI*u);
  const curve=Array.from({length:101},(_,i)=>(i?'L':'M')+(5.6*i)+' '+(-142*wave(i/100))).join('');
  for(const name of ['plus','minus'])el(name).setAttribute('d',curve);
  function draw(){
    const u=clock.valueAsNumber/100, s=wave(u);
    const predict=lab.dataset.step==='0';
    const centers=[520+100*s,1080-50*s];
    const start=centers[0]+150, end=centers[1]-150;
    let spring='M'+start+' 335h12';
    for(let i=0;i<12;i++)spring+='L'+(start+12+(end-start-24)*(i+.5)/12)+' '+(i%2?354:316);
    el('spring').setAttribute('d',spring+'L'+(end-12)+' 335H'+end);
    centers.forEach((x,i)=>{
      el(i?'right':'left').setAttribute('transform','translate('+x+' 393)');
      const dir=(i?1:-1)*(predict?-1:1);
      const len=predict?(i?102:204):245*s;
      const head=Math.min(30,len*.45);
      arrows[i].setAttribute('transform','translate('+x+' 233) scale('+dir+' 1)');
      arrows[i].setAttribute('d',len?'M0 -5H'+(len-head)+'v-9L'+len+' 0l-'+head+' 14v-9H0Z':'');
      labels[i].setAttribute('x',predict?x+dir*128:(i?1380:220));
      labels[i].setAttribute('y',predict?211:346);
      labels[i].textContent=predict?(i?'1 m/s':'2 m/s'):(i?'乙':'甲')+'受力  '+(s?(i?'+':'−'):'')+(12*s).toFixed(1)+' N';
    });
    el('line').setAttribute('transform','translate('+560*u+' 0)');
    for(const [name,sign] of [['hot',-1],['cold',1]]){
      el(name).setAttribute('cx',560*u);
      el(name).setAttribute('cy',sign*142*s);
    }
    el('time').value=u.toFixed(2)+' T';
    clock.setAttribute('aria-valuetext',clock.value+'%');
  }
  let frame=0;
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent=clock.valueAsNumber===100?'重放':'慢放';
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame)return stop();
    const from=clock.valueAsNumber===100?0:clock.valueAsNumber;
    const start=performance.now();
    play.textContent='暂停';
    function tick(now){
      clock.value=Math.min(100,from+Math.max(0,now-start)/50);
      draw();
      if(clock.valueAsNumber<100)frame=requestAnimationFrame(tick);
      else stop();
    }
    tick(start);
  };
  clock.oninput=()=>{stop();draw();};
  el('reset').onclick=e=>{if(e.detail)e.target.blur();clock.value=0;stop();draw();};
  function choose(index){
    choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    el('response').value=index<0?'先作预测，再比较同一时刻的两个力。':
      index===2?'如果一样大，质量不同又会影响什么？':'你依据的是质量还是速度？用下一步的曲线检验。';
  }
  choices.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();choose(i);});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(!step)choose(-1);
    clock.value=step?50:0;
    stop();draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
