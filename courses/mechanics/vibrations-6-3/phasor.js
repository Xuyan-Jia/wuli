import {response} from './response.js';
const mint='#83ecd4',blue='#9cd5ff',gold='#ffd18d',red='#ffa68e',white='#daebf3';
export function phasor(w){
  const {A}=response(0,1,2*Math.PI/w);
  const u=A*(16-w*w),v=A*w;
  return {A,u,v,lag:Math.atan2(v,u)};
}
const path=(d,c,width=2,extra='')=>'<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+width+'" '+extra+'/>';
const label=(x,y,s,c=white)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" fill="'+c+'">'+s+'</text>';
function arrow(x,y,a,b,c){
  const len=Math.hypot(a-x,b-y),tip=Math.min(23,len*.6);
  if(len<1)return '';
  return '<g transform="translate('+x+' '+y+') rotate('+Math.atan2(b-y,a-x)*180/Math.PI+')">'+
    path('M0 0H'+(len-tip*.85),c,6)+'<path d="M'+len+' 0l-'+tip+' -'+tip*.42+'v'+tip*.84+'Z" fill="'+c+'"/></g>';
}
function draw(beat,w){
  const {A,u,v,lag}=phasor(w),R=286,x=u*R,y=-v*R;
  let art='<g transform="translate(398 354)">';
  for(const r of [95,190,286,312])art+='<circle r="'+r+'" fill="none" stroke="#527388" opacity=".65" stroke-width="1.5"/>';
  for(let i=0;i<120;i++)art+=path('M0 -312V-'+(i%5?305:293),'#88aaba',i%5?1.4:3,'transform="rotate('+i*3+')"');
  art+=path('M-331 0H331M0 316V-316','#7996a6',2);
  if(!beat){
    const r=116*A;
    art+=arrow(0,0,16*r,0,mint)+arrow(0,0,-w*w*r,0,red)+arrow(0,0,0,-w*r,blue);
    art+=label(-160,-26,'Aω²',red)+label(177,-26,'Aω₀²',mint)+label(0,-105,'2nωA',blue);
    art+=label(0,134,'向右为位移的相位基准',white);
  }else{
    art+='<path d="M0 0H'+x+'V'+y+'Z" fill="#77ddd0" opacity=".13"/>';
    if(Math.abs(x)>25)art+=path('M0 0V'+y+'H'+x,blue,2,'stroke-dasharray="7 8"');
    art+=arrow(0,0,x,0,mint)+arrow(x,0,x,y,blue);
    if(Math.abs(x)>32&&-y>32)art+=path('M'+(x-Math.sign(x)*21)+' 0v-21h'+Math.sign(x)*21,white);
    art+=path('M100 0A100 100 0 0 0 '+100*u+' '+(-100*v),gold,3);
    if(x===0)art+=path('M24 0V-24H0',gold,3);
    art+=arrow(0,0,x,y,gold);
    art+=v>.95 ? label(x*.69-42,y*.69+10,'𝑓',gold) : label(339*u,-339*v+13,'𝑓',gold);
    if(lag>.39)art+=label(147*Math.cos(lag/2),-147*Math.sin(lag/2)+10,'φ',gold);
    art+=label(0,112,'横　'+u.toFixed(3).replace('-','−')+' m/s²',mint);
    art+=label(0,177,'纵　'+v.toFixed(3)+' m/s²',blue);
  }
  return art+'<circle r="7" fill="#fff5e3"/></g>';
}
export function mountPhasor(deck){
  const s=document.getElementById('mv-6-3-07'),el=id=>document.getElementById('ph-'+id);
  const range=el('w'),buttons=s.querySelectorAll('button[data-w]');
  function tune(w){
    range.value=w;
    const {A,lag}=phasor(w);
    el('dial').innerHTML=draw(3,w);
    el('frequency').textContent='ω = '+w.toFixed(2)+' rad/s';
    el('values').textContent='A = '+(100*A).toFixed(2)+' cm　　 φ = '+(lag*180/Math.PI).toFixed(1)+'°';
    el('sign').textContent=w===4?'横分量为零，位移滞后四分之一周期。':w<4?'横分量为正，滞后角是锐角。':'横分量为负，滞后角是钝角。';
    for(const b of buttons)b.setAttribute('aria-pressed',+b.dataset.w===w);
  }
  for(const b of buttons)b.onclick=()=>tune(+b.dataset.w);
  range.oninput=()=>tune(+range.value);
  function sync(){
    if(deck.getCurrentSlide()!==s)return;
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;
    if(beat===3)tune(4);else el('dial').innerHTML=draw(beat,Math.PI);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
