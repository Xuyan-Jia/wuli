// Numerical values in SI units: a = 1 J m², b = 2 J m.
export const potentialAt=x=>1/(x*x)-2/x;
export const forceAt=x=>(2-2*x)/x**3;
export function turns(E){
  if(!(E>=-1&&E<0)) throw new RangeError('需要 −1 ≤ E < 0');
  const s=Math.sqrt(1+E);
  return [1/(1+s),1/(1-s)];
}
const X=x=>116+164*x,Y=u=>236-330*u;
function trace(a,b){
  let d='';
  const n=Math.ceil(240*(b-a));
  for(let j=0;j<=n;j++){
    const x=a+(b-a)*j/n;
    d+=(j?'L':'M')+X(x).toFixed(2)+' '+Y(potentialAt(x)).toFixed(2);
  }
  return d;
}
export function mountWell(deck){
  const page=document.getElementById('we-3-4-07');
  const el=id=>page.querySelector('#well-'+id);
  const set=(id,k,v)=>el(id).setAttribute(k,v);
  const path=(id,d)=>set(id,'d',d);
  const slider=el('slider');
  let stage=-1;
  const line=trace(.45,4.5);
  path('line',line);
  const wash=line+'V642H'+X(.45)+'Z';
  path('wash',wash);path('mask',wash);
  el('print').innerHTML=Array.from({length:28},(_,i)=>{
    const y=330+i*14;
    return '<path d="M170 '+y+'q84 72 181 0t184 0t184 0t184 0"/>';
  }).join('');
  function draw(){
    const E=slider.valueAsNumber/100,[a,b]=turns(E);
    const l=X(a),r=X(b),y=Y(E);
    path('area',trace(a,b)+'Z');
    path('energy','M116 '+y+'H864');
    set('e','y',y-19);
    path('guides','M'+l+' '+y+'V707M'+r+' '+y+'V707');
    path('span','M'+l+' 707H'+r);
    set('a','transform','translate('+l+' '+y+')');
    set('b','transform','translate('+r+' '+y+')');
    set('left','x',Math.min(l,(l+r)/2-85));
    set('right','x',Math.max(r,(l+r)/2+85));
    el('left').textContent=a.toFixed(2)+' m';
    el('right').textContent=b.toFixed(2)+' m';
    el('value').textContent='−'+(-E).toFixed(2)+' J';
    slider.setAttribute('aria-valuetext',E.toFixed(2)+' 焦耳');
    el('width').textContent='区间宽度约为 '+(b-a).toFixed(2)+' m';
    el('caption').textContent=['横轴是位置，纵轴是势能','井底处力为零，速率最大','两交点的横坐标给出运动范围','红线段表示允许的运动范围'][stage];
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===stage)return;
    page.dataset.well=stage=n;
    slider.value=-50;
    draw();
  }
  slider.oninput=draw;
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
