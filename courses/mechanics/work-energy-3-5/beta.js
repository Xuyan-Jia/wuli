// Allowed beta minus phase space, Q = 1 MeV, c = 1.
// Neglect recoil energy, Coulomb distortion and neutrino mass.
export function density(k){
  return Math.sqrt(k*(k+1.022))*(k+.511)*(1-k)**2;
}
export function partition(hundredths){
  return {electron:hundredths,neutrino:100-hundredths};
}
export function mountBeta(deck){
  const page=document.getElementById('we-3-5-03');
  const el=id=>page.querySelector('#beta-'+id);
  const slider=el('input');
  const ks=Array.from({length:361},(_,i)=>i/360);
  const peak=Math.max(...ks.map(density));
  const x=k=>90+720*k, y=k=>626-390*density(k)/peak;
  const points=ks.map(k=>x(k)+' '+y(k)).join('L');
  el('curve').innerHTML='<path d="M'+points+'Z" fill="url(#beta-ink)" opacity=".32"/>'+
    ks.filter((_,i)=>i%3===0).map(k=>'<path d="M'+x(k)+' 626V'+y(k)+'" stroke="#78e3db" opacity=".36" stroke-width="2.4"/>').join('')+
    '<path d="M'+points+'" fill="none" stroke="#92fff0" stroke-width="5"/>';
  function draw(){
    const {electron,neutrino}=partition(slider.valueAsNumber);
    const k=electron/100;
    const fmt=n=>(n/100).toFixed(2)+' MeV';
    el('dot').setAttribute('cx',x(k));
    el('dot').setAttribute('cy',y(k));
    el('ray').setAttribute('d','M'+x(k)+' 626V'+y(k));
    el('range').setAttribute('d','M90 780H'+x(k));
    el('rest').setAttribute('d','M'+x(k)+' 780H810');
    el('e').textContent='电子 '+fmt(electron);
    el('nu').textContent='反中微子 '+fmt(neutrino);
    slider.setAttribute('aria-valuetext',fmt(electron));
  }
  let stage=-1;
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(stage===n)return;
    page.dataset.beta=stage=n;
    el('kind').textContent=n?'连续谱 · 示意':'两体预言';
    if(n===0)slider.value=35;
    draw();
  }
  slider.oninput=draw;
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
