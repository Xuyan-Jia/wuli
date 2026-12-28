// SI units. A uniform one-metre rod and a point mass captured on impact.
export function infer(a){
  const M=.6,m=.1,g=9.8,l=1,theta=Math.PI/6;
  const J=M*l*l/3+m*a*a,B=M*l/2+m*a;
  const omega=Math.sqrt(2*g*B*(1-Math.cos(theta))/J);
  return {J,B,omega,v:J*omega/(m*a),g,theta};
}
export function swing(a){
  const {g,B,J,omega}=infer(a),dt=.001,path=[0];
  let q=0,w=omega;
  while(w>0&&path.length<3000){
    w-=dt*g*B*Math.sin(q)/(2*J);
    q+=w*dt;
    w-=dt*g*B*Math.sin(q)/(2*J);
    if(q<path[path.length-1])break;
    path.push(q);
  }
  return path;
}
export function bindCatch(deck){
  const page=document.getElementById('rb-5-4-16'),get=k=>page.querySelector('#ct-'+k);
  const play=get('play'),slider=get('a');
  let frame=0,step=0;
  for(let i=0;i<=60;i++){
    const tick=document.createElementNS('http://www.w3.org/2000/svg','path');
    tick.setAttribute('d','M0 476v-'+(i%10===0?32:i%5===0?21:11));
    tick.setAttribute('transform','rotate('+(-i)+')');
    tick.setAttribute('stroke-width',i%5===0?4:2);
    get('ticks').appendChild(tick);
  }
  function pose(angle,x=0){
    get('beam').setAttribute('transform','rotate('+(-angle*180/Math.PI)+')');
    get('pellet').setAttribute('transform','translate('+x+' '+(400*slider.value/100)+')');
  }
  function reset(){
    cancelAnimationFrame(frame);frame=0;
    const a=slider.value/100;
    get('speed').value=infer(a).v.toFixed(2)+' m/s';
    get('pos').value='a = '+a.toFixed(2)+' m';
    play.textContent='重放';
    pose(step<2?0:Math.PI/6,step===0?-211:0);
  }
  slider.oninput=reset;
  slider.addEventListener('keydown',e=>e.stopPropagation());
  play.onclick=()=>{
    if(frame)return reset();
    const a=slider.value/100,path=swing(a),start=performance.now();
    const before=211/(400*infer(a).v);
    play.textContent='归位';
    function tick(now){
      const t=Math.max(0,(now-start)/6000);
      if(t<before)pose(0,-211*(1-t/before));
      else{
        const i=Math.floor(1000*(t-before));
        if(i>=path.length)return reset();
        pose(path[i]);
      }
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  function sync(){
    if(deck.getCurrentSlide()!==page){reset();return;}
    step=page.querySelectorAll('.ct-cues .visible').length;
    page.dataset.step=step;
    slider.value=70;reset();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)reset();});
  sync();
}
