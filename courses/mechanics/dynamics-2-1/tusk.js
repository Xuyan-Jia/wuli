export function bindTusk(deck){
  const slide=document.getElementById('dyn-2-1-13');
  const lab=slide.querySelector('.tusk-lab');
  const el=id=>document.getElementById('tusk-'+id);
  const slider=el('slider');
  const options=lab.querySelectorAll('button');
  function vote(index){
    options.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    el('reply').value=['试着用水平分量解释你的选择。','绳越平，向右的分量越小吗？','大小不变，方向改变，分量会怎样？'][index]??'先预测，再画受力图。';
  }
  options.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();vote(i);});
  function place(id,x,y){
    el(id).style.left=x+'px';
    el(id).style.top=y+'px';
  }
  // Coordinates in the 760 × 900 force diagram, 2.5 pixels per newton.
  function arrow(id,force,degrees){
    const stem=force*2.5-26;
    el(id).setAttribute('d','M0 -5H'+stem+'V-14l26 14 -26 14V5H0Z');
    el(id).setAttribute('transform','translate(352 440) rotate('+degrees+')');
  }
  function draw(){
    const angle=slider.valueAsNumber,t=angle*Math.PI/180;
    const x=100*Math.cos(t),y=100*Math.sin(t),n=120-y;
    arrow('one',100,-angle);
    arrow('two',x,180);
    arrow('n',n,-90);
    arrow('g',120,90);
    const px=352+2.5*x,py=440-2.5*y;
    el('guide').setAttribute('d','M352 440H'+px+'V'+py+'H352');
    el('arc').setAttribute('d','M432 440A80 80 0 0 0 '+(352+80*Math.cos(t))+' '+(440-80*Math.sin(t)));
    const radius=Math.min(194, (2.5*x-26)/Math.cos(t/2));
    el('angle').style.fontSize=angle<23?'35px':'43px';
    place('angle',352+radius*Math.cos(t/2)-10,440-radius*Math.sin(t/2)-(angle<23?18:22));
    place('f1',px+12,py-49);
    place('f2',352-2.5*x-45,455);
    place('normal',289,440-2.5*n-35);
    el('deg').value=angle+'°';
    el('data').value='F₂ = '+x.toFixed(1)+' N';
    slider.setAttribute('aria-valuetext',angle+' 度');
    lab.querySelector('svg').setAttribute('aria-label','夹角 '+angle+' 度，斜拉力 100 牛，向左拉力 '+x.toFixed(1)+' 牛，木箱重 120 牛，支持力 '+n.toFixed(1)+' 牛');
  }
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(!step)vote(-1);
    slider.value=step===1?60:30;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
