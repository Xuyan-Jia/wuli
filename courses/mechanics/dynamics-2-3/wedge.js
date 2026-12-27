import katex from 'katex';

const el=id=>document.getElementById('wg-'+id);
const angle=35*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
const ice='#7bfff1',gold='#ffd081',white='#fff7e2',ink='#102138';
const label=(x,y,t,color=white)=>`<text x="${x}" y="${y}" fill="${color}">${t}</text>`;
const sub=k=>`a<tspan dy="10" font-size="31">${k}</tspan>`;
function arrow(x,y,dx,dy,color){
  const size=Math.hypot(dx,dy),h=Math.min(17,size*.48);
  return `<g transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})" fill="${color}">
    <path d="M0 0H${size-h+1}" stroke="${color}" stroke-width="6"/>
    <path d="M${size} 0l-${h} -${h*.59}v${1.18*h}Z"/></g>`;
}
export function bindWedge(deck){
  const lab=document.querySelector('.wedge'),time=el('time'),play=el('play');
  const ratio=el('ratio');
  let riding=false,frame=null,t=0;
  // SI model: 100 px/m, 5.10 m incline. Stop while the block is still supported.
  const run=390,L=510,base=565,left=82;
  function model(){
    const r=+ratio.value,ar=9.8*(1+r)*s/(r+s*s),ae=ar*c/(1+r);
    return {ar,ae,q:ae/ar};
  }
  function draw(){
    const step=+lab.dataset.step,{ar,ae,q}=model();
    const slide=run*t*t,translation=slide*q;
    const origin=left+(riding?0:translation);
    const X=left+450*c-36*s,Y=base-450*s-36*c;
    const dx=(riding?0:q)-c,x=X+slide*dx,y=Y+slide*s;
    el('ticks').innerHTML=`<path d="M0 568H790" stroke="#bedde6" stroke-width="4"/>`
      +Array.from({length:37},(_,i)=>{
        const u=i*30-(riding?translation:0);
        return `<path d="M${u} 575l-13 18" stroke="#79a3af" stroke-width="3"/>`;
      }).join('');
    el('solid').innerHTML=`<g transform="translate(${origin} ${base})">
      <path d="M0 0L${L*c} ${-L*s}V0Z" fill="url(#wg-amber)" stroke="#ffe194" stroke-width="2"/>
      <path d="M170 0L${L*c} ${-L*s}V0Z" fill="url(#wg-hatch)"/>
      <path d="M0 0L${L*c} ${-L*s}" stroke="#ffe7b4" stroke-width="5"/>
      <path d="M85 0A85 85 0 0 0 ${85*c} ${-85*s}" stroke="#612c22" stroke-width="3" fill="none"/>
      ${label(121,-19,'θ',ink)}${label(350,-65,'B',ink)}
      </g>`;
    el('body').innerHTML=`<g transform="translate(${x} ${y}) rotate(-35)">
      <rect x="-49" y="-36" width="98" height="72" rx="5" stroke="#e8ffff" stroke-width="2" fill="url(#wg-ice)"/>
      <path d="M-44 29H44" stroke="#31868e" stroke-width="4"/>
      ${label(0,14,'A',ink)}</g>`;
    // In each reference frame draw a complete predicted track and equal-time exposures.
    el('path').innerHTML=step===0||step===4?
      `<path d="M${X} ${Y}l${run*dx} ${run*s}" stroke="#173853" stroke-width="8"/><path d="M${X} ${Y}l${run*dx} ${run*s}" stroke="${ice}" stroke-width="4" stroke-dasharray="10 8"/>`
      +Array.from({length:8},(_,i)=>{
        const d=run*(i/7)**2;
        return `<circle cx="${X+d*dx}" cy="${Y+d*s}" r="5" fill="${ice}"/>`;
      }).join(''):'';
    let marks='';
    if(step===1||step===3){
      const l=196,u=374,v=72,bx=u-l*c,by=v+l*s;
      marks=arrow(u,v,-l*c,l*s,ice)+arrow(bx,by,l*q,0,gold)+arrow(u,v,l*(q-c),l*s,white)
        +label(256,107,sub('r'),ice)+label(bx+l*q/2,by+43,sub('e'),gold)+label(383,164,sub('A'));
    }
    if(step===2){
      const n=105*(c-ae*s/9.8),fx=222,fy=154;
      marks=arrow(fx,fy,-n*s,-n*c,ice)+label(fx-91,fy-45,'N',ice)
        +arrow(fx,fy,0,105,gold)+label(fx+53,fy+78,'mg',gold)
        +label(fx+39,fy+2,'A')+`<circle cx="${fx}" cy="${fy}" r="8" fill="white"/>`;
    }
    if(!riding&&(step===0||step===4)){
      const end=left+run*q;
      marks+=`<path d="M${end} ${base}l${L*c} ${-L*s}v${L*s}" stroke="#fbefd2" stroke-width="2.5" fill="none" stroke-dasharray="9 9"/>`;
    }
    if(!riding)marks+=arrow(origin+128,627,ae*34,0,gold)+label(origin+87,638,sub('e'),gold);
    el('vectors').innerHTML=marks;
    el('caption').textContent=['青色轨迹 · '+(riding?'相对斜楔':'相对地面'),'首尾相接，得到对地加速度','滑块 A 的受力图见左上方','斜楔向右，滑块向左下方运动','对地轨迹 · 等时取点'][step];
    time.value=Math.round(t*1000);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=null;
    play.textContent=t===0?'释放':t===1?'重放':'继续';
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame!==null)return stop();
    const start=performance.now(),from=t===1?0:t;
    const duration=4000*Math.sqrt(2*run/100/model().ar);
    function tick(now){
      t=Math.min(1,from+Math.max(0,now-start)/duration);
      draw();
      if(t===1)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  el('reset').onclick=e=>{if(e.detail)e.target.blur();t=0;stop();draw()};
  time.oninput=()=>{t=+time.value/1000;stop();draw()};
  for(const input of [time,ratio])input.onpointerup=()=>input.blur();
  function setFrame(value){
    riding=value;
    el('view').textContent=value?'斜楔静止，地面向左运动。':'白虚线标出斜楔的终点轮廓。';
    el('ground').setAttribute('aria-pressed',String(!value));
    el('ride').setAttribute('aria-pressed',String(value));draw();
  }
  for(const id of ['ride','ground'])el(id).onclick=e=>{if(e.detail)e.target.blur();setFrame(id==='ride')};
  function measure(){
    const {ae,ar}=model();
    el('number').value=(+ratio.value).toFixed(2);
    el('result').innerHTML=katex.renderToString('a_e='+(ae/9.8).toFixed(3)+'g,'+String.raw`\quad a_r=`+(ar/9.8).toFixed(3)+'g');
  }
  ratio.oninput=()=>{stop();measure();draw()};
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    ratio.value=1;t=[0,.55,.45,.58,.55][step];
    stop();measure();setFrame(false);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
