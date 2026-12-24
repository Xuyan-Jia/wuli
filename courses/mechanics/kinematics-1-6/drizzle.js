const night='#08192a',gold='#ffcc76',ice='#96deff',mint='#69ffe1';
const wrap=(x,n)=>(x%n+n)%n;
function pen(c){
  function line(x,y,a,b,color,w=1,dash=[]){
    c.beginPath();c.setLineDash(dash);c.moveTo(x,y);c.lineTo(a,b);
    c.lineWidth=w;c.strokeStyle=color;c.stroke();c.setLineDash([]);
  }
  function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill()}
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function glow(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');dot(x,y,r,g);
  }
  return {line,dot,rect,glow};
}

// Tile the riverfront and bridge independently to preserve parallax.
function scene(){
  let seed=166;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function layer(rate,paint){
    const sheet=document.createElement('canvas');sheet.width=1720;sheet.height=1000;
    const c=sheet.getContext('2d');c.scale(2,2);paint(c,pen(c));
    return (ctx,d)=>{
      const x=-wrap(d*rate,860);
      ctx.drawImage(sheet,x,0,860,500);ctx.drawImage(sheet,x+860,0,860,500);
    };
  }
  const city=layer(.1,(c,{line,dot,rect,glow})=>{
    const sky=c.createLinearGradient(0,0,0,500);
    ['#101f46','#365881','#ba8190','#2a5166','#08192d'].forEach((s,i)=>sky.addColorStop(i/4,s));
    rect(0,0,860,500,sky);
    for(let i=0;i<14000;i++)rect(rand()*860,rand()*320,1,2,'#fedba816');
    for(let i=0;i<2;i++)for(let x=0;x<860;){
      const w=12+Math.floor(rand()*42),h=44+rand()*(i?83:144),y=317-h;
      rect(x,y,w,h,i?'#1a334c':'#3b4968');
      if(rand()<.35){line(x+w/2,y,x+w/2,y-21,'#37435b',2);dot(x+w/2,y-21,2,'#ff9c83')}
      for(let j=x+5;j<x+w-4;j+=8)for(let k=y+7;k<310;k+=10)
        if(rand()<.37)rect(j,k,4,4,rand()<.5?'#ffd29a99':'#99cbd999');
      x+=w;
    }
    rect(0,314,860,186,'#153049');
    for(let i=0;i<4400;i++)rect(rand()*860,315+rand()*185,3+rand()*21,1+rand()*2,'#68b5cc24');
    for(let x=23;x<860;x+=43){
      const shade=rand()<.5?'#fda56c':'#79e3dd';
      glow(x,310,31,shade+'ab');dot(x,310,3,'#ffe9b4');
      for(let j=0;j<55;j++)rect(x+(rand()-.5)*19,320+rand()*161,rand()*12,2,shade+'60');
    }
  });
  const bridge=layer(.48,(c,{line,dot,rect,glow})=>{
    for(const x of [0,215,430,645,860]){
      rect(x-13,300,26,72,night);rect(x-20,300,40,18,night);
      if(x===860)continue;
      c.beginPath();c.ellipse(x+107.5,367,109,64,0,Math.PI,Math.PI*2);c.strokeStyle=night;c.lineWidth=13;c.stroke();
      for(let j=0;j<215;j+=11)line(x+j,275,x+j,299,night,3);
      line(x,275,x+215,275,night,5);line(x,298,x+215,298,night,12);
      const a=x+94;
      line(a,297,a,160,night,7);line(a-14,152,a+14,152,night,5);
      line(a-14,152,a,134,night,4);line(a+14,152,a,134,night,4);
      rect(a-11,154,22,28,'#fff1bf');rect(a-14,182,28,6,night);
      glow(a,169,86,'#ff9947cc');glow(a,169,39,'#ffde80ff');rect(a-6,156,12,23,'#fff9db');
      for(let j=0;j<48;j++)rect(a-18+rand()*29,347+rand()*153,5+rand()*19,2,'#ffb358a1');
    }
  });
  const drops=Array.from({length:325},()=>[rand()*1080,rand()*640,.25+rand()*.85]);
  return (ctx,p,d,dx,dy,horizontal)=>{
    city(ctx,d);bridge(ctx,d);
    for(const [x,y,z] of drops){
      const a=wrap(x+dx*z,1080)-110,b=wrap(y+dy*z,640)-70;
      p.line(a,b,a+horizontal*6*z,b+48*z,z>.87?'#ddf8ffab':'#a6d7f24d',1.6*z);
    }
    const shade=ctx.createLinearGradient(0,0,0,500);
    shade.addColorStop(0,'#05102966');shade.addColorStop(.48,'#07192900');shade.addColorStop(1,'#0410258a');
    p.rect(0,0,860,500,shade);
  };
}

