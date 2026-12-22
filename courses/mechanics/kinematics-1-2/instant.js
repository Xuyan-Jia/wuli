export function initInstant(deck){
  const slide=document.getElementById('mk-1-2-05');
  const get=id=>slide.querySelector('#i-'+id);
  const slider=slide.querySelector('input');
  // Position at time u relative to P. One metre spans 235 canvas pixels.
  const point=u=>[875+705*u,555-235*u*(4-5*u)];
  const start=-.14,end=.92;
  const half=(end-start)/2;
  get('path').setAttribute('d','M'+point(start)+'Q'+[point(start+half)[0],point(start)[1]-half*235*(4-10*start)]+' '+point(end));
  for(let i=-1;i<=11;i++){
    if(!i)continue;
    const ball=document.createElementNS('http://www.w3.org/2000/svg','use');
    ball.setAttribute('href','#i-ball');
    ball.setAttribute('transform','translate('+point(i*.08)+') rotate('+(32*i)+')');
    ball.setAttribute('opacity',i<0?.16:.5-.022*i);
    get('echo').append(ball);
  }
  function draw(u,limit=false){
    const [x,y]=point(u);
    const vertical=4-5*u;
    const angle=-Math.atan2(vertical,3)*180/Math.PI;
    const speed=Math.hypot(3,vertical),length=102*speed;
    get('guide').setAttribute('d','M770 '+(555+35*vertical)+'L1510 '+(555-635*vertical/3));
    get("end").setAttribute("r",Math.min(21,7+100*u));
    get("end").setAttribute("fill",u<.05?"#68e8f2":"none");
    get('end').setAttribute('cx',x);
    get('end').setAttribute('cy',y);
    get('q').setAttribute('x',x+28);
    get('q').setAttribute('y',y+66);
    get('arrow').setAttribute('transform','translate(875 555) rotate('+angle+')');
    get('shaft').setAttribute('d','M0 0H'+(length-25));
    get('tip').setAttribute('transform','translate('+length+' 0)');
    get('time').textContent=u.toFixed(2)+' s';
    get('speed').textContent=speed.toFixed(2)+' m/s';
    slider.setAttribute('aria-valuetext',u.toFixed(2)+' 秒');
  }
  let frame;
  function update(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.i-story>div').forEach((el,i)=>el.hidden=i!==step);
    slider.value=step===2?20:80;
    if(step!==2||matchMedia('(prefers-reduced-motion: reduce)').matches){
      draw(step===3?0:slider.value/100,step===3);
      return;
    }
    const begin=performance.now();
    function tick(now){
      const t=Math.min(1,Math.max(0,(now-begin)/1300));
      slider.value=Math.round(50+30*Math.cos(Math.PI*t));
      draw(slider.value/100);
      if(t<1)frame=requestAnimationFrame(tick);
    }
    tick(begin);
  }
  slider.oninput=()=>{cancelAnimationFrame(frame);draw(slider.value/100);};
  slider.onpointerup=()=>slider.blur();
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
