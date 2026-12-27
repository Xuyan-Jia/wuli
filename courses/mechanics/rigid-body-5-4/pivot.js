export function torque(deg){
  const a=deg*Math.PI/180;
  const sin=deg%180===0?0:Math.sin(a);
  return {dx:176*Math.cos(a),dy:-176*sin,moment:6*sin};
}

export function bindPivot(deck){
  const page=document.getElementById('rb-5-4-06'),el=id=>page.querySelector('#pivot-'+id);
  const slider=el('angle'),buttons=page.querySelectorAll('#pivot-lab button');
  let ticks='';
  for(let i=0;i<180;i++){
    ticks+='<path transform="rotate('+i*2+')" d="M226 0H'+(i%5?231:242)+'" stroke-width="'+(i%5?1:3)+'"/>';
  }
  el('ticks').innerHTML=ticks;
  function draw(deg){
    slider.value=deg;
    const {dx,dy,moment}=torque(deg);
    const shape=moment?'M200 300H510l'+dx+' '+dy+'h-310Z':'';
    for(const id of ['wash','hatch'])el(id).setAttribute('d',shape);
    el('ray').setAttribute('d','M510 300l'+dx+' '+dy);
    // Keep the force label beyond the arrowhead, clear of the radial line.
    el('f').setAttribute('x',510+dx*1.15);
    el('f').setAttribute('y',315+dy*1.15+(dy>0?1:-1)*Math.max(0,55-Math.abs(dy)));
    el('o').setAttribute('y',dy>0?258:371);
    el('r').setAttribute('y',dy>0?262:362);
    el('deg').value='θ = '+deg+'°';
    el('reading').value=(moment>0?'+':moment<0?'−':'')+Math.abs(moment).toFixed(2)+' N·m　'+(moment>0?'指向屏外':moment<0?'指向屏内':'力矩为零');
    buttons.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.angle)===deg));
  }
  buttons.forEach(b=>b.onclick=()=>draw(Number(b.dataset.angle)));
  slider.oninput=()=>draw(Number(slider.value));
  slider.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.pivot-cues .visible').length;
    page.dataset.step=step;
    draw(step===2?62:step===3?90:180);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
