export function bindEfficiency(deck){
const root=document.getElementById('th-8-11-02');
const el=id=>document.getElementById('ef-'+id);
const buttons=[...el('nav').children],slider=el('ratio');
const hot=450, cold=300, ratio=(hot/cold)**1.5;
const V=[1,2.3,2.3*ratio,ratio,1];
const colors=['#bb4522','#304660','#06748a','#304660'];
function state(i,t){
 const v=V[i]*(V[i+1]/V[i])**t;
 const temp=[hot,hot*(V[1]/v)**(2/3),cold,hot/v**(2/3)][i];
 return {v,temp,x:65+143*v,y:503-442*temp/(hot*v)};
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

let boundary='';
for(let i=0;i<4;i++){
 const d=curve(i,1),{x,y}=state(i,0);
 boundary+=i?d.replace('M','L'):d;
 add('lines','path',{d,stroke:colors[i],'stroke-width':8,class:i%2?'ef-ad':'ef-iso'});
 const a=state(i,.5),b=state(i,.501);
 add('labels','path',{d:'M-12 -11L13 0L-12 11Z',fill:colors[i],
   transform:'translate('+a.x+' '+a.y+') rotate('+Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+')'});
 add('labels','circle',{cx:x,cy:y,r:8,fill:'#173744'});
 add('labels','text',{x:x+[-121,17,13,-125][i],y:y+[0,-22,-13,25][i],fill:'#173744','font-style':'italic','font-size':38},'abcd'[i]+'(V'+'₁₂₃₄'[i]+')');
}
el('area').setAttribute('d',boundary+'Z');
add('lines','path',{d:'M355 285.05L408 160H435',stroke:colors[0],'stroke-width':2});
add('lines','path',{d:'M411 381.2L369 463H335',stroke:colors[2],'stroke-width':2});
for(const [x,y,label,color] of [[449,171,'T₁ = 450 K',colors[0]],[139,475,'T₂ = 300 K',colors[2]]]){
 add('labels','text',{x,y,fill:color,'font-size':37},label);
}

function align(on){
 el('align').setAttribute('aria-pressed',String(on));
 el('align').textContent=on?'还原位置':'平移对齐';
 el('low').style.transform='translateX('+(on?0:338*Math.log(ratio)/Math.log(V[1]))+'px)';
 el('guides').style.opacity=on?1:0;
}
el('align').onclick=()=>{el('align').blur();align(el('align').getAttribute('aria-pressed')!=='true')};
function update(){
 const r=slider.valueAsNumber,k=8.314462618*Math.log(r)/1000;
 const width=690*Math.log(r)/Math.log(4);
 el('value').textContent=r.toFixed(1);
 for(const [key,t] of [['q1',hot],['q2',cold],['a',hot-cold]]){
   el(key).textContent=(k*t).toFixed(2)+' kJ';
 }
 el('in').setAttribute('width',width);
 el('out').setAttribute('width',width*cold/hot);
 el('work').setAttribute('x',4+width*cold/hot);
 el('work').setAttribute('width',width*(1-cold/hot));
}
slider.oninput=update;
slider.onkeydown=e=>e.stopPropagation();
slider.onpointerup=()=>slider.blur();
function sync(){
 const n=el('steps').querySelectorAll('.visible').length;
 root.dataset.frame=n;
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 align(false);slider.value=V[1];update();
}
buttons.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();
}
