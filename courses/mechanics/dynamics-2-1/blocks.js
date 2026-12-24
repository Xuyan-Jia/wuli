export function bindBlocks(deck) {
  const slide=document.getElementById('dyn-2-1-09');
  const lab=slide.querySelector('.blocks-lab');
  const el=id=>document.getElementById('blocks-'+id);
  const buttons=lab.querySelectorAll('button');
  // x is the arrow tip at the receiving surface. Scale: 24 px per newton.
  function arrow(id,x,force,label) {
    const group=el(id);
    group.setAttribute('transform','translate('+x+' 198)');
    group.querySelector('path').setAttribute('d','M0 0L-28 -17V-6H-'+24*Math.abs(force)+'V6H-28V17Z');
    group.querySelector('path').setAttribute('transform','scale('+Math.sign(force)+' 1)');
    const text=group.querySelector('text');
    text.setAttribute('x',-12*force);
    text.setAttribute('y',-34);
    text.textContent=label;
  }
  function draw(reverse) {
    const split=Number(lab.dataset.step)>=2;
    const a=split?310:500, b=split?1020:860;
    const mass=reverse?6:4;
    const acceleration=10/(6+4);
    const contact=mass*acceleration;
    el('a').setAttribute('transform','translate('+a+' 50)');
    el('b').setAttribute('transform','translate('+b+' 90)');
    arrow('push',reverse?b+240:a,reverse?-10:10,'10 N');
    arrow('on-a',a+360,-contact,contact+' N');
    arrow('on-b',b,contact,contact+' N');
    for(const id of ['on-a','on-b'])el(id).style.display=split?'':'none';
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===Number(reverse))));
    el('answer').value='加速度向'+(reverse?'左':'右')+'，大小为 1 m/s²。'+(reverse?'A':'B')+' 受到的接触力为 '+mass+' kg × 1 m/s² = '+contact+' N。';
    lab.querySelector('svg').setAttribute('aria-label',(reverse?'从右向左推 B':'从左向右推 A')+'，推力 10 牛。'+
      (split?'水平受力图，A 受到向左、B 受到向右的接触力，各为 '+contact+' 牛。':'两物块紧靠。'));
  }
  buttons.forEach((button,i)=>button.onclick=e=>{if(e.detail)button.blur();draw(i===1);});
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    lab.dataset.step=slide.querySelectorAll('.fragment.visible').length;
    draw(false);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
