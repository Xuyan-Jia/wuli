import {mountArc} from "./arc.js";
import {mountLift} from "./lift.js";
import {mountHoist} from "./hoist.js";
import {mountMill} from "./mill.js";
import {mountBeta} from "./beta.js";
import {mountHeat} from "./heat.js";

// Integer tenths of a joule keep all displayed sums exact.
export function split(tenths){
  const kinetic=784-tenths;
  return {kinetic,internal:tenths,kWidth:kinetic/784*260,uWidth:tenths/784*260};
}
export function bob(deg){
  const a=deg*Math.PI/180;
  return {x:450+564*Math.sin(a),y:116+564*Math.cos(a)};
}
const line=(x,y)=>x+' '+y;
function band(y,h,shift){
  const end=y+shift;
  return 'M60 '+y+'H226C446 '+y+' 500 '+end+' 690 '+end+'H840v'+h+'H690C500 '+(end+h)+' 446 '+(y+h)+' 226 '+(y+h)+'H60Z';
}
if(typeof document!=='undefined'){
  const {createSlides}=await import('../../../shared/components/slides.js');
  const deck=await createSlides();
  mountHeat(deck);
  mountBeta(deck);
  mountMill(deck);
  mountHoist(deck);
  mountLift(deck);
  mountArc(deck);
  const page=document.getElementById('we-3-5-01'),el=id=>page.querySelector('#bal-'+id);
  const slider=el('range');
  const f=n=>(n/10).toFixed(1);
  el('grid').innerHTML=Array.from({length:19},(_,i)=>'<path d="M'+(65+i*43)+' 60V849" stroke="#b4e9f8" opacity=".08" stroke-dasharray="3 12"/>').join('');
  const A=bob(-39),B=bob(26);
  el('arc').setAttribute('d','M'+line(A.x,A.y)+'A564 564 0 0 0 '+line(B.x,B.y));
  el('cord').setAttribute('d','M'+line(A.x,A.y)+'L450 116L'+line(B.x,B.y));
  el('ghosts').innerHTML=Array.from({length:11},(_,i)=>{
    const p=bob(-39+65*(i+1)/12);
    return '<circle cx="'+p.x+'" cy="'+p.y+'" r="17" fill="#99efe4" opacity=".24"/>';
  }).join('');
  el('points').innerHTML=[A,B].map(({x,y},i)=>
    '<path d="M'+line(x,y)+'V680M'+line(x-23,680)+'h46" stroke="#ffcd89" stroke-width="3" stroke-dasharray="7 6"/>'+
    '<circle cx="'+x+'" cy="'+y+'" r="32" fill="url(#bal-orb)"/>'+
    '<text x="'+x+'" y="'+(y-52)+'" text-anchor="middle">'+(i?'B':'A')+'</text>'+
    '<text x="'+(x+(i?74:-49))+'" y="'+((y+680)/2+13)+'" text-anchor="middle">'+ 'h<tspan dy="10" font-size="30">'+(i?'B':'A')+'</tspan>'+'</text>').join('');
  let stage=-1;
  function draw(){
    const {kinetic,internal,kWidth,uWidth}=split(slider.valueAsNumber);
    el('k').setAttribute('d',band(320,kWidth,-115));
    el('u').setAttribute('d',band(320+kWidth,uWidth,120));
    el('etch').innerHTML=Array.from({length:25},(_,i)=>{
      const d=10*(i+1);
      if(d>=kWidth&&stage===0)return '';
      const y=320+d,end=y+(d<kWidth?-115:120);
      return '<path d="M60 '+y+'H226C446 '+y+' 500 '+end+' 690 '+end+'H840"/>';
    }).join('');
    el('final').textContent=f(kinetic)+' J';
    el('name').textContent=stage===0?'去了哪里？':'内能增量';
    el('change').textContent=f(internal)+' J';
    el('caption').textContent=stage===0?'机械能减少':'动能与内能增量之和';
    el('sub').textContent=stage===0?'能量也减少了吗？':'78.4 J';
    el('read').textContent=f(internal)+' J';
    el('sum').textContent=f(kinetic)+' J + '+f(internal)+' J = 78.4 J';
    slider.setAttribute('aria-valuetext',f(internal)+' 焦耳');
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===stage)return;
    page.dataset.balance=stage=n;
    slider.value=424;draw();
  }
  slider.oninput=draw;
  update();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
}
