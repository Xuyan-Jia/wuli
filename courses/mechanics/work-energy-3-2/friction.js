// Ground frame. During the first second v stays between 1 and 3 m/s,
// so neither belt setting reaches the no-slip regime.
export function crate(t,u){
  const force=2*Math.sign(u-2);
  const a=force/2, v=2+a*t, x=2*t+a*t*t/2;
  return {x,v,force,work:force*x,relative:v-u};
}
const fmt=n=>Number(n.toFixed(5));
const arrow=(x,y,dx,color)=>'<path stroke="'+color+'" stroke-width="7" fill="none" d="M'+x+' '+y+'h'+dx+'m'+(-18*Math.sign(dx))+' -11l'+(18*Math.sign(dx))+' 11 '+(-18*Math.sign(dx))+' 11"/>';
export function mountFriction(deck){
  const page=document.getElementById('we-3-2-04');
  const get=id=>page.querySelector('#fr-'+id);
  const input=get('time'),buttons=page.querySelectorAll('[data-belt]');
  const green='#7eecd9',red='#ff9177';
  let stage=-1,u=4;
  function belt(){
    const t=input.valueAsNumber/100;
    const {x,v,force,relative,work}=crate(t,u);
    const px=220+140*x,dir=Math.sign(force);
    get('seconds').textContent=t.toFixed(2)+' s';
    input.setAttribute('aria-valuetext',t.toFixed(2)+' 秒');
    get('moving').setAttribute('x',px);
    get('tread').setAttribute('transform','translate('+140*u*t+' 0)');
    get('rollers').innerHTML=Array.from({length:7},(_,i)=>
      '<g transform="translate('+(107+i*106)+' 509) rotate('+(140*u*t/43*180/Math.PI)+')"><circle r="43" fill="#295763" stroke="#82a9aa" stroke-width="3"/><path d="M-38 0H38M0 -38V38" stroke="#82a9aa" stroke-width="7"/><circle r="13" fill="#102933" stroke="#b6d2c5" stroke-width="4"/></g>').join('');
    get('arrows').innerHTML=(u?arrow(px,180,54*u,'#ffc168'):'')+
      '<text x="'+px+'" y="146" text-anchor="middle" class="fr-gold">带速 '+u+' m/s</text>'+
      arrow(px,292,54*v,green)+arrow(px+dir*70,390,force*55,red)+
      '<text x="'+px+'" y="255" text-anchor="middle" class="fr-green">箱速 '+fmt(v)+' m/s</text>'+
      '<text x="'+(px+dir*120)+'" y="352" text-anchor="middle" class="fr-red fr-italic">f</text>'+
      '<text x="425" y="657" text-anchor="middle">货箱相对带面向'+(relative<0?'左':'右')+'滑动</text>';
    get('caption').textContent='位移 '+fmt(x)+' m　 摩擦功 '+(work<0?'−':work>0?'+':'')+fmt(Math.abs(work))+' J';
    for(const b of buttons)b.setAttribute('aria-pressed',Number(b.dataset.belt)===u);
  }
  for(const b of buttons)b.onclick=()=>{u=Number(b.dataset.belt);belt()};
  input.oninput=belt;
  function update(){
    const next=page.querySelectorAll('.fragment.visible').length;
    if(next===stage)return;
    page.dataset.fr=stage=next;
    get('view').textContent=stage===3?'传送带　/　侧视':'固定地面　/　俯视';
    get('return').setAttribute('transform','translate(425 545) rotate('+(stage===2?180:0)+')');
    if(stage===3){u=4;input.value=100;belt()}
    else get('caption').textContent=['两条路径，同一位移','沿切线，摩擦力与速度反向','一周总功　−(6π + 12) J'][stage];
  }
  update();
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
