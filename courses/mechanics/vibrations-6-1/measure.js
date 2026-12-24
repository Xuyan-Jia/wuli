// Independent example: k/m₀ = π² s⁻². Distance in cm and time in seconds.
export function model(mode){
  const A=mode===1?2:4, omega=Math.PI/Math.sqrt(mode===2?4:1);
  const T=2*Math.PI/omega;
  return {A,T,nu:1/T,x:t=>A*Math.cos(omega*t)};
}
const X=t=>132+300*t,Y=x=>206-32*x;
export function trace(m){
  return Array.from({length:401},(_,i)=>(i?'L':'M')+X(i/100)+' '+Y(m.x(i/100))).join('');
}
export function mountMeasure(deck){
  const s=document.getElementById('mv-6-1-05'),el=id=>s.querySelector('#ms-'+id);
  const buttons=[...s.querySelectorAll('.ms-options button')],time=el('time'),play=el('play');
  const grid=(tag,attrs,label)=>{
    const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
    if(label!=null)n.textContent=label;
    el('grid').append(n);
  };
  for(let i=0;i<=16;i++){
    const x=X(i/4);
    grid('path',{d:'M'+x+' 78V345',stroke:i%4?'#dbdbcb':'#a1b7ad','stroke-width':i%4?1.5:2});
    if(i%4===0)grid('text',{x,y:389,'text-anchor':'middle'},i/4);
  }
  for(let i=-4;i<=4;i+=2){
    grid('path',{d:'M132 '+Y(i)+'h1200',stroke:'#b2c2b7','stroke-width':1.8});
    grid('text',{x:110,y:Y(i)+11,'text-anchor':'end'},String(i).replace('-','−'));
  }
  let m,frame=0,t=0;
  function draw(v){
    t=v;time.value=v;
    el('pen').setAttribute('cx',X(v));el('pen').setAttribute('cy',Y(m.x(v)));
    el('now').value=v.toFixed(2)+' s';
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=t===4?'重播':'播放';
  }
  function choose(mode){
    pause();m=model(mode);s.dataset.mode=mode;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
    const path=trace(m),y=Y(m.A),end=X(m.T),mid=(132+end)/2;
    el('ref').setAttribute('d',mode?trace(model(0)):'');
    el('line').setAttribute('d',path);
    el('fill').setAttribute('d',path+'V206H132Z');
    el('height').setAttribute('d','M152 '+y+'h32m-16 0V206m-16 0h32');
    el('amp').querySelector('text').setAttribute('y',(y+206)/2+17);
    el('width').setAttribute('d','M132 42V18H'+(mid-26)+'M'+(mid+26)+' 18H'+end+'V'+(y-17));
    el('label').setAttribute('x',mid);
    const beat=+s.dataset.beat;
    el('values').value='A = '+m.A+' cm'+(beat?'      T = '+m.T+' s':'')+(beat>=2?'      ν = '+m.nu.toFixed(2)+' Hz':'');
    draw(t);pause();
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));
  time.oninput=()=>{draw(+time.value);pause()};
  play.onclick=()=>{
    if(frame){pause();return}
    if(t===4)draw(0);
    const start=performance.now()-t*1000;
    function tick(now){
      draw(Math.min(4,Math.max(0,(now-start)/1000)));
      if(t===4)pause();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  function sync(){
    pause();
    if(deck.getCurrentSlide()!==s)return;
    s.dataset.beat=s.querySelectorAll('.fragment.visible').length;
    t=0;choose(0);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
