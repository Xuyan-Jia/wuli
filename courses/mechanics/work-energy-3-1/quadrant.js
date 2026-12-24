// Position on the quarter circle in metres. Positive y points up.
const R=4, force=2, turn=Math.PI/2;
function sample(t) {
  return {x:-R*Math.cos(t), y:R*Math.sin(t), fx:force*Math.sin(t), fy:force*Math.cos(t)};
}
export function partition(n) {
  let sum=0;
  const points=Array.from({length:n+1},(_,i)=>sample(turn*i/n));
  for(let i=0;i<n;i++){
    const p=points[i], q=points[i+1];
    sum+=p.fx*(q.x-p.x)+p.fy*(q.y-p.y);
  }
  return {sum,points};
}
export function mountQuadrant(deck){
  const page=document.getElementById('we-3-1-04');
  const get=id=>page.querySelector('#q-'+id);
  const buttons=[...get('presets').children];
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  // Static quadrant engraving; the inner plotting radius is 430 pixels.
  get('grid').innerHTML=[86,172,258,344,430,459,501,527,535].map(r=>
    '<path d="M-'+r+' 0A'+r+' '+r+' 0 0 1 0 -'+r+'" opacity="'+(r<430?.24:.72)+'"/>').join('')+
    seq(91,i=>'<path transform="rotate('+i+')" d="M-500 0H-'+(i%5?486:461)+'" stroke-width="'+(i%5?1:3)+'"/>')+
    seq(10,i=>'<path transform="rotate('+i*10+')" d="M-460 0H-70" opacity=".19"/>');
  get('stars').innerHTML=seq(190,i=>{
    const x=(i*227.43)%825, y=(i*i*17.41+58)%890;
    return '<circle fill="#f5eaca" opacity="'+(.2+(i%5)/8)+'" cx="'+x+'" cy="'+y+'" r="'+(.75+i%3*.45)+'"/>';
  });
  const pos=p=>[630+430*p.x/R,650-430*p.y/R];
  const line=(p,q,color,width,arrow)=>'<path d="M'+p+'L'+q+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" '+(arrow?'marker-end="url(#q-'+arrow+')"':'')+'/>';
  const text=(x,y,s,cls)=>'<text x="'+x+'" y="'+y+'" class="'+cls+'">'+s+'</text>';
  function render(n,stage){
    const {sum,points}=partition(n);
    let art='';
    if(stage!==3){
      art+=seq(n,i=>line(pos(points[i]),pos(points[i+1]),'#89f3e6',n>8?4:7,n<=4?'mint':''));
    }
    const forceIndices=stage===0||stage===3?[0,1,2,3,4]:Array.from({length:Math.min(n,4)},(_,i)=>i*n/Math.min(n,4));
    for(const i of forceIndices){
      const p=stage===0||stage===3?sample(turn*i/4):points[i];
      const [x,y]=pos(p);
      const len=stage===1?208:128;
      art+=line([x,y],[x+len*p.fx/force,y-len*p.fy/force],'#ff916e',7,'coral');
    }
    if(stage===3) {
      const p=sample(turn/2), [x,y]=pos(p);
      art+=line([x+15,y+15],[x+67,y-37],'#89f3e6',7,'mint');
      art+=text(x+81,y+8,'dr','q-displacement');
    }
    art+=points.map(p=>{const [x,y]=pos(p);return '<circle cx="'+x+'" cy="'+y+'" r="'+(n>=16?5:8)+'" fill="#fff4c4" stroke="#082532" stroke-width="2"/>'}).join('');
    if(stage===0)art+=text(122,558,'Fₐ','q-arrow')+text(437,462,'Δr','q-displacement');
    if(stage===1)art+=text(120,488,'F₁','q-arrow')+text(300,542,'Δr₁','q-displacement');
    if(stage===3)art+=text(130,556,'F','q-arrow');
    get('motion').innerHTML=art;
    get('count').textContent='n = '+n;
    get('total').textContent=sum.toFixed(3)+' J';
    for(const b of buttons)b.setAttribute('aria-pressed',Number(b.textContent)===n);
  }
  for(const b of buttons)b.onclick=()=>render(Number(b.textContent),2);
  let stage=-1;
  function update(){
    const next=page.querySelectorAll('.fragment.visible').length;
    if(next===stage)return;
    page.dataset.cut=stage=next;
    render([1,2,4,4][stage],stage);
  }
  update();
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
