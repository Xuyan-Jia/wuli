// SI units. L = 2 m, rho = 1 kg/m, g = 10 m/s². Sliding starts at b = 1 m.
export function chainAt(cm){
  const y=cm/100;
  const gravity=10*y,limit=6*(2-y),friction=4*(2-y);
  const Ag=5*(y*y-1),Af=-2*(y-1)*(3-y);
  return {gravity,limit,friction,Ag,Af,speed:cm>=100?Math.sqrt(Ag+Af):null};
}
const num=x=>Number(x.toFixed(4)).toString().replace('-','−');
export function mountChain(deck){
  const page=document.getElementById('we-3-3-04');
  const get=id=>page.querySelector('#ch-'+id),input=get('length');
  let phase=-1;
  function draw(){
    const cm=input.valueAsNumber,y=cm/100;
    const {gravity,limit,friction,Ag,Af,speed}=chainAt(cm);
    const top=270*(2-y),start=602-top,end=180+270*y;
    // Measure every link centre by arclength along the same ideal right-angle path.
    let links='';
    for(let i=0;i<30;i++){
      const s=(i+.5)*18-top;
      const x=602+Math.min(0,s),v=180+Math.max(0,s);
      links+='<use href="#ch-'+(i%2?'pin':'link')+'" transform="translate('+x+' '+v+') rotate('+(s>=0?90:0)+')"/>';
    }
    get('links').innerHTML=links;
    get('dims').setAttribute('d',(top?'M'+start+' 142v-42m0 20H602m0-20v42':'')+'M644 180h46m-24 0V'+end+'m-22 0h46');
    const variable=phase<2?'b':'y';
    get('top').setAttribute('x',Math.min(573,602-top/2));
    get('top').textContent=top?'ℓ − '+variable:'';
    get('side').setAttribute('y',(180+end)/2+12);
    get('side').textContent=variable;
    const rows=[
      ['总长','ℓ = 2 m','初始下垂长度','b = 1 m','均质链条　·　侧视'],
      ['下垂段重力',num(gravity)+' N','最大静摩擦力',num(limit)+' N',cm<75?'可以保持静止':cm===75?'临界静止　b = 0.75 m':'松手后将向下滑动'],
      ['下垂段重力',num(gravity)+' N','滑动摩擦力大小',num(friction)+' N','b = 1 m　　μ = 0.40'],
      ['重力做功','+15 J','摩擦力做功','−2 J','从 b = 1 m 到 ℓ = 2 m'],
      ['累计重力功',num(Ag)+' J','累计摩擦功',num(Af)+' J','当前速率　'+speed?.toFixed(2)+' m/s']
    ];
    ['name-a','value-a','name-b','value-b','status'].forEach((id,i)=>get(id).textContent=rows[phase][i]);
    get('label').textContent=phase===1?'初始下垂长度 b':'下垂长度 y';
    get('read').textContent=y.toFixed(2)+' m';
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===phase)return;
    page.dataset.chain=phase=n;
    input.min=n===1?25:100;
    input.max=n===1?150:200;
    input.value=[100,75,150,200,200][n];
    draw();
  }
  input.oninput=draw;
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
