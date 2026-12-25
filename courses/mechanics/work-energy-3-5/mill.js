// Same head on both legs; ideal wheel and pump. Budget in joules.
export function budget(load){
  const pump=100-load;
  return {pump,load,fraction:pump/100};
}

export function mountMill(deck){
  const page=document.getElementById('we-3-5-04');
  const el=id=>page.querySelector('#mill-'+id);
  const slider=el('input');
  el('spokes').innerHTML=Array.from({length:24},(_,i)=>
    '<g transform="rotate('+15*i+')">'+(i%3===0?'<path d="M-6 0L-12-154H12L6 0Z" fill="url(#mill-metal)"/>':'')+
    '<path d="M-17-155L-35-218L-19-213L-5-158Z" fill="url(#mill-metal)" stroke="#e8b976" stroke-width="2"/>'+
    '<circle cy="-179" r="5" fill="#e6c490"/></g>').join('');
  let stage=-1;
  function draw(){
    const {pump,load,fraction}=budget(stage===2?slider.valueAsNumber:0);
    el('return').setAttribute('width',769*fraction);
    el('flow').setAttribute('stroke-width',21*fraction);
    el('up').setAttribute('opacity',pump?1:0);
    el('pump').textContent='抽水 '+pump+' J';
    el('load').textContent='磨粮 '+load+' J';
    el('value').textContent=load+' J';
    el('share').textContent=pump+'%';
    slider.setAttribute('aria-valuetext',load+' 焦耳');
    page.querySelector('.mill-intro').textContent=stage===3?'全部抽回　·　磨粮用功为零':'循环水磨　·　设计构想';
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(stage===n)return;
    page.dataset.mill=stage=n;
    if(n===0)slider.value=30;
    draw();
  }
  slider.oninput=draw;
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
