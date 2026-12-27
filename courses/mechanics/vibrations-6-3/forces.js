// Independent initial states in SI units, not successive samples.
const states=[[.1,.3],[.1,-.3],[0,-.3],[-.1,0]];
export function forces(x,v){
  const elastic=-10*x,drag=-2*v;
  return [elastic,drag,elastic+drag];
}
function arrow(x,y,length){
  if(!length)return '';
  const tip=x+length,neck=tip-Math.sign(length)*26;
  return 'M'+x+' '+(y-5)+'H'+neck+'V'+(y-16)+'L'+tip+' '+y+'L'+neck+' '+(y+16)+'V'+(y+5)+'H'+x+'Z';
}
function coil(end){
  let d='M46 132H68V162';
  for(let i=0;i<=240;i++){
    const a=i*Math.PI/12;
    d+='L'+(68+(end-90)*i/240+6*Math.sin(a)).toFixed(2)+' '+(132+30*Math.cos(a)).toFixed(2);
  }
  return d+'V132H'+end;
}
const sign=n=>n<0?'−':n>0?'+':'';
const decimal=n=>sign(n)+Math.abs(n).toFixed(1);
export function mountForces(deck){
  const s=document.getElementById('mv-6-3-02'),el=id=>s.querySelector('#fr-'+id);
  const options=s.querySelectorAll('[data-case]');
  function show(i){
    const [x,v]=states[i],center=440+1600*x;
    el('mass').setAttribute('transform','translate('+center+' 0)');
    el('spring').setAttribute('d',coil(center-79));
    el('v').setAttribute('d',arrow(center,44,500*v));
    el('vlabel').setAttribute('x',center+Math.sign(v)*190);
    el('vlabel').textContent=v?'v':'v = 0';
    el('input').textContent='x = '+sign(x)+Math.abs(100*x)+' cm　　 v = '+decimal(v)+' m/s';
    const values=forces(x,v);
    ['k','r','s'].forEach((name,j)=>{
      const f=values[j];
      el(name).setAttribute('d',arrow(440,[340,422,520][j],160*f));
      el(name+'r').textContent=decimal(f)+' N';
    });
    el('verdict').textContent=i===1?'合力向左，滑块向左加速。':'合力向左，滑块向右减速。';
    el('check').textContent=i===2?'经过原点，合力等于阻力。':'左端折返，合力等于弹力。';
    options.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.case===i)));
  }
  for(const b of options)b.onclick=()=>show(+b.dataset.case);
  function sync(){
    if(deck.getCurrentSlide()!==s)return;
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;show(beat);
  }
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,sync);
  sync();
}
