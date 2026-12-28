const {sin,cos,PI}=Math,rad=PI/180,full=2*PI;
export function point(x,y,z,tilt=0){
  const a=tilt*rad,Y=y*cos(a)-z*sin(a),Z=y*sin(a)+z*cos(a);
  const d=x*.5-Y*Math.sqrt(.75);
  return [x*Math.sqrt(.75)+Y*.5,d*.4-Z*Math.sqrt(.84),d*Math.sqrt(.84)+Z*.4];
}
export function restoring(theta){return -Math.sin(theta);}
export function bindGimbal(deck){
  const page=document.getElementById('rb-5-4-12'),el=id=>page.querySelector('#gm-'+id);
  const c=el('model').getContext('2d'),tilt=el('tilt'),run=el('run');
  const gold='#ffda8e',mint='#80f5dd',white='#fff4de',red='#ff6745';
  let bowl=false,step=0,frame=0,spin=0,last=0;
  function line(a,b,color,width=2){
    c.beginPath();c.moveTo(...a.slice(0,2));c.lineTo(...b.slice(0,2));c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function oval(x,y,w,h,fill,stroke,width=2){
    c.beginPath();c.ellipse(x,y,w,h,0,0,full);
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
  }
  function metal(silver=false){
    const g=c.createLinearGradient(-240,-140,238,173);
    const cols=silver?['#526881','#e1f6ff','#7e98a6','#efffff','#78848b','#d0e2e6']:['#834628','#ffdf91','#a8632a','#fff1b1','#9c5629','#f6b951'];
    cols.forEach((v,i)=>g.addColorStop(i/5,v));return g;
  }
  function jewel([x,y],r=14,color=gold){
    const g=c.createRadialGradient(x-r*.32,y-r*.35,1,x,y,r);
    g.addColorStop(0,white);g.addColorStop(.38,color);g.addColorStop(1,'#502f26');
    oval(x,y,r,r,g,'#0d1a23',1.5);
  }
  function arrow(a,b,color){
    line(a,b,color,6);
    c.save();c.translate(...b);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
    c.beginPath();c.moveTo(5,0);c.lineTo(-25,12);c.lineTo(-19,0);c.lineTo(-25,-12);c.closePath();c.fillStyle=color;c.fill();c.restore();
  }
  function text(s,x,y,color=white){
    c.font='italic 46px KaTeX_Main,serif';c.lineWidth=7;c.strokeStyle='#142835';c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function ring(r,plane,front,width,silver){
    const p=t=>plane===0?point(r*cos(t),0,r*sin(t),Number(tilt.value)):plane===1?point(r*cos(t),r*sin(t),0):point(0,r*cos(t),r*sin(t));
    const start=Math.atan2(p(PI/2)[2],p(0)[2])+(front?-.5:.5)*PI;
    c.beginPath();
    for(let i=0;i<=120;i++){const q=p(start+i*PI/120);c.lineTo(q[0],q[1]);}
    for(const [w,col] of [[width+4,'#0c1721'],[width,metal(silver)],[width*.42,'#ffffff44'],[1,'#fff4c0']]){
      c.strokeStyle=col;c.lineWidth=w;c.stroke();
    }
    if(plane===0)for(let i=1;i<60;i+=2){
      const q=p(start+i*PI/60);oval(q[0],q[1],2.7,2.7,'#442915');
    }
  }
  function cutaway(){
    const a=32*rad,x=-131*restoring(a),y=131*cos(a);
    c.setLineDash([9,8]);line([0,-245],[0,277],white,2);line([x,-139],[x,265],gold,2);c.setLineDash([]);
    c.save();c.rotate(-a);
    c.beginPath();c.arc(0,0,203,0,PI);c.closePath();c.fillStyle=metal();c.fill();c.lineWidth=5;c.strokeStyle=gold;c.stroke();
    c.beginPath();c.arc(0,0,175,0,PI);c.fillStyle='#573723';c.fill();
    line([-219,0],[219,0],gold,11);line([0,0],[0,131],white,4);c.restore();
    c.beginPath();c.arc(0,0,75,PI/2-a,PI/2);c.strokeStyle=mint;c.lineWidth=4;c.stroke();
    text('θ',7,121,mint);jewel([0,0],13);text('O',-52,-37);arrow([x,y],[x,264],gold);
    jewel([x,y],12,red);text('G',x+17,y+14);text('mg',x+22,252,gold);
    line([0,-126],[x,-126],mint,3);line([0,-135],[0,-117],mint,3);line([x,-135],[x,-117],mint,3);text("ℓ sin θ",-26,-157,mint);
  }
  function model(){
    const a=Number(tilt.value);
    if(!bowl)c.rotate(.51);
    ring(266,0,false,23,bowl);ring(211,1,false,17,false);
    if(!bowl)ring(164,2,false,15,true);
    for(const s of [-1,1]){
      const p=point(266*s,0,0);line(point(211*s,0,0),p,metal(),13);jewel(p,13);
      if(s>0){line(point(0,211,0),point(0,bowl?148:164,0),metal(true),14);jewel(point(0,211,0));}
    }
    if(bowl){
      c.beginPath();c.moveTo(-148,0);c.bezierCurveTo(-134,208,134,208,148,0);c.fillStyle=metal();c.fill();
      for(let j=1;j<=7;j++)oval(0,j*17,Math.sqrt(148**2-(j*17)**2),45-j*5,null,'#673c206b');
      oval(0,0,150,60,'#69391e',gold,8);oval(0,0,134,47,'#301f1d','#df8b49',3);
      for(let i=-3;i<=3;i++)jewel([i*26,10*sin(i*5)],13,red);
    }else{
      line([0,-163],[0,163],metal(true),17);
      for(let j=26;j>=-26;j-=2)oval(0,j,121,48,Math.abs(j)===20?'#774923':metal());
      oval(0,-26,119,48,'#172938',gold,4);
      for(let i=0;i<12;i++){
        const t=spin+i*PI/6;
        line([32*cos(t),-26-13*sin(t)],[109*cos(t),-26-44*sin(t)],i===0?mint:metal(),i===0?11:7);
      }
      oval(0,-26,38,16,metal(),gold);
      line([0,-26],[0,-148],'#bccbd2',12);
      ring(164,2,true,15,true);
    }
    line(point(0,-211,0),point(0,bowl?-148:-164,0),metal(true),14);
    ring(211,1,true,17,false);jewel(point(0,-211,0));
    ring(266,0,true,23,bowl);jewel(point(0,0,266,a),18,red);
    if(step>0){
      c.setLineDash([6,9]);line([0,200],[0,-153],mint,3);c.setLineDash([]);
      arrow([0,-153],[0,-306],mint);
    }
    if(!bowl){c.rotate(-.51);if(step>0)text('L',173,-231,mint);}
  }
  function draw(){
    c.setTransform(2,0,0,2,780,645);c.clearRect(-390,-323,780,646);
    c.lineCap='round';
    for(let i=0;i<144;i++){
      const a=i*full/144,r=i%6?298:308;
      line([291*cos(a),291*sin(a)],[r*cos(a),r*sin(a)],'#accecb88',2);
    }
    if(step===3)cutaway();else model();
    el('deg').value=tilt.value+'°';
    el('gyro').setAttribute('aria-pressed',!bowl);
    el('bowl').setAttribute('aria-pressed',bowl);
    run.textContent=frame?'暂停':'慢放自转';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function tick(now){
    if(now-last>=32){spin+=(now-last)*.002;last=now;draw();}
    frame=requestAnimationFrame(tick);
  }
  run.onclick=()=>{if(frame)stop();else{last=performance.now();frame=requestAnimationFrame(tick);}draw();};
  tilt.oninput=draw;tilt.addEventListener('keydown',e=>e.stopPropagation());
  el('gyro').onclick=()=>{bowl=false;draw();};
  el('bowl').onclick=()=>{bowl=true;draw();};
  el('reset').onclick=()=>{stop();tilt.value=0;spin=0;draw();};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.gm-cues .visible').length;
    page.dataset.step=step;
    bowl=step===4;tilt.value=step===0?0:25;spin=.4;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){stop();draw();}});
  sync();
}
