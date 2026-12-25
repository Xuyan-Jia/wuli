import {mountBowl} from "./bowl.js";
import {mountTrack} from "./track.js";
import {mountHaul} from "./haul.js";
import {mountWell} from "./well.js";
import {mountGradient} from "./gradient.js";
import {mountCurve} from "./curve.js";
import {mountLevel} from "./level.js";
import {mountField} from "./field.js";
import {mountElastic} from "./elastic.js";
import {createSlides} from '../../../shared/components/slides.js';
import {potential} from './model.js';
const deck=await createSlides();
const page=document.getElementById('we-3-4-01');
const get=id=>page.querySelector('#'+id);
const slider=get('zero');
const fmt=n=>String(n).replace('-','−');
const term=n=>n<0?'('+fmt(n)+')':n;
get('streams').innerHTML=Array.from({length:35},(_,i)=>{
  const u=i/34,x=322+u*203;
  return '<path d="M'+x+' 161 C'+(379+103*u)+' 319 '+(335+151*u)+' 677 '+(270+u*288)+' 800" stroke="'+['#fff8d6','#36979b','#faffde','#68bbc1'][i%4]+'" stroke-width="'+(2+i%5)+'" opacity=".8"/>';
}).join('');
get('spray').innerHTML=Array.from({length:29},(_,i)=>
  '<use href="#mist" transform="translate('+(180+i*16)+' '+(800+9*Math.sin(i*3))+') scale('+(1.3+.65*Math.cos(i*4))+')" opacity=".83"/>').join('');
let step=-1;
function render(){
  const z=slider.valueAsNumber;
  const {a,b,change}=potential(z);
  get('datum').setAttribute('transform','translate(0 '+(800-100*z)+')');
  get('at-a').textContent=fmt(a)+' J';
  get('at-b').textContent=fmt(b)+' J';
  get('zero-label').textContent=z.toFixed(1)+' m';
  get('difference').textContent='势能增量　'+fmt(b)+' − '+term(a)+' = '+fmt(change)+' J';
  get('sign').textContent=b<0?'B 在零势能面下方，势能为负。':b===0?'B 在零势能面上，势能为零。':'B 在零势能面上方，势能为正。';
}
function update(){
  const n=page.querySelectorAll('.fragment.visible').length;
  if(n===step)return;
  page.dataset.fall=step=n;
  slider.value=[0,2,0,0,4][n];
  render();
}
slider.oninput=render;
update();
for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
mountElastic(deck);
mountField(deck);
mountLevel(deck);
mountCurve(deck);
mountGradient(deck);
mountWell(deck);
mountHaul(deck);
mountTrack(deck);
mountBowl(deck);
