// Fixed drop 1 m. Both blocks 1 kg, radius 0.4 m, g = 10 m/s².
export function distribution(mass,brake){
  const loss=brake?0.8/0.4:0;
  const a=(10-loss)/(2+mass/2);
  return {a,v:Math.sqrt(2*a),parts:[2*a,mass*a/2,loss]};
}

export function bindMill(deck){
  const page=document.getElementById('rb-5-3-07'),el=id=>page.querySelector('#mill-'+id);
  const pick=[...el('pick').querySelectorAll('button')],brake=el('friction');
  let mass=2,friction=false;
  function update(){
    const {a,v,parts}=distribution(mass,friction);
    pick.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.mass)===mass));
    brake.setAttribute('aria-pressed',friction);
    brake.textContent=friction?'轴摩擦开　阻力矩 0.80 N·m':'轴摩擦关　阻力矩 0 N·m';
    el("machine").dataset.light=mass===0;
    el("readings").innerHTML="<em>T</em><sub>1</sub> = "+a.toFixed(2)+" N<br><em>T</em><sub>2</sub> = "+(10-a).toFixed(2)+" N";
    const names=['平动','转动','耗散'];
    el('parts').innerHTML=parts.map((p,i)=>{
      el('bar').children[i].style.width=p*10+'%';
      return '<span>'+names[i]+' '+p.toFixed(1)+' J</span>';
    }).join('');
    el('speed').value='a = '+a.toFixed(2)+' m/s²　　 v = '+v.toFixed(2)+' m/s';
  }
  pick.forEach(b=>b.onclick=()=>{mass=Number(b.dataset.mass);update();});
  brake.onclick=()=>{friction=!friction;update();};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.mill-cues .visible').length;
    page.dataset.step=step;
    el("machine").dataset.light=false;
    const s=[0,230,152,152,230][step];
    el('block').setAttribute('transform','translate('+(92+s)+' 102)');
    el('load').setAttribute('transform','translate(616 '+(348+s)+')');
    el('rope').setAttribute('d','M'+(145+s)+' 102H524A92 92 0 0 1 616 194V'+(296+s));
    el('disc').setAttribute('transform','rotate('+s/92*180/Math.PI+')');
    if(step===4){mass=2;friction=false;update();}
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
