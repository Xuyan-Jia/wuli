import {initKick} from "./kick.js";
import {initNorm} from "./norm.js";
import {initLedge} from "./ledge.js";
import {initRadar} from "./radar.js";
import {initTrace} from "./trace.js";
import {initDock} from "./dock.js";
import {initPhase} from "./phase.js";
import {initStone} from "./stone.js";
import {initLaunch} from "./launch.js";
import {initRamp} from "./ramp.js";
import {initRail} from "./rail.js";
import {initHarbor} from "./harbor.js";
import {initWinter} from "./winter.js";
import {initScope} from "./scope.js";
import {initTangent} from "./tangent.js";
import {initVole} from "./vole.js";
import {initFlight} from "./flight.js";
import {createSlides} from '../../../shared/components/slides.js';

const slide=document.querySelector('.axes');
const drawing=slide.querySelector('#drawing');
const view=slide.querySelector('.view');
const choices=slide.querySelectorAll('.quiz button');
const result=slide.querySelector('output');
const P=[5,-6,2],Q=[-2,6,2],C=[Q[0],P[1],P[2]];
const white='#fffdf1', red='#ff9184', mint='#53f6dd';

function draw(t){
  // Orthographic projection. At t=1 the camera looks down the z axis.
  const yaw=.16*(1-t), elevation=.61+(Math.PI/2-.61)*t;
  const a=Math.cos(yaw), b=Math.sin(yaw), scale=43;
  const project=([x,y,z])=>[1135+scale*(a*x-b*y),
    507-60*t-scale*((b*x+a*y)*Math.sin(elevation)+z*Math.cos(elevation))];
  const parts=[];
  function line(p,q,color,width=2,dashed=false){
    const [x,y]=project(p),[u,v]=project(q);
    parts.push('<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+width+'"'+(dashed?' stroke-dasharray="7 8"':'')+'/>');
  }
  function arrow(p,q,color,width){
    const [x,y]=project(p),[u,v]=project(q);
    const angle=Math.atan2(v-y,u-x)*180/Math.PI;
    const len=Math.hypot(u-x,v-y),head=width*2+11;
    parts.push('<path transform="translate('+x+' '+y+') rotate('+angle+')" fill="'+color+'" d="M0 '+(-width/2)+'h'+(len-head)+'v'+(-head*.45+width/2)+'l'+head+' '+head*.45+'l-'+head+' '+head*.45+'v'+(-head*.45+width/2)+'H0Z"/>');
  }
  function label(p,text,dx,dy,color=white){
    const [x,y]=project(p);
    parts.push('<text class="'+(text.endsWith(' m')?'measure':'')+'" x="'+(x+dx)+'" y="'+(y+dy)+'" fill="'+color+'" text-anchor="middle">'+text+'</text>');
  }
  function grid(z){
    const corners=[[-6,-8,z],[7,-8,z],[7,8,z],[-6,8,z]].map(project);
    parts.push('<polygon points="'+corners.join(' ')+'" fill="url(#sheet)" stroke="#7edaff" stroke-width="2"/>');
    for(let i=-6;i<=7;i++)line([i,-8,z],[i,8,z],'#94dfff60',1.5);
    for(let i=-8;i<=8;i++)line([-6,i,z],[7,i,z],'#94dfff60',1.5);
  }
  const O=[0,0,0],X=[8,0,0],Y=[0,12-3*t,0],Z=[0,0,10];
  parts.push('<g opacity="'+(1-t)*.42+'">');
  grid(0);
  for(const [x,y,z] of [P,Q,[-6,-8,2],[7,-8,2],[-6,8,2],[7,8,2]])line([x,y,0],[x,y,z],white,2,true);
  parts.push('</g>');
  grid(2);
  arrow(O,X,'#beeaff',3);arrow(O,Y,'#beeaff',3);
  label(X,'x',29,10);label(Y,'y',26,-5);label(O,'O',25,44);
  if(t<.94){
    parts.push('<g opacity="'+(1-t)+'">');
    arrow(O,Z,'#beeaff',3);label(Z,'z',0,-17);
    parts.push('</g>');
  }
  if(slide.dataset.step!=='0'){
    arrow(P,C,red,8);arrow(C,Q,mint,8);
    label([1.5,-6,2],'−7 m',0,53,red);
    label([-2,0,2],'12 m',-62,8,mint);
  }
  arrow(P,Q,white,9);
  for(const [p,name,dx,dy] of [[P,'P',33,30],[Q,'Q',-32,-17]]){
    const [x,y]=project(p);
    parts.push('<circle cx="'+x+'" cy="'+y+'" r="67" fill="url(#light)"/><circle cx="'+x+'" cy="'+y+'" r="10" fill="#ffd66b" stroke="#14284f" stroke-width="3"/>');
    label(p,name,dx,dy,'#ffda7e');
  }
  drawing.innerHTML=parts.join('');
}
let tilt=0,frame;
view.onclick=()=>{
  view.blur();
  const target=Number(view.getAttribute('aria-pressed')!=='true');
  view.setAttribute('aria-pressed',String(!!target));
  view.textContent=target?'斜视':'俯视';
  cancelAnimationFrame(frame);
  const from=tilt,start=performance.now();
  function tick(now){
    const f=Math.max(0,Math.min(1,(now-start)/800));
    tilt=from+(target-from)*f*f*(3-2*f);
    draw(tilt);
    if(f<1)frame=requestAnimationFrame(tick);
  }
  tick(matchMedia('(prefers-reduced-motion: reduce)').matches?start+800:start);
};
choices.forEach((button,i)=>button.onclick=()=>{
  choices.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
  result.textContent=['对，两个端点的高度都是 2 m。','再看 x 坐标，它从 5 变为 −2。','再看 y 坐标，它从 −6 变为 6。'][i];
  button.blur();
});
createSlides().then(deck=>{
  initFlight(deck);
  initVole(deck);
  initTangent(deck);
  initScope(deck);
  initWinter(deck);
  initHarbor(deck);
  initRail(deck);
  initRamp(deck);
  initLaunch(deck);
  initStone(deck);
  initPhase(deck);
  initDock(deck);
  initTrace(deck);
  initRadar(deck);
  initLedge(deck);
  initNorm(deck);
  initKick(deck);
  function update(){
    const n=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=n;
    slide.querySelectorAll('.story>div').forEach((panel,i)=>panel.hidden=i!==Math.min(n,4));
    result.textContent='';
    choices.forEach(el=>el.setAttribute('aria-pressed','false'));
    draw(tilt);
  }
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
  update();
}).catch(error=>{
  const message=document.querySelector('#failure');
  message.hidden=false;
  message.textContent='放映启动失败 · '+error.message;
  console.error(error);
});
