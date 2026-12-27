export function bindReverse(deck){
const root=document.getElementById('th-8-11-04');
const el=id=>document.getElementById('rf-'+id);
const buttons=[...el('nav').children],modes=[...el('switch').children],slider=el('slider');
const arrows=[];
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

let boundary='';
for(let i=0;i<4;i++){
 const d=curve(i,1),{x,y}=state(i,0);
 boundary+=i?d.replace('M','L'):d;
 add('lines','path',{d,stroke:colors[i],'stroke-width':8});
 const mid=i===1 ? .28 : .5;
 const a=state(i,mid),b=state(i,mid+.001);
 const arrow=add('labels','path',{d:'M-17 -15L18 0L-17 15Z',fill:colors[i],
   transform:'translate('+a.x+' '+a.y+') rotate('+Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+')'});
 arrows.push([arrow,arrow.getAttribute('transform')]);
 add('labels','circle',{cx:x,cy:y,r:8,fill:'#173744'});
 add('labels','text',{x:x+[-52,17,25,-56][i],y:y+[-7,-12,1,23][i],fill:'#173744','font-style':'italic','font-size':43},'abcd'[i]);
}
el('area').setAttribute('d',boundary+'Z');
add('lines','path',{d:'M355 272.85L408 160H435',stroke:colors[0],'stroke-width':2});
add('lines','path',{d:'M411 374.4L369 463H335',stroke:colors[2],'stroke-width':2});
for(const [x,y,label,color] of [[449,171,'T₁ = 450 K',colors[0]],[139,475,'T₂ = 300 K',colors[2]]]){
 add('labels','text',{x,y,fill:color,'font-size':37},label);
}

const mark=(arr,n)=>arr.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
function direction(forward){
 root.dataset.forward=forward;
 mark(modes,forward?0:1);
 arrows.forEach(([a,transform])=>a.setAttribute('transform',transform+(forward?'':' rotate(180)')));
 el('chart').setAttribute('aria-label',forward?'顺时针热机循环':'逆时针制冷循环');
}
function draw(t){
 const q=t/(hot-t), left=226-27*(q+1), split=left+54*q, end=split+54;
 // The inner and outer arcs share a centre. The work band is 54 units wide.
 el('up').setAttribute('d',`M${left} 86H${end}V210H${left}Z`);
 el('in').setAttribute('d',`M${left} 210H${split}V450H${left}Z`);
 const path=`M${split} 210H${end}A50 50 0 0 0 ${end+50} 260H700V314H${end+50}A104 104 0 0 1 ${split} 210Z`;
 for(const id of ['drive','detail'])el(id).setAttribute('d',path);
 el('arrows').setAttribute('d',[141,181,351,391].map(y=>{
   const x=y<210?226:199,w=y<210?18:Math.min(18,18*q);
   return `M${x-w} ${y}l${w} -14l${w} 14`;
 }).join(''));
 el('leads').setAttribute('d',`M${end} 155H435M${split} 400H435`);
 const fmt=x=>Number(x.toFixed(2));
 el('high').textContent='放热 '+fmt(q+1)+' J';
 el('low').textContent='吸热 '+fmt(q)+' J';
 el('cold').textContent='低温热源　'+t+' K';
 el('temp').textContent=t+' K';
 el('cop').textContent=fmt(q);
 slider.value=t;
}
function sync(){
 const n=el('steps').querySelectorAll('.visible').length;
 root.dataset.frame=n;mark(buttons,n);direction(false);
 draw(n===3?225:300);
}
slider.oninput=()=>draw(slider.valueAsNumber);
slider.onkeydown=e=>e.stopPropagation();
slider.onpointerup=()=>slider.blur();
el('reset').onclick=()=>{el('reset').blur();draw(300)};
modes.forEach((b,i)=>b.onclick=()=>{b.blur();direction(i===0)});
buttons.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();
}
