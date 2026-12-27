import katex from 'katex';

const el=id=>document.getElementById('ld-'+id);
const mint='#86f1d8',gold='#ffcc8a',ice='#9ee9ff',white='#fff4db';
const line=(x,y,u,v,c,w=3,d='')=>
  `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const label=(x,y,t,c=white,cls='')=>
  `<text x="${x}" y="${y}" class="${cls}" fill="${c}">${t}</text>`;
const dot=(x,y,c,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const X=t=>398+488*t,Y=f=>510-86*f;
function grid(){
  let s=label(543,94,'N / (mg)',mint,'ld-var');
  for(let k=0;k<=4;k++){
    s+=line(X(0),Y(k),740,Y(k),k===1?gold:'#51828a',2,k===1?'9 7':'')
      +label(361,Y(k)+13,k,k===1?gold:white);
  }
  for(let k=1;k<=3;k++){
    s+=line(X(k/5),Y(0),X(k/5),Y(4),'#51828a',2)+label(X(k/5),563,(k/5).toFixed(1));
  }
  return s+line(398,510,398,126,white)+line(398,510,750,510,white)
    +label(719,618,'t / s',white,'ld-var');
}
function link(x,y,angle,width,metal){
  return `<rect x="${-width/2}" y="-14" width="${width}" height="28" rx="${width/2}"
    transform="translate(${x} ${y}) rotate(${angle})" stroke="url(#ld-${metal})" fill="none" stroke-width="7"/>`;
}
function chain(h,d){
  const top=550-300*(1+h-d),gap=300*Math.max(0,h-d);
  let a='',pile='';
  for(let i=0;i<15;i++){
    const y=top+290-20*i;
    if(y<550)a+=link(180,y,0,i%2?8:20,'steel');
    else pile+=link(180+(i%5-2)*39,539-10*Math.floor(i/5)+4*Math.sin(i),75+22*Math.sin(i*2),15,'brass');
  }
  if(gap>48&&d===0){
    a+=line(98,550-gap,98,550,gold,2)+line(79,550-gap,151,550-gap,gold,2,'7 6')
      +label(63,563-gap/2,'h',gold,'ld-var');
  }
  if(d===0)a+=line(252,top,252,top+300,ice,2)+line(233,top,270,top,ice)
    +line(233,top+300,270,top+300,ice)+label(291,top+160,'L',ice,'ld-var');
  if(d>=h&&d<h+1&&d>0){
    a+='<circle cx="180" cy="541" r="67" fill="url(#ld-flash)"/>';
    if(top<407)a+=line(253,top+18,253,top+109,ice,5)
      +`<path d="M243 ${top+94}h20l-10 25Z" fill="${ice}"/>`+label(291,top+76,'v',ice,'ld-var');
  }
  return '<g clip-path="url(#ld-air)">'+a+'</g>'+pile;
}
export function bindLanding(deck){
  const lab=document.querySelector('.land-lab'),play=el('play'),time=el('time');
  const choices=[...el('options').children],votes=[...el('vote').children];
  // L = 1 m, g = 9.8 m/s². u is the fraction of the time to complete deposition.
  let h=.25,u=0,frame=0,origin=0;
  const duration=()=>Math.sqrt((1+h)/4.9);
  el('plot').innerHTML=grid();
  function draw(){
    const end=duration(),t=u*end,hit=Math.sqrt(h/4.9),d=(1+h)*u*u;
    const ratio=u>=1?1:Math.max(0,d-h)*3+(d>=h?2*h:0);
    el('chain').innerHTML=chain(h,d);
    el('value').textContent=ratio.toFixed(2)+' 倍';
    time.value=Math.round(u*1000);
    let s=line(X(0),Y(0),X(Math.min(t,hit)),Y(0),mint,6);
    if(d>=h){
      if(h>0)s+=line(X(hit),Y(0),X(hit),Y(2*h),mint,3,'5 5');
      const pts=Array.from({length:65},(_,i)=>{
        const tau=hit+(Math.min(t,end)-hit)*i/64;
        return X(tau)+','+Y(14.7*tau*tau-h);
      });
      s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${mint}" stroke-width="6"/>`;
    }
    if(u>=1)s+=line(X(end),Y(3+2*h),X(end),Y(1),mint,4,'7 6')
      +dot(X(end),Y(3+2*h),gold)+line(X(end),Y(1),X(t),Y(1),mint,6);
    s+=dot(X(t),Y(ratio),white,9)
      +label(547,687,'L = 1 m　h = '+h.toFixed(2)+' m',gold);
    el('trace').innerHTML=s;
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=u>=1.2?'重放':u===0?'释放':'继续';
  }
  function tick(now){
    u=Math.min(1.2,(now-origin)/(8000*duration()));
    draw();
    if(u>=1.2)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame)return stop();
    if(u>=1.2)u=0;
    origin=performance.now()-8000*u*duration();
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  el('reset').onclick=e=>{if(e.detail)e.target.blur();u=0;stop();draw()};
  time.oninput=()=>{u=time.value/1000;stop();draw()};
  time.onpointerup=()=>time.blur();
  function select(i){
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    h=i/4;
    el('result').innerHTML=katex.renderToString('N:\\quad '+(3+2*h).toFixed(1)+'\\,mg\\quad\\longrightarrow\\quad mg');
    u=1.2;stop();draw();
  }
  choices.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();select(i)});
  votes.forEach(b=>b.onclick=e=>{
    if(e.detail)b.blur();
    for(const item of votes)item.setAttribute('aria-pressed',String(item===b));
  });
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(step===4)return select(1);
    h=.25;u=[0,.65,.78,.86][step];
    stop();draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
