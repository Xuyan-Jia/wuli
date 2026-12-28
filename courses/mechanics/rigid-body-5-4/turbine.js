// Positive axes point forward, to port and up. Signs only, with equal moment arms.
export function couple(turn,spin){
  const port=turn*spin||0;
  return {port,front:port,rear:-port||0};
}
export function bindTurbine(deck){
  const page=document.getElementById('rb-5-4-24'),get=id=>page.querySelector('#tb-'+id);
  const turns=[...get('turn').children],spins=[...get('spin').children];
  let turn=1,spin=1,step=0;
  get('stacks').innerHTML=[303,389,475,561].map(x=>'<ellipse cx="'+x+'" rx="26" ry="20" fill="#fa673c" stroke="#ffdb9c" stroke-width="4"/><ellipse cx="'+x+'" rx="16" ry="12" fill="#102b40"/>').join('');
  let blades='';
  for(let i=0;i<18;i++){
    const h=53+Math.round(48*(i/17)**1.65),x=180-i*21;
    blades+='<rect x="'+x+'" y="'+(-h)+'" width="16" height="'+2*h+'" rx="3" fill="url(#tb-metal)" stroke="#8bb5c3" stroke-width="1.4"/>';
    for(const s of [-1,1])blades+='<path d="M'+x+' '+(s*h)+'l16 '+(-s*10)+'v'+(-s*11)+'l-16 10Z" fill="#cf945e"/>';
  }
  get('blades').innerHTML=blades;
  const attr=(id,k,v)=>get(id).setAttribute(k,v);
  function draw(){
    const {port,front,rear}=couple(turn,spin),rotor=step===2;
    attr('L','d','M430 160h'+(286*spin));
    attr('Llabel','x',spin>0?698:120);
    attr('M','d','M430 160v'+(-133*port));
    attr('Mlabel','y',port>0?57:284);
    for(const id of ['M','Mlabel'])get(id).style.display=step&&port?'':'none';
    get('forces').style.display=step>=2&&port?'':'none';
    attr('wake','transform',turn<0?'translate(0 320) scale(1 -1)':'translate(0 0)');
    get('wake').style.display=turn?'':'none';
    get('turnarc').style.display=turn?'':'none';
    attr('turnarc','transform',turn<0?'translate(-45 309) scale(1 -1)':'translate(0 0)');
    for(const [id,x,dir] of [['front',272,front],['rear',-272,rear]]){
      attr(id,'d','M'+x+' 0v'+(dir*(rotor?1:-1)*119));
      attr(id,'stroke',rotor?'#ffaf60':'#6ff9ec');
      attr(id,'marker-end',rotor?'url(#tb-orange)':'url(#tb-blue)');
    }
    get('result').textContent=port?(front>0?'后轴承向下，前轴承向上':'后轴承向上，前轴承向下'):'两轴承的回转附加力为零';
    turns.forEach((b,i)=>b.setAttribute('aria-pressed',turn===1-i));
    spins.forEach((b,i)=>b.setAttribute('aria-pressed',spin===1-2*i));
  }
  turns.forEach((b,i)=>b.onclick=()=>{turn=1-i;draw();});
  spins.forEach((b,i)=>b.onclick=()=>{spin=1-2*i;draw();});
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.tb-cues .visible').length;
    page.dataset.step=step;turn=spin=1;draw();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
