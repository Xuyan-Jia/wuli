// m = 1 kg, L = 1 m, g = 10 m/s². From left to right, angle from downward vertical.
export function passage(deg){
  const a=deg*Math.PI/180;
  const work=Math.abs(deg)===60?0:10*(Math.cos(a)-.5);
  const power=-10*Math.sin(a)*Math.sqrt(2*work);
  return {work,power:power||0};
}
export function turningPoint(percent){
  const height=.5*(1-percent/100);
  return {height,angle:Math.acos(1-height),internal:percent/20};
}
const point=a=>[450+450*Math.sin(a),110+450*Math.cos(a)];
export function mountArc(deck){
  const page=document.getElementById('we-3-5-07');
  const el=id=>page.querySelector('#arc-'+id);
  const angle=el('angle'),loss=el('loss');
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  el('stars').innerHTML=repeat(56,i=>{
    const x=21+i*137%852,y=28+i*i*37%238;
    return x>600?'':'<circle cx="'+x+'" cy="'+y+'" r="'+(1+i%3/2)+'" opacity=".54"/>';
  });
  el('water').innerHTML=repeat(44,i=>{
    const x=170+i*171%560,y=716+i*17%65;
    return '<path d="M'+x+' '+y+'h'+(12+i*13%82)+'" opacity="'+(.5-(y-716)/150)+'"/>';
  });
  // Equal time samples from the exact pendulum equation, down to the first bottom.
  let a=-Math.PI/3,w=0;
  el('ghosts').innerHTML=repeat(11,()=>{
    const [x,y]=point(a);
    for(let j=0;j<50;j++){w-=.01*Math.sin(a);a+=.001*w}
    return '<circle cx="'+x+'" cy="'+y+'" r="17"/>';
  });
  let stage=-1;
  function draw(){
    const deg=angle.valueAsNumber,p=loss.valueAsNumber;
    const {work,power}=passage(deg);
    const turn=turningPoint(p);
    const [x,y]=point(stage===3?turn.angle:stage===2?deg*Math.PI/180:0);
    el('ball').setAttribute('transform','translate('+x+' '+y+')');
    el('thread').setAttribute('d','M450 110L'+x+' '+y);
    el('trace').setAttribute('d',stage===2&&deg===-60?'M60 335':'M60.288568 335A450 450 0 0 0 '+x+' '+y);
    el('level').setAttribute('d','M450 '+y+'H'+x);
    el('b').setAttribute('x',x);
    el('b').setAttribute('y',y-54);
    el('angle-out').textContent=deg+'°';
    el('loss-out').textContent=p+'%';
    angle.setAttribute('aria-valuetext',deg+' 度');
    loss.setAttribute('aria-valuetext',p+'%');
    el('read').textContent=[
      '从静止释放　·　等时记录',
      '最低点　·　速度与重力垂直',
      '重力累计功 '+work.toFixed(2)+' J　　瞬时功率 '+power.toFixed(2)+' W',
      '回升高度 '+(turn.height*100).toFixed(1)+' cm　　内能增加 '+turn.internal.toFixed(2)+' J'
    ][stage];
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===stage)return;
    page.dataset.arc=stage=n;
    if(n===0){angle.value=-30;loss.value=20}
    draw();
  }
  angle.oninput=loss.oninput=draw;
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
