// Horizontal motion, SI units. Choose right as positive in every frame.
export function observe(u,t){
  const start=2-u, end=start+t;
  const dx=start*t+t*t/2;
  return {start,end,dx,work:2*dx,k0:start**2,k1:end**2};
}
const fmt=(n,sign=false)=>(n<0?'−':sign&&n>0?'+':'')+Number(Math.abs(n).toFixed(5));
export function mountPort(deck){
  const page=document.getElementById('we-3-3-02'), get=id=>page.querySelector('#'+id);
  const time=get('elapsed'),scale=170;
  get('meter').innerHTML=Array.from({length:39},(_,i)=>{
    const n=i-19,x=700+n*scale/5;
    return '<path d="M'+x+' 258v'+(n%5?10:22)+'" stroke="#abc5c1" stroke-width="3"/>'+
      (n%5?'':'<text x="'+x+'" y="323" fill="#ffe4b7">'+fmt(n/5)+'</text>');
  }).join('')+'<text x="1515" y="323" fill="#ffe4b7">x / m</text>';
  let scene=-1;
  function draw(){
    const t=time.valueAsNumber/20,u=[0,0,4,2.5,0][scene];
    const {start,end,dx,k0,k1,work}=observe(u,t);
    const move=(id,x)=>get(id).setAttribute('transform','translate('+x+' 0)');
    move('parcel',700+scale*dx);
    move('wharf',-scale*u*t);
    move('treads',scale*(4-u)*t);
    get('observer').textContent=['地面视角　向右为正','加速度　2 N ÷ 2 kg = 1 m/s²','观察者向右匀速 4 m/s','观察者向右匀速 2.5 m/s','同一秒内　向右为正'][scene];
    get('instant').textContent=t.toFixed(2)+' s';
    get('distance').textContent='位移　'+fmt(dx,true)+' m';
    get('speeds').textContent='速度　'+fmt(start)+' → '+fmt(end)+' m/s';
    get('energy').textContent='动能　'+fmt(k0)+' → '+fmt(k1)+' J';
    get('netWork').textContent='合力做功　2 × '+(dx<0?'('+fmt(dx)+')':fmt(dx))+' = '+fmt(work,true)+' J';
    get('gainK').textContent='动能增量　'+fmt(k1)+' − '+fmt(k0)+' = '+fmt(k1-k0,true)+' J';
    if(t!==1){
      get('netWork').textContent='合力做功　'+fmt(work,true)+' J';
      get('gainK').textContent='动能增量　'+fmt(k1-k0,true)+' J';
    }
  }
  function update(){
    const next=page.querySelectorAll('.fragment.visible').length;
    if(next===scene)return;
    page.dataset.scene=scene=next;
    time.value=20;
    draw();
  }
  time.oninput=draw;
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
