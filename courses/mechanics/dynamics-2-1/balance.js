// Force scale: 14 logical pixels per newton. Positive physical y points upwards.
export function bindBalance(deck) {
  const slide = document.getElementById('dyn-2-1-04');
  const study = slide.querySelector('.balance-study');
  const el = key => slide.querySelector('#bal-'+key);
  const slider = el('angle');
  const G = 12, scale = 14, cx = 405, cy = 426;
  function arrow(id, dx, dy) {
    const group = el(id);
    const length = Math.hypot(dx,dy);
    group.setAttribute('transform', 'translate('+cx+' '+cy+') rotate('+Math.atan2(-dy,dx)*180/Math.PI+')');
    group.querySelector('path').setAttribute('d','M0 -4H'+(length-21)+'v8H0Z');
    group.querySelector('polygon').setAttribute('points',length+',0 '+(length-26)+',-13 '+(length-26)+',13');
  }
  function label(id,x,y) {
    const style = el(id).style;
    style.left = x+'px';
    style.top = y+'px';
  }
  function render() {
    const deg = study.dataset.scene==='3' ? slider.valueAsNumber : 30;
    const theta = deg*Math.PI/180;
    const T = G/(2*Math.sin(theta));
    const dx = scale*T*Math.cos(theta), dy = scale*G/2;
    arrow('t1',-dx,dy);
    arrow('t2',dx,dy);
    arrow('weight',0,-scale*G);
    label('left',cx-dx-13,cy-dy-56);
    label('right',cx+dx+13,cy-dy-56);
    el('components').setAttribute('d',`M${cx-dx} ${cy}v${-dy}h${2*dx}v${dy}`);
    const r = Math.min(dx*0.48,94);
    el('arc').setAttribute('d',`M${cx+r} ${cy}A${r} ${r} 0 0 0 ${cx+r*Math.cos(theta)} ${cy-r*Math.sin(theta)}`);
    label('theta',cx+(deg>37 ? dx+36 : dx*.73),cy-31);
    el('degrees').value = deg+'°';
    el('force').value = T.toFixed(1)+' N';
    slider.setAttribute('aria-valuetext',deg+'度');
    slide.querySelector('.bal-diagram').setAttribute('aria-label',
      '两绳与水平线各成'+deg+'度，拉力对称向上，大小各为'+T.toFixed(1)+'牛，重力竖直向下，大小为12牛');
  }
  slider.addEventListener('input',render);
  el('reset').addEventListener('click',()=>{slider.value=30;render();});
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    study.dataset.scene = slide.querySelectorAll('.fragment.visible').length;
    render();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
