export function sled(f){
  const tension=50,cos=.8,s=4;
  const pull=tension*cos*s,drag=-f*s;
  return {pull,drag,net:pull+drag};
}
export function mountSnow(deck){
  const page=document.getElementById('we-3-1-06');
  const buttons=page.querySelectorAll('[data-friction]');
  function draw(f){
    const {pull,drag,net}=sled(f);
    page.querySelector('#sn-friction').setAttribute('d','M0 0H-'+2.5*f+'m22 -12 -22 12 22 12');
    page.querySelector('#sn-f-label').textContent='f = '+f+' N';
    page.querySelector('#sn-sum').textContent='总功 '+(net<0?'−':'')+Math.abs(net)+' J';
    page.querySelector("#sn-balance").textContent="拉力做功 "+pull+" J，摩擦力做功 −"+Math.abs(drag)+" J。";
    for(const b of buttons)b.setAttribute('aria-pressed',Number(b.dataset.friction)===f);
  }
  for(const b of buttons)b.onclick=()=>draw(Number(b.dataset.friction));
  let step=-1;
  function update(){
    const next=page.querySelectorAll('.fragment.visible').length;
    if(step===next)return;
    page.dataset.snow=step=next;
    draw(20);
  }
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
