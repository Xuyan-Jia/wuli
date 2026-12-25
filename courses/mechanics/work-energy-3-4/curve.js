// x in metres. The diagram uses 140 px/m and 65 px/J.
export function sample(x){
  return {u:x*x,k:4-x*x,f:-2*x,X:450+140*x,Y:536-65*x*x,slope:-130*x/140};
}
export function mountCurve(deck){
  const page=document.getElementById('we-3-4-05');
  const el=id=>page.querySelector('#pc-'+id);
  const set=(id,key,v)=>el(id).setAttribute(key,v);
  const path=(id,d)=>set(id,'d',d);
  const fmt=(v,d)=>v.toFixed(d).replace('-','−');
  let line='M108 315';
  for(let r=51;r<=338;r++)line+='L'+(58+r)+' '+(65+12500/r);
  path('grav',line);
  path('gravfill',line+'V65H108Z');
  let stage=-1;
  const slider=el('slider');
  function draw(){
    const x=slider.valueAsNumber/10;
    const {u,k,f,X,Y,slope}=sample(x);
    set('point','cx',X);set('point','cy',Y);
    set('cart','x',X-39);set('pin','cx',X);
    path('guide','M'+X+' '+Y+'V536M'+X+' 598V627');
    path('gap','M'+X+' 276V'+Y);
    path('tangent','M'+(X-132)+' '+(Y-132*slope)+'l264 '+(264*slope));
    let coil='M60 666';
    for(let i=0;i<30;i++)coil+='L'+(60+(X-99)*(i+.5)/30)+' '+(i%2?683:649);
    path('coil',coil+'L'+(X-39)+' 666');
    const len=46*f,tip=Math.sign(f)*Math.min(20,Math.abs(len)*.55);
    path('arrow',f?'M'+X+' 666h'+len+'l'+(-tip)+' '+(-Math.abs(tip)*.7)+'m'+tip+' '+(Math.abs(tip)*.7)+'l'+(-tip)+' '+(Math.abs(tip)*.7):'');
    path('back',el('arrow').getAttribute('d'));
    el('x').textContent='x = '+fmt(x,1)+' m';
    slider.setAttribute('aria-valuetext',fmt(x,1)+' 米');
    el('reading').textContent=stage===3?(x===0?'切线水平　Fₓ = ':'弹力分量　Fₓ = ')+fmt(f,1)+' N':
      '势能 '+fmt(u,2)+' J　动能 '+fmt(k,2)+' J';
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(stage===n)return;
    page.dataset.curve=stage=n;
    slider.value=[0,10,20,-12][n];
    draw();
  }
  slider.oninput=draw;
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
