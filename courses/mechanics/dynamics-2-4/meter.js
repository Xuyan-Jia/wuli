
const el=id=>document.getElementById('mt-'+id);
const teal='#006e68',red='#b3321e',ink='#162e34';
const path=(d,c,w=3,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-dasharray="${dash}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const note=(x,y,t,c=ink)=>`<text class="mt-note" x="${x}" y="${y}" style="fill:${c}">${t}</text>`;
const angle=a=>-Math.asin(a*24/175)*180/Math.PI;
function casing(){
  let body=`<defs>
    <linearGradient id="mt-metal" x2=".55" y2="1"><stop stop-color="#dce7e6"/><stop offset=".28" stop-color="#65797b"/><stop offset=".57" stop-color="#f8e6bc"/><stop offset=".85" stop-color="#687976"/><stop offset="1" stop-color="#b9c4bd"/></linearGradient>
    <radialGradient id="mt-ball" cx=".31" cy=".21" r=".82"><stop stop-color="#fff6d4"/><stop offset=".3" stop-color="#eab269"/><stop offset=".75" stop-color="#994425"/><stop offset=".93" stop-color="#572c1c"/><stop offset="1" stop-color="#e6a86a"/></radialGradient>
    <radialGradient id="mt-face" r=".72"><stop stop-color="#fffbeb"/><stop offset=".85" stop-color="#eaddbf"/><stop offset="1" stop-color="#b49b77"/></radialGradient>
    </defs>
    <rect x="24" y="23" width="812" height="654" rx="74" fill="url(#mt-metal)"/>
    <rect x="39" y="38" width="782" height="624" rx="60" fill="url(#mt-face)" stroke="#223939" stroke-width="7"/>`;
  for(const x of [86,774])for(const y of [85,615]){
    body+=dot(x,y,15,ink)+dot(x,y,12,'url(#mt-metal)')+path(`M${x-7} ${y+6}l14 -12`,ink);
  }
  body+=path('M335 350H740',ink,2,'8 8')+note(564,92,'m/s²');
  for(let i=-16;i<=16;i++){
    const a=i/4,theta=angle(a),major=i%4===0;
    body+=`<g transform="translate(335 350) rotate(${theta})">
      ${path(`M${major?361:381} 0H395`,major?ink:'#6a6e60',major?5:2)}
      ${major?`<text transform="translate(436 13) rotate(${-theta})">${a<0?'−'+(-a):a}</text>`:''}</g>`;
  }
  return body;
}
function spring(x,y,end){
  let d=`M${x} ${end}v${end<350?18:-18}`;
  for(let j=1;j<19;j++)d+=`L${x+(j%2?18:-18)} ${end+(y-end)*(.12+.76*j/19)}`;
  return path(d+`L${x} ${y+(end<350?-18:18)}V${y}`,ink,4);
}
function arrow(x,y,len,c){
  const s=Math.sign(len),tip=Math.min(25,Math.abs(len)*.75);
  return path(`M${x} ${y}v${len-tip*.7*s}`,c,7)+`<path d="M${x} ${y+len}l${-tip*.48} ${-tip*s}h${tip*.96}Z" fill="${c}"/>`;
}
function draw(step,a){
  const h=24*a,d=Math.sqrt(175**2-h**2),x=335+d,y=350-h;
  let v=path('M452 113H529M452 587H529',ink,10)
    +spring(x,y,113)+spring(x,y,587)
    +`<g id="mt-bar" transform="translate(335 350) rotate(${angle(a)})">
       <path d="M-175 -12H175L365 0L175 12H-175Z" fill="${ink}"/>
       <path d="M175 -10L365 0L175 10Z" fill="#d83e20"/>
       ${dot(-175,0,47,'url(#mt-ball)')}</g>`
    +dot(x,y,13,red)+dot(x,y,6,'#fff8cb')
    +dot(335,350,29,ink)+dot(335,350,21,'url(#mt-metal)')+dot(335,350,7,ink)
    +'<text x="335" y="423">O</text>';
  if(!step||step===4){
    v+=note(162,273,'质量块')+note(410,158,'弹簧')+note(617,312,'指针')+note(332,473,'支点');
  }else{
    if(a){
      const s=Math.sign(a);
      v+=arrow(114,350-159*s+17*a,-34*a,teal)+note(227,350-172*s,'加速度',teal)
        +arrow(335-d,350+h,40*a,red)+note(299,350+h+107*s,'惯性力',red);
    }
    if(step===1)v+=path(`M${x} ${y}v120`,"#fff4dd",13)+arrow(x,y,120,teal)+note(597,452,'弹簧',teal)+note(597,497,'合力',teal);
    if(step>=2&&h){
      v+=path(`M${x} ${y}H605M${x} 350H605`,red,2,'6 4')
        +path(`M590 ${y}V350M581 ${y}h18M581 350h18`,red)
        +`<text x="620" y="${364-(Math.abs(h)>=60?h*0.36:-45*Math.sign(h))}" style="fill:${red};font-style:italic">x</text>`;
    }
  }
  el('moving').innerHTML=v;
  el('value').textContent=`${a.toFixed(2).replace('-','−')} m/s²`;
  el('num').textContent=`x = ${ (a*2).toFixed(1).replace('-','−')} mm`;
}
export function bindMeter(deck){
  const lab=document.querySelector('.meter-lab'),range=el('range');
  el('art').innerHTML=casing()+'<g id="mt-moving"></g>';
  const buttons=[...el('vote').children];
  buttons.forEach(b=>b.onclick=()=>{
    buttons.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
    b.blur();
  });
  range.oninput=()=>draw(3,Number(range.value));
  function sync(){
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    range.value=[0,3,3,-3,0][step];
    draw(step,Number(range.value));
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}

