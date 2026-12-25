export function bindAtwood(deck){
  const page=document.getElementById('rb-5-2-11');
  const el=id=>page.querySelector('#at-'+id);
  const svg=el('machine'),time=el('time'),play=el('play');
  const ink='#153545',rust='#ae381a',teal='#006454',cream='#fff2cb';
  const text=(x,y,t,c=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'">'+t+'</text>';
  const line=(d,c=ink,w=3)=>'<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'"/>';
  const arrow=(x,y,d,c)=>line('M'+x+' '+y+'v'+d,c,6)+'<path fill="'+c+'" transform="translate('+x+' '+(y+d)+') scale(1 '+Math.sign(d)+')" d="M0 0l-12 -25h24Z"/>';
  const gradient=(id,a,b,c)=>'<linearGradient id="at-'+id+'"><stop stop-color="'+a+'"/><stop offset=".28" stop-color="'+b+'"/><stop offset=".76" stop-color="'+c+'"/><stop offset="1" stop-color="'+a+'"/></linearGradient>';
  let step=0,heavy=true,drag=true,frame=0;
  function scene(){
    let s='<defs>'+gradient('brass','#955622','#f5d889','#c68b3e')+gradient('jade','#054a46','#42a696','#087369')+gradient('clay','#892c18','#ed966b','#ca4926')+'</defs>';
    s+='<g id="at-wheel"><circle cx="340" cy="157" r="110" fill="url(#at-brass)" stroke="'+ink+'" stroke-width="3"/>';
    for(const r of [24,33,75,94,101])s+='<circle cx="340" cy="157" r="'+r+'" fill="none" stroke="#654721" stroke-width="2"/>';
    for(let i=0;i<60;i++)s+='<path transform="rotate('+6*i+' 340 157)" d="M340 64v'+(i%5?8:16)+'" stroke="'+ink+'" stroke-width="2"/>';
    s+='<path d="M332 82h16l-8 36Z" fill="'+rust+'"/></g>';
    s+=line('M228 157a112 112 0 0 1 224 0',ink,5);
    s+='<circle cx="340" cy="157" r="16" fill="'+ink+'"/><circle cx="340" cy="157" r="6" fill="'+cream+'"/>';
    let forces='';
    if(step===2){
      forces=arrow(228,157,177,teal)+text(177,290,'T₁',teal)+arrow(452,157,205,rust)+text(505,290,'T₂',rust);
      s+=line('M355 157H451')+text(395,145,'R');
      s+=line('M207 141A134 134 0 0 0 331 291',rust,5)+'<path d="M345 291l-27 -14v26Z" fill="'+rust+'"/>'+text(341,348,'τ<tspan baseline-shift="sub" font-size="30">f</tspan>',rust);
      s+=line('M340 22A135 135 0 0 1 474 144',ink,5)+'<path d="M475 158l-14 -28h26Z" fill="'+ink+'"/>'+text(512,93,'α');
    }
    for(const left of [true,false]){
      const x=left?228:452,c=left?teal:rust,h=left?76:100,sign=left?-1:1;
      const y=step===1?461:464;
      s+='<path id="at-rope'+x+'" stroke="'+ink+'" stroke-width="5" fill="none"/>';
      s+='<g id="at-block'+x+'"><rect x="'+(x-46)+'" y="'+(-h/2)+'" width="92" height="'+h+'" rx="8" fill="url(#at-'+(left?'jade':'clay')+')" stroke="'+ink+'" stroke-width="3"/>';
      for(const v of [-1,1])s+=line('M'+(x-44)+' '+(v*(h/2-9))+'h88',cream,2);
      s+=text(x+sign*100,15,left?'m₁':'m₂',c)+'</g>';
      if(step===1){
        s+=arrow(x,y-h/2,-(left?115:128),c)+text(x+sign*55,359,left?'T₁':'T₂',c);
        s+=arrow(x,y+h/2,left?100:150,ink)+text(x+sign*70,603,left?'m₁g':'m₂g');
      }
      if(step===0||step===1){
        s+=arrow(x-sign*65,y-sign*45,sign*90,ink)+text(x-sign*92,y+sign*30+13,'a');
      }
    }
    svg.innerHTML=s+forces;
  }
  function draw(){
    const a=(10-(drag?1:0))/(5+(heavy?1:0));
    const t=Number(time.value),d=560*a*t*t/2;
    el('wheel').setAttribute('transform','rotate('+d/112*180/Math.PI+' 340 157)');
    for(const x of [228,452]){
      const y=(step===1?461:464)+(x===228?-d:d);
      el('block'+x).setAttribute('transform','translate(0 '+y+')');
      el('rope'+x).setAttribute('d','M'+x+' 157V'+(y-(x===228?38:50)));
    }
    el('watch').textContent=t.toFixed(3)+' s';
    el('data').innerHTML='<i>a</i> = '+a.toFixed(2)+' m/s²<br><i>T</i>₁ = '+(2*(10+a)).toFixed(2)+' N　 <i>T</i>₂ = '+(3*(10-a)).toFixed(2)+' N';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='释放';
  }
  function reset(){
    stop();time.value=0;
    el('test').textContent=heavy&&drag?'点按上方两个按钮，比较两侧张力。':heavy?'即使轴无摩擦，滑轮加速仍需要力矩。':drag?'忽略轮的惯量，仍需克服轴阻力矩。':'两者都忽略时，两侧张力相等。';
    el('inertia').textContent='轮质量 '+(heavy?2:0)+' kg';
    el('friction').textContent='阻力矩 '+(drag?'0.2':'0')+' N·m';
    el('inertia').setAttribute('aria-pressed',heavy);
    el('friction').setAttribute('aria-pressed',drag);
    draw();
  }
  el('inertia').onclick=()=>{heavy=!heavy;reset();};
  el('friction').onclick=()=>{drag=!drag;reset();};
  time.oninput=()=>{stop();draw();};
  play.onclick=()=>{
    if(frame){stop();return;}
    if(+time.value>=.5)time.value=0;
    const start=performance.now()-1000*time.value;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.min(.5,(now-start)/1000);
      draw();
      if(+time.value>=.5)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.at-cues .visible').length;
    page.dataset.step=step;heavy=drag=true;scene();reset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
