const ice='#d7eff4',teal='#80efdc',gold='#ffd18d',steel='#74a7bc',ink='#102439';
export const gain=(r,z)=>1/Math.hypot(1-r*r,2*z*r);
export function loads(u,opposed){
  const a=Math.sin(2*Math.PI*u),b=opposed?-a:a;
  return [a,b,a+b];
}
const series=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const path=(d,c=ice,w=2,f='none',attrs='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" '+attrs+'/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const label=(x,y,t,c=ice)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle">'+t+'</text>';
const group=(x,y,g)=>'<g transform="translate('+x+' '+y+')">'+g+'</g>';
function sieve(){
  let s=path('M48 370H670M70 379H647',steel,3);
  for(const x of [142,535]){
    s+=group(x,0,path('M-38 369v-14h76v14M-38 251v12h76v-12',ice,4)+
      series(6,i=>path('M-28 '+(274+14*i)+'l56 -10',teal,6)+path('M-28 '+(274+14*i)+'l56 4',steel,3)));
  }
  s+=path('M52 128H615L673 75H112Z',ice,3,'#102335');
  s+=series(25,i=>path('M'+(59+i*23)+' 128l60 -53',steel,1.4));
  s+=series(7,i=>path('M'+(60+8*i)+' '+(122-7*i)+'h552',steel,1.4));
  s+=series(35,i=>dot(117+(i*93)%494,84+(i*17)%41,4+(i*13)%9,i%3?gold:teal));
  s+=path('M52 128H615V248H52Z',ice,3,'#1e4155')+path('M615 128L673 75V192L615 248Z',steel,3,ink);
  s+=path('M64 140H602V236H64Z',steel,2)+series(13,i=>dot(82+i*42,151,3,ice)+dot(82+i*42,225,3,ice));
  s+=series(2,i=>group(302+i*82,188,dot(0,0,40,ice)+dot(0,0,36,ink)+path('M-27 0A27 27 0 0 0 27 0Z',gold,1,gold)+dot(0,0,10,teal)));
  s+=series(31,i=>dot(211+(i*67)%263,258+(i*19)%90,3+i%3,teal));
  s+=path('M196 344L245 369H443L490 344',ice,4);
  s+=path('M33 135v106m-10 -89l10 -17 10 17m-20 72l10 17 10 -17',gold,4);
  return s+label(337,48,'筛面',gold)+label(154,202,'激振器',gold)+label(514,202,'筛箱');
}
function bridge(damper=false,cancel=false){
  let s=series(20,i=>path('M'+(i*113%580)+' '+(343+i*3.6)+'h'+(50+(i*29)%90),steel,1.5));
  s+=path('M10 238L140 54Q355 342 570 54L700 238',teal,5);
  for(let j=1;j<20;j++){
    const t=j/20,x=140+430*t;
    s+=path('M'+x+' '+(54+576*t*(1-t))+'V242',steel,2);
  }
  for(let j=1;j<6;j++){
    const x=10+130*j/6,y=238-184*j/6;
    s+=path('M'+x+' '+y+'V242M'+(710-x)+' '+y+'V242',steel,2);
  }
  for(const x of [140,570]){
    s+=group(x,0,path('M-14 329L-9 46H9L14 329Z',ice,3,ink)+
      path('M-28 349V323H28V349M-19 46H19M-17 57H17',ice,4)+
      series(9,i=>path('M-8 '+(68+i*28)+'l16 13-16 13',steel,1.5)));
  }
  s+=path('M10 243H700V265H10Z',ice,3,ink)+series(30,i=>path('M'+(10+i*23)+' 264l11.5 -20 11.5 20',steel,2));
  if(damper){
    s+=group(140,265,path('M0 51L78 0',gold,5)+path('M14 30L51 6 65 27 28 51Z',gold,3,ink)+dot(0,51,6,gold)+dot(78,0,6,gold));
    s+=label(320,317,'黏滞阻尼器',gold);
  }
  if(cancel)return s+label(355,140,'合力分量为零',gold);
  return s+path('M355 205V233m-9 -10l9 10 9 -10',gold,4)+label(355,140,'周期载荷',gold);
}
function response(r,z){
  const X=t=>92+286*t,Y=a=>348-54*a;
  let s=label(110,40,'A / Aₛₜ')+label(697,393,'r');
  for(let i=0;i<=4;i++){
    s+=path('M'+X(i/2)+' 63V348',steel,1)+label(X(i/2),393,i/2);
  }
  for(let i=0;i<=5;i++)s+=path('M92 '+Y(i)+'H664',steel,1)+label(58,Y(i)+11,i);
  s+=path('M92 57V348H690',ice,2);
  const curve=k=>series(501,i=>(i?'L':'M')+X(i/250)+' '+Y(gain(i/250,k)));
  if(z!==.1)s+=path(curve(.1),ice,3,'none','stroke-dasharray="8 8"')+label(542,96,'虚线 ζ = 0.1',ice);
  const x=X(r),y=Y(gain(r,z));
  return s+path(curve(z),teal,5)+path('M'+x+' 348V'+y+'H92',gold,2,'none','stroke-dasharray="7 6"')+dot(x,y,13,ink)+dot(x,y,9,gold);
}
function steps(opposed){
  let s=label(363,43,'两个周期内的载荷分量')+path('M420 62V408',steel,1,'none','stroke-dasharray="5 8"');
  for(const [j,c] of [teal,ice,gold].entries()){
    const y=108+j*113;
    s+=label(82,y+12,['甲','乙','合力'][j],c)+path('M160 '+y+'H684',steel);
    s+=path(series(401,i=>(i?'L':'M')+(160+1.3*i)+' '+(y-34*loads(i/200,opposed)[j])),c,5);
  }
  return s;
}
export function mountEngineering(deck){
  const slide=document.getElementById('mv-6-3-10'),el=k=>document.getElementById('eng-'+k);
  function show(key,v){
    let a=key==='tune'||!key?sieve():bridge(key==='loss',key==='stepkind'&&v===1),b;
    if(!key)b=bridge();
    if(key==='tune'||key==='loss'){
      const tuning=key==='tune',r=tuning?v:1,z=tuning ? .1 : v;
      b=response(r,z);
      el(tuning?'gain':'reduce').textContent='振幅为静位移的 '+gain(r,z).toFixed(2)+' 倍';
    }
    if(key==='stepkind'){
      b=steps(v);
      el('sum').textContent=v?'反相时，两分量恰好抵消':'同相时，合力振幅加倍';
    }
    el('art').innerHTML=group(0,0,a)+path('M733 27V399',steel,1)+group(756,0,b);
    for(const btn of slide.querySelectorAll('button'))btn.setAttribute('aria-pressed',+btn.dataset[key]===v);
  }
  for(const key of ['tune','loss','stepkind']){
    for(const btn of slide.querySelectorAll('[data-'+key+']'))btn.onclick=()=>show(key,+btn.dataset[key]);
  }
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const j=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=j;
    show(...[[null,0],['tune',1],['loss',.4],['stepkind',0]][j]);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
