// Time in ms, force in kN. One graph-area unit is one N·s.
const X=t=>82+110*t, Y=f=>408-108*f;
const aqua='#73efe0', gold='#ffbf68';
const path=(d,c,w=2,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const label=(x,y,s,c='#cfe8eb')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;

// Integrate the rising edge or subtract the remaining tail from the triangle.
function firstHalf(peak){
  return peak>=3 ? 13.5/peak : 9-13.5/(6-peak);
}

function plot(svg,step,peak,h){
  const top=X(peak), y=Y(h);
  const tri=`M82 408L${top} 84L742 408`;
  let grid='',marks='',rays='',area='',edge='';
  for(let i=0;i<=6;i++){
    grid+=path(`M${X(i)} 84V408`,'#41626e',1.5,'stroke-dasharray="4 7"');
    marks+=label(X(i),454,i);
  }
  for(let n=1;n<=3;n++){
    grid+=path(`M82 ${Y(n)}H742`,'#41626e',1.5,'stroke-dasharray="4 7"');
    marks+=label(43,Y(n)+11,n);
  }
  for(let i=1;i<60;i++)rays+=path(`M${82+11*i} 408L${top} 84`,aqua,1.7,'opacity=".39"');
  if(step){
    const a=X(peak*h/3), b=X(6-(6-peak)*h/3);
    area=`<path d="M82 408V${y}H${a}ZM${b} ${y}H742V408Z" fill="url(#mf-gold)"/>
      <path d="M${a} ${y}L${top} 84L${b} ${y}Z" fill="${aqua}" opacity=".22"/>`;
    edge=path(`M82 408V${y}H742V408`,gold,4);
    if(step===2) marks+=label(40,y+10,'1.5',gold);
  }
  const mask=step===3?`<rect x="412" y="66" width="340" height="343" fill="#071c28" opacity=".58"/>
    ${path('M412 65V408','#fef3db',3,'stroke-dasharray="8 7"')}`:'';
  svg.innerHTML=`
    <defs>
      <linearGradient id="mf-sea" x2="0%" y2="100%"><stop stop-color="${aqua}" stop-opacity=".55"/><stop offset="1" stop-color="${aqua}" stop-opacity=".08"/></linearGradient>
      <pattern id="mf-gold" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
        <rect width="12" height="12" fill="${gold}" opacity=".15"/><path d="M2 0V12" stroke="${gold}" stroke-width="3" opacity=".72"/>
      </pattern>
    </defs>
    ${grid}
    ${path('M82 419V24M74 41L82 24L90 41M75 408H824m-17 -8l17 8l-17 8','#bcd9dc',2.6)}
    <path d="${tri}Z" fill="url(#mf-sea)"/>${rays}${area}
    ${path(tri,aqua,5)}${edge}
    ${mask}<circle cx="${top}" cy="84" r="8" fill="${aqua}" stroke="#0c2a34" stroke-width="3"/>
    ${marks}
    ${label(190,43,'<tspan font-style="italic">F</tspan><tspan font-size="25" dy="8" font-style="italic">x</tspan><tspan dy="-8"> / kN</tspan>')}
    ${label(792,382,'<tspan font-style="italic">t</tspan> / ms')}
  `;
}

export function bindMean(deck){
  const page=document.getElementById('imp-4-1-04'), get=s=>page.querySelector(s);
  const level=get('#mf-level'), reset=get('#mf-reset'), buttons=[...page.querySelectorAll('[data-peak]')];
  let step=0, peak=2;
  function draw(){
    const h=step===1?+level.value:1.5;
    plot(get('svg'),step,peak,h);
    get('#mf-i').value=(6*h).toFixed(1);
    get('#mf-f').value=h.toFixed(1)+' kN';
    get('#mf-hint').textContent=h===1.5?'两者的冲量相等。':h<1.5?'恒力的冲量偏小。':'恒力的冲量偏大。';
    get('#mf-half').value=firstHalf(peak).toFixed(1);
    for(const b of buttons)b.setAttribute('aria-pressed',+b.dataset.peak===peak);
  }
  level.oninput=draw;
  level.onpointerup=()=>level.blur();
  reset.onclick=()=>{level.value=1;draw()};
  for(const b of buttons)b.onclick=()=>{peak=+b.dataset.peak;draw()};
  for(const b of [...buttons,reset])b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;
    peak=step===3?1:2;
    level.value=1;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
