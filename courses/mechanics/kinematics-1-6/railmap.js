const navy='#173f57',teal='#00685f',orange='#b53b23',paper='#f7f1df';
const zero=84,level=337,unit=172;
const px=x=>zero+x*unit;
const fmt=n=>(Math.abs(n)<.0001?0:n).toFixed(2).replace('-','−');

function paint(c,step,t,X){
  const B=px(4*t),A=px(X),H=level-unit*5*t*(1-t);
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
  function path(points,color,w=0,dash=[]){
    c.beginPath();c.setLineDash(dash);for(const p of points)c.lineTo(...p);
    if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}else{c.fillStyle=color;c.fill()}
    c.setLineDash([]);
  }
  function arrow(x,y,a,b,color,w=6){
    const angle=Math.atan2(b-y,a-x),l=w*2+9;
    c.save();c.translate(x,y);c.rotate(angle);
    const d=Math.hypot(a-x,b-y);
    path([[0,0],[d-l+2,0]],color,w);
    path([[d,0],[d-l,-l*.43],[d-l,l*.43]],color);c.restore();
  }
  function label(s,x,y,color=navy,size=31,italic=true){
    c.font=(italic?'italic 600 ':'500 ')+size+'px '+(italic?'Georgia,serif':'sans-serif');
    c.textAlign='center';c.textBaseline='middle';c.lineWidth=8;c.strokeStyle=paper;
    c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  rect(0,0,860,510,paper);
  for(let i=0;i<=34;i++){
    const x=px(i/8);path([[x,26],[x,level]],i%4?'#e3dcc8':'#c5c9b7',i%4?1:2);
  }
  for(let j=1;j<=14;j++){
    const y=level-unit*j/8;path([[zero,y],[815,y]],j%4?'#e3dcc8':'#c5c9b7',j%4?1:2);
    if(j%4===0)label(String(j/8),48,y,navy,23,false);
  }
  // The launch tube remains attached to the same carriage when O′ is reselected.
  c.save();c.beginPath();c.rect(4,344,850,166);c.clip();
  rect(0,476,860,7,navy);
  for(let x=2;x<860;x+=35)rect(x,484,22,6,'#907b5d');
  for(let i=-2;i<=2;i++){
    const left=B-342+684*i;
    rect(left,427,684,13,navy);
    for(const dx of [70,122,562,614]){
      dot(left+dx,454,22,navy);dot(left+dx,454,13,'#91aaa0');dot(left+dx,454,6,paper);
    }
    rect(left+7,399,670,42,navy);rect(left+10,402,664,28,'#cf4e31');
    rect(left+10,406,664,5,'#ffca68');
    for(let j=1;j<18;j++)rect(left+5+j*37,414,3,14,'#923f30');
    if(i){
      rect(left+7,360,670,41,navy);
      for(let j=0;j<13;j++)rect(left+18+j*50,368,42,25,'#ffce7c');
    }
  }
  rect(B-39,388,78,11,navy);rect(B-20,354,40,35,navy);rect(B-14,354,28,28,'#e5ac50');
  rect(B-26,349,52,9,navy);rect(B-19,363,38,6,orange);c.restore();
  arrow(zero,level,zero,9,navy,3);arrow(zero,level,827,level,navy,3);
  label('y',56,23);label('x, x′',812,367,navy,26);
  for(let i=1;i<=4;i++){
    path([[px(i),level],[px(i),level+8]],navy,3);
    if(Math.abs(px(i)-A)>50&&Math.abs(px(i)-B)>38)label(String(i),px(i),363,navy,22,false);
  }
  path([[A,level],[A,36]],teal,2,[7,6]);arrow(A,50,A,18,teal,3);
  label('y′',A+26,26,teal);
  if(step===3){
    const curve=Array.from({length:101},(_,i)=>[px(i*.04),level-unit*5*i/100*(1-i/100)]);
    path(curve,'#9a785b',3,[9,6]);
  }
  if(step===0)path([[B,H],[B,level]],navy,3,[5,7]);
  else{
    arrow(zero,level,B,H,navy,6);arrow(zero,level,A,level,orange,7);
    arrow(A,level,B,H,teal,7);
    label('r',(zero+B)/2-19,(level+H)/2-24);
    label('R',(zero+A)/2,level-26,orange);
    label('r′',(B+A)/2+34,(level+H)/2+1,teal);
  }
  dot(zero,level,9,navy);label('O',zero-20,level+26);
  dot(A,level,step===2?16:10,teal);dot(A,level,5,paper);
  label('O′',A+36,level+24,teal);
  if(step===2){
    for(const sign of [-1,1])path([[A+sign*22,level-10],[A+sign*34,level],[A+sign*22,level+10]],teal,4);
  }
  dot(B,H,17,navy);dot(B,H,13,'#f6532b');dot(B-4,H-5,5,'#ffe3a2');
  label('P',B-23,H-28);
}

