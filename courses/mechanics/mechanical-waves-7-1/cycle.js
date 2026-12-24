export function bindCycle(deck){
  const slide=document.getElementById('mw-7-1-09');
  const svg=slide.querySelector('svg'), time=slide.querySelector('input');
  const play=slide.querySelector('#wc-play'), output=slide.querySelector('output');
  const gold='#ffd08a', ice='#79ede2', white='#fffbef', axis='#87afbf';
  const P=233, length=486, start=968, span=464, mid=179;
  const y=f=>mid-93*Math.cos(2*Math.PI*f);
  const line=(x,a,u,b,color=axis,width=2)=>
    `<path d="M${x} ${a} L${u} ${b}" stroke="${color}" stroke-width="${width}"/>`;
  const dot=(x,a,r,c)=>`<circle cx="${x}" cy="${a}" r="${r}" fill="${c}"/>`;
  const label=(x,a,t,c=white)=>`<text x="${x}" y="${a}" fill="${c}" text-anchor="middle">${t}</text>`;
  function trace(a,b,ordinate,c,w){
    let d='M'+a+' '+ordinate(a);
    for(let x=a+2;x<b;x+=2)d+='L'+x+' '+ordinate(x).toFixed(2);
    return `<path d="${d}L${b} ${ordinate(b)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  function axes(a,b,name){
    return line(a,mid,b,mid)+line(a,297,a,34)+
      `<path fill="${axis}" d="M${b} ${mid}l-18 -7v14Z M${a} 31l-7 18h14Z"/>`+
      label(a-28,54,'y')+label(b-7,mid+49,name);
  }
  function measure(a,b,t,c){
    const m=(a+b)/2;
    return line(a,319,a,349,c)+line(b,319,b,349,c)+line(a,334,m-33,334,c)+
      line(m+33,334,b,334,c)+label(m,350,t,c);
  }
  svg.innerHTML=axes(114,854,'x')+axes(start,1500,'t')+
    '<g stroke-dasharray="7 8">'+trace(114,777,x=>y((x-P)/length),'#6994a7',3)+
    line(P,62,P,303)+line(P+length,62,P+length,303,'#456777')+
    line(start+span,62,start+span,303,'#456777')+'</g>'+
    measure(P,P+length,'λ',gold)+measure(start,start+span,'T',ice)+'<g id="wc-live"></g>';
  const live=svg.querySelector('#wc-live');
  let frame=0,step=0;
  function draw(value){
    time.value=value;
    const q=value/1000, crest=P+length*q, x=start+span*q, h=y(q);
    slide.dataset.instant=value===0?'start':value===500&&!frame?'half':value===1000?'end':'moving';
    output.textContent='t = '+q.toFixed(3)+' T';
    time.setAttribute('aria-valuetext',q+' 个周期');
    let art=trace(114,777,u=>y((u-P)/length-q),ice,6)+trace(start,x,u=>y((u-start)/span),white,5);
    for(let j=0;j<value;j+=50){
      art+=dot(P+length*j/1000,y(0),3.8,gold);
      art+=dot(start+span*j/1000,y(j/1000),4,ice);
    }
    art+=line(x,h,x,mid,ice,2)+
      `<circle cx="${crest}" cy="${y(0)}" r="19" fill="none" stroke="${gold}" stroke-width="6"/>`;
    for(const a of [P,x])art+=dot(a,h,14,'#071a25')+dot(a,h,10,white);
    live.innerHTML=art;
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=+time.value===1000?'重播':'慢放';
  }
  function seek(v){time.value=v;stop();draw(v)}
  play.onclick=()=>{
    if(frame){stop();draw(+time.value);return}
    if(+time.value===1000)draw(0);
    const zero=performance.now()-6*Number(time.value);
    play.textContent='暂停';
    function tick(now){
      draw(Math.max(0,Math.min(1000,Math.round((now-zero)/6))));
      if(+time.value===1000)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>seek(+time.value);
  time.onpointerup=()=>time.blur();
  slide.querySelector('#wc-reset').onclick=()=>seek(step*500);
  slide.addEventListener('click',e=>{if(e.detail&&e.target.matches('button'))e.target.blur()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    seek(step*500);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
