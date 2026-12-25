// SI units. The fixed slope rises by 3 m over a 5 m run along its surface.
export function account(s){
  return {pull:18*s,gravity:-12*s,friction:-2*s,kinetic:4*s,potential:12*s,mechanical:16*s};
}
const fmt=v=>Number(v.toFixed(1));
export function mountHaul(deck){
  const page=document.getElementById('we-3-4-08');
  const el=id=>page.querySelector('#haul-'+id);
  const slider=el('range');
  el('forest').innerHTML=Array.from({length:56},(_,i)=>{
    const x=i*9,y=462+32*Math.sin(i/10),scale=.26+.35*Math.sin(i*43)**2;
    return '<use href="#haul-pine" color="#1a455f" transform="translate('+x+' '+y+') scale('+scale+')"/>';
  }).join('');
  let stage=-1;
  const rows=[
    [['牵引力','沿坡向上，做正功'],['重力','竖直向下，做负功'],['摩擦力','沿坡向下，做负功']],
    [['外力功','绞车的牵引功'],['保守内力功','重力做的功'],['非保守内力功','滑动摩擦力做的功']],
    [['外力功','牵引力输入能量'],['势能增量','等于重力功的负值'],['机械能增量','牵引功与摩擦功之和']]
  ];
  const colors=['#ffcb74','#86ddd8','#ffa18a'];
  function draw(){
    const s=stage===3?slider.valueAsNumber/10:2.6;
    el('sled').setAttribute('transform','translate('+(156+96*s)+' '+(535-72*s)+') rotate(-36.86989765)');
    const a=account(s);
    el('s').textContent=fmt(s)+' m';
    slider.setAttribute('aria-valuetext',fmt(s)+' 米');
    el('total').textContent='ΔE = '+fmt(a.pull)+' J − '+fmt(-a.friction)+' J = '+fmt(a.mechanical)+' J';
    el('heat').textContent='摩擦使内能增加 '+fmt(-a.friction)+' J。';
    const values=[a.pull,a.potential,a.kinetic];
    el('ledger').innerHTML=colors.map((color,i)=>{
      const y=666+94*i;
      const label=stage===3?['牵引功','势能增量','动能增量'][i]:rows[stage][i][0];
      const detail=stage===3?
        '<rect x="240" y="'+(y-28)+'" width="460" height="24" fill="#23465b"/><rect x="240" y="'+(y-28)+'" width="'+460*values[i]/90+'" height="24" fill="'+color+'"/><text x="864" y="'+y+'" text-anchor="end">'+fmt(values[i])+' J</text>':
        '<text x="386" y="'+y+'">'+rows[stage][i][1]+'</text>';
      return '<text x="41" y="'+y+'" style="fill:'+color+'">'+label+'</text>'+detail;
    }).join('');
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===stage)return;
    page.dataset.haul=stage=n;
    slider.value=50;
    draw();
  }
  slider.oninput=draw;
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
