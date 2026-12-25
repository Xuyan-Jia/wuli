export function bindDome(deck){
  const root=document.getElementById('mass-4-4-07');
  const get=id=>root.querySelector('#hm-'+id),mark=get('mark'),pos=get('pos');
  // Orthographic projection. Elevation has sine .28 and cosine .96.
  const height=u=>470-288*u;
  const radius=u=>300*Math.sqrt(1-u*u);
  function attr(id,values){
    for(const [key,value] of Object.entries(values))get(id).setAttribute(key,value);
  }
  for(let i=1;i<20;i++){
    const u=i/20,r=radius(u);
    const ring=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
    ring.setAttribute('cx',380);
    ring.setAttribute('cy',height(u));
    ring.setAttribute('rx',r);
    ring.setAttribute('ry',.28*r);
    get('stack').append(ring);
  }
  function predict(){
    const u=Number(mark.value)/40;
    attr('guess',{transform:'translate(0 '+height(u)+')'});
    get('pred').textContent='y = '+u.toFixed(3)+' R';
    get('answer').textContent='预测高度　'+u.toFixed(3)+' R';
  }
  function draw(){
    const u=Number(pos.value)/10,r=radius(u),y=height(u);
    attr('disc',{cy:y,rx:r,ry:.28*r});
    attr('side',{cy:y+7,rx:r,ry:.28*r});
    attr('tri',{d:'M380 470V'+y+'h'+r});
    attr('outline',{d:'M380 470L'+(380+r)+' '+y});
    attr('trace',{d:'M380 470L'+(380+r)+' '+y});
    attr('right',{d:'M380 '+(y+14)+'h14v-14'});
    attr('r',{x:370+r*.54,y:y-13});
    attr('radius',{x:395+r*.52,y:470-(470-y)*.52+32});
    attr('y',{y:(470+y)/2+6});
    get('read').textContent='y = '+u.toFixed(1)+' R　　A = '+(1-u*u).toFixed(2)+' πR²';
  }
  for(const s of [mark,pos])s.onchange=()=>s.blur();
  mark.oninput=predict;
  pos.oninput=draw;
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    root.querySelectorAll('.hm-copy,.hm-foot').forEach(group=>{
      [...group.children].forEach((item,i)=>item.style.display=i===step?'flex':'none');
    });
    pos.value=6;
    draw();
    predict();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
