export function bindLift(deck) {
  const slide=document.getElementById('dyn-2-1-08');
  const lab=slide.querySelector('.lift-study');
  const el=id=>slide.querySelector('#lift-'+id);
  const slider=el('a');
  const options=[...slide.querySelectorAll('.lift-options button')];
  // The skyline is decorative. Keep the lift and the free-body diagram stationary.
  function shape(type,attrs){
    const node=document.createElementNS('http://www.w3.org/2000/svg',type);
    for(const [name,value] of Object.entries(attrs))node.setAttribute(name,value);
    el('city').append(node);
  }
  const layers=[
    [474,545,499,548,486,526,493,534,450,497,566,505,548],
    [590,437,516,583,621,588,640,575,531,474,555,610],
    [535,703,642,718,643,670,602,685,619,668,578,622]
  ];
  layers.forEach((tops,i)=>tops.forEach((y,j)=>{
    const x=62+j*56-i*18;
    const fill=['#5d6673','#294559','#102d41'][i];
    shape('rect',{x,y,width:59,height:755-y,fill});
    if(j%3===1)shape('path',{d:'M'+(x+9)+' '+y+'v-21h11v-13h17v13h11v21Z',fill});
    if(i>0)shape('rect',{x:x+5,y:y+10,width:46,height:742-y,fill:'url(#lift-lights)',opacity:j%3===0 ? .63 : .26});
  }));
  function choose(index){
    options.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    el('reply').value=['这两个力都作用在球上。再想想。','球向下压桌面，桌面向上托球。'][index]??'选一项，再说出两个力各作用在哪儿。';
  }
  options.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();choose(i);});
  function draw(){
    const a=slider.valueAsNumber;
    const normal=2*(10+a);
    const tip=447-10*normal;
    el('up').setAttribute('d','M370 447V'+(tip+30)+'h-10l15 -30 15 30h-10V447Z');
    el('normal').style.top=(tip-6)+'px';
    el('normal').textContent='支持力  '+normal+' N';
    el('n').value=normal+' N';
    el('value').value='= '+a.toFixed(1)+' m/s²';
    slider.setAttribute('aria-valuetext',a+' 米每二次方秒');
    slide.querySelector('.lift-cabin svg').setAttribute('aria-label',lab.dataset.step==='0'?
      '匀速上升的电梯里，小球静放在桌上':'小球向上受支持力 '+normal+' 牛，向下受重力 20 牛');
  }
  slider.oninput=draw;
  el('reset').onclick=e=>{if(e.detail)e.target.blur();slider.value=0;draw();};
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    slider.value=step===3?2:0;
    if(!step)choose(-1);
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
