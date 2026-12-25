const tau=2*Math.PI;
export function factors(t){
  const first=Math.cos(tau*440*t),second=Math.cos(tau*442*t);
  const slow=2*Math.cos(tau*t),fast=Math.cos(tau*441*t);
  return {first,second,slow,fast,sum:slow*fast};
}
export function mountFold(deck){
  const s=document.getElementById('mv-6-2-05');
  const get=id=>s.querySelector('#fd-'+id);
  const controls=s.querySelectorAll('[data-ms]');
  let ms=0,step=0,folded=false;
  const path=(id,d)=>get(id).setAttribute('d',d);
  function line(lo,hi,fn){
    let d='';
    for(let i=lo;i<=hi;i++)d+=(i===lo?'M':'L')+(i/2)+' '+(-fn(i/1300)).toFixed(3);
    return d;
  }
  const slow=t=>50.5*factors(t).slow;
  path('plus',line(0,325,slow)+line(975,1300,slow));
  path('fill',line(0,325,slow)+'L0 0Z'+line(975,1300,slow)+'L650 0Z');
  path('minus',line(325,975,slow));
  path('up',line(325,975,t=>-slow(t)));
  function draw(){
    s.dataset.fold=folded?'yes':'no';
    get('flip').textContent=folded?'还原慢变因子':'查看振幅';
    get('flip').setAttribute('aria-pressed',String(folded));
    for(const b of controls)b.setAttribute('aria-pressed',String(+b.dataset.ms===ms));
    const t=ms/1000,u=t*650,y=folded?-Math.abs(slow(t)):-slow(t);
    path('pin','M'+u+' -110V112');
    get('point').setAttribute('cx',u);get('point').setAttribute('cy',y);
    const part=(key,scale)=>line(0,1300,z=>scale*factors(t+.01*z)[key]);
    path('first',step?part('sum',35.5):part('first',35.5));
    path('second',step?'':part('second',35.5));
    path('ref',step?part('fast',71):'');
    get('label').textContent=step?'合位移（实）与快速余弦（虚）· 10 ms':'两个分振动的位移　·　10 ms';
  }
  controls.forEach(b=>b.onclick=()=>{ms=+b.dataset.ms;draw()});
  get('flip').onclick=()=>{folded=!folded;draw()};
  function sync(){
    if(deck.getCurrentSlide()!==s)return;
    step=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=step;
    ms=[500,0,500,500][step];folded=step===3;draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
