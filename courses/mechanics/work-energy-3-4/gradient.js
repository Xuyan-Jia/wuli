// Coordinates in the equatorial section. Reference distance is 180 diagram units.
export function fieldAt(angle,ratio){
  const a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  const relative=1/(ratio*ratio);
  return {x:c*ratio,y:s*ratio,fx:-c*relative,fy:-s*relative,relative};
}
export function mountGradient(deck){
  const page=document.getElementById('we-3-4-06');
  const el=id=>page.querySelector('#gd-'+id);
  const set=(id,key,value)=>el(id).setAttribute(key,value);
  // Equal increments of 1/r correspond to equal potential-energy intervals.
  el('rings').innerHTML=Array.from({length:29},(_,i)=>{
    const n=i+4;
    return '<circle r="'+1440/n+'" fill="none" stroke="'+(n<9?'#7adfef':'#ffd491')+'" opacity="'+(n>18?.34:.67)+'" stroke-width="'+(n===6?4:1.8)+'"/>';
  }).join('');
  const angle=el('angle'),distance=el('distance');
  let stage=-1;
  function draw(){
    const deg=stage===1?angle.valueAsNumber:Math.atan2(3,4)*180/Math.PI;
    const ratio=stage===3?distance.valueAsNumber/10:4/3;
    const {x,y,relative}=fieldAt(deg,ratio);
    const radius=180*ratio;
    // Panel 0 resolves a 140-unit arrow into 112 and 84. Panel 3 uses a fixed scale.
    const length=[140,120,0,144*relative][stage];
    const tip=Math.min(21,.45*length);
    set('spin','transform','rotate('+(-deg)+')');
    set('mass','cx',radius);
    set('label','x',180*x+37);set('label','y',-180*y-25);
    set('position','d','M0 0H224l-23-13m23 13-23 13');
    set('vector','d','M'+radius+' 0h'+(-length)+'l'+tip+' '+(-.6*tip)+'m'+(-tip)+' '+.6*tip+'l'+tip+' '+.6*tip);
    set("shadow","d",el("vector").getAttribute("d"));
    el('note').textContent=['引力在 xy 平面内的分解','青色为势能梯度　橙色为引力','从引力源指向观察点的位置矢量','相邻等势线之间的势能差相等'][stage];
    el('deg').textContent=deg+'°';
    el('r').textContent=ratio.toFixed(1)+' r₀';
    el('ratio').textContent='引力大小为初始值的 '+Number((relative*100).toFixed(1))+'%';
    distance.setAttribute('aria-valuetext',ratio.toFixed(1)+' 倍初始距离');
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===stage)return;
    page.dataset.grad=stage=n;
    angle.value=37;distance.value=10;
    draw();
  }
  angle.oninput=distance.oninput=draw;
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
