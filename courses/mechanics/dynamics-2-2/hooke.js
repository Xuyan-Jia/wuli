export function bindHooke(deck){
  const slide=document.getElementById('dyn-2-2-06');
  const lab=slide.querySelector('.hk');
  const el=id=>document.getElementById('hk-'+id);
  const slider=el('range');
  const groups=Array.from(lab.querySelectorAll('.hk-buttons'),g=>Array.from(g.querySelectorAll('button')));
  function add(parent,type,attrs,label){
    const n=document.createElementNS('http://www.w3.org/2000/svg',type);
    for(const [key,value] of Object.entries(attrs))n.setAttribute(key,value);
    if(label!==undefined)n.textContent=label;
    el(parent).append(n);
    return n;
  }
  const signed=n=>String(n).replace('-','−');
  for(let i=-50;i<=50;i++){
    const x=820+10*i;
    add('ticks','path',{d:'M'+x+' 398v'+(i%10===0?18:i%5===0?13:7),stroke:'#223642','stroke-width':i%10?1.5:3});
    if(!(i%10))add('ticks','text',{x,y:450},signed(i/10));
  }
  for(let i=-4;i<=4;i++){
    const x=i*54,y=i*38;
    add('grid','path',{d:'M'+x+' -152v304M-216 '+y+'h432',stroke:'#b6c6c2','stroke-width':1.5});
    if(!(i%2)&&i){
      add('grid','text',{x,y:i>0?-13:34},signed(i));
      add('grid','text',{x:i<0?25:-27,y:y+9},signed(-2*i));
    }
  }
  add('grid','text',{x:-18,y:32},'0');
  // Orthographic projection of a helix. Back and front turns have opposite shading.
  const turns=12;
  const back=[],front=[];
  for(const layer of [back,front]){
    for(let i=0;i<turns;i++){
      layer.push(add('coil','path',{stroke:layer===back?'#17313e':'url(#hk-steel)'}));
    }
  }
  function wind(end){
    const pitch=(end-144)/turns;
    for(let i=0;i<turns;i++){
      for(const layer of [back,front]){
        const path=[];
        for(let j=0;j<=32;j++){
          const t=(j+(layer===back?0:32))/64;
          const a=t*2*Math.PI;
          const x=144+pitch*(i+t)+Math.min(40,pitch*.64)*Math.sin(a);
          path.push((j?'L':'M')+x+' '+(280-58*Math.cos(a)));
        }
        layer[i].setAttribute('d',path.join(''));
      }
    }
  }
  let k=100;
  function select(group,index){
    groups[group].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  }
  function draw(){
    const cm=slider.valueAsNumber;
    const F=-k*cm/100;
    const x=820+100*cm;
    wind(x);
    el('cart').setAttribute('transform','translate('+x+' 0)');
    el('x').value='= '+signed(cm)+' cm';
    el('f').value='= '+signed(F)+' N';
    slider.setAttribute('aria-valuetext',cm+' 厘米');
    const length=40*Math.abs(F),head=Math.min(24,length*.48);
    el('arrow').setAttribute('transform','translate('+x+' 13) scale('+Math.sign(F)+' 1)');
    el('vector').setAttribute('d','M0 168H'+(length-head)+'V159L'+length+' 174L'+(length-head)+' 189V180H0Z');
    el('flabel').style.left=(x+20*F)+'px';
    for(const id of ['arrow','flabel'])el(id).style.visibility=F?'visible':'hidden';
    const y=19*k*4/100;
    el('line').setAttribute('d','M-216 '+(-y)+'L216 '+y);
    el('dot').setAttribute('cx',54*cm);
    el('dot').setAttribute('cy',-19*F);
    el('guide').setAttribute('d','M0 '+(-19*F)+'H'+54*cm+'V0');
    select(1,cm===-3?0:cm===3?1:-1);
    select(2,k===100?0:1);
    el('sign').value=F>0?'压缩，弹力向右，分量为正。':F<0?'伸长，弹力向左，分量为负。':'恢复原长，弹力为零。';
    el('check').value=cm!==3?'先把滑块移到 +3 cm。':k===100?'现在只有 3 N。试试另一根弹簧。':'达到目标！形变相同，劲度系数加倍，弹力也加倍。';
  }
  function vote(i){
    select(0,i);
    el('hint').value=['再想想，弹簧要向哪边恢复原长？','向右推，弹簧才能恢复原长。'][i]??'先判断，再看力的方向。';
  }
  groups.forEach((buttons,g)=>buttons.forEach((b,i)=>b.onclick=e=>{
    if(e.detail)b.blur();
    if(!g)return vote(i);
    if(g===1)slider.value=i?3:-3;
    else k=i?200:100;
    draw();
  }));
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    slider.value=[0,-3,3,3][step];
    k=100;
    vote(-1);
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
