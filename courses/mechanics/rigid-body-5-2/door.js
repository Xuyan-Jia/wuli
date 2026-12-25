import {bindBrake} from "./brake.js";
import {bindTrace} from "./trace.js";
import {bindAtwood} from "./atwood.js";
import {bindAnnulus} from "./annulus.js";
import {bindBalance} from "./balance.js";
import {bindPivot} from "./pivot.js";
import {bindSlices} from "./slices.js";
import {bindTwins} from "./twins.js";
import {bindPairs} from "./pairs.js";
import {bindGrain} from "./grain.js";
import {bindHandwheel} from "./handwheel.js";
import {bindSpanner} from "./spanner.js";
import {createSlides} from '../../../shared/components/slides.js';
const el=id=>document.getElementById('door-'+id);
const page=document.getElementById('rb-5-2-01'),slider=el('slider');
for(let i=0;i<88;i++){
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  const w=4+(i*29)%71;
  path.setAttribute('d','M'+(1272-w/2+Math.sin(i*31)*i*.6)+' '+(494+2.4*i)+'h'+w);
  path.setAttribute('stroke',i%3?'#ffda86':'#7e5055');
  path.setAttribute('stroke-width',i%4+1);
  path.setAttribute('opacity',.9-i*.008);
  el('reflections').append(path);
}
const deck=await createSlides();
let step;
function draw(){
  const tilt=step===2?+slider.value:0,r=step===2?.8:+slider.value/100;
  const a=tilt*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  // The force has screen direction (-sin a,-cos a). Project O onto its line.
  const R=502*r/.8,x=143+R,y=529,dx=143+R*c*c,dy=y-R*c*s;
  const d=r*c;
  const attr=(id,attrs)=>{for(const [key,value] of Object.entries(attrs))el(id).setAttribute(key,value);};
  attr("sector",{d:tilt?"M645 529v-93A93 93 0 0 0 "+(645-93*s)+" "+(529-93*c)+"Z":""});
  attr("point",{cx:x});
  attr('force',{d:'M-7 0V-182H-21L0 -226 21 -182H7V0Z',transform:'translate('+x+' '+y+') rotate('+(-tilt)+')'});
  attr('line',{d:'M'+(x+65*s)+' '+(y+65*c)+'L'+(x-650*s)+' '+(y-650*c)});
  attr('distance',{d:'M143 529L'+dx+' '+dy});
  const b=Math.min(27,R*c*.45,R*s*.45);
  attr('square',{d:'M'+(dx-b*c)+' '+(dy+b*s)+'l'+b*s+' '+b*c+'l'+b*c+' '+(-b*s)});
  attr('f',{x:x-226*s+42*c,y:y-226*c-42*s});
  attr('d',{x:(143+dx)/2-34*s,y:(529+dy)/2-23*c});
  el('d').textContent=tilt>79?'':step===1?'r':'d';
  el('reading').textContent=step===1?r.toFixed(2)+' m':tilt+'°';
  el('value').textContent='M = '+(10*d).toFixed(2)+' N·m';
  el('foot').textContent=step===1?'此时力臂等于作用点到轴的距离。':
    tilt===90?'作用线通过门轴，力矩为零。':tilt===60?'与垂直推门中央时的力矩相同。':'力臂为 '+d.toFixed(3)+' 米。';
  slider.setAttribute('aria-valuetext',el('reading').textContent);
}
function sync(){
  if(deck.getCurrentSlide()!==page)return;
  step=page.querySelectorAll('.door-cues .visible').length;
  page.dataset.step=step;
  slider.min=step===1?40:0;slider.max=step===1?80:90;slider.value=step===1?40:0;
  el('label').textContent=step===1?'距门轴':'偏离法线';
  draw();
}
slider.oninput=draw;
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();
bindSpanner(deck);
bindHandwheel(deck);
bindGrain(deck);
bindPairs(deck);
bindTwins(deck);
bindSlices(deck);
bindPivot(deck);
bindBalance(deck);
bindAnnulus(deck);
bindAtwood(deck);
bindTrace(deck);
bindBrake(deck);
