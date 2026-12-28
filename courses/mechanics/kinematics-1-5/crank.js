import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
const ink='#15383e',red='#c94321',paper='#fff7e4',teal='#08716e';
const O=662,Y=230,r=128,M=O-3*r;
function geometry(degrees){
  const a=degrees*Math.PI/180, h=Math.sin(a),x=Math.cos(a)+Math.sqrt(9-h*h);
  return {a,x,A:O-r*Math.cos(a),H:Y-r*h,B:O-r*x};
}

function diagram(c,angle,step){
  const {a,A,H,B}=geometry(angle);
  const project=step===1||step===2;
  function line(x,y,u,v,color,w=2,dash=[]){
    c.beginPath();c.setLineDash(dash);c.moveTo(x,y);c.lineTo(u,v);
    c.strokeStyle=color;c.lineWidth=w;c.stroke();c.setLineDash([]);
  }
  function dot(x,y,size,color){
    c.beginPath();c.arc(x,y,size,0,2*Math.PI);c.fillStyle=color;c.fill();
  }
  function label(s,x,y,color=ink,size=28){
    c.font='italic 600 '+size+'px Georgia, serif';c.textAlign='center';c.textBaseline='middle';
    c.lineWidth=7;c.strokeStyle='#f7f0de';c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  c.clearRect(0,0,860,500);
  c.save();c.translate(O,Y);
  for(let i=0;i<72;i++){
    line(157,0,i%9?164:174,0,ink,i%9?1:3);c.rotate(Math.PI/36);
  }
  c.rotate(a);
  dot(0,0,153,ink);dot(0,0,146,'#487478');dot(0,0,139,ink);
  for(let i=0;i<6;i++){
    dot(82,0,39,'#0b242b');dot(82,-3,37,'#f7f0de');dot(127,0,6,'#dfb773');c.rotate(Math.PI/3);
  }
  dot(0,0,49,'#355d62');dot(0,0,42,'#0e292e');
  c.restore();
  for(const side of [-1,1]){
    const y=Y+side*66;
    line(64,y,470,y,ink,9);line(64,y+side*11,470,y+side*11,teal,3);
    for(let i=72;i<465;i+=14)line(i,y+side*15,i-8,y+side*24,'#76918a',2);
  }
  c.fillStyle=ink;c.fillRect(B-58,Y-61,108,122);
  c.fillStyle='#dfb773';c.fillRect(B-51,Y-54,94,108);
  for(let i=0;i<3;i++)line(B-42+i*10,Y-55,B-42+i*10,Y+55,ink,5);
  line(838,Y,30,Y,'#e3dcca',4);
  line(838,Y,30,Y,ink,2,[12,6]);line(30,Y,48,Y-9,ink,3);line(30,Y,48,Y+9,ink,3);
  label('x',37,Y-30);
  if(project){
    line(A,H,A,430,teal,3,[7,6]);line(O,Y,O,430,red,2,[7,6]);line(B,Y,B,390,teal,2,[7,6]);
    if(Math.abs(H-Y)>30){
      const dy=H<Y?-16:16;
      line(A-16,Y,A-16,Y+dy,teal,3);line(A-16,Y+dy,A,Y+dy,teal,3);
    }
    // Translate the two directed projections onto separate dimension lines.
    function dimension(from,to,y,color){
      const sign=Math.sign(to-from);
      line(from,y,to,y,color,5);
      if(Math.abs(to-from)>18)for(const dy of [-8,8])line(to,y,to-13*sign,y+dy,color,4);
    }
    dimension(A,B,390,teal);dimension(O,A,429,red);
    label('RB',(B+A)/2,423,teal);
    label('x',O,462,red);
    label('A',O+17,470,red,19);
    if(Math.abs(A-O)>53&&Math.abs(H-Y)>60)label('R',A-12,Y+(H<Y?35:-35));
  }else{
    line(M,80,M,404,red,3,[9,7]);
    line(B,Y,B,379,ink,2,[5,5]);line(150,391,406,391,ink,3);
    for(const i of [2,3,4]){
      const x=O-r*i;line(x,381,x,401,ink,3);label(i+'r',x,428,i===3?red:ink);
    }
    dot(B,391,9,red);
  }
  c.lineCap='round';
  line(O,Y,A,H,ink,48);line(O,Y,A,H,red,39);line(O,Y,A,H,'#fa7951',5);
  line(B,Y,A,H,ink,39);line(B,Y,A,H,'#92c9b8',29);line(B,Y,A,H,teal,12);
  c.lineCap='butt';
  if(A>O && Math.abs(H-Y)<50)line(O,Y,A,H,red,12,[10,8]);
  for(const [x,y] of [[O,Y],[B,Y],[A,H]]){
    dot(x,y,23,ink);dot(x,y,17,paper);dot(x,y,11,'#c69650');dot(x,y,6,ink);
  }
  label('A',A,H+(H<=Y?-43:43));label('B',B,Y+42);label('O',O,Y+(H>=Y?-43:43));
  if(project&&Math.abs(H-Y)>85){
    label('ℓ',(A+B)/2,(Y+H)/2-39,teal,33);
    label('r',(O+A)/2+(A>O?-35:35),(Y+H)/2+3,red,31);
    if(angle>29&&angle<86){
      c.beginPath();c.arc(O,Y,62,Math.PI,Math.PI+a);c.strokeStyle=red;c.lineWidth=4;c.stroke();
      label('φ',O-100*Math.cos(a/2),Y-100*Math.sin(a/2),red);
    }
  }
}
export function bindCrank(deck){
  const el=document.querySelector('#mk-1-5-08'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),slider=get('input'),play=get('.ck-play');
  scaleCanvas(c);
  const [deg,pos]=el.querySelectorAll('output');
  const proof=get('.ck-proof'),check=get('.ck-check');
  let step=0,frame=0,last=0,phase=0;
  function draw(){
    const angle=Number(slider.value),{x}=geometry(angle);
    diagram(c,angle,step);
    deg.textContent=angle.toFixed(1)+'°';pos.textContent=x.toFixed(3)+' r';
    if(step===4)get('.ck-hint').textContent=Math.abs(x-3)<.001?'对准了！试着用运动方程验证。':x>3?'B 还在中点左侧，增大转角。':'B 已越过中点，减小转角。';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='转动'}
  function tick(t){
    const next=phase+Math.min(t-last,64)*.045;phase=next%360;
    slider.value=next%360;last=t;draw();frame=requestAnimationFrame(tick);
  }
  function reveal(show){
    proof.hidden=!show;check.textContent=show?'收起推导':'查看推导';check.setAttribute('aria-expanded',String(show));
  }
  function reset(){
    stop();slider.max=step===4?180:360;slider.value=[0,55,55,90,0][step];
    play.hidden=step===4;reveal(false);
    get('.ck-story small').textContent='先预测，再转动曲柄。';
    el.querySelectorAll('.ck-vote button').forEach(b=>b.removeAttribute('aria-pressed'));draw();
  }
  get('.ck-home').onclick=reset;slider.oninput=()=>{stop();draw()};
  play.onclick=()=>{if(frame)return stop();phase=Number(slider.value);last=performance.now();play.textContent='暂停';frame=requestAnimationFrame(tick)};
  check.onclick=()=>reveal(proof.hidden);
  el.querySelectorAll('.ck-vote button').forEach(b=>b.onclick=()=>{
    el.querySelectorAll('.ck-vote button').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    stop();slider.value=90;draw();get('.ck-story small').textContent='看刻度，B 落在 3r 的哪一侧？';
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.ck-story>div').forEach((n,i)=>n.hidden=i!==step);reset();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,update);
  update();
}
