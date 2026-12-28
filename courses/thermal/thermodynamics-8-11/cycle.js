import {createSlides} from '../../../shared/components/slides.js';
const deck=await createSlides();
const root=document.getElementById('th-8-11-01');
const el=id=>document.getElementById('ca-'+id);
const buttons=[...el('nav').children], travel=el('travel');
const hot=450, cold=300, ratio=(hot/cold)**1.5;
const V=[1,2.3,2.3*ratio,ratio,1];
const colors=['#bb4522','#304660','#06748a','#304660'];
function state(i,t){
 const v=V[i]*(V[i+1]/V[i])**t;
 const temp=[hot,hot*(V[1]/v)**(2/3),cold,hot/v**(2/3)][i];
 return {v,temp,x:65+151*v,y:503-442*temp/(hot*v)};
}
function add(group,name,attrs,label=''){
 const node=document.createElementNS('http://www.w3.org/2000/svg',name);
 for(const [k,value] of Object.entries(attrs))node.setAttribute(k,value);
 node.textContent=label;
 el(group).append(node);
 return node;
}
function curve(i,t){
 return Array.from({length:101},(_,k)=>{
   const {x,y}=state(i,t*k/100);
   return (k?'L':'M')+x+' '+y;
 }).join('');
}
const traces=[];
let boundary='';
for(let i=0;i<4;i++){
 const d=curve(i,1),{x,y}=state(i,0);
 boundary+=i?d.replace('M','L'):d;
 add('lines','path',{d,stroke:'#b4b6af','stroke-width':3,'stroke-dasharray':'6 9'});
 traces.push(add('lines','path',{stroke:colors[i],'stroke-width':8}));
 const a=state(i,.5),b=state(i,.501);
 add('labels','path',{d:'M-12 -11L13 0L-12 11Z',fill:colors[i],
   transform:'translate('+a.x+' '+a.y+') rotate('+Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+')'});
 add('labels','circle',{cx:x,cy:y,r:8,fill:'#173744'});
 add('labels','text',{x:x+[-52,17,25,-56][i],y:y+[-7,-12,1,23][i],fill:'#173744','font-style':'italic','font-size':43},'abcd'[i]);
}
el('area').setAttribute('d',boundary+'Z');
add('lines','path',{d:'M355 272.85L408 160H435',stroke:colors[0],'stroke-width':2});
add('lines','path',{d:'M411 374.4L369 463H335',stroke:colors[2],'stroke-width':2});
for(const [x,y,label,color] of [[449,171,'T₁ = 450 K',colors[0]],[139,475,'T₂ = 300 K',colors[2]]]){
 add('labels','text',{x,y,fill:color,'font-size':37},label);
}
let frame=0, animation;
function render(t){
 const {x,y,v,temp}=state(frame,t);
 traces.forEach((path,i)=>path.setAttribute('d',i<frame?curve(i,1):i===frame?curve(i,t):''));
 el('point').setAttribute('cx',x);el('point').setAttribute('cy',y);
 el('area').style.opacity=frame===3&&t===1?1:0;
 const width=96*v, alpha=(temp-cold)/(hot-cold);
 el('gas').setAttribute('width',width);
 el('gas').setAttribute('fill','rgb('+[100+145*alpha,193-49*alpha,205-126*alpha].join(',')+')');
 el('piston').setAttribute('x',17+width);
 el('rod').setAttribute('d','M'+(30+width)+' 58H476');
 el('contact').setAttribute('fill',frame%2?'url(#ca-wall)':colors[frame]);
 el('temp').textContent=Math.round(temp)+' K';
 el('boundary').textContent=['吸热','绝热','放热','绝热'][frame];
 el('engine').setAttribute('fill',colors[frame]);
 el('temp').setAttribute('fill','#173744');
 travel.value=Math.round(1000*t);
 travel.setAttribute('aria-valuetext',Math.round(t*100)+'%，'+el('temp').textContent);
}
function stop(){
 cancelAnimationFrame(animation);animation=null;el('play').textContent='重放本段';
}
function sync(){
 stop();
 frame=el('steps').querySelectorAll('.visible').length;
 root.dataset.frame=frame;
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===frame)));
 render(1);
}
el('play').onclick=()=>{
 el('play').blur();
 if(animation){stop();return;}
 const start=performance.now();
 el('play').textContent='停止演示';
 function run(now){
   const t=Math.min(1,(now-start)/3500);
   render(t);
   if(t<1)animation=requestAnimationFrame(run);else stop();
 }
 run(start);
};
travel.oninput=()=>{stop();render(travel.valueAsNumber/1000)};
travel.onkeydown=e=>e.stopPropagation();
travel.onpointerup=()=>travel.blur();
buttons.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();

import {bindEfficiency} from "./efficiency.js";
bindEfficiency(deck);

import {bindLimits} from "./limits.js";
bindLimits(deck);

import {bindReverse} from "./reverse.js";
bindReverse(deck);

import {bindRoom} from "./room.js";
bindRoom(deck);

import {bindTheorem} from "./theorem.js";
bindTheorem(deck);

import {bindCoda} from "./coda.js";
bindCoda(deck);
