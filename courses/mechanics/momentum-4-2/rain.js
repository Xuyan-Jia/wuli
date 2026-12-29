const white='#fff8df',sun='#ffcd64',blue='#a1fff2';
const path=(d,c,w=3,dash='none')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const fill=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const word=(x,y,t,c=white,f=46)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${f}">${t}</text>`;
function arrow(x,y,dx,dy,c){
  const n=Math.hypot(dx,dy);
  if(!n)return '';
  return `<g transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})">
    ${path('M0 0H'+(n-14),c,6)}${fill('M'+n+' 0l-21 -10v20Z',c)}</g>`;
}
const scene=`<defs>
 <linearGradient id="rn-sky" x2="0" y2="1"><stop stop-color="#102a40"/><stop offset=".53" stop-color="#63818b"/><stop offset="1" stop-color="#e7b889"/></linearGradient>
 <linearGradient id="rn-hull" x2="0" y2="1"><stop stop-color="#bd5037"/><stop offset="1" stop-color="#742e2a"/></linearGradient>
 </defs>
 <rect width="634" height="572" fill="url(#rn-sky)"/>
 <circle cx="80" cy="247" r="60" fill="#ffe3aa" opacity=".87"/>
 ${fill('M0 259L84 244L126 255L211 218L270 247L425 170L554 243L634 213V435H0Z','#456572')}
 ${fill('M0 288L119 272L236 318L348 285L480 251L564 276L634 248V483H0Z','#284d5a')}
 ${fill('M0 337L178 365L428 339L634 316V572H0Z','#143446')}
 ${path('M0 500H634M0 514H634','#8da6a4',5)}
 ${Array.from({length:10},(_,i)=>path('M'+(i*71-32)+' 521l36 51 35-51','#48616a',9)).join('')}`;
function carriage(x){
  let s='';
  for(const cx of [x-120,x+120]){
    s+=`<circle cx="${cx}" cy="465" r="32" fill="#101f2a" stroke="#d1b18b" stroke-width="5"/>
      <circle cx="${cx}" cy="465" r="13" fill="#b49c79" stroke="#58565a" stroke-width="6"/>`;
  }
  s+=path('M'+(x-199)+' 438h398','#0d202f',25);
  s+=fill('M'+(x-183)+' 341h366l-28 90h-310Z','url(#rn-hull)');
  for(const a of [-145,-104,104,145])s+=path('M'+(x+a)+' 349l'+(-a/8)+' 76','#da8562',6);
  s+=path('M'+(x-189)+' 341h378','#ffdca9',9);
  s+=path('M'+(x-152)+' 430h304','#55242a',6);
  return s;
}
function view(step,joined,u){
  const lab=step===4, system=step===1||step===2, x=joined?312:295;
  let s=scene,streaks='';
  for(let i=0;i<270;i++){
    const a=((i*3173+73)%719)-42,b=(i*i*41+113*i)%355-35,l=9+(i*83)%37;
    streaks+='M'+a+' '+b+'l'+(l*u/6)+' '+l;
  }
  s+='<g opacity=".32">'+path(streaks,'#dbfffc',1.8)+'</g>'+carriage(x);
  if(system){
    s+=path('M76 495V317Q76 288 108 288H171V112Q171 94 193 94H416Q437 94 437 117V288H515Q548 288 548 319V495Z',white,3,'12 9');
    s+=word(310,63,joined?'并入后':'并入前');
    s+=word(x,402,joined?'m + dm':'m');
    if(joined)s+=arrow(245,239,134,0,blue)+word(305,211,'v + dv',blue);
    else s+=arrow(324,180,0,84,sun)+word(362,230,'u',sun)+word(245,158,'dm',sun);
  }
  if(!joined){
    const px=lab?239:324,py=system?145:92;
    s+=fill(`M${px} ${py-26}q-30 40 0 43q30-3 0-43`,sun);
    if(!system){
      if(lab&&u!==0)s+=path('M239 115h'+u*26+'v156',white,2,'7 8');
      s+=arrow(px,py+23,u*26,156,sun);
      s+=word(px+u*13+(lab?(u>0?-52:52):89),py+104,lab?'u':'雨滴',sun,44);
    }
    s+=arrow(system?353:332,system?313:296,system?145:104,0,blue);
    s+=word(system?515:lab?521:477,system?326:310,lab?'4 m/s':'v',blue);
  }
  if(lab){
    s+=word(428,65,'雨滴对地速度',white,43);
  }
  if(step===3)s+=word(295,405,'质量增大',white,42);
  return s;
}
export function bindRain(deck){
  const root=document.getElementById('sys-4-2-05'),get=s=>root.querySelector(s);
  const svg=get('svg'),wind=get('#rn-wind'),join=get('#rn-join');
  const picks=root.querySelectorAll('[data-pick]');
  function draw(after=false,u=0){
    const step=+root.dataset.step;
    svg.innerHTML=view(step,after,u);
    svg.setAttribute('aria-label',step===4?'车向右每秒四米，雨滴水平速度每秒'+u+'米':after?'同一批物质合并，速度相同':'雨滴竖直下落，敞车向右运动');
    join.textContent=after?'看并入前':'看并入后';
    join.setAttribute('aria-pressed',after);
    wind.value=u;
    const a=(u-4)/5;
    get('#rn-speed').value=String(u).replace('-','−')+' m/s';
    get('#rn-result').value='水平加速度  '+a.toFixed(1).replace('-','−')+' m/s²　'+(a<0?'减速':a>0?'加速':'车速不变');
  }
  for(const b of picks)b.onclick=()=>{for(const p of picks)p.setAttribute('aria-pressed',p===b)};
  join.onclick=()=>draw(join.getAttribute('aria-pressed')!=='true');
  wind.oninput=()=>draw(false,+wind.value);
  wind.onpointerup=()=>wind.blur();
  get('#rn-same').onclick=()=>draw(false,4);
  get('#rn-reset').onclick=()=>draw();
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    root.dataset.step=root.querySelectorAll('.fragment.visible').length;
    draw();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
