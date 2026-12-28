// Orthographic view from negative y, elevated 22 degrees.
const {PI,sin,cos,atan2,hypot}=Math,tilt=33*PI/180,e=22*PI/180;
const R=510*sin(tilt),H=510*cos(tilt),start=-52*PI/180;
export function pose(progress,speed){
  const sweep=PI*progress/speed,phi=start+sweep;
  return {sweep,spin:32*PI*progress*speed,phi,
    x:sin(tilt)*cos(phi),y:sin(tilt)*sin(phi),z:cos(tilt)};
}
function paint(c,step,p){
  const {x,y,z,phi,spin}=p,mint='#90f1db',gold='#ffcb79',ivory='#fff4db';
  const X=x,Y=-z*cos(e)-y*sin(e),depth=z*sin(e)-y*cos(e),length=hypot(X,Y);
  const at=d=>[d*X,d*Y],ring=a=>[R*cos(a),-H*cos(e)-R*sin(a)*sin(e)];
  const O=[0,0],tip=ring(phi),mid=[0,-H*cos(e)];
  function line(a,b,color,w=3,dash=[]){
    c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineWidth=w;c.strokeStyle=color;c.setLineDash(dash);c.stroke();c.setLineDash([]);
  }
  function arrow(a,b,color){
    const t=atan2(b[1]-a[1],b[0]-a[0]);
    line(a,[b[0]-15*cos(t),b[1]-15*sin(t)],color,5);
    c.save();c.translate(...b);c.rotate(t);c.fillStyle=color;c.beginPath();c.moveTo(0,0);c.lineTo(-24,10);c.lineTo(-24,-10);c.fill();c.restore();
  }
  function label(s,a,color=ivory,size=42){
    c.font='italic '+size+'px KaTeX_Main,serif';c.lineWidth=7;c.strokeStyle='#08252d';
    c.strokeText(s,...a);c.fillStyle=color;c.fillText(s,...a);
  }
  function dot(a,r,color){c.beginPath();c.arc(...a,r,0,2*PI);c.fillStyle=color;c.fill();}
  function arc(a,b,color,width){
    c.beginPath();for(let i=0;i<=96;i++)c.lineTo(...ring(a+(b-a)*i/96));
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  c.setTransform(2,0,0,2,734,1140);c.clearRect(-367,-570,800,640);
  for(let i=1;i<=5;i++){
    c.beginPath();c.ellipse(0,0,i*57,i*11,0,0,2*PI);c.strokeStyle='#578d914d';c.lineWidth=2;c.stroke();
  }
  line(O,[0,-534],'#a0cac8',2,[10,9]);label('z',[14,-507]);
  line(O,ring(phi+PI),'#638e90',2,[9,9]);
  c.setLineDash([10,7]);arc(0,2*PI,'#a3d7d2',3);c.setLineDash([]);
  if(step===0||step===4){
    arc(start,phi,gold,6);dot(ring(start),7,gold);
  }
  // Build the turned brass spindle and lacquered rotor as coaxial sections.
  c.save();c.rotate(atan2(Y,X)+PI/2);
  const brass=['#633415','#ffcd7d','#fff1c4','#ca8240','#7c4327','#ffd584'];
  const enamel=['#051821','#126363','#3d9490','#105458','#06222c','#318482'];
  function band(a,b,r,s,colors){
    const m=Math.max(r,s),g=c.createLinearGradient(-m,0,m,0);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
    c.fillStyle=g;c.beginPath();
    c.ellipse(0,-a*length,r,Math.abs(depth)*r,0,0,PI);
    c.ellipse(0,-b*length,s,Math.abs(depth)*s,0,PI,2*PI);c.closePath();c.fill();
  }
  function disk(h,r,color){
    c.beginPath();c.ellipse(0,-h*length,r,Math.abs(depth)*r,0,0,2*PI);c.fillStyle=color;c.fill();
  }
  function lower(){
    band(0,64,0,21,brass);band(62,157,20,26,enamel);band(126,145,32,33,brass);
    band(145,209,30,145,enamel);band(200,212,125,152,brass);
  }
  function upper(){
    band(267,395,23,14,brass);band(365,382,20,19,enamel);disk(395,14,gold);
  }
  if(depth>=0)lower();else upper();
  band(212,262,152,152,enamel);band(218,224,153,153,brass);band(250,266,153,150,brass);
  // Screen horizontal in rotor coordinates follows n cross viewing direction.
  const offset=atan2(cos(tilt)*sin(phi)*cos(e)+sin(tilt)*sin(e),cos(phi)*cos(e));
  const face=depth>=0?266:212;
  for(const [r,col] of [[150,'#bf8041'],[145,'#ffe4a4'],[140,'#0c383d'],[127,'#52938b'],[124,'#07292f'],[89,'#c68a4e'],[85,'#15494d']])disk(face,r,col);
  c.save();c.translate(0,-face*length);c.scale(1,-depth);c.rotate(spin+offset);
  for(let i=0;i<48;i++){
    line([i%6?131:118,0],[138,0],ivory,2);
    c.rotate(PI/24);
  }
  line([30,0],[137,0],gold,13);dot([110,0],10,ivory);
  c.restore();
  if(depth>=0){disk(266,49,'#bf8547');disk(266,41,'#ffdb99');}
  if(depth>=0)upper();else lower();
  c.restore();
  dot(O,8,ivory);label('O',[-52,30]);
  if(step===0||step===4){
    line(at(395),tip,mint,5);dot(tip,10,mint);return;
  }
  arrow(O,tip,mint);label('L',[tip[0]-21,tip[1]-26],mint);
  if(step===1){
    const C=at(220);
    arrow(C,[C[0],C[1]+151],'#ff9784');dot(C,8,ivory);
    label('C',[C[0]-48,C[1]+6]);label('mg',[C[0]+16,C[1]+148],'#ff9784');
    const end=[tip[0]-192*sin(phi),tip[1]-192*cos(phi)*sin(e)];
    arrow(tip,end,gold);label('M',[end[0]-8,end[1]-14],gold);
  }else{
    line(mid,tip,gold,4);dot(mid,6,gold);
    const a=atan2(X,-Y);
    c.beginPath();c.arc(0,0,117,-PI/2,-PI/2+a);c.strokeStyle=ivory;c.lineWidth=3;c.stroke();
    label('θ',[9,-127]);
    if(step===2){
      const b=phi+.50;
      line(O,ring(b),'#9be2d8',3,[8,7]);line(mid,ring(b),gold);
      arc(phi,b,gold,7);dot(ring(b),6,gold);
      c.beginPath();c.ellipse(...mid,74,74*sin(e),0,-b,-phi);c.strokeStyle=gold;c.lineWidth=4;c.stroke();
      label('dφ',[80,mid[1]-24],gold);
    }
    label('L sin θ',[-168,mid[1]+58],gold,38);line([-23,mid[1]+43],[46,mid[1]+22],gold,2);
  }
}
export function bindGyro(deck){
  const page=document.getElementById('rb-5-4-22'),get=k=>page.querySelector('#gy-'+k);
  const c=get('art').getContext('2d'),clock=get('time'),play=get('play'),buttons=[...get('speed').children];
  let step=0,speed=1,frame=0;
  function draw(){
    const p=pose(clock.value/1000,speed);
    paint(c,step,p);
    get('angle').value='方位角变化　'+Math.round(p.sweep*180/PI)+'°';
    play.textContent=frame?'暂停':clock.value==='1000'?'重放':clock.value==='0'?'播放':'继续';
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',speed===i+1));
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function run(){
    stop();if(clock.value==='1000')clock.value=0;
    const t=performance.now()-clock.value*8;
    function tick(now){
      clock.value=(now-t)/8;frame=clock.value==='1000'?0:requestAnimationFrame(tick);draw();
    }
    frame=requestAnimationFrame(tick);draw();
  }
  play.onclick=()=>{if(frame){stop();draw();}else run();};
  buttons.forEach((b,i)=>b.onclick=()=>{speed=i+1;clock.value=0;run();});
  clock.oninput=()=>{stop();draw();};
  clock.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.gy-cues .visible').length;
    page.dataset.step=step;speed=1;clock.value=0;draw();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){stop();draw();}});
  document.fonts.ready.then(sync);
}
