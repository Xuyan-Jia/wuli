export function rates(k1,k2,m){
  return [k1*k2/(k1+k2),k1+k2].map(k=>Math.sqrt(k/m)/(2*Math.PI));
}
// Each spring has 120 units of free length. mg/k = 70, hence 35 in parallel.
export function rig(f,amplitude=31){
  const [s,p]=rates(1,1,1);
  const serial=380+amplitude*Math.cos(2*Math.PI*f);
  return {serial,joint:serial/2,parallel:155+amplitude*Math.cos(2*Math.PI*f*p/s)};
}
export function mountSprings(deck){
  const slide=document.getElementById('mv-6-1-10'),el=id=>slide.querySelector('#sp-'+id);
  const run=el('run'),clock=el('clock');
  function svg(parent,tag,attrs){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    parent.append(node);return node;
  }
  const blocks=[203,596].map(x=>{
    const g=svg(el('masses'),'g',{});
    svg(g,'rect',{x:x-94,y:0,width:188,height:64,rx:7,fill:'url(#sp-brass)',stroke:'#f5c483','stroke-width':2});
    svg(g,'path',{d:'M'+(x-90)+' 55h180',stroke:'#894e21','stroke-width':3});
    svg(g,'text',{x,y:42,'text-anchor':'middle','font-style':'italic',fill:'#20232a'}).textContent='m';
    return g;
  });
  const springs=[203,203,535,657].map((x,i)=>{
    const g=svg(el('wire'),'g',{fill:'none','stroke-linecap':'round','stroke-width':6});
    const back=svg(g,'path',{stroke:i%2?'#7768a2':'#317f81'});
    const front=svg(g,'path',{stroke:i%2?'#d2bfff':'#91efe0'});
    return (top,bottom)=>{
      const pitch=(bottom-top-30)/9;
      let far='M'+x+' '+top+'v9l-30 6',near='';
      for(let j=0;j<9;j++){
        const y=top+15+j*pitch;
        far+='M'+(x-30)+' '+y+'c0 -8 60 '+(pitch/2-8)+' 60 '+pitch/2;
        near+='M'+(x+30)+' '+(y+pitch/2)+'c0 8 -60 '+(pitch/2+8)+' -60 '+pitch/2;
      }
      back.setAttribute('d',far);
      front.setAttribute('d',near+'l30 6v9');
    };
  });
  let f=0,frame=0;
  function draw(t,active=true){
    f=t;clock.value=t*100;
    el('tally').textContent='串联 '+Math.floor(t)+' 次　并联 '+Math.floor(2*t)+' 次';
    el('time').value='t / Tₛ = '+t.toFixed(2);
    const {serial,parallel,joint}=rig(t,active?31:0);
    springs[0](78,78+joint);springs[1](78+joint,78+serial);
    springs[2](78,78+parallel);springs[3](78,78+parallel);
    el('link').setAttribute('transform','translate(203 '+(78+joint)+')');
    blocks.forEach((g,i)=>g.setAttribute('transform','translate(0 '+(78+(i?parallel:serial))+')'));
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;run.textContent=f===1?'重播':f?'继续':'释放';
  }
  function sync(){
    pause();if(deck.getCurrentSlide()!==slide)return;
    const beat=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=beat;draw(0,beat===3);pause();
    el('general').hidden=el('proof').hidden=true;el('show').textContent='揭示频率比';
  }
  el('show').onclick=()=>{
    const p=el('proof');el('general').hidden=p.hidden=!p.hidden;el('show').textContent=p.hidden?'揭示频率比':'隐藏频率比';
  };
  el('reset').onclick=sync;
  clock.oninput=()=>{draw(+clock.value/100);pause()};
  run.onclick=()=>{
    if(frame){pause();return}
    if(f===1)draw(0);
    const start=performance.now()-8000*f;
    function tick(now){
      draw(Math.min(1,Math.max(0,(now-start)/8000)));
      if(f===1)pause();else frame=requestAnimationFrame(tick);
    }
    run.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
