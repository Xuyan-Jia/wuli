const R=4,g=9.8,m=2,half=Math.PI/2;
export const rise=6**2/(2*g);
export const turn=Math.acos(1-rise/R);
export function state(angle,total=m*g*R){
  const h=R*(1-Math.cos(angle)),U=m*g*h,K=Math.max(0,total-U);
  return {x:450+345*Math.sin(angle),y:520-345*h/R,h,U,K,v:Math.sqrt(2*K/m)};
}
// Integrate the actual tangential acceleration, including the horizontal release.
const dt=1/600,acc=q=>-g/R*Math.sin(q);
const samples=[-half];
let q=-half,w=0;
while(q<0&&samples.length<1500){
  const a=acc(q),b=acc(q+w*dt/2),c=acc(q+(w+a*dt/2)*dt/2),d=acc(q+(w+b*dt/2)*dt);
  q+=dt*(w+dt*(a+b+c)/6);
  w+=dt*(a+2*b+2*c+d)/6;
  samples.push(q);
}
// Locate the first crossing of B, then use mirror symmetry for the ascent.
const last=samples.length-1;
const down=dt*(last-1+samples[last-1]/(samples[last-1]-samples[last]));
export const duration=2*down;
export function position(t){
  if(t>=duration)return half;
  if(t>down)return -position(duration-t);
  const j=Math.max(0,t)/dt,i=Math.floor(j);
  return samples[i]+(samples[i+1]-samples[i])*(j-i);
}
export function mountBowl(deck){
  const page=document.getElementById('we-3-4-10');
  const el=id=>page.querySelector('#bowl-'+id);
  const set=(id,k,v)=>el(id).setAttribute(k,v);
  const input=el('angle'),play=el('play');
  const dot=(x,y,r,o)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" opacity="'+o+'" fill="#f8d6a0"/>';
  el('sky').innerHTML=Array.from({length:145},(_,i)=>dot((i*347)%891,17+(i*i*73)%582,1+i%4*.5,.18+.1*(i%5))).join('');
  el('trail').innerHTML=Array.from({length:13},(_,i)=>{
    const p=state(position(duration*i/12));
    return dot(p.x,p.y,8,.85);
   }).join('')+'<text x="450" y="325" style="font-size:38px">等时间隔的位置</text>';
  const top=state(turn,36);
  set('height','d','M450 520V'+top.y+'H'+top.x);
  let stage=-1,frame=0;
  function draw(angle){
    const total=stage===3?36:78.4;
    const {x,y,h,U,K,v}=state(angle,total);
    const u=Number(U.toFixed(1)),k=Number((total-u).toFixed(1));
    set('dot','transform','translate('+x+' '+y+')');
    const width=744*U/78.4;
    set('U','width',width);set('K','x',78+width);set('K','width',744*K/78.4);
    el('Utext').textContent='势能 '+u+' J';
    el('Ktext').textContent='动能 '+k+' J';
    el('top').textContent=stage===3?'机械能 36 J　减少 42.4 J':stage===2?'高度 '+h.toFixed(2)+' m　速率 '+v.toFixed(2)+' m/s':'机械能 '+total+' J';
    const deg=Math.round(angle*180/Math.PI);
    input.value=deg;
    el('deg').textContent=(deg<0?'向左 ':deg>0?'向右 ':'')+Math.abs(deg)+'°';
    input.setAttribute('aria-valuetext',el('deg').textContent);
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;play.textContent='播放 A → C';
  }
  play.onclick=()=>{
    if(frame){stop();return}
    const start=performance.now();
    play.textContent='停止';
    function tick(now){
      const t=(now-start)/1000;
      draw(position(t));
      if(t>=duration)stop();
      else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  input.oninput=()=>{stop();draw(input.valueAsNumber*Math.PI/180)};
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(!page.classList.contains('present'))stop();
    if(stage===n)return;
    stop();
    page.dataset.bowl=stage=n;
    draw([-half,0,-Math.PI/3,turn][stage]);
  }
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
