// Units of length ℓ and time √(ℓ/g). θ measured clockwise from the horizontal.
export function fall(){
  const path=[0],dt=.001;
  let a=0,w=0;
  while(a<Math.PI/2){
    w+=.75*dt*Math.cos(a);
    a+=dt*w;
    w+=.75*dt*Math.cos(a);
    path.push(Math.min(a,Math.PI/2));
  }
  return {path,w};
}
export function result(s,mu=.5){
  const r=1-Math.sqrt(6*mu*s);
  return {r,rise:r*r/2,angle:Math.acos(1-r*r)*Math.sign(r)};
}
export function bindStrike(deck){
  const page=document.getElementById('rb-5-4-15'),el=k=>page.querySelector('#st-'+k);
  const {path}=fall(),buttons=[...el('choices').children],play=el('play');
  let frame=0,step=0;

  const rod=a=>el('rod').setAttribute('transform','rotate('+a+' 384 229)');
  for(let i=1;i<=9;i++){
    const node=document.createElementNS('http://www.w3.org/2000/svg','path');
    node.setAttribute('d','M384 229H764');
    node.setAttribute('transform','rotate('+path[Math.floor((path.length-1)*i/10)]*180/Math.PI+' 384 229)');
    el('ghost').appendChild(node);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='重放摆落';}
  play.onclick=()=>{
    if(frame){stop();rod(90);return;}
    const start=performance.now();
    function tick(now){
      const k=Math.max(0,Math.min(path.length-1,Math.floor((now-start)/1.4)));
      rod(path[k]*180/Math.PI);
      if(k===path.length-1)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='跳至碰前';frame=requestAnimationFrame(tick);
  };
  function show(i){
    const s=[.24,1/3,.75][i],{r,rise,angle}=result(s);
    rod(step===0?0:step<4?90:90+angle*180/Math.PI);
    el('mass').setAttribute('transform','translate('+(-380*(step>=3?s:0))+' 0)');
    el('measure').setAttribute('d','M384 671h'+(-380*s)+'m0 -13v26M384 658v26');
    el('s').setAttribute('x',384-190*s);
    const y=419-380*rise,x=384-190*Math.sin(angle);
    el('height').setAttribute('d','M'+x+' '+y+'H689M669 '+y+'V609M657 609H681');
    el('h').setAttribute('y',(609+y)/2);
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    el('sense').textContent=['向左前摆','停在最低点','向右反弹'][i];
    el('ratio').value='ω′ / ω = '+r.toFixed(3).replace('-','−');
    el('read').value='H / ℓ = '+(.5+rise).toFixed(3);
  }
  buttons.forEach((b,i)=>b.onclick=()=>show(i));
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.st-cues .visible').length;
    page.dataset.step=step;show(2);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){stop();rod(90);}});
  sync();
}
