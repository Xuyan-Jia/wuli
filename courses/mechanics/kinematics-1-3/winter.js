export function initWinter(deck){
  const slide=document.getElementById('mk-1-3-06');
  const get=id=>slide.querySelector('#wi-'+id);
  const slider=slide.querySelector('input');
  const quiz=slide.querySelectorAll('.wi-tasks button');
  const feedback=slide.querySelector('output');
  const svg=(parent,tag,attrs)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
    get(parent).append(node);
  };
  for(let i=0;i<48;i++){
    if(i>14&&i<44)continue;
    svg('forest','use',{href:'#wi-fir',transform:'translate('+i*34+' '+(776+18*Math.sin(i))+') scale('+(0.18+i*7%9/34)+')',color:i%2?'#487b87':'#6999a2'});
  }
  const point=t=>[950+5*(28+7.2*t-.31*t*t),295-5*(30-9.1*t+.22*t*t)];
  const ax=-.62,ay=.44;
  const mag=Math.hypot(ax,ay);
  get('arc').setAttribute('d','M124 0A124 124 0 0 0 '+[124*ax/mag,-124*ay/mag]);
  get('route').setAttribute('d','M'+Array.from({length:251},(_,i)=>point(i/10)).join('L'));
  for(const t of [5,15,25]){
    svg('samples','use',{href:'#wi-accel',opacity:.4,transform:'translate('+point(t)+')'});
  }
  function draw(){
    const t=slider.valueAsNumber;
    get('point').setAttribute('transform','translate('+point(t)+')');
    get('velocity').setAttribute('d','M0 0L'+[24*(7.2+ax*t),-24*(-9.1+ay*t)]);
    get('time').textContent='t = '+t.toFixed(1)+' s';
    slider.setAttribute('aria-valuetext',t.toFixed(1)+' 秒');
  }
  const show=(id,on)=>get(id).style.display=on?'':'none';
  function update(){
    if(deck.getCurrentSlide()!==slide)return;
    const n=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=n;
    slide.querySelectorAll('.wi-story>div').forEach((el,i)=>el.hidden=i!==n);
    const map=n<=2||n===4;
    show('map',map);
    show('detail',n===3);
    show('parts',n===1||n===2);
    show('accel',n>0);
    show('samples',n===4);
    slide.querySelector('.wi-foot').hidden=!map;
    slide.querySelector('.wi-key span:last-child').hidden=n===0;
    slider.parentNode.hidden=n!==4;
    slide.querySelector('.wi-tasks').hidden=n!==5;
    slide.querySelector('.wi-results').hidden=n!==6;
    if(n<5){
      quiz.forEach(b=>b.setAttribute('aria-pressed','false'));
      feedback.textContent='';
    }
    slider.value=15;
    draw();
  }
  quiz.forEach(button=>button.onclick=()=>{
    button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
    feedback.textContent='';
    button.blur();
  });
  slide.querySelector('.wi-check').onclick=event=>{
    const chosen=Array.from(quiz,b=>b.getAttribute('aria-pressed')==='true');
    feedback.textContent=chosen[1]?'再看第 ② 组，三次项求两次导数呢？':
      chosen.filter(Boolean).length===3?'正确。三个加速度都与时间无关。':'还有遗漏，检查两个分量的最高次数。';
    event.currentTarget.blur();
  };
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,update);
  update();
}
