
const el=id=>document.getElementById('bt-'+id);
const ink='#123139',gold='#ffca67',white='#fff1ce',mint='#78ead1';
const line=(d,c,w=3,dash='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,t,c=white)=>`<text x="${x}" y="${y}" style="fill:${c}">${t}</text>`;
function arrow(x,y,length,color){
  const s=Math.sign(length);
  return line(`M${x} ${y}h${length-s*16}`,color,7)+`<path fill="${color}" d="M${x+length} ${y}l${-s*27} -13v26Z"/>`;
}
function spool(){
  let teeth='',spokes='';
  for(let i=0;i<18;i++){
    teeth+=`<path d="M0 138V150L48 131Z" fill="url(#bt-steel)" transform="rotate(${i*20})"/>`;
    spokes+=`<g transform="rotate(${i*20})">${line('M0 99V130',ink,2)}${i%3?'':circle(0,68,21,ink)+circle(0,68,15,'#31565a')}</g>`;
  }
  return `<defs>
    <linearGradient id="bt-steel" x2=".7" y2="1"><stop stop-color="#fff2cb"/><stop offset=".48" stop-color="#8da5a3"/><stop offset=".79" stop-color="#d5dac9"/><stop offset="1" stop-color="#658789"/></linearGradient>
    <radialGradient id="bt-brass" cx=".34" cy=".22" r=".86"><stop stop-color="#fff7bb"/><stop offset=".42" stop-color="#fdb34f"/><stop offset=".83" stop-color="#a33f12"/><stop offset="1" stop-color="#f99636"/></radialGradient>
    <pattern id="bt-weave" patternUnits="userSpaceOnUse" width="14" height="14"><rect width="14" height="14" fill="#f36639"/>${line('M0 0L14 14M-7 7L0 14M7 0L14 7','#be4427',3)}</pattern>
    </defs>
    <path d="M-75 640L224 0H117L-82 425Z M680 900L790 660V900Z" fill="#1c4047"/>
    ${line('M-25 695L299 0M602 900L790 495','#426366',2)}
    <path d="M392 94H800V150H392Z" fill="url(#bt-weave)"/>
    ${line('M392 100H800M392 144H800','#ffc689',2,'10 5')}
    <g transform="translate(392 215)">${teeth}${circle(0,0,141,'url(#bt-steel)')}${circle(0,0,125,ink)}
      ${circle(0,0,117,'#e75b2d')}${circle(0,0,94,'url(#bt-steel)')}${spokes}
      ${circle(0,0,40,ink)}${circle(0,0,29,'url(#bt-steel)')}${circle(0,0,12,ink)}</g>
    ${label(648,212,'织带')}${label(152,250,'棘轮')}${line('M201 236H240',white)}
    ${line('M0 768H790','#668180',2)}${label(132,846,'车头方向')}${arrow(242,831,145,white)}`;
}
// A point bob on a light rigid arm. Integrate in the translating car until first contact.
const swing=[0];
let omega=0;
for(let i=1;i<=1000;i++){
  const q=swing[i-1],dt=.000055;
  omega+=(6*Math.cos(q)-9.8*Math.sin(q))/.012*dt;
  swing.push(Math.min(q+omega*dt,25*Math.PI/180));
}
function draw(step,brake,u){
  const q=brake?swing[u]:0,locked=q===25*Math.PI/180;
  let scene=line('M285 420V730','#769997',2,'8 9');
  scene+=`<g transform="translate(285 420) rotate(${-q*180/Math.PI})">
    <path d="M-14 232V-12L78 -12L120 -5L105 18L15 19V232Z" fill="${locked?mint:gold}"/>
    ${line('M0 25V197','#af6023',4)}${circle(0,229,52,'url(#bt-brass)')}</g>
    ${circle(285,420,30,ink)}${circle(285,420,23,'url(#bt-steel)')}${circle(285,420,9,ink)}
    ${label(157,435,'转轴')}${line('M207 420H245',white)}`;
  if(step===2){
    scene+=arrow(570,450,-142,mint)+label(542,515,'车的加速度',mint)
      +arrow(285,649,184,gold)+label(557,662,'惯性力',gold);
  }else{
    const y=locked?367:420;
    scene+=label(594,y+15,'锁爪',locked?mint:white)+line(`M538 ${y}H435`,locked?mint:white)
      +label(146,666,'摆锤');
    if(locked)scene+=line('M403 385l13 24M417 377l26 15',mint,5);
    if(step===1)scene+=arrow(286,536,178,gold)+label(586,550,'相对前移',gold);
  }
  scene+=label(602,846,step<=1?'随车观察':locked?'已锁止':'未锁止',locked?mint:gold);
  el('scene').innerHTML=scene;
  el('scene').dataset.locked=String(locked);
}
export function bindBelt(deck){
  const lab=document.querySelector('.belt-lab'),range=el('time'),play=el('play');
  el('art').innerHTML=spool()+'<g id="bt-scene"></g>';
  let step=0,u=0,brake=true,frame=0;
  const modes=[...el('mode').children],choices=[...el('choices').children];
  const mark=(list,b)=>list.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  choices.forEach(b=>b.onclick=()=>{mark(choices,b);b.blur()});
  function paint(){
    range.value=u;
    play.textContent=frame?'暂停':u>0&&u<1000?'继续':'慢放';
    draw(step,brake,u);
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
  }
  function start(){
    if(u===1000)u=0;
    const t=performance.now()-u*3;
    function tick(now){
      u=Math.max(0,Math.min(1000,Math.round((now-t)/3)));
      frame=u<1000?requestAnimationFrame(tick):0;
      paint();
    }
    frame=requestAnimationFrame(tick);
    paint();
  }
  play.onclick=()=>{play.blur();if(frame){stop();paint()}else start()};
  range.oninput=()=>{stop();u=Number(range.value);paint()};
  el('reset').onclick=()=>{stop();u=0;paint();el('reset').blur()};
  function select(isBraking){
    brake=isBraking;
    mark(modes,modes[Number(brake)]);
    el('result').textContent=brake?'本次制动使锁爪卡入棘轮。':'匀速直行时，摆锤保持竖直。';
  }
  modes.forEach((b,i)=>b.onclick=()=>{b.blur();stop();select(Boolean(i));u=0;start()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    select(step!==4);
    u=[0,380,0,1000,0][step];
    paint();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}

