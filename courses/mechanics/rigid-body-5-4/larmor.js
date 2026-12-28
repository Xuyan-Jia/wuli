// B is signed relative to the original field along +z. Electron gamma is negative.
const {sin,cos,PI,sqrt,hypot,atan2}=Math;
const theta=55*PI/180,e=20*PI/180,r=261,a=r*sin(theta),z=r*cos(theta);
const start=12*PI/180;
export function vector(t,field){
  const phi=start+2*PI*t*field;
  return {x:a*cos(phi),y:a*sin(phi),z,angle:360*t*field};
}
function project(p){return [p.x,-p.z*cos(e)-p.y*sin(e)];}
function arrow(length){
  return 'M0-4H'+(length-24)+'v-8l24 12-24 12v-8H0Z';
}
export function bindLarmor(deck){
  const page=document.getElementById('rb-5-4-25'),get=k=>page.querySelector('#lm-'+k);
  const clock=get('time'),play=get('play'),modes=[...get('modes').children];
  const attr=(id,k,v)=>get(id).setAttribute(k,v);
  const label=(id,x,y)=>{attr(id,'x',x);attr(id,'y',y);};
  let step=0,field=1,frame=0;
  const h=-z*cos(e),b=a*sin(e);
  attr('initial','d','M0 0L'+project(vector(0,1)).join(' '));
  attr('ring','cy',h);attr('ring','rx',a);attr('ring','ry',b);
  const u=a*sqrt(1-(b/h)**2),v=h-b*b/h;
  attr('shade','d','M0 0L'+u+' '+v+'A'+a+' '+b+' 0 1 0 '+(-u)+' '+v+'Z');
  let grid='';
  for(let i=1;i<12;i++){
    const lat=PI*i/12,w=r*sin(lat);
    grid+='<ellipse rx="'+w+'" ry="'+w*sin(e)+'" cy="'+(-r*cos(lat)*cos(e))+'"/>';
  }
  for(let i=0;i<12;i++){
    const phi=i*PI/12;
    let d='M';
    for(let j=0;j<=96;j++){
      const t=j*PI/48;
      d+=project({x:r*cos(t)*cos(phi),y:r*cos(t)*sin(phi),z:r*sin(t)}).map(n=>n.toFixed(1)).join(' ')+' ';
    }
    grid+='<path d="'+d+'Z"/>';
  }
  get('grid').innerHTML=grid;
  get('trail').innerHTML=Array.from({length:24},(_,i)=>'<path opacity="'+((i+1)/26)+'" stroke-width="'+(2+i/3)+'"/>').join('');
  const trail=[...get('trail').children];
  function draw(){
    const t=+clock.value/1000,p=vector(t,field),[x,y]=project(p);
    const angle=atan2(y,x)*180/PI;
    attr('spin','d',arrow(hypot(x,y)));attr('spin','transform','rotate('+angle+')');
    label('s',x+(x< -30?-43:12),y-6);
    attr('moment','transform','rotate('+(angle+180)+') scale('+(hypot(x,y)/r)+' 1)');
    label('mu',-x*.68-42,-y*.68+25);
    if(step===2){
      const dx=-p.y,dy=-p.x*sin(e),scale=130/hypot(dx,dy);
      attr('arrow','d',arrow(130));attr('arrow','transform','translate('+x+' '+y+') rotate('+(atan2(dy,dx)*180/PI)+')');
      label('m',x+dx*scale+14,y+dy*scale+4);
    }
    if(step>=3){
      const span=Math.min(t,.65/Math.abs(field)),pts=[];
      for(let i=0;i<=48;i++)pts.push(project(vector(t-span+i*span/48,field)).join(' '));
      trail.forEach((path,i)=>path.setAttribute('d','M'+pts.slice(2*i,2*i+3).join('L')));
    }
    const degrees=Math.round(p.angle);
    get('read').textContent='转角　'+(degrees>0?'+':degrees<0?'−':'')+Math.abs(degrees)+'°';
    get('clock').value=t.toFixed(3)+' T₀';
    play.textContent=frame?'暂停':t===1?'重放':'播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function run(){
    stop();if(clock.value==='1000')clock.value=0;
    const origin=performance.now()-8*clock.value;
    function tick(now){
      clock.value=(now-origin)/8;
      frame=clock.value==='1000'?0:requestAnimationFrame(tick);draw();
    }
    frame=requestAnimationFrame(tick);draw();
  }
  function select(i){
    stop();field=[1,2,-1][i];
    modes.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    attr('field','transform','scale(1 '+Math.sign(field)+')');
    get('fieldname').textContent=['磁场向上，周期为 T₀','磁场向上，周期为 T₀ / 2','磁场向下，周期为 T₀'][i];
    draw();
  }
  play.onclick=()=>{if(frame){stop();draw();}else run();};
  modes.forEach((b,i)=>b.onclick=()=>select(i));
  clock.oninput=()=>{stop();draw();};
  clock.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.lm-cues .visible').length;page.dataset.step=step;
    for(const id of ['mu','moment'])get(id).style.display=step===1||step===2?'':'none';
    get('torque').style.display=step===2?'':'none';
    get('orbit').style.display=step>=2?'':'none';
    get('initial').style.display=step===4?'':'none';
    get('trail').style.display=step>=3?'':'none';
    clock.value=step===4?250:step===3?350:0;
    select(0);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){stop();draw();}});
  sync();
}
