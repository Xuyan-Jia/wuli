import katex from 'katex';

const el=id=>document.getElementById('pk-'+id);
const mint='#87eedf',gold='#ffc37d',ivory='#fff4dc',silver='#ded5f4';
const line=(x,y,u,v,c,w=3,d='')=>
  `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const label=(x,y,t,c=ivory,cls='')=>
  `<text x="${x}" y="${y}" class="${cls}" fill="${c}">${t}</text>`;
const up=(x,y,h,c)=>line(x,y,x,y-h+18,c,6)+`<path d="M${x} ${y-h}l-11 24h22Z" fill="${c}"/>`;
function link(x,y,angle,w,metal){
  return `<g transform="translate(${x} ${y}) rotate(${angle})">
    <rect x="${-w/2}" y="-17" width="${w}" height="34" rx="${w/2}" fill="none" stroke="#160f28" stroke-width="11"/>
    <rect x="${-w/2}" y="-17" width="${w}" height="34" rx="${w/2}" fill="none" stroke="url(#pk-${metal})" stroke-width="8"/></g>`;
}
// Quiet coils are a schematic texture. The vertical pitch is 5 cm per link.
function coil(){
  let s='';
  for(let i=0;i<36;i++){
    const layer=Math.floor(i/12),j=i%12;
    const dx=(j%2?-1:1)*Math.floor((j+1)/2)*23;
    s+=link(254+dx+8*Math.sin(layer*3.8),623-10*layer+6*Math.sin(i*.68),86+18*Math.sin(i*.71),i%2?10:20,'silver');
  }
  el('pile').innerHTML=s;
}
function components(step,a){
  const values=step===4;
  const rows=[
    [silver,'托住离地段',4.9,'λxg'],
    [gold,'离地段加速',.5*a,'λxa'],
    [mint,'带起新链环',4,'λv²']
  ];
  return rows.map(([c,title,f,term],i)=>{
    const y=150+155*i;
    const bar=values?line(413,y+87,413+f*55,y+87,c,12):'';
    return label(411,y,title,c)+label(411,y+56,values?f.toFixed(1)+' N':term,c,values?'':'pk-var')+bar;
  }).join('');
}
export function bindPickup(deck){
  const lab=document.querySelector('.pick-lab'),play=el('play'),seek=el('seek');
  const buttons=[...el('options').children];
  let step=0,accel=4,x=.5,frame=0,origin=0;
  coil();
  function draw(){
    const y=604-510*x;
    let links='';
    for(let i=0;i<36;i++){
      const cy=y+13+i*25.5;
      const item=el('pile').children[35-i];
      item.style.visibility=cy<604?'hidden':'visible';
      if(cy<604)links+=link(254,cy,0,i%2?9:24,'gold');
    }
    const length=step===4?10*(8.9+.5*accel):98;
    let art=line(254,y,254,604,gold,5)+links;
    if(x>0)art+=up(254,y,length,gold)+label(284,y-66,'F',gold,'pk-var');
    if(x>.12){
      art+=line(121,y,121,604,silver,2)+line(105,y,210,y,silver,2,'8 5')
        +line(105,604,149,604,silver)+label(72,(604+y)/2+11,'x',silver,'pk-var');
    }
    if(x>.08){
      const h=85*Math.sqrt(x/.5);
      art+=up(333,y+16+h,h,mint)+label(352,y+26+h/2,'v',mint,'pk-var');
    }
    if(step===2)art+=`<circle cx="254" cy="599" r="71" fill="url(#pk-glow)"/>
      <circle cx="254" cy="599" r="46" fill="none" stroke="${mint}" stroke-width="4"/>`
      +line(295,577,426,520,mint)+label(436,532,'起链处',mint);
    el('moving').innerHTML=art;
    seek.value=Math.round(x*1000);
    el('x').textContent='x = '+x.toFixed(2)+' m';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=x>=.9?'重放':x>0?'继续':'上提';
  }
  function tick(now){
    // a = 4 m/s², sixfold slow motion. Stop before the last link leaves the floor.
    x=Math.min(.9,2*((now-origin)/6000)**2);draw();
    if(x>=.9)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame)return stop();
    if(x>=.9||play.textContent==='上提')x=0;
    origin=performance.now()-6000*Math.sqrt(x/2);
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  seek.oninput=()=>{x=seek.value/1000;stop();draw()};
  seek.onpointerup=()=>seek.blur();
  function choose(i){
    const a=i===0?4:0;
    accel=a;draw();
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    el('info').innerHTML=components(4,a);
    el('result').innerHTML=katex.renderToString('a='+a+'\\,\\mathrm{m/s^2},\\quad F='+(8.9+.5*a).toFixed(1)+'\\,\\mathrm N');
    el('explain').textContent=i?'匀速时，带起新链环仍需 4 N。':'换成匀速上提，哪一项会消失？';
  }
  buttons.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();choose(i)});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    x=.5;play.textContent='上提';
    el('controls').hidden=step===4;
    const key=label(426,234,'已离地',gold)+label(426,295,'质量  λx',gold)
      +label(426,404,'仍在地面',silver)+label(426,465,'速度为零',silver);
    el('info').innerHTML=step<2?key:step===2?
      label(426,207,'速度增加',gold)+label(426,275,'λxa',gold,'pk-var')
      +label(426,377,'新链环加入',mint)+label(426,445,'λv²',mint,'pk-var'):components(step,4);
    if(step===4)choose(0);
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
