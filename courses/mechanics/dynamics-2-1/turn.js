export function bindTurn(deck) {
  const slide=document.getElementById('dyn-2-1-10');
  const lab=slide.querySelector('.turn-lab');
  const el=id=>document.getElementById('turn-'+id);
  const slider=el('tangent');
  const signed=n=>String(n).replace('-','−');
  const dots=Array.from({length:5},(_,i)=>{
    const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
    dot.setAttribute('r',11);
    dot.setAttribute('opacity',1-i*.12);
    el('trail').append(dot);
    return dot;
  });
  function draw(){
    const step=Number(lab.dataset.step);
    const circular=step>=2;
    const x=circular?408:480,y=circular?177:424;
    const v=4,R=4,m=1;
    const at=[0,-3,0,slider.valueAsNumber][step];
    const ft=m*at,fn=circular?m*v*v/R:0;
    const force=Math.hypot(ft,fn);
    el('straight').style.display=circular?'none':'';
    el('ring').style.display=circular?'':'none';
    el('origin').setAttribute('transform','translate('+x+' '+y+')');
    // Past positions over the last second, with constant tangential acceleration.
    dots.forEach((dot,i)=>{
      const t=-(i+1)*.2;
      const s=v*t+at*t*t/2;
      dot.setAttribute('cx',x+(circular?271*Math.sin(s/R):s*271/R));
      dot.setAttribute('cy',y+(circular?271*(1-Math.cos(s/R)):0));
    });
    const length=46*force;
    const arrow=el('force');
    arrow.setAttribute('d',force?'M0 -5H'+(length-28)+'V-16L'+length+' 0l-28 16V5H0Z':'');
    arrow.setAttribute('transform',(step===1?'translate(0 88) ':'')+'rotate('+Math.atan2(fn,ft)*180/Math.PI+')');
    el('link').style.display=step===1?'':'none';
    el('f').style.display=force?'':'none';
    el('f').setAttribute('x',step===1?-196:ft<0?ft*46-55:ft*46+22);
    el('f').setAttribute('y',step===1?102:193);
    el('guide').setAttribute('d',ft&&fn?'M0 0H'+46*ft+'V'+46*fn+'H0Z':'');
    const magnitude=Number.isInteger(force)?'= '+force:'≈ '+force.toFixed(2);
    el('readout').textContent='合力大小 '+magnitude+' N';
    el('value').value='= '+signed(at)+' m/s²';
    el('ft').value=signed(ft)+' N';
    const direction=at>0?'右下方':at<0?'左下方':'圆心';
    el('explain').value=(at>0?'速率增大':at<0?'速率减小':'速率不变')+'，合力指向'+direction+'。';
    lab.querySelector('svg').setAttribute('aria-label','此刻速度向右，'+(circular?'合力指向'+direction:ft?'合力向左':'合力为零'));
  }
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    lab.dataset.step=slide.querySelectorAll('.fragment.visible').length;
    slider.value=3;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
