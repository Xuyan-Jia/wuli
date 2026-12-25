export function bindLantern(deck){
  const slide=document.getElementById('dyn-2-2-05');
  const lab=slide.querySelector('.lantern');
  const el=id=>document.getElementById('ln-'+id);
  const slider=el('range');
  const votes=lab.querySelectorAll('button');
  function add(parent,type,attrs){
    const node=document.createElementNS('http://www.w3.org/2000/svg',type);
    for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
    el(parent).append(node);
  }
  let seed=817;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<170;i++){
    add('land','circle',{cx:rand()*950,cy:rand()*600,r:.4+rand()*1.6,fill:'#ffeec1',opacity:.2+rand()*.7});
  }
  for(let i=0;i<5;i++){
    let d='M0 900';
    for(let x=0;x<=1600;x+=6){
      const y=675+50*i-52*Math.cos(x/106+5*i)-20*Math.sin(x/41+i)-8*rand();
      d+='L'+x+' '+y;
    }
    add('land','path',{d:d+'L1600 900Z',fill:['#614763','#453559','#342a4c','#1a2242','#0c1732'][i]});
  }
  for(let y=26;y<280;y+=8){
    add('ribs','path',{d:'M-152 '+y+'q152 '+((y-151)*.27)+' 304 0','stroke-width':1.6,opacity:.52});
  }
  for(let x=-120;x<=120;x+=40){
    add('ribs','path',{d:'M0 18Q'+(2*x)+' 151 0 284',opacity:.24});
  }
  function place(id,x,y){
    el(id).setAttribute('transform','translate('+x+' '+y+')');
  }
  function draw(){
    const deg=slider.valueAsNumber, theta=deg*Math.PI/180;
    const c=Math.cos(theta),s=Math.sin(theta);
    // Static symmetric suspension. Fixed rope length 350 px, scale 15 px/N.
    const T=5/c, x=350*s,y=108+350*c,dx=15*T*s;
    place('lamp',450,y);
    place('left',450-x,108);
    place('right',450+x,108);
    for(const id of ['lines','twist']){
      el(id).setAttribute('d','M'+(450-x)+' 108L450 '+y+'L'+(450+x)+' 108');
    }
    for(const [id,sign] of [['a',-1],['b',1]]){
      const len=15*T;
      el(id).setAttribute('transform','rotate('+sign*deg+')');
      el(id).setAttribute('d','M-6 0V'+(23-len)+'H-15L0 '+(-len)+'L15 '+(23-len)+'H6V0Z');
    }
    place('t1',-dx-48,-31);
    place('t2',dx+17,-31);
    el('guide').setAttribute('d','M0 0V-154M'+(-dx)+' -75H'+dx);
    el('arc').setAttribute('d','M0 -53A53 53 0 0 1 '+53*s+' '+(-53*c));
    place('theta',Math.min(69,125*Math.tan(theta/2)-10),-106);
    el('deg').value='= '+deg+'°';
    el('value').value='= '+T.toFixed(2)+' N';
    el('tell').value=deg===60?'恰好相等！每根绳的竖直分力仍为 5 N。':
      deg<60?'张力小于灯重。试着再拉远吊点。':'张力超过灯重。试着让吊点靠近。';
    slider.setAttribute('aria-valuetext',deg+' 度');
  }
  function vote(k){
    votes.forEach((v,i)=>v.setAttribute('aria-pressed',String(i===k)));
    el('hint').value=['绳越接近水平，向上分力占比如何？','灯重没变，拉力的方向变了吗？','能用力的分解说明理由吗？'][k]??'先预测，再看灯的受力。';
  }
  votes.forEach((b,i)=>b.onclick=e=>{vote(i);if(e.detail)b.blur();});
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(!step)vote(-1);
    slider.value=45;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
