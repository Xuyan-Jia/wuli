export function initRail(deck){
  const slide=document.getElementById('mk-1-3-08');
  const get=id=>slide.querySelector('#rl-'+id);
  const slider=slide.querySelector('input');
  const answers=slide.querySelectorAll('.rl-quiz button');
  const jumps=slide.querySelectorAll('.rl-jump button');
  const output=slide.querySelector('output');
  const svg=(parent,tag,attrs,text='')=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    node.textContent=text;
    get(parent).append(node);
  };
  for(let i=0;i<21;i++){
    const u=i*35/766;
    svg('pines','use',{href:'#rl-tree',color:i%2?'#25627a':'#183f56',transform:'translate('+(i*35)+' '+(786-162*u+194*u*u)+') scale('+(.25+(i*7%13)/31)+')'});
  }
  for(let i=0;i<=14;i++){
    const x=i*56;
    svg('ticks','path',{d:'M'+x+' 5v'+(i%2?10:18),stroke:'#ffe6a5','stroke-width':3});
    if(i%2===0)svg('ticks','text',{transform:'translate('+x+' 53) rotate(23.578178)'},i);
  }
  svg('ticks','text',{transform:'translate(848 53) rotate(23.578178)'},'x/m');
  const initial=[0,3,1,3,3,1,4];
  let step;
  let frame;
  function pause(){
    cancelAnimationFrame(frame);
    frame=null;
    get('play').textContent='播放';
  }
  get('play').onclick=()=>{
    get('play').blur();
    if(frame!=null){pause();return}
    const initial=slider.valueAsNumber===4?0:slider.valueAsNumber;
    const start=performance.now()-initial*1000;
    function tick(now){
      const t=Math.min(4,Math.max(0,(now-start)/1000));
      slider.value=t;
      draw();
      if(t===4)pause();
      else frame=requestAnimationFrame(tick);
    }
    get('play').textContent='暂停';
    tick(start+initial*1000);
  };
  function draw(){
    const t=slider.valueAsNumber,v=8-4*t,x=4+8*t-2*t*t;
    get('car').setAttribute('transform','translate('+56*x+' 0)');
    const length=16*Math.abs(v);
    const head=Math.min(length,21);
    const arrow=get('arrow');
    arrow.setAttribute('transform','translate(0 -110) scale('+Math.sign(v)+' 1)');
    arrow.setAttribute('d',v===0||step===0?'':'M0 -5H'+(length-head)+'V-14L'+length+' 0l-'+head+' 14V5H0Z');
    const px=1010+105*t,py=249-17.5*v;
    get('dot').setAttribute('cx',px);
    get('dot').setAttribute('cy',py);
    get('guide').setAttribute('d','M'+px+' 249V'+py);
    const end=Math.min(t,2);
    get('pos').setAttribute('d',step>=3?'M1010 249V109L'+[1010+105*end,109+70*end]+'V249Z':'');
    get('neg').setAttribute('d',step>=3&&t>2?'M1220 249L'+[px,py]+'V249Z':'');
    get('data').textContent='x = '+x.toFixed(2)+' m　v = '+v.toFixed(1).replace('-','−')+' m/s';
    get('time').textContent='t = '+t.toFixed(1)+' s';
    slider.setAttribute('aria-valuetext',t.toFixed(1)+' 秒');
    jumps.forEach((b,i)=>b.setAttribute('aria-pressed',String(t===i+1)));
  }
  answers.forEach((b,i)=>b.onclick=()=>{
    answers.forEach(choice=>choice.setAttribute('aria-pressed',String(choice===b)));
    output.textContent=['① 的速度恒定，加速度为零。','② 的加速度为 6 − 24t，随时间变化。','正确！③ 的加速度恒为 −4 m/s²。','④ 含有时间负幂，二阶导数随时间变。'][i];
    b.blur();
  });
  jumps.forEach((b,i)=>b.onclick=()=>{pause();slider.value=i+1;draw();b.blur()});
  function update(){
    pause();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.rl-story>div').forEach((p,i)=>p.hidden=i!==step);
    slide.querySelector('.rl-meter').hidden=step!==5;
    output.textContent='';
    answers.forEach(b=>b.setAttribute('aria-pressed','false'));
    slider.value=initial[step];
    draw();
  }
  slider.oninput=()=>{pause();draw()};
  slider.onpointerup=()=>slider.blur();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
  update();
}
