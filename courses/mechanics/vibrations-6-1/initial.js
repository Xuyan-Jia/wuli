// cm, cm/s, rad/s. Choose the principal angle in (−π, π].
export function initial(x,v,omega=2){
  const y=v===0?0:-v/omega,A=Math.hypot(x,y);
  return {y,A,phi:A?Math.atan2(y,x):null};
}
export function mountInitial(deck){
  const s=document.getElementById('mv-6-1-11'),el=id=>s.querySelector('#ic-'+id);
  const X=el('x'),V=el('v');
  const fmt=n=>String(n).replace('-','−');
  function draw(x,v,flipped=false){
    X.value=x;V.value=v;
    const {y,A,phi}=initial(x,v),u=x*45,w=-y*45;
    el('xval').value=fmt(x)+' cm';el('vval').value=fmt(v)+' cm/s';
    el('point').setAttribute('cx',u);el('point').setAttribute('cy',w);
    el('circle').setAttribute('r',45*A);
    const path=(id,d)=>el(id).setAttribute('d',d);
    path('legs','M0 0H'+u+'V'+w);
    path('fill','M0 0H'+u+'V'+w+'Z');
    path('ray','M0 0L'+u+' '+w);
    const r=Math.min(72,A*28);
    path('arc',phi?'M0 0H'+r+'A'+r+' '+r+' 0 0 '+(phi>0?0:1)+' '+r*x/A+' '+(-r*y/A)+'Z':'');
    el('values').textContent='(x₀, −v₀/ω) = ('+fmt(x)+', '+fmt(y)+') cm';
    el('result').textContent='A = '+A.toFixed(2)+' cm　　'+(A?'φ ≈ '+fmt((phi*180/Math.PI).toFixed(1))+'°':'初相无定义');
    el('hint').textContent=!A?'物体静止在平衡位置，任意初相都给出同一运动。':
      !x?'位移为零，用速度方向判断。向左过零取 π/2，向右过零取 −π/2。':
      flipped?'同时反号后，振幅和正切值不变，初相相差 π。':'先预测，再按「同时反号」。观察半径的长度和方向。';
  }
  function sync(){
    if(deck.getCurrentSlide()!==s)return;
    s.dataset.beat=s.querySelectorAll('.fragment.visible').length;draw(3,-8);
  }
  X.oninput=V.oninput=()=>draw(+X.value,+V.value);
  el('flip').onclick=()=>draw(-X.value,-V.value,true);
  el('axis').onclick=()=>draw(0,-8);
  el('reset').onclick=sync;
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
