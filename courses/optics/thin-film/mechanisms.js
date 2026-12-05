// P04–P06: independent, staged optical models. Original experiments retain their IDs.
const $=id=>document.getElementById(id),num=id=>Number($(id).value);
const set=(id,attrs)=>{for(const [k,v] of Object.entries(attrs))$(id).setAttribute(k,v)};
const xy=(id,x,y)=>set(id,{x,y});
function rays(){
 const i=num('wm-i')*Math.PI/180,n=num('wm-n'),d=num('wm-d'),r=Math.asin(Math.sin(i)/n);
 const a=330,y=205,top=55,run=(y-top)*Math.tan(i),b=a+d*Math.tan(r),c=2*b-a,lower=y+d;
 set('wm-film-layer',{height:d});set('wm-substrate',{y:lower,height:445-lower});set('wm-bottom-interface',{d:`M20 ${lower}H880`});
 $('wm-film-name').textContent=`薄膜　n₂ = ${n.toFixed(2)}`;
 set('wm-incoming',{d:`M${a-run} ${top}L${a} ${y}`});set('wm-first-ray',{d:`M${a} ${y}L${a+run} ${top}`});set('wm-inside-ray',{d:`M${a} ${y}L${b} ${lower}L${c} ${y}`});set('wm-inside-arrow1',{d:`M${a+.2*(b-a)} ${y+.2*d}L${a+.62*(b-a)} ${y+.62*d}`});set('wm-inside-arrow2',{d:`M${b+.2*(c-b)} ${lower-.2*d}L${b+.62*(c-b)} ${lower-.62*d}`});set('wm-second-ray',{d:`M${c} ${y}L${c+run} ${top}`});
 set('wm-angle-i',{d:`M${a} ${y-60} A60 60 0 0 0 ${a-60*Math.sin(i)} ${y-60*Math.cos(i)}`});xy('wm-i-label',a-80*Math.tan(i)-28,y-80);
 set('wm-angle-r',{d:`M${a} ${y+56} A56 56 0 0 0 ${a+56*Math.sin(r)} ${y+56*Math.cos(r)}`});xy('wm-r-label',a-30,y+69);
 xy('wm-first-label',a+run-13,top-16);xy('wm-second-label',c+run+5,top-16);set('wm-dimension',{d:`M868 ${y}V${lower}M857 ${y}H879M857 ${lower}H879`});xy('wm-d-label',850,y+d/2+7);
 $('wm-i-out').textContent=num('wm-i')+'°';$('wm-n-out').textContent=n.toFixed(2);$('wm-d-out').textContent=String(d);
}
for(const id of ['wm-i','wm-n','wm-d'])$(id).addEventListener('input',rays);
$('wm-ray-reset').addEventListener('click',()=>{ $('wm-i').value=35;$('wm-n').value=1.5;$('wm-d').value=135;rays();});rays();
const young=$('wm-young-waves');young.innerHTML=[100,208].map((y,j)=>Array.from({length:13},(_,k)=>`<circle cx="224" cy="${y}" r="${37*(k+1)}" fill="none" stroke="${j?'#a56832':'#176d80'}" stroke-width="2" opacity=".57"/>`).join('')).join('');
$('wm-wave-grid').innerHTML=Array.from({length:7},(_,j)=>`<path d="M${145+j*210} 54V166 M${145+j*210} 200V312"/>`).join('');
function medium(){
 const n=num('wm-medium-index'),t=num('wm-medium-time');
 for(const [id,idx,y] of [['vacuum',1,110],['material',n,256]]){
  const path=Array.from({length:801},(_,j)=>{const u=j/800;return `${j?'L':'M'}${(145+1260*u).toFixed(2)} ${(y-42*Math.sin(2*Math.PI*(3*idx*u-t))).toFixed(2)}`;}).join(' ');set('wm-'+id+'-wave',{d:path});
  const a=145+1260*(.25+t)/(3*idx),b=a+1260/(3*idx),h=y-57;set('wm-'+id+'-bracket',{d:`M${a} ${h+7}V${h}H${b}V${h+7}`});set('wm-'+id+'-lambda',{x:(a+b)/2});
 }
 $('wm-medium-index-out').textContent=n.toFixed(2);$('wm-medium-n').textContent='n = '+n.toFixed(2);$('wm-medium-time-out').textContent=t.toFixed(2);$('wm-medium-ratio').textContent=(1/n).toFixed(3);
}
let running=false,frame=0,previous=0,clock=0;
function stop(){running=false;cancelAnimationFrame(frame);$('wm-medium-play').textContent='▶ 播放';$('wm-medium-play').setAttribute('aria-pressed','false');}
function tick(now){if(!running)return;const dt=previous?Math.min((now-previous)/1000,.1):0;previous=now;clock=(clock+dt/4)%1;$('wm-medium-time').value=clock;medium();frame=requestAnimationFrame(tick);}
$('wm-medium-play').addEventListener('click',()=>{if(running){stop();return}running=true;previous=0;clock=num('wm-medium-time');$('wm-medium-play').textContent='Ⅱ 暂停';$('wm-medium-play').setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);});
$('wm-medium-index').addEventListener('input',medium);$('wm-medium-time').addEventListener('input',()=>{stop();medium()});$('wm-medium-reset').addEventListener('click',()=>{stop();$('wm-medium-index').value=1.5;$('wm-medium-time').value=0;medium()});medium();
export function bindMechanismLifecycle(deck){deck.on('slidechanged',stop);deck.on('fragmenthidden',e=>{if(e.fragment.closest('#l4-mechanism-06'))stop()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});}
