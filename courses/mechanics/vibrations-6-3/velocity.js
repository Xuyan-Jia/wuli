import {amplitude,resonance} from './peak.js';
// Amplitudes use cm and cm/s, phases use radians. u = t/T.
export const speed=(w,n)=>w*amplitude(w,n);
export function cycle(u,w,n=2){
  const theta=2*Math.PI*u,lead=Math.atan2(16-w*w,2*n*w);
  const force=Math.cos(theta),velocity=Math.cos(theta+lead);
  return {force,velocity,power:force*velocity,lead};
}
const mint='#86efdc',gold='#ffd18d',pink='#ff988d',blue='#9ecfff',ice='#d3e7ed';
const path=(d,c,width=2,opts='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+width+'" fill="none" '+opts+'/>';
const label=(x,y,s,c=ice,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" fill="'+c+'">'+s+'</text>';
const X=w=>214+132*w;
const line=(fn,N=800)=>Array.from({length:N+1},(_,i)=>(i?'L':'M')+X(8*i/N).toFixed(2)+' '+fn(8*i/N).toFixed(3)).join('');
const ink=(d,c)=>path(d,c,12,'opacity=".09"')+path(d,c,5);
function grid(time=false){
  let s='';
  for(let i=0;i<=8;i++){
    s+=path('M'+X(i)+' 14V371','#4c7082',1.4);
    if(!time||i%2===0)s+=label(X(i),415,time?['0','1/4','1/2','3/4','1'][i/2]:i);
  }
  return s+label(1494,415,time?'t / T':'ω / (rad/s)',ice,'end');
}
function axes(y){
  return path('M214 '+y+'H1290m-13 -7l13 7-13 7M214 '+y+'v-155','#95b8c6');
}
const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="10" fill="'+c+'" stroke="#102337" stroke-width="3"/>';
function pair(n){
  let s=grid();
  const r=resonance(n);
  for(const upper of [true,false]){
    const base=upper?168:364,fn=upper?amplitude:speed,c=upper?mint:gold;
    const peak=upper?r:4,limit=upper?(.5===n?30:8):(.5===n?110:n===2?30:20);
    const y=w=>base-144*fn(w,n)/limit;
    s+=axes(base)+label(15,base-65,upper?'A / cm':'vₘ / (cm/s)',c,'start');
    for(const value of [0,limit]){
      const h=base-144*value/limit;
      if(value)s+=path('M214 '+h+'H1270','#39596b',1.4);
      s+=label(198,h+11,value,ice,'end');
    }
    s+=ink(line(y),c);
    if(peak!==null){
      const a=X(peak),b=y(peak);
      s+=path('M'+a+' '+b+'V'+base,c,3,'stroke-dasharray="7 6"')+dot(a,b,c);
      s+=label(980,base-116,(upper?'ωₓ = ':'ωᵥ = ')+(upper?peak.toFixed(3):4)+' rad/s',c,'start');
    }
  }
  return s;
}
function family(){
  let s=grid()+path('M214 365H1290l-13 -7m13 7-13 7M214 365V15',ice);
  const Y=v=>365-6.4*v;
  for(let i=0;i<=50;i+=10){
    s+=label(193,Y(i)+11,i,ice,'end');
    if(i)s+=path('M214 '+Y(i)+'H1270','#39596b',1.3);
  }
  s+=label(82,171,'vₘ',ice)+label(82,216,'(cm/s)',ice)+path('M742 22V365',gold,2,'stroke-dasharray="7 6"');
  for(const [n,c,h] of [[1,gold,47],[2,mint,98],[3,blue,149]]){
    const y=w=>Y(speed(w,n));
    s+=ink(line(y),c)+dot(742,y(4),c);
    s+=label(1160,h,'n = '+n+' s⁻¹',c);
  }
  return s;
}
function work(w){
  let s=grid(true);
  for(const [i,key,c,title] of [[0,'force',blue,'F / F₀'],[1,'velocity',gold,'v / vₘ'],[2,'power',mint,'P / (F₀vₘ)']]){
    const y=68+124*i;
    s+=label(105,y+10,title,c)+path('M214 '+y+'H1290','#93abba');
    const val=t=>cycle(t/8,w)[key];
    const d=line(t=>y-47*val(t));
    if(i!==2)s+=ink(d,c);
    else{
      s+='<defs><clipPath id="vr-below"><rect x="210" y="'+y+'" width="1070" height="55"/></clipPath></defs>';
      const fill=d+'L1270 '+y+'H214Z';
      s+='<path d="'+fill+'" fill="'+mint+'" opacity=".45"/>'+ink(d,c);
      if(w!==4)s+='<g clip-path="url(#vr-below)"><path d="'+fill+'" fill="'+pink+'" opacity=".9"/>'+path(d,pink,5)+'</g>';
    }
  }
  return s;
}
export function mountVelocity(deck){
  const s=document.getElementById('mv-6-3-09'),el=id=>document.getElementById('vr-'+id);
  const chart=el('plot');
  function select(key,value){
    for(const b of s.querySelectorAll('button[data-'+key+']'))b.setAttribute('aria-pressed',+b.dataset[key]===value);
  }
  function compare(n){
    select('damp',n);chart.innerHTML=pair(n);
    const r=resonance(n);
    el('xpeak').textContent=r===null?'位移没有非零频率的共振峰':'位移峰　ωₓ = '+r.toFixed(3)+' rad/s';
    el('compare').textContent=n===.5?'弱阻尼下，两个峰的位置很接近。':n===2?'位移峰向左移，速度峰位置不变。':'位移峰消失，速度峰仍在。';
  }
  function drive(w){
    select('drive',w);chart.innerHTML=work(w);
    const angle=cycle(0,w).lead*180/Math.PI;
    el('phase').textContent=w===4?'速度与驱动力同相':'速度'+(angle>0?'超前':'滞后')+'驱动力 '+Math.abs(angle).toFixed(1)+'°';
    el('work').textContent=w===4?'力和速度同时换向，功率始终非负。':'红色区间内，驱动力做负功。';
  }
  for(const b of s.querySelectorAll('[data-damp]'))b.onclick=()=>compare(+b.dataset.damp);
  for(const b of s.querySelectorAll('[data-drive]'))b.onclick=()=>drive(+b.dataset.drive);
  function sync(){
    if(deck.getCurrentSlide()!==s)return;
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;
    if(beat===0)chart.innerHTML=pair(2);
    if(beat===1)chart.innerHTML=family();
    if(beat===2)compare(.5);
    if(beat===3)drive(4);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
