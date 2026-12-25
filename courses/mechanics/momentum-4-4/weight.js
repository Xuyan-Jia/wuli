export function bindWeight(deck){
  const root=document.getElementById('mass-4-4-02');
  const get=id=>root.querySelector('#wt-'+id),slider=get('slider');
  let step=0;
  function draw(k){
    slider.value=k;
    const mass=(k===1?'':k)+'m';
    get('mass').value=mass;
    get('k').textContent=mass;
    const radius=20*Math.sqrt(k);
    get('top').setAttribute('r',radius);
    get('halo').setAttribute('r',radius+15);
    get('k').setAttribute('x',402+radius+62);
    // First two masses combine at (5.5,1), with total mass 4m.
    const x=(22+4*k)/(4+k),y=(4+4*k)/(4+k);
    const X=66+84*x,Y=463-84*y;
    get('guide').setAttribute('d','M66 '+Y+'H'+X+'V463');
    get('centre').setAttribute('transform',step<2?'translate(528 224)':'translate('+X+' '+Y+')');
    get('coords').value='C  ('+x.toFixed(2)+', '+y.toFixed(2)+')';
  }
  slider.oninput=()=>draw(+slider.value);
  slider.onchange=()=>slider.blur();
  get('reset').onclick=()=>{draw(2);get('reset').blur()};
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    for(const group of root.querySelectorAll('.wt-copy,.wt-foot')){
      [...group.children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    }
    for(const [id,show] of Object.entries({plane:step>=2,guide:step>=2,line:step<2,middle:!step,split:step===1,centre:step>0})){
      get(id).style.display=show?'':'none';
    }
    get("blue").setAttribute("x",step<2?100:117);
    get("gold").setAttribute("x",step<2?712:706);
    get("blue").setAttribute("y",step<2?322:444);
    get("gold").setAttribute("y",step<2?317:447);
    root.querySelector(".wt-c").setAttribute("y",step<2?-9:28);
    root.querySelector(".wt-map").setAttribute("aria-label",step<2?"两球质量比为一比三，横坐标为一和七":"三个质点的质心在上方质点和下方两球质心的连线上");
    get('base').setAttribute('transform','translate(0 '+(step<2?-155:0)+')');
    draw(2);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
