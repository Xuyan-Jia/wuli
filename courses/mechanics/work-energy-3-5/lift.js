// SI units. End at the first upper turning point or first loss of contact.
// The second branch must never extrapolate a negative normal force.
export function contact(force,progress){
  const critical=30, k=100, omega=10;
  const end=force>critical?Math.acos(-critical/force):Math.PI;
  const phase=progress*end;
  const x=-force/k*Math.cos(phase);
  const v=force/k*omega*Math.sin(phase);
  return {x,v,normal:Math.max(0,critical-k*x),time:phase/omega};
}

export function mountLift(deck){
  const page=document.getElementById('we-3-5-06');
  const el=id=>page.querySelector('#lift-'+id);
  const force=el('force'),time=el('time');
  el('ticks').innerHTML=Array.from({length:23},(_,i)=>
    '<path d="M98 '+(130+25*i)+'h'+(i%2?12:22)+'"/>').join('');
  function coil(top){
    const pitch=(660-top)/7;
    el('spring').setAttribute('stroke-width',Math.min(12,pitch*.7));
    const turns=Array.from({length:7},(_,i)=>{
      const y=top+i*pitch;
      return '<path stroke="#98512d" d="M420 '+y+'Q554 '+(y-3)+' 497 '+(y+pitch/3)+'L343 '+(y+2*pitch/3)+'"/>'+
        '<path stroke="url(#lift-brass)" d="M343 '+(y+2*pitch/3)+'Q301 '+(y+pitch+4)+' 420 '+(y+pitch)+'"/>';
    });
    el('spring').innerHTML='<path d="M420 660V677" stroke="#ffd785"/>'+turns.join('');
  }
  let stage=-1;
  function draw(){
    const f=force.valueAsNumber,p=time.valueAsNumber/100;
    const {x,v,normal,time:t}=contact(f,p);
    const y=380-500*[-.2,0,.2,.3,x][stage];
    el('top').setAttribute('transform','translate(420 '+y+')');
    el('marker').setAttribute('d','M98 '+y+'H235');
    coil(y+23);
    el('read').textContent=['保持静止　·　突然撤力','平衡位置　·　弹簧已压缩','上、下转折点关于原点对称','临界状态　·　支持力为零',
      '支持力 '+(p<1&&normal<0.05?'<0.05':normal.toFixed(1))+' N　　上板速率 '+v.toFixed(2)+' m/s'][stage];
    el('bar').setAttribute('width',680*normal/70);
    el('f').textContent=f+' N';
    force.setAttribute('aria-valuetext',f+' 牛');
    time.setAttribute('aria-valuetext',t.toFixed(3)+' 秒');
    el('end').textContent=f>30?'离地临界':'上板最高点';
    el('result').textContent=p<1?'下板仍贴地。向右拖动，观察支持力的变化。':
      f<30?'F < 30 N，上板已到最高点，支持力仍为正。下板始终贴地。':
      f===30?'F = 30 N，支持力瞬间为零。上板随即回落，下板未离地。':
      'F > 30 N，上板仍在上升。拉力将超过下板重力，下板随即离地。';
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===stage)return;
    page.dataset.lift=stage=n;
    if(n===0){time.value=100;force.value=30}
    draw();
  }
  time.oninput=force.oninput=draw;
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
