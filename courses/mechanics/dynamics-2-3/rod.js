const el=id=>document.getElementById('rod-'+id);
const ink='#153949',mint='#90fff1',gold='#ffd08d';
const label=(x,y,s,c)=>`<text x="${x}" y="${y}" fill="${c}">${s}</text>`;
function landscape(){
  let seed=235;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  let hills='',lights='',ticks='';
  for(let j=0;j<4;j++){
    let p='M0 380';
    for(let x=0;x<=750;x+=3){
      const y=313+17*j+20*Math.sin(x/75+j)+9*Math.cos(x/24-j)+rand()*5;
      p+='L'+x+' '+y;
    }
    hills+=`<path d="${p}V380Z" fill="${ink}" opacity="${.23+.15*j}"/>`;
  }
  for(let i=0;i<1150;i++){
    const y=rand()**2*410,x=rand()*750;
    const hot=Math.abs(x-157)<12+y*.17;
    lights+=`<path d="M${x} ${380+y}h${rand()*34+1}" stroke="${hot?gold:mint}" opacity="${(.15+rand()*.75)*(hot ? .92 : .23)*(1-y/410)}" stroke-width="${1+rand()*2}"/>`;
  }
  for(let i=0;i<=10;i++)ticks+=`<path d="M559 ${380+i*28}h${i%5?13:27}" stroke="#b3e3da" stroke-width="2"/>`;
  el('land').innerHTML=hills;
  el('glints').innerHTML=lights;
  el('scale').innerHTML=ticks+label(610,395,'0',mint)+label(610,672,'ℓ',mint);
}
function arrow(x,y,n,color,letter){
  if(Math.abs(n)<.2)return '';
  const h=Math.sign(n)*Math.min(16,Math.abs(n)*.6),w=.62*Math.abs(h);
  return `<g stroke="${color}" stroke-width="6" fill="none">
    <path d="M360 ${y}H${x}" stroke-dasharray="5 6" stroke-width="2"/>
    <path d="M${x} ${y}v${n}m-${w} ${-h}l${w} ${h} ${w} ${-h}"/></g>`
    +label(x-(n<0?35:57),y+n*.55+13,letter,color);
}
export function bindRod(deck){
  const lab=document.querySelector('.rod-lab'),time=el('time'),go=el('go');
  const choices=lab.querySelectorAll('.rod-options button');
  landscape();
  let ratio=.75,frame=null;
  // z=x/ℓ, u=t√(g/ℓ). z''=1-z/r and z(0)=z'(0)=0.
  // Stop at first full immersion, or show the return to the surface.
  const phase=()=>ratio<.5?2*Math.PI:Math.acos(1-1/ratio);
  function draw(progress){
    const angle=progress*phase(),z=Math.min(1,ratio*(1-Math.cos(angle)));
    const y=280*z,top=100+y,step=+lab.dataset.step;
    el('stick').setAttribute('transform','translate(0 '+top+')');
    el('thread').style.display=progress===0&&step===0?'':'none';
    el('tint').setAttribute('y',top);
    let marks='';
    if(step===0){
      marks=`<path d="M301 ${top}h-18v280h18" fill="none" stroke="#fff5d6" stroke-width="3"/>`+label(248,top+155,'ℓ',gold);
    }else{
      marks=arrow(267,top+140,132*ratio,gold,'mg')+arrow(452,380+y/2,-132*z,mint,'B');
      if(y>1)marks+=`<path d="M496 380h17v${y}h-17M390 ${380+y}H555" fill="none" stroke="#eee9c8" stroke-width="2"/>`
        +label(538,395+y/2,'x',gold);
    }
    el('marks').innerHTML=marks;
    el('caption').textContent='ρ / ρ′ = '+ratio.toFixed(2)+'　　x / ℓ = '+z.toFixed(2);
    time.value=Math.round(progress*1000);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=null;
    go.textContent=+time.value===0?(lab.dataset.step==="0"?"剪断":"释放"):+time.value===1000?'重放':'继续';
  }
  function play(){
    const start=performance.now(),from=(+time.value%1000)/1000;
    const duration=2800*phase()*Math.sqrt(ratio);
    function tick(now){
      const u=Math.min(1,from+Math.max(0,now-start)/duration);
      draw(u);
      if(u===1)stop();else frame=requestAnimationFrame(tick);
    }
    go.textContent='暂停';
    frame=requestAnimationFrame(tick);
  }
  go.onclick=e=>{
    if(e.detail)go.blur();
    if(frame===null)play();else stop();
  };
  time.oninput=()=>{draw(+time.value/1000);stop()};
  time.onpointerup=()=>time.blur();
  function select(r){
    ratio=r;
    for(const button of choices)button.setAttribute('aria-pressed',String(+button.dataset.ratio===r));
    el('outcome').textContent=r<.5?'浸入棒长的 70% 后，细棒转而上升。':
      r===.5?'恰好完全没入，速度为零，随即回升。':'完全没入时，细棒仍有向下的速度。';
  }
  for(const b of choices)b.onclick=e=>{
    if(e.detail)b.blur();
    stop();select(+b.dataset.ratio);draw(0);play();
  };
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const i=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=i;
    select(i===4 ? .35 : .75);
    draw([0,.61,.76,1,.5][i]);stop();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
