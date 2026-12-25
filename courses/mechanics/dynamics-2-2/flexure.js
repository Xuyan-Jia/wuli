export function bindFlexure(deck){
  const slide=document.getElementById('dyn-2-2-04');
  const lab=slide.querySelector('.flex-lab');
  const el=id=>document.getElementById('flex-'+id);
  const slider=el('t');
  const votes=lab.querySelectorAll('.flex-choices button');
  const switches=lab.querySelectorAll('.flex-switch button');
  const ns='http://www.w3.org/2000/svg';
  const layers=Array.from({length:17},(_,i)=>{
    const path=document.createElementNS(ns,'path');
    path.setAttribute('stroke-width',i===0||i===16?3:1.4);
    path.setAttribute('opacity',i===0||i===16?1:.32+.04*i);
    el('board').append(path);
    return path;
  });
  for(let i=0;i<=60;i++){
    const curve=document.createElementNS(ns,'path');
    curve.setAttribute('d','M'+(i*14.2)+' 670Q426 '+(600-i*6)+' '+(852-i*14.2)+' 670');
    el('fan').append(curve);
  }
  let loaded=true;
  function draw(){
    const step=Number(lab.dataset.step);
    const tension=step===3?slider.valueAsNumber:0;
    const N=loaded?10-tension:0;
    // Simply supported beam with central point load: normalized left half
    // w(t) / w(1) = (3t - t³)/2, t = 2x/L; mirror at midspan.
    const mm=N*.05;
    const drop=mm*.72*(step===0?1:250);
    const surface=410+drop;
    layers.forEach((path,i)=>{
      const y=410+4*i;
      path.setAttribute('d','M66 '+y+' C186 '+(y+drop/2)+' 306 '+(y+drop)+' 426 '+(y+drop)+
        ' S666 '+(y+drop/2)+' 786 '+y);
    });
    el('load').setAttribute('transform','translate(426 '+surface+')');
    el('load').style.display=loaded?'':'none';
    el('thread').style.display=tension?'':'none';
    el('pair').setAttribute('stroke-width',N < 2 ? .5 : 2);
    el('pair').setAttribute('transform','translate(426 '+surface+')');
    const length=N*15,w=Math.min(6,length/6);
    const head=length-4*w;
    const path=N?'M0 -'+w+'H'+head+'V-'+2.3*w+'L'+length+' 0L'+head+' '+2.3*w+'V'+w+'H0Z':'';
    for(const [key,angle] of [['up',-90],['down',90]]){
      el(key).setAttribute('d',path);
      el(key).setAttribute('transform','rotate('+angle+')');
    }
    for(const key of ['pair','n','p'])el(key).style.display=step>=2&&N>0?'':'none';
    el('n').style.top=(surface-Math.max(70,length))+'px';
    el('p').style.top=(surface+Math.max(14,length-42))+'px';
    el('mode').textContent=step===0?'薄板中央　·　实际形变比例':'仅将竖直形变放大 250 倍';
    el('foot').textContent=step===0?'两支点间距 1 m':step===1?'虚线为薄板原来的上表面':N?'仅标出球与板之间的一对接触力':'恰好接触　·　无挤压';
    el('tension').value='= '+tension+' N';
    el('values').value='= '+N+' N　　下沉 '+mm.toFixed(3).replace(/0$/,'')+' mm';
    slider.setAttribute('aria-valuetext',tension+' 牛');
    switches.forEach((b,i)=>b.setAttribute('aria-pressed',String(loaded===Boolean(i))));
    lab.querySelector('svg').setAttribute('aria-label',loaded?'球位于薄板中央，支持力为 '+N+' 牛':'移走小球，薄板恢复原状');
  }
  function vote(index){
    votes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    el('feedback').value=['肉眼能分辨多小的形变？','移走球后，薄板会怎样？'][index]??'先判断，再放大观察。';
  }
  votes.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();vote(i);});
  switches.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();loaded=Boolean(i);draw();});
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(!step)vote(-1);
    loaded=true;
    slider.value=6;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
