// Use joules throughout; 1 K rise at constant volume for a heat capacity of 4200 J/K.
export function inputs(percent){
  const work=42*percent;
  return {work,heat:4200-work};
}
export function mountHeat(deck){
  const page=document.getElementById('we-3-5-02');
  const el=id=>page.querySelector('#heat-'+id);
  const slider=el('ratio');
  el('blades').innerHTML=Array.from({length:10},(_,i)=>
    '<path transform="rotate('+i*36+')" d="M0 0Q-6-35 15-62L30-54Q10-32 0 0" fill="#73d7d6"/>').join('');
  let stage=-1;
  function draw(){
    const percent=slider.valueAsNumber;
    const {work,heat}=inputs(percent);
    el('work').setAttribute('width',720*percent/100);
    el('q').setAttribute('x',90+720*percent/100);
    el('q').setAttribute('width',720*(100-percent)/100);
    el('heater').setAttribute('opacity',heat?1:.16);
    el('paddles').setAttribute('opacity',work?1:.16);
    el('wlabel').textContent='做功 '+work+' J';
    el('qlabel').textContent='传热 '+heat+' J';
    el('rise').textContent='内能增加 '+(work+heat)+' J';
    el('percent').textContent=percent+'%';
    slider.setAttribute('aria-valuetext',percent+'%');
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===stage)return;
    page.dataset.heat=stage=n;
    if(n===0)slider.value=50;
    draw();
  }
  slider.oninput=draw;
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
