export function bindPrism(deck){
  const root=document.getElementById('mass-4-4-05');
  const get=id=>root.querySelector('#pr-'+id),pos=get('pos');
  function draw(){
    // The face has its right angle at (195,322); its altitude is 270 units.
    const n=Number(pos.value),r=27*n,x=195+r,y=322-r,b=322+r;
    get('band').setAttribute('d','M'+(x-6)+' '+(y+6)+'l12 -12V'+(b+6)+'l-12 -12Z');
    get('guide').setAttribute('d','M'+x+' '+y+'H558M'+x+' '+b+'H558M548 '+y+'V'+b);
    get('dot').setAttribute('cx',x);
    get('x').setAttribute('x',x-10);
    root.querySelector('output').textContent='x = '+(n/10).toFixed(1)+'h　　 条长  '+(n/5).toFixed(1)+'h';
  }
  pos.oninput=draw;
  pos.onchange=()=>pos.blur();
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    root.querySelectorAll('.pr-copy,.pr-foot').forEach(group=>{
      [...group.children].forEach((item,i)=>item.style.display=i===step?'flex':'none');
    });
    if(step!==3)pos.value=6;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
