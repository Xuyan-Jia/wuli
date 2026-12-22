export function initSwim(deck){
  const slide=document.getElementById('mk-1-2-04');
  const get=id=>slide.querySelector('#sw-'+id);
  const slider=slide.querySelector('input');
  // Broken, refracted ribbons of sunlight across the tiled pool.
  for(let i=0;i<34;i++){
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    let d='M'+(i*48)+' -50';
    for(let j=0;j<9;j++)d+=' q'+Math.round(44*Math.sin(3*i+j))+' 24 '+Math.round(46*Math.cos(i+j))+' 54';
    path.setAttribute('d',d);
    path.setAttribute('opacity',.1+i%4*.05);
    path.setAttribute('stroke-width',2+i%5);
    path.setAttribute('stroke-dasharray','52 8 10 15');
    get('light').append(path);
  }
  function draw(back){
    const x=1500-28*back,t=(50+back)/2;
    get('path').setAttribute('d','M100 108H1500V188H'+x);
    get('person').setAttribute('transform','translate('+x+' 188)'+(back===0?' scale(-1 1)':''));
    get('line').setAttribute('d','M100 261H'+(x-20));
    get('head').setAttribute('transform','translate('+x+' 261)');
    get('vector').style.display=back===50?'none':'';
    get('choice').textContent=back+' m';
    get('time').textContent=t+' s';
    const speed=Number(((50-back)/t).toFixed(2));
    get('v').textContent=speed+' m/s'+(speed?'　向右':'');
  }
  function update(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.sw-story>div').forEach((el,i)=>el.hidden=i!==step);
    slide.querySelectorAll('.sw-answer>div').forEach((el,i)=>el.hidden=i+1!==step);
    slider.value=30;
    draw(30);
  }
  slider.oninput=()=>draw(slider.valueAsNumber);
  slider.onpointerup=()=>slider.blur();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
