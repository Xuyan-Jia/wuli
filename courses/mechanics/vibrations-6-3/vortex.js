const tau=2*Math.PI;
export const frequency=u=>.2*u/.2;
export const lift=phase=>Math.cos(tau*phase);
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const line=(d,color,width,opacity=1)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" opacity="'+opacity+'"/>';
const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>';
// A family of winding filaments. Reflection reverses the sense of rotation.
function curl(color){
  return repeat(27,k=>{
    let d='M-265 '+(62+k*.15)+' C-190 '+(62+k*.15)+' '+(-80-k)+' 79 '+(-80-k)+' 0';
    for(let i=1;i<=144;i++){
      const a=i*.1,r=(80+k)*Math.exp(-.16*a);
      d+='L'+(-r*Math.cos(a)).toFixed(1)+' '+(-r*Math.sin(a)).toFixed(1);
    }
    return line(d,'url(#vk-ink'+color.slice(1)+')',k%6===0?2:1,.24+.65*Math.pow(Math.cos(.37*k),2));
  })+'<path d="M-11 -47L13 -42L-9 -34Z" fill="'+color+'"/>';
}
function plate(){
  const ink=c=>'<linearGradient id="vk-ink'+c+'" x1="0" x2="1"><stop stop-color="#'+c+'" stop-opacity="0"/><stop offset=".55" stop-color="#'+c+'"/></linearGradient>';
  let s='<defs>'+ink('7deede')+ink('ffc180')+'<linearGradient id="vk-flow"><stop stop-color="#98d7d8"/><stop offset=".65" stop-color="#98d7d8"/><stop offset="1" stop-color="#98d7d8" stop-opacity="0"/></linearGradient><g id="vk-top">'+curl('#7deede')+'</g><g id="vk-bottom">'+curl('#ffc180')+'</g></defs>';
  for(const sign of [-1,1]){
    s+=repeat(21,i=>{
      const y=205+sign*(15+i*9);
      const d=sign*55*Math.exp(-i/8);
      return line('M0 '+y+'H105 C195 '+y+' 174 '+(y+d)+' 260 '+(y+d)+' S335 '+y+' 530 '+y,'url(#vk-flow)',1.4,.35);
    });
    s+=repeat(9,i=>line('M380 '+(205+sign*(152+i*6))+' q105 '+sign*(25-i*2)+' 210 0 t210 0 t210 0 t210 0 t210 0 t210 0','#8ac8cf',1,.22));
  }
  return s+line('M14 205H154l-22 -12M154 205l-22 12','#fff5dc',4)+label(31,177,'来流')+
    '<circle cx="260" cy="205" r="57" fill="#f6ebcb"/><circle cx="260" cy="205" r="49" fill="none" stroke="#84694d" stroke-width="2"/>'+
    repeat(8,i=>'<use href="#vk-'+(i%2?'bottom':'top')+'"/>')+
    '<g id="vk-force">'+line('M260 205V59l-12 24M260 59l12 24','#ff775b',9)+'</g>';
}
export function mountVortex(deck){
  const slide=document.getElementById('mv-6-3-12'),el=id=>document.getElementById('vk-'+id);
  const speed=el('speed'),play=el('play');
  let frame=0,phase=0,beat,nodes;
  function draw(t){
    phase=t%1;
    nodes.forEach((node,i)=>{
      const age=(phase+4-i*.5)%4,k=Math.min(1,.31+age*1.45);
      const x=350+420*age,y=205+(i%2?1:-1)*(26+39*k);
      node.setAttribute('transform','translate('+x+' '+y+') scale('+k+' '+(i%2?-k:k)+')');
      node.setAttribute('opacity',Math.min(1,age*7,Math.max(0,(1590-x)/160)));
    });
    el('force').setAttribute('transform','translate(0 205) scale(1 '+lift(t)+') translate(0 -205)');
  }
  function tune(){
    const u=+speed.value,f=frequency(u);
    el('u').textContent=u.toFixed(1)+' m/s';
    el('f').textContent='估算脱涡频率　'+f.toFixed(1)+' Hz';
    el('diff').textContent='频差　'+Math.abs(f-5).toFixed(1)+' Hz';
    el('result').textContent=f===5?'估算频率等于固有频率':'估算频率'+(f<5?'低于':'高于')+'固有频率';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='慢放'}
  play.onclick=()=>{
    if(frame)return stop();
    let last=performance.now();
    function tick(now){
      draw(phase+Math.max(0,now-last)*frequency(+speed.value)/16000);
      last=now;frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  el('half').onclick=()=>{stop();draw(phase+.5)};
  speed.oninput=tune;
  function reset(){
    stop();speed.value=beat===3?5:4;tune();draw(0);
  }
  el('reset').onclick=reset;
  el('wake').innerHTML=plate();nodes=el('wake').querySelectorAll('use');
  draw(0);el('force').style.display='none';tune();
  function sync(){
    stop();if(deck.getCurrentSlide()!==slide)return;

    beat=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=beat;el('force').style.display=beat===1?'':'none';reset();
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