function vectors(c,p,step,u){
  const {line,dot,rect}=p;
  function label(text,x,y,color){
    c.textAlign='center';c.textBaseline='middle';c.font='600 28px "PingFang SC","Noto Sans CJK SC",sans-serif';
    c.strokeStyle=night;c.lineWidth=7;c.strokeText(text,x,y);c.fillStyle=color;c.fillText(text,x,y);
  }
  function arrow(x,y,a,b,color){
    const length=Math.hypot(a-x,b-y);if(!length)return;
    c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));
    const l=Math.min(length*.5,24);
    line(0,0,length-l+2,0,night,13);line(0,0,length-l+2,0,color,7);
    c.beginPath();c.moveTo(length,0);c.lineTo(length-l,-l*.48);c.lineTo(length-l,l*.48);c.closePath();
    c.strokeStyle=night;c.lineWidth=3;c.stroke();c.fillStyle=color;c.fill();c.restore();
  }
  if(step===2){
    rect(0,0,860,500,'#04122994');
    const x=302,y=114,a=x+246,b=y+328;
    arrow(x,y,x,b,ice);arrow(a,y,x,b,mint);arrow(x,y,a,y,gold);dot(x,y,8,'#fff');
    label('车对地　6',425,78,gold);label('雨对地　8',193,269,ice);
    label('雨对车',527,263,mint);label('单位　m/s',733,453,'#e0edf5');
  }
  if(step===3){
    const x=579,y=111,a=x-u*31,b=y+248,theta=Math.atan2(u,8);
    rect(0,0,860,500,'#04122970');line(x,y,x,425,'#fff3de',3,[9,7]);
    c.beginPath();c.arc(x,y,103,Math.PI/2,Math.PI/2+theta);c.strokeStyle=gold;c.lineWidth=5;c.stroke();
    arrow(x,y,a,b,mint);dot(x,y,7,'#fff');
    label((theta*180/Math.PI).toFixed(1)+'°',659,223,gold);
    label('雨对车',a,b+43,mint);
  }
}

export function bindRain(deck){
  const el=document.querySelector('#mk-1-6-03'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),p=pen(c),background=scene();c.scale(2,2);
  const slider=get('input'),view=get('.dz-view'),run=get('.dz-play'),note=get('.dz-story small');
  const proof=get('.dz-proof'),check=get('.dz-check');
  let step=0,train=false,frame=0,last=0,d=0,dx=0,dy=0;
  function draw(){
    const u=Number(slider.value),observer=train?u:0,h=(step===4?3:0)-observer;
    background(c,p,d,dx,dy,h);vectors(c,p,step,u);
    get('.dz-top span').textContent=train?'车厢视角　'+(u?'→ ':'')+u+' m/s':'站台视角';
    get('.dz-calc').textContent='√('+u+'² + 8²) ≈ '+Math.hypot(u,8).toFixed(1)+' m/s';
    get('.dz-angle').textContent='arctan('+u+' / 8) ≈ '+(Math.atan2(u,8)*180/Math.PI).toFixed(1)+'°';
    get('.dz-row output').textContent='雨滴速率　'+Math.hypot(h,8).toFixed(1)+' m/s　 ·　'+(h===0?'竖直向下':(h<0?'向左偏 ':'向右偏 ')+(Math.atan2(Math.abs(h),8)*180/Math.PI).toFixed(1)+'°');
    get('.dz-adjust output').textContent=u.toFixed(1)+' m/s';
    get('.dz-hint').textContent=u===3?'正好！雨滴相对车厢没有水平运动。':u>3?'雨滴向左偏，试着减慢车速。':'雨滴向右偏，试着加快车速。';
    view.textContent=train?'站台看':'随车看';
  }
  function tick(now){
    const ds=Math.min(60,now-last)*.04,observer=train?Number(slider.value):0;
    last=now;d+=observer*ds;dx+=((step===4?3:0)-observer)*ds;dy+=8*ds;
    background(c,p,d,dx,dy,(step===4?3:0)-observer);vectors(c,p,step,Number(slider.value));frame=requestAnimationFrame(tick);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;run.textContent='播放'}
  function reset(){
    stop();d=dx=dy=0;train=step!==0;slider.value=6;
    view.hidden=step===2||step===3||step===4;
    get('.dz-adjust').hidden=step<3;get('.dz-key').hidden=step>=3;
    el.querySelectorAll('.dz-vote button').forEach(b=>b.removeAttribute('aria-pressed'));
    note.textContent='先选方向，再切换到车上观察。';
    proof.hidden=true;check.textContent='核对答案';check.setAttribute('aria-expanded','false');draw();
  }
  run.onclick=()=>{if(frame)return stop();last=performance.now();run.textContent='暂停';frame=requestAnimationFrame(tick)};
  view.onclick=()=>{train=!train;draw()};
  slider.oninput=draw;get('.dz-reset').onclick=reset;
  check.onclick=()=>{proof.hidden=!proof.hidden;check.textContent=proof.hidden?'核对答案':'收起答案';check.setAttribute('aria-expanded',String(!proof.hidden))};
  el.querySelectorAll('.dz-vote button').forEach((b,i)=>b.onclick=()=>{
    el.querySelectorAll('.dz-vote button').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    train=true;draw();note.textContent=['正确。车向右，雨滴相对车厢向左下方运动。','竖直向下是站台上的观察结果。','列车向右超过雨滴，雨滴相对车厢向左退。'][i];
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.dz-story>div').forEach((n,i)=>n.hidden=i!==step);reset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
