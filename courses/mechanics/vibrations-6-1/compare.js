// One period, in seconds. Displacement in centimetres.
export function pair(t){
  const c=Math.cos(Math.PI*t/3);
  return [4*c,4*(c+2*c**3)/3];
}
export function mountComparison(deck){
  const slide=document.getElementById('mv-6-1-02');
  const get=id=>slide.querySelector('#wave-'+id);
  const x=t=>80+128*t, y=u=>232-42*u;
  const paths=['',''];
  let weave='';
  for(let i=0;i<=600;i++){
    const t=i/100, values=pair(t);
    values.forEach((u,j)=>{paths[j]+=(i?'L':'M')+x(t)+' '+y(u).toFixed(3)});
    if(i%4===0)weave+='M'+x(t)+' '+y(values[0])+'V'+y(values[1]);
  }
  get('first').setAttribute('d',paths[0]);
  get('second').setAttribute('d',paths[1]);
  get('weave').setAttribute('d',weave);
  const range=get('range'),run=get('run'),votes=[...slide.querySelectorAll('.wave-vote button')];
  let time=0, frame=0;
  function draw(t){
    time=t;
    const [a,b]=pair(t),col=x(t);
    const format=u=>(Math.abs(u)<.005?0:u).toFixed(2).replace('-','−')+' cm';
    get('a').value=format(a);get('b').value=format(b);
    get('time').value=t.toFixed(2)+' s';range.value=t;
    get('cursor').setAttribute('d','M'+col+' 49V413');
    get('guide').setAttribute('d',slide.dataset.beat==='2'?'M80 148H208':'');
    get('dot').setAttribute('cx',col);get('dot').setAttribute('cy',y(a));
    get('diamond').setAttribute('transform','translate('+col+' '+y(b)+')');
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    run.textContent=time===0?'播放':time===6?'重播':'继续';
  }
  function vote(choice){
    votes.forEach(b=>b.setAttribute('aria-pressed',String(b===choice)));
  }
  votes.forEach(b=>b.onclick=()=>vote(b.getAttribute('aria-pressed')==='true'?null:b));
  run.onclick=()=>{
    if(frame){stop();return}
    if(time===6)draw(0);
    const start=performance.now()-time*1000;
    const tick=now=>{
      draw(Math.min(6,Math.max(0,Math.floor((now-start)/10)/100)));
      if(time===6)stop();else frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    run.textContent='暂停';
  };
  range.oninput=()=>{draw(+range.value);stop()};
  get('reset').onclick=()=>{draw(0);stop();vote(null)};
  function sync(){
    if(deck.getCurrentSlide()!==slide){stop();vote(null);return}
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=step;
    draw([0,0,1][step]);stop();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
