export function bindWire(deck){
  const root=document.getElementById('mass-4-4-06');
  const get=id=>root.querySelector('#aw-'+id),pos=get('pos');
  const point=(t,r)=>[380+r*Math.cos(t),377-r*Math.sin(t)];
  const graph=t=>[98+564*t/Math.PI,609-136*Math.sin(t)];
  const path=(id,d)=>get(id).setAttribute('d',d);
  function mark(id,[x,y]){
    get(id).setAttribute('cx',x);
    get(id).setAttribute('cy',y);
  }
  path('scale',Array.from({length:91},(_,i)=>{
    const t=i*Math.PI/90;
    return 'M'+point(t,315)+'L'+point(t,i%5===0?294:306);
  }).join(''));
  const wave='M'+Array.from({length:181},(_,i)=>graph(i*Math.PI/180)).join('L');
  path('wave',wave);
  path('area',wave+'Z');
  path('mean','M98 609v-'+272/Math.PI+'h564v'+272/Math.PI+'Z');
  mark('c',[380,377-564/Math.PI]);
  function draw(){
    const degrees=15*Number(pos.value),t=degrees*Math.PI/180;
    const p=point(t,282),q=graph(t);
    const [tx,ty]=point(t/2,degrees===15?180:degrees===75?137:113);
    get('theta').setAttribute('x',tx);
    get('theta').setAttribute('y',ty+9);
    get('element').setAttribute('transform','rotate('+(-degrees)+' 380 377)');
    path('ray','M380 377L'+p);
    path('angle','M452 377A72 72 0 0 0 '+point(t,72));
    path('projection','M'+p+'V377');
    mark('point',p);
    mark('sine',q);
    path('height','M'+q+'V609');
    root.querySelector('output').textContent='θ = '+degrees+'°　　 y ≈ '+Math.sin(t).toFixed(3)+' R';
  }
  pos.oninput=draw;
  pos.onchange=()=>pos.blur();
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    root.querySelectorAll('.aw-copy,.aw-foot').forEach(group=>{
      [...group.children].forEach((item,i)=>item.style.display=i===step?'flex':'none');
    });
    pos.value=3;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
