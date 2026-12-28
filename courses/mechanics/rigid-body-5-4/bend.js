// Flat road, steady turn, single contact. Forces are in units of weight.
export function corner(v,R=20,g=10,mu=.5){
  const ratio=v*v/(g*R);
  return {ratio,theta:Math.atan(ratio),limit:Math.sqrt(mu*g*R)};
}
export function bindBend(deck){
  const page=document.getElementById('rb-5-4-23'),get=id=>page.querySelector('#bk-'+id);
  const speed=get('speed'),compare=get('compare'),note=get('note'),intro=note.textContent;
  let step=0,upright=false;
  function draw(){
    const v=+speed.value,{theta,ratio,limit}=corner(v);
    const a=upright?0:theta,deg=a*180/Math.PI;
    const attr=(id,key,value)=>get(id).setAttribute(key,value);
    const scale=upright?168:240,x=scale*ratio;
    attr('normal','d','M0 0V-'+scale);
    attr('weight','d','M0 0V'+scale);
    attr('mg','y',scale-28);
    attr('n','y',12-scale);
    attr('extension','d','M'+x+' '+(-scale)+'L'+370*Math.cos(a)*ratio+' '+(-370*Math.cos(a)));
    attr('guide','d','M0 '+(-scale)+'h'+x);
    get('guide').style.display=step===3?'':'none';
    get('theta').style.display=step===3?'':'none';
    get('arc').style.display=step===3?'':'none';
    attr('lean','transform','translate(228 750) rotate('+deg+')');
    attr('mass','transform','translate('+370*Math.sin(a)+' '+(-370*Math.cos(a))+')');
    attr('friction','d','M0 0H'+x);
    attr('f','x',x-17);
    attr('total','d','M0 0L'+x+' '+(-scale));
    attr('arc','d','M0 -125A125 125 0 0 1 '+125*Math.sin(a)+' '+(-125*Math.cos(a)));
    attr('theta','x',Math.max(12,155*Math.tan(a/2)-11));
    get('diagram').style.display=step?'':'none';
    get('tilt').style.display=step>=2?'':'none';
    get('rider').style.opacity=step?'.61':'1';
    compare.textContent=upright?'切换到内倾':'切换到直立';
    get('v').value=v.toFixed(1)+' m/s';
    get('read').textContent='所需倾角 '+deg.toFixed(1)+'°　所需摩擦力 '+ratio.toFixed(3)+' mg';
    get('state').textContent=v>limit?'抓地力不足，无法沿原弯道行驶':v===limit?'恰好达到静摩擦极限':'所需摩擦力小于最大静摩擦力';
    note.textContent=step===4?'图示为过弯所需的力和倾角，超限会打滑。':intro;
  }
  compare.onclick=()=>{upright=!upright;draw();};
  speed.oninput=draw;
  speed.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.bk-cues .visible').length;
    page.dataset.step=step;speed.value=10;upright=step===2;draw();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
