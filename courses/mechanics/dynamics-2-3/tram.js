import katex from 'katex';
const el=id=>document.getElementById('tram-'+id);
const rad=Math.PI/180,ink='#123343',red='#ba311c',teal='#006e70';
const word=(x,y,t,c=ink)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
function arrow(id,x,y,dx,dy,c){
  const len=Math.hypot(dx,dy),h=Math.min(16,len*.7);
  if(!len)return '';
  return `<g id="tram-${id}" transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)/rad})" fill="${c}">
    <path d="M0 0H${len-h}" stroke="${c}" stroke-width="6"/>
    <path d="M${len} 0l-${h} -${h*.62}v${1.24*h}Z"/></g>`;
}
function scenery(){
  let seed=236;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  el('firs').innerHTML=Array.from({length:110},(_,i)=>{
    const x=random()*780,y=645+130*Math.sin(x/205)-random()*82;
    return `<path transform="translate(${x} ${y}) scale(${.5+random()})" fill="${i<65?'#123f4b':'#0a303e'}"
      d="M0-86L-15-39H-9L-23-9H-12L-30 22H-3V255H3V22H30L12-9H23L9-39H15Z"/>`;
  }).join('');
  el('beams').innerHTML=Array.from({length:11},(_,i)=>
    `<path transform="translate(${i*100-500} 71)" d="M0 0v79l100-79" fill="none" stroke="#102a38" stroke-width="12"/>`).join('');
}
export function bindTram(deck){
  const lab=document.querySelector('.tram'),buttons=lab.querySelectorAll('button');
  const acc=el('a'),slope=el('alpha');
  let answered=false;
  scenery();
  function render(){
    const step=+lab.dataset.step,g=9.8;
    const a=step===4?+acc.value:step===0?0:6;
    const angle=step===4?+slope.value:step===1?0:20;
    const u=angle*rad,C=Math.cos(u),S=Math.sin(u);
    const ax=a*C,ay=a*S,theta=Math.atan2(ax,g+ay),ratio=Math.hypot(ax,g+ay)/g;
    // The suspension point rotates with the car. The plumb line stays vertical.
    const px=440+68*C-343*S,py=560-68*S-343*C;
    const x=px-168*Math.sin(theta),y=py+168*Math.cos(theta);
    el('road').setAttribute('transform',`translate(440 560) rotate(${-angle})`);
    const base=560+43/C;
    el('slope').innerHTML=angle?`<path d="M440 ${base}h263" stroke="#ffedbc" stroke-width="3" stroke-dasharray="9 6"/>
      <path d="M555 ${base} A115 115 0 0 0 ${440+115*C} ${base-115*S}" fill="none" stroke="#ffde85" stroke-width="4"/>`
      +word(625,base+38,'α'):'';
    el('acc').innerHTML=a?arrow('acceleration',242,105,21*ax,-21*ay,ink)+word(204,118,'a'):'';
    if(step===2){
      el('acc').insertAdjacentHTML('afterbegin',`<path d="M242 105h${21*ax}v${-21*ay}" fill="none" stroke="#fff1c9" stroke-width="4" stroke-dasharray="7 5"/>`);
    }
    const reveal=step>0||answered;
    let parts='';
    if(reveal){
      if(a){
        parts+=`<path d="M${px} ${py}v187" stroke="#54717a" stroke-width="3" stroke-dasharray="7 6"/>
          <path d="M${px} ${py+70}a70 70 0 0 1 ${-70*Math.sin(theta)} ${70*(Math.cos(theta)-1)}" fill="none" stroke="${red}" stroke-width="4"/>`
          +word(px+30,py+108,'θ',red);
      }
      parts+=`<path id="tram-cord" d="M${px} ${py}L${x} ${y}" stroke="${ink}" stroke-width="5"/>
        <circle id="tram-bob" cx="${x}" cy="${y}" r="21" fill="url(#tram-metal)" stroke="${ink}" stroke-width="3"/>`;
      if(step){
        const k=8.6;
        parts+=arrow('pull',x,y,k*ax,-k*(g+ay),teal)
          +arrow('weight',x,y,0,k*g,red)
          +word(x+k*ax*.6-39,y-k*(g+ay)*.61+10,'T',teal)
          +word(x-50,y+62,'mg',red)
          +`<circle cx="${x}" cy="${y}" r="5" fill="${ink}"/>`;
      }
    }else{
      for(const tilt of [0,u]){
        const bx=px+168*Math.sin(tilt),by=py+168*Math.cos(tilt);
        parts+=`<path d="M${px} ${py}L${bx} ${by}" stroke="${ink}" stroke-dasharray="8 5" stroke-width="4"/>
          <circle cx="${bx}" cy="${by}" r="19" fill="#ffd584" stroke="${ink}" stroke-width="2"/>`;
      }
      parts+=word(px+25,py+236,'?',red);
    }
    el('pendulum').innerHTML=parts;
    el('caption').textContent=step===0?'沿直轨匀速上坡':!angle?(a?'水平向右加速':'水平匀速行驶'):'坡角 '+angle+'°　·　'+(a?'沿坡向上加速':'匀速行驶');
    el('av').value=a.toFixed(1)+' m/s²';
    el('deg').value=angle+'°';
    el('reading').innerHTML=katex.renderToString('θ = '+(theta/rad).toFixed(1)+'° , '+String.raw`\quad T = `+ratio.toFixed(3)+'mg');
  }
  buttons.forEach((b,i)=>b.onclick=e=>{
    answered=true;
    for(const item of buttons)item.setAttribute('aria-pressed',String(item===b));
    el('answer').textContent=i?'正确。匀速直线运动，合力为零。':'再看重力方向。张力必须竖直向上。';
    if(e.detail)b.blur();
    render();
  });
  for(const s of [acc,slope]){
    s.oninput=render;
    s.onpointerup=()=>s.blur();
  }
  function sync(){
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    lab.dataset.step=lab.querySelectorAll('.fragment.visible').length;
    if(lab.dataset.step==='0'){
      answered=false;
      for(const item of buttons)item.setAttribute('aria-pressed','false');
      el('answer').textContent='';
    }
    render();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