export function bindMap(deck){
  const el=document.querySelector('#mk-1-6-02'),get=s=>el.querySelector(s);
  const chart=get('canvas'),c=chart.getContext('2d'),slider=get('input');
  c.scale(2,2);
  const stories=[...el.querySelectorAll('.rm-story>div')],read=el.querySelectorAll('.rm-read span');
  const prompts=stories.map(n=>n.querySelector('small').textContent);
  let step=0,answered=false;
  function draw(){
    const t=step===3?Number(slider.value)/100:.5;
    const X=step===2?Number(slider.value)/100:4*t+(step===4?1:0);
    const y=5*t*(1-t);
    paint(c,step,t,X);
    const hidden=(step===0||step===4)&&!answered;
    read[0].textContent=hidden?'O　地面原点':'地面　('+fmt(4*t)+', '+fmt(y)+') m';
    read[1].textContent=hidden?'O′　随车原点':'随车　('+fmt(4*t-X)+', '+fmt(y)+') m';
    get('output').textContent=step===2?fmt(X)+' m':fmt(t)+' s';
    get('.rm-hint').textContent=X>2?'球在新原点左边，横坐标为负。':X<2?'球在新原点右边，横坐标为正。':'球恰好在原点正上方，横坐标为零。';
  }
  function reset(){
    slider.min=step===2?75:25;slider.max=step===2?350:75;
    slider.step=step===2?5:1;slider.value=step===2?125:50;
    get('label').textContent=step===2?'原点位置 X':'时间 t';
    draw();
  }
  slider.oninput=draw;get('.rm-control button').onclick=reset;
  function drag(e){
    const rect=chart.getBoundingClientRect();
    slider.value=100*((e.clientX-rect.left)*860/rect.width-zero)/unit;draw();
  }
  chart.onpointerdown=e=>{
    if(step!==2||e.button!==0)return;
    e.preventDefault();chart.setPointerCapture(e.pointerId);drag(e);
  };
  chart.onpointermove=e=>{if(step===2&&chart.hasPointerCapture(e.pointerId))drag(e)};
  chart.onclick=e=>{if(step===2)e.stopPropagation()};
  for(const s of [0,4]){
    const buttons=stories[s].querySelectorAll('button');
    buttons.forEach((b,i)=>b.onclick=()=>{
      buttons.forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
      answered=true;
      stories[s].querySelector('small').textContent=(s===0?
        ['相对筒口是 0 m。若从地面原点量呢？','相对地面是 2 m。若从筒口量呢？','两者都对。地面量得 2 m，随车量得 0 m。']:
        ['正确。球在新原点左侧 1 m。','0 m 是相对筒口的读数。新原点还在它前面。','距离是 1 m。球在新原点左侧，所以取负号。'])[i];
      get('.rm-proof').hidden=s!==4;draw();
    });
  }
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    stories.forEach((n,i)=>n.hidden=i!==step);answered=false;
    for(const s of [0,4])stories[s].querySelector('small').textContent=prompts[s];
    el.querySelectorAll('.rm-vote button').forEach(b=>b.removeAttribute('aria-pressed'));
    get('.rm-proof').hidden=true;get('.rm-control').hidden=step!==2&&step!==3;
    get('.rm-scale').hidden=!get('.rm-control').hidden;reset();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,update);
  update();
}
