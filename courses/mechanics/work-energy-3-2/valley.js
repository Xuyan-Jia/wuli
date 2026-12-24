import {mountFriction} from './friction.js';
import {mountSpring} from './spring.js';
import {mountOrbit} from './orbit.js';
import {createSlides} from '../../../shared/components/slides.js';
import {compare,Y,track} from './model.js';
const deck=await createSlides();
const page=document.getElementById('we-3-2-01');
const get=id=>page.querySelector('#'+id);
const slider=get('height');
const signed=n=>(n>0?'+':n<0?'−':'')+Math.round(Math.abs(n))+' J';
const rail=(d,color)=>'<path d="'+d+'" stroke="#fff3d9" stroke-width="16"/><path d="'+d+'" stroke="'+color+'" stroke-width="8"/>';
function arrow(path,s,reverse,id){
  const at=p=>path.getPointAtLength(path.getTotalLength()*p);
  const a=at(s-.015),b=at(s+.015);
  return '<path d="M'+(reverse?b.x:a.x)+' '+(reverse?b.y:a.y)+'L'+(reverse?a.x:b.x)+' '+(reverse?a.y:b.y)+'" stroke="none" marker-end="url(#'+id+')"/>';
}
let stage=-1;
function render(){
  const h=slider.valueAsNumber/10;
  const {down,up,total}=compare(h);
  get('level').textContent=h.toFixed(1)+' m';
  slider.setAttribute('aria-valuetext',h.toFixed(1)+' 米');
  get('down').textContent=signed(down);
  get('up').textContent=signed(up);
  get('sum').textContent=signed(total);
  get('valley-label').setAttribute('y',Y(h)+54);
  const bend=track(h),straight='M150 190L740 510';
  const group=get('rails');
  group.innerHTML='<g fill="none">'+rail(straight,'#073e48')+rail(bend,'#a23219')+'</g>';
  const [,direct,,curve]=group.querySelectorAll('path');
  let marks=arrow(direct,.57,stage===3,'teal')+arrow(curve,.28,false,'tip')+arrow(curve,.83,false,'tip');
  for(const [x,y] of [[150,190],[740,510],[490,Y(h)]]){
    marks+='<circle cx="'+x+'" cy="'+y+'" r="12" fill="#fff1b0" stroke="#123d40" stroke-width="5"/>';
  }
  if(stage===1){
    marks+='<path d="M150 205V340m-12 -21 12 21 12 -21" fill="none" stroke="#173e49" stroke-width="6"/><text x="94" y="302" font-style="italic">G</text>'+
      '<text x="300" y="438">dh &lt; 0</text><text x="575" y="646">dh &gt; 0</text>';
  }
  if(stage===3)marks+='<text x="457" y="306">−80 J</text><text x="326" y="485">+80 J</text>';
  group.insertAdjacentHTML('beforeend',marks);
}
function update(){
  const next=page.querySelectorAll('.fragment.visible').length;
  if(next===stage)return;
  page.dataset.stage=stage=next;
  slider.value=10;
  render();
}
slider.oninput=render;
update();
for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);

mountOrbit(deck);

mountSpring(deck);

mountFriction(deck);
