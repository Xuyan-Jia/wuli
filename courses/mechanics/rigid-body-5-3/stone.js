export function bindStone(deck){
  const page=document.getElementById('rb-5-3-04');
  const el=id=>page.querySelector('#stone-'+id);
  // Uniform lamina. Use the signed moments of the same vertices we draw.
  const points=[[35,132],[82,72],[160,52],[202,23],[321,41],[388,98],[414,179],[377,266],[295,327],[183,353],[92,291],[47,213]];
  let area2=0,x=0,y=0;
  points.forEach(([a,b],i)=>{
    const [c,d]=points[(i+1)%points.length],cross=a*d-b*c;
    area2+=cross;x+=(a+c)*cross;y+=(b+d)*cross;
  });
  x/=3*area2;y/=3*area2;
  el('shape').setAttribute('points',points.join(' '));
  const turn=el('turn');
  let raised=false;
  function draw(){
    const cy=322-(raised?75:0);
    el('plate').setAttribute('transform','translate(410 '+cy+') rotate('+(-turn.value)+') translate('+(-x)+' '+(-y)+')');
    el('center').setAttribute('cx',410);
    el('center').setAttribute('cy',cy);
    el('guide').setAttribute('d','M410 '+cy+'H712V590');
    el('c').style.top=(cy+192)+'px';
    el('hc').style.top=((cy+590)/2+142)+'px';
    el('angle').value=turn.value+'°';
    el('raise').textContent=raised?'下移 1 m':'上移 1 m';
    page.dataset.lift=Number(raised);
  }
  function reset(){raised=false;turn.value=0;draw();}
  turn.addEventListener('input',draw);
  turn.addEventListener('keydown',e=>e.stopPropagation());
  el('raise').onclick=()=>{raised=!raised;draw();};
  el('reset').onclick=reset;
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.stone-cues .visible').length;
    reset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
