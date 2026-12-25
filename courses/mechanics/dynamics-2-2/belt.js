export function bindBelt(deck){
  const slide=document.getElementById('dyn-2-2-08');
  const lab=slide.querySelector('.bt');
  const el=id=>document.getElementById('bt-'+id);
  const slider=el('time'),play=el('play');
  const groups=Array.from(lab.querySelectorAll('.bt-row'),row=>Array.from(row.querySelectorAll('button')));
  const wheels=Array.from({length:17},()=>{
    const w=document.createElementNS('http://www.w3.org/2000/svg','use');
    w.setAttribute('href','#bt-wheel');
    el('wheels').append(w);
    return w;
  });
  let step=0,initial=1,onBelt=false,frame=0;
  function arrow(id,length){
    const width=Math.min(7,length/7),head=Math.min(26,length*.48);
    el(id).setAttribute('d',length?'M0 -'+width+'H'+(length-head)+'V-'+2.2*width+'L'+length+' 0L'+(length-head)+' '+2.2*width+'V'+width+'H0Z':'');
  }
  function select(i,k){
    groups[i].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));
  }
  function draw(){
    // Ground velocities in m/s. For the replay v(0)=1, u=3, a=2 until t=1.
    const t=step===2?slider.valueAsNumber:0;
    const v=initial+2*Math.min(t,1);
    const rel=v-3;
    const shift=80*(t<=1?t+t*t:2+3*(t-1));
    const x=610+shift;
    const distance=240*t;
    el('case').setAttribute('transform','translate('+x+' 0)');
    wheels.forEach((w,i)=>w.setAttribute('transform','translate('+(130+i*83.75)+' 440) rotate('+distance/42*180/Math.PI+')'));
    el('stripes').setAttribute('stroke-dashoffset',-distance);
    el('mark').setAttribute('transform','translate('+(610+distance)+' 0)');
    arrow('belt-arrow',onBelt?0:240);
    el('u').textContent=onBelt?'带面静止':'带速  3 m/s';
    const speed=onBelt?rel:v;
    arrow('v',Math.abs(speed)*80);
    el('v').setAttribute('transform','translate(0 171) scale('+Math.sign(speed)+' 1)');
    el('speed').style.left=(x+30)+'px';
    el('speed').textContent=(onBelt?'相对带面  ':'箱速  ')+Math.abs(+speed.toFixed(2))+' m/s';
    const dir=-Math.sign(rel);
    arrow('force',step&&dir?195:0);
    el('force').setAttribute('transform','translate(0 390) scale('+dir+' 1)');
    el('f').style.left=(x+dir*97)+'px';
    el('f').textContent=!step?'':dir?'滑动摩擦力向'+(dir>0?'右':'左'):'同速匀速，摩擦力为零';
    el('clock').value='时间 '+t.toFixed(2)+' s　'+(t<1?'加速中':'已与带面同速');
    el('result').value=dir?('相对带面向'+(dir>0?'左':'右')+'滑，摩擦力向'+(dir>0?'右':'左')+'。'):'无其他水平力，随带匀速，摩擦力为零。';
    select(1,+onBelt);
    select(3,(initial-1)/2);
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent=slider.valueAsNumber===1.5?'重播':slider.valueAsNumber?'继续':'慢放';
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame){stop();return;}
    const start=performance.now()-(slider.valueAsNumber===1.5?0:slider.valueAsNumber*4000);
    play.textContent='暂停';
    function tick(now){
      slider.value=Math.max(0,(now-start)/4000);
      draw();
      if(slider.valueAsNumber<1.5)frame=requestAnimationFrame(tick);
      else stop();
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();draw();};
  slider.onpointerup=()=>slider.blur();
  function vote(k){
    select(0,k);
    el('feedback').value=['换到带面上看，箱子往哪边滑？','向右。试着用两者的速度差解释。','速度方向相同，大小也相同吗？'][k]??'先判断，再换个参照系看。';
  }
  groups.forEach((g,i)=>g.forEach((button,k)=>{
    if(i===2)return;
    button.onclick=e=>{
      if(e.detail)button.blur();
      if(!i)return vote(k);
      if(i===1)onBelt=!!k;
      if(i===3)initial=1+2*k;
      draw();
    };
  }));
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    initial=step===3?5:1;
    onBelt=step===1;
    slider.value=0;
    stop();
    vote(-1);
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
