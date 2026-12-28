// Angle above the horizontal. Normalize by J_perpendicular * omega.
export function components(deg,side){
  const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  return {x:-side*s*c,z:c*c,length:c};
}
export function bindSpindle(deck){
  const page=document.getElementById('rb-5-4-08'),el=id=>page.querySelector('#sp-'+id);
  const tilt=el('tilt');
  let side=1;
  let dial='',cuts='';
  for(let i=0;i<180;i++)dial+='<path transform="rotate('+i*2+')" d="M278 0H'+(i%5?284:293)+'" opacity=".48" stroke-width="2"/>';
  for(let i=-12;i<=12;i++)cuts+='<path d="M'+(i*26)+' -14v28"/>';
  el('dial').innerHTML=dial;el('cuts').innerHTML=cuts;
  function draw(){
    const deg=Number(tilt.value),a=deg*Math.PI/180,{x,z,length}=components(deg,side);
    const X=x*253,Y=-z*253;
    page.dataset.flat=String(deg===0);
    el('rod').setAttribute('transform','rotate('+(-side*deg)+')');
    el('l').setAttribute('d','M0 0L'+X+' '+Y);
    el('z').setAttribute('d','M0 0V'+Y);
    el('drop').setAttribute('d','M0 '+Y+'H'+X);
    el('label').setAttribute('x',X-(side>0?101:-64));
    el('label').setAttribute('y',Y+(deg<16?30:-12));
    el('label').textContent=Number(page.dataset.step)<3?'ΔLᵢ':'L';
    el('o').setAttribute('x',side>0?19:-58);
    el('o').setAttribute('y',72);
    el('deg').value='α = '+deg+'°';
    el('ratio').value='cos α = '+length.toFixed(3);
    el('flip').textContent=side>0?'转过半圈':'转回原位';
    let wire='';
    // Orthographic side view of the double cone swept by the rod.
    for(let i=-12;i<=12;i++){
      const t=26*i,half=Math.abs(t*length),y=-t*Math.sin(a);
      wire+='<path d="M'+(-half)+' '+y+'H'+half+'" opacity=".33" stroke-width="1.7"/>';
    }
    for(let i=0;i<=30;i++){
      const x=312*length*Math.cos(i*Math.PI/30),y=312*Math.sin(a);
      wire+='<path d="M'+(-x)+' '+y+'L'+x+' '+(-y)+'" opacity=".15" stroke-width="1.5"/>';
    }
    el('wire').innerHTML=wire;
  }
  el('flip').onclick=()=>{side*=-1;draw();};
  function reset(){side=1;tilt.value=30;draw();}
  el('reset').onclick=reset;
  tilt.oninput=draw;
  tilt.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.sp-cues .visible').length;
    reset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
