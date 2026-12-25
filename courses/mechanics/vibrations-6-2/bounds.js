const rad=Math.PI/180;
export function synthesis(deg,swap=false){
  const [a,b]=swap?[2,4]:[4,2];
  const c=a+b*Math.cos(deg*rad),s=b*Math.sin(deg*rad);
  return {a,b,A:Math.hypot(c,s),x:t=>c*Math.cos(2*Math.PI*t)-s*Math.sin(2*Math.PI*t)};
}
export function mountBounds(deck){
  const page=document.getElementById('mv-6-2-03');
  const get=id=>page.querySelector('#bd-'+id);
  const phase=get('phase');
  let swap=false;
  const curve=(n,fn)=>Array.from({length:n+1},(_,i)=>(i?'L':'M')+648*i/n+' '+fn(i).toFixed(3)).join('');
  get('curve').setAttribute('d',curve(360,i=>-36*synthesis(i).A));
  for(let i=0;i<=360;i+=3){
    const seg=document.createElementNS('http://www.w3.org/2000/svg','path');
    const A=synthesis(i).A;
    seg.setAttribute('d','M'+1.8*i+' 0v'+(-36*A));
    seg.setAttribute('stroke','hsl('+(19+41*(A-2))+' 52% 42%)');
    seg.setAttribute('stroke-width',2.2+.8*Math.cos(i*rad));
    get('band').append(seg);
  }
  function draw(){
    const d=+phase.value,{a,b,A,x}=synthesis(d,swap);
    page.dataset.swap=swap?'yes':'no';
    get('a').value=a;get('b').value=b;
    get('deg').value=d+'°';
    get('value').value=Number.isInteger(A)?' = '+A:A.toFixed(2)==='6.00'?' < 6':A.toFixed(2)==='2.00'?' > 2':' ≈ '+A.toFixed(2);
    get('point').setAttribute('cx',1.8*d);
    get('point').setAttribute('cy',-36*A);
    get('link').setAttribute('d','M'+1.8*d+' 0V'+(-36*A));
    get('wave').setAttribute('d',curve(648,i=>-14*x(i/324)));
    get('zero').setAttribute('cy',-14*x(0));
    get('limits').setAttribute('d','M0 '+14*A+'H648M0 '+(-14*A)+'H648');
    get('switch').textContent=swap?'还原例题':'交换两个分振幅';
  }
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    const beat=page.querySelectorAll('.fragment.visible').length;
    page.dataset.beat=beat;phase.value=[90,0,180,180][beat];
    swap=false;draw();
  }
  phase.oninput=draw;
  get('reset').onclick=sync;
  get('switch').onclick=()=>{swap=!swap;draw()};
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
