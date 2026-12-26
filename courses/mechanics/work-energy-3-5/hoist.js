// Downward from the loaded equilibrium. Stop at the first turning point.
export function descent(speed,progress,m=1000,k=100000,g=10){
  const omega=Math.sqrt(k/m);
  const phase=progress*Math.PI/2;
  const h=speed/omega;
  const y=h*Math.sin(phase);
  return {h,y,v:speed*Math.cos(phase),tension:m*g+k*y};
}

export function mountHoist(deck){
  const page=document.getElementById('we-3-5-05');
  const el=id=>page.querySelector('#hoist-'+id);
  const time=el('time'),speed=el('speed');
  let stage=-1;
  function draw(){
    const initial=stage===4?speed.valueAsNumber/10:1;
    const progress=stage===0?0:stage===1?time.valueAsNumber/100:1;
    const {h,y,v,tension}=descent(initial,progress);
    const end=398+1100*h,position=398+1100*y;
    el('box').setAttribute('transform','translate(0 '+position+')');
    for(const id of ['wire','braid'])el(id).setAttribute('d','M430 147V'+position);
    el('low').setAttribute('transform','translate(0 '+end+')');
    el('height').setAttribute('d','M688 398V'+end+'m-15 0h30');
    el('h').setAttribute('y',(end+398)/2+14);
    el('value').textContent=initial.toFixed(1)+' m/s';
    speed.setAttribute('aria-valuetext',speed.valueAsNumber/10+' 米每秒');
    time.setAttribute('aria-valuetext',time.value+'%');
    el('caption').textContent=[
      '制动瞬间　·　重物仍在下降',
      '速率为初速的 '+Math.round(100*v)+'%　·　已下降全程的 '+Math.round(100*y/h)+'%',
      '最低点　·　总伸长为 x₀ + h',
      '从平衡位置量起　·　附加伸长 h',
      '附加伸长 '+Math.round(100*h)+' cm　　最大拉力 '+Math.round(tension/1000)+' kN'
    ][stage];
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===stage)return;
    page.dataset.hoist=stage=n;
    if(n===0){time.value=0;speed.value=10}
    draw();
  }
  time.oninput=speed.oninput=draw;
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
