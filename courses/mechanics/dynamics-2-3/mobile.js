export function bindMobile(deck){
  const slide=document.getElementById('dyn-2-3-02');
  const lab=slide.querySelector('.mobile-lab');
  const el=id=>document.getElementById('mob-'+id);
  const red='#ad321e',green='#006760',ink='#19373d';
  const variable=(letter,i)=>`${letter}<tspan dy="10" font-size="30">${i}</tspan>`;
  const text=(x,y,label,color=ink)=>`<text x="${x}" y="${y}" fill="${color}">${label}</text>`;
  const vector=(x,y,d,color)=>`<path stroke="${color}" stroke-width="7" d="M${x} ${y}v${d}"/>
    <path transform="translate(${x} ${y+d}) scale(1 ${Math.sign(d)})" d="M0 9L-13-14H13Z" fill="${color}"/>`;
  el('blocks').innerHTML=[3,1,3].map((mass,i)=>{
    const r=mass===1?62:80;
    return `<g id="mob-m${i+1}">
      <circle r="${r}" fill="${i===0?red:green}"/>
      <circle r="${r-7}" fill="none" stroke="#f7e9cd" stroke-width="1.6"/>
      ${text(0,-15,variable('m',i+1),'#fff6e2')}
      <text y="36" class="mob-kg" fill="#fff6e2">${mass} kg</text>
    </g>`;
  }).join('');
  el('m1').setAttribute('transform','translate(227 414)');
  const time=el('time'),run=el('run');
  let frame=null;
  // Released from rest. Both ends travel ½·5t² metres, drawn at 100 px/m.
  function seek(t){
    const d=250*t*t;
    el('cord').setAttribute('d',`M343 ${665-d}V430a116 116 0 0 1 232 0V${665+d}`);
    el('m2').setAttribute('transform',`translate(343 ${665-d})`);
    el('m3').setAttribute('transform',`translate(575 ${665+d})`);
    el('turn').setAttribute('transform',`rotate(${d/116*180/Math.PI})`);
    if(el("up")){
      el("up").setAttribute("transform","translate(0 "+(-d)+")");
      el("down").setAttribute("transform","translate(0 "+d+")");
    }
    time.value=Math.round(100*t);
    el('read').value=t.toFixed(2)+' s';
  }
  function pause(){
    cancelAnimationFrame(frame);
    frame=null;
    run.textContent=Number(time.value)===60?'重播':'慢放';
  }
  run.onclick=e=>{
    if(e.detail)run.blur();
    if(frame!==null)return pause();
    const start=performance.now(),from=Number(time.value)%60/100;
    function tick(now){
      const t=Math.min(.6,from+Math.max(0,now-start)/5000);
      seek(t);
      if(t>=.6)pause();else frame=requestAnimationFrame(tick);
    }
    run.textContent='暂停';
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{pause();seek(Number(time.value)/100)};
  time.onpointerup=()=>time.blur();
  const votes=lab.querySelectorAll('.mob-vote button');
  for(const button of votes)button.onclick=e=>{
    for(const item of votes)item.setAttribute('aria-pressed',String(item===button));
    if(e.detail)button.blur();
  };
  function sync(){
    seek(0);pause();
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    let marks='';
    if(step===1){
      marks=vector(459,314,-112,red)+text(509,245,variable('T',1),red);
      for(const x of [343,575])marks+=vector(x,430,56,green)+text(x===343?304:620,525,variable('T',2),green);
    }else if(step===2){
      marks=text(165,273,variable('a',1),red)+text(527,259,variable('a','B'),red)
        +text(279,592,variable('a',2),green)+text(634,592,variable('a',3),green);
    }else if(step===3||step===4){
      marks='<g id="mob-up">'+vector(232,690,-91,green)+'</g><g id="mob-down">'+vector(694,631,91,green)+'</g>';
    }
    el('marks').innerHTML=marks;
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
