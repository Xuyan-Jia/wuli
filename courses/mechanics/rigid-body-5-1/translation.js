export function bindTranslation(deck){
  const page=document.getElementById('rb-5-1-03');
  const el=id=>page.querySelector('#rb3-'+id);
  const rad=a=>a*Math.PI/180;
  function add(parent,tag,attrs){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
    el(parent).append(node);
    return node;
  }
  let seed=53;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<95;i++)add('stars','circle',{cx:620+random()*980,cy:random()*443,r:random()*1.7+.5,opacity:.3+random()*.7});
  for(let x=635;x<1600;x+=31){
    const h=30+Math.floor(random()*76);
    add('city','rect',{x,y:780-h,width:32,height:h,fill:'#18263b'});
    for(let y=790-h;y<770;y+=14)for(let j=0;j<2;j++)
      if(random()<.38)add('city','rect',{x:x+6+12*j,y,width:5,height:6,fill:'#ffcd89'});
  }
  for(let i=0;i<112;i++)add('water','rect',{x:705+random()*890,y:783+random()*115,width:random()*47,height:1+random()*2,fill:i%4?'#76afbb':'#ffbd78',opacity:.15+random()*.38});
  const cars=[];
  for(let i=0;i<24;i++){
    add('lattice','path',{d:'M0 -292L68.33 -255L0 -69L-68.33 -255ZM0 -292V-23',transform:'rotate('+15*i+')','stroke-width':2.5});
    if(i%2===0 && i)cars.push(add('cars','use',{href:'#rb3-car',color:'#27465b'}));
  }
  // Translate each cabin in the ground frame. Only the rim rotates.
  const position=a=>'translate('+292*Math.cos(rad(a))+' '+292*Math.sin(rad(a))+')';
  add('ghosts','circle',{cy:73,r:292,fill:'none',stroke:'#fffad3','stroke-width':3,'stroke-dasharray':'4 9'});
  for(const a of [-159,-99,51]){
    add('ghosts','use',{href:'#rb3-car',color:'#ed532e',opacity:.64,transform:position(a)+' scale(1.25)'});
    add('ghosts','path',{d:'M-47 73H47',transform:position(a),stroke:'#fffad3','stroke-width':5,'stroke-dasharray':'7 4'});
  }
  // Both pivots have the same arm length and angle. Avoid collinear positions.
  const dx=a=>282*Math.sin(rad(a)),dy=a=>-282*Math.cos(rad(a));
  for(const x of [250,610])add('arcs','path',{d:'M'+(x+dx(-37))+' '+(396+dy(-37))+'A282 282 0 0 1 '+(x+dx(37))+' '+(396+dy(37))});
  const slider=el('progress'), play=el('play'), note=el('note'), prompt=note.textContent;
  let step=0,frame,start,running=false;
  function draw(t){
    slider.value=Math.round(t*1000);
    if(step===2){
      const a=74*t-37, x=250+dx(a), y=396+dy(a);
      el('rods').setAttribute('d','M250 396L'+x+' '+y+' M610 396L'+(x+360)+' '+y);
      el('bar').setAttribute('transform','translate('+x+' '+y+')');
    }else{
      const a=-39+360*t;
      el('rim').setAttribute('transform','rotate('+(a+90)+')');
      cars.forEach((c,i)=>c.setAttribute('transform',position(a+30*(i+1))));
      el('focus').setAttribute('transform',position(a));
    }
    play.textContent=running?'暂停':t>=1?'重放':'播放';
  }
  function stop(){
    cancelAnimationFrame(frame);
    running=false;
    play.textContent=slider.value==='1000'?'重放':'播放';
  }
  const duration=()=>step===2?4500:12500;
  function tick(now){
    const t=Math.min(1,Math.max(0,(now-start)/duration()));
    if(t===1)stop();
    draw(t);
    if(running)frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(running)return stop();
    if(slider.value==='1000')draw(0);
    start=performance.now()-duration()*Number(slider.value)/1000;
    running=true;
    frame=requestAnimationFrame(tick);
  };
  const buttons=[el('side'),el('top')];
  function answer(selected){
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===selected)));
    note.textContent=selected===buttons[0]?'侧杆绕固定支点转动，方向在变。':
      selected===buttons[1]?'AB 始终平行于底边，两端沿圆弧运动。':prompt;
  }
  buttons.forEach(b=>b.onclick=()=>answer(b));
  slider.oninput=()=>{stop();draw(Number(slider.value)/1000);};
  el('reset').onclick=()=>{stop();draw(0);answer(null);};
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.rb3-cues .visible').length;
    page.dataset.step=step;
    answer(null);
    draw(step===2?.24:0);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
