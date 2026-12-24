const ink='#0b202c',cream='#fff2cc',gold='#ffd077',blue='#76e3ff',green='#87ffda';
const X=530,Y=321,top=121,m=200;
function brushes(c){
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function circle(x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
  function path(points,color,w=0,dash=[]){
    c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
    if(w){c.setLineDash(dash);c.lineWidth=w;c.strokeStyle=color;c.stroke();c.setLineDash([])}
    else{c.closePath();c.fillStyle=color;c.fill()}
  }
  function text(s,x,y,color=cream,size=25){
    c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
    c.textAlign='center';c.textBaseline='middle';c.lineWidth=6;c.strokeStyle=ink;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  return {rect,circle,path,text};
}
function scenery(){
  const layer=document.createElement('canvas');layer.width=1760;layer.height=1040;
  const c=layer.getContext('2d');c.scale(2,2);
  const {rect,circle,path}=brushes(c);
  let seed=16;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const sky=c.createLinearGradient(0,0,0,520);
  ['#102735','#295365','#59878d','#193542','#081a24'].forEach((s,i)=>sky.addColorStop(i/4,s));
  rect(0,0,880,520,sky);
  const halo=c.createRadialGradient(135,127,25,135,127,130);
  halo.addColorStop(0,'#ffdfac99');halo.addColorStop(1,'#ffd6a000');
  rect(0,0,300,300,halo);circle(135,127,58,'#ffdfa9');
  for(let i=0;i<52;i++)rect(rand()*880,80+rand()*140,rand()*160,1+rand()*5,'#36566a40');
  for(let k=0;k<3;k++){
    const ridge=[];
    for(let x=0;x<=885;x+=5){
      const y=190+48*k+34*Math.sin(x/107+k)+18*Math.cos(x/58)-4*rand();
      ridge.push([x,y]);
      if(k>0){
        const h=8+rand()*k*14;
        path([[x-7,y+4],[x,y-h],[x+6,y+4]],k===1?'#214352':'#153541');
      }
    }
    path([...ridge,[885,420],[0,420]],['#42667a','#214352','#153541'][k]);
  }
  for(let i=0;i<26000;i++)rect(rand()*880,rand()*340,1.5,1.5,rand()<.5?'#00102319':'#ffeac721');
  rect(0,444,880,76,'#0a1c27');
  for(let i=0;i<900;i++)rect(rand()*880,446+rand()*74,rand()*47,rand()*2,'#64a3b130');
  const rain=Array.from({length:340},()=>[rand()*1120,rand()*600,.45+rand()*.55]);
  return {layer,rain};
}
function truck(c,p,travel,L){
  const {rect,circle,path}=p;
  for(let i=-1;i<6;i++)rect(i*200-travel%200,482,113,5,'#98afb2');
  rect(50,354,739,37,ink);rect(36,340,525,21,'#bb4526');rect(36,341,525,5,'#ffa355');
  rect(40,362,493,9,'#9ab1ae');
  for(let x=54;x<530;x+=47)rect(x,349,4,9,'#6b3027');
  rect(41,370,13,14,'#ff6e46');rect(308,377,157,41,'#45606a');rect(314,383,145,8,'#9bb0ae');
  for(const x of [335,434])rect(x,376,9,43,ink);
  rect(X,top,13,222,cream);rect(X+5,top,8,222,'#ef8440');
  path([[551,359],[551,155],[566,140],[709,140],[734,153],[775,259],[804,275],[804,378],[552,378]],'#d54d2b');
  path([[560,165],[569,151],[711,151],[725,161],[761,258],[560,258]],'#132e3c');
  path([[574,165],[701,165],[733,247],[574,247]],'#47717a');
  path([[574,165],[651,165],[597,247],[574,247]],'#87a8a8');
  path([[685,165],[701,165],[732,247],[704,247]],'#dfcd9d');
  rect(563,258,211,13,cream);rect(559,277,227,5,'#ffaf5f');
  path([[568,289],[568,360],[626,360],[650,328],[744,328],[744,288]],'#9c3520',3);
  rect(583,299,34,6,ink);rect(768,294,35,36,ink);
  for(let y=297;y<330;y+=9)rect(770,y,32,3,'#85969c');
  rect(782,342,24,18,'#fff2bb');rect(776,370,46,19,'#a9bbb9');
  const light=c.createLinearGradient(802,0,880,0);
  light.addColorStop(0,'#ffe0979e');light.addColorStop(1,'#ffe09710');
  path([[805,343],[880,321],[880,387],[805,360]],light);
  for(const x of [163,260,695]){
    circle(x,397,53,ink);circle(x,397,48,'#0b151f');circle(x,397,35,'#57747a');circle(x,397,27,'#bac5b9');circle(x,397,15,'#233d45');
    for(let i=0;i<6;i++){const a=i*Math.PI/3+travel/48;circle(x+21*Math.cos(a),397+21*Math.sin(a),3,ink)}
  }
  rect(X-L,Y,L,19,'#d68e4c');rect(X-L,Y,L,5,'#ffe1a7');
  for(let i=0;i<3;i++)rect(X-L+8+i*12,Y+7+i*3,L-66,1,'#905533');
}
function render(c,p,scene,step,u,length,travel,fall){
  const {path,rect,circle,text}=p,L=length*m,D=m*u/5,left=X-L,edge=X-D;
  c.drawImage(scene.layer,0,0,880,520);
  // A ray arriving at y below the lip must pass to the left of the lip.
  c.save();c.beginPath();c.moveTo(0,0);c.lineTo(880,0);c.lineTo(880,top);c.lineTo(X,top);c.lineTo(edge,Y);c.lineTo(0,Y);c.closePath();c.clip();
  for(const [a,b,z] of scene.rain){
    const x=((a-travel*z)%1120+1120)%1120-120,y=(b+fall*z)%600-80;
    path([[x,y],[x-u*7*z,y+35*z]],z>.87?'#e1faffb8':'#c2efff66',1.5*z);
  }
  c.restore();
  truck(c,p,travel,L);
  if(step){
    path([[X,top],[X,Y],[edge,Y]],'#50ecc043');
    path([[X+u*17,top-85],[edge,Y]],cream,3,[10,7]);
    if(step===1){
      const x=320,y=82;
      path([[x,y],[x-u*22,y+110]],ink,11);path([[x,y],[x-u*22,y+110]],blue,6);
      c.save();c.translate(x-u*22,y+110);c.rotate(Math.atan2(5,-u));
      path([[12,0],[-11,10],[-11,-10]],blue);c.restore();
      text('雨对车',x+44,y-19,blue);
    }
    if(step>=2){
      if(D>0){
        path([[edge,Y-8],[edge,Y-31],[X-5,Y-31],[X-5,Y-8]],green,3);
        text('d = '+(D/m).toFixed(1)+' m',Math.min(X-70,edge+D/2),Y-55,green);
      }else text('d = 0',X-70,Y-54,green);
      if(step===3){
        c.beginPath();c.arc(X,top,64,Math.PI/2,Math.PI*.75);c.strokeStyle=gold;c.lineWidth=4;c.stroke();
        text('45°',X-39,top+93,gold);
      }
    }
    if(edge>left)rect(left,Y-3,edge-left,8,blue);
    circle(edge,Y,7,cream);
  }
  text('木板  '+length+' m',X-L/2,354,cream,24);
  const bracket=[[543,top],[558,top],[558,Y],[543,Y]];
  path(bracket,ink,7);path(bracket,gold,3);
  text('h = 1 m',624,213,gold);
  text('车厢视角',100,36);
  text('车头方向  →',762,45);
}
export function bindShelter(deck){
  const el=document.querySelector('#mk-1-6-05'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),p=brushes(c),scene=scenery();c.scale(2,2);
  const run=get('.sh-run'),slider=get('input'),answer=get('.sh-check'),proof=get('.sh-proof');
  const notes=get('.sh-story small'),initial=notes.textContent;
  let step=0,frame=0,last=0,travel=0,fall=0;
  const length=()=>step===4?1.4:1;
  function paint(){render(c,p,scene,step,Number(slider.value),length(),travel,fall)}
  function update(){
    const u=Number(slider.value),d=u/5,gap=length()-d;
    get('output').textContent=u.toFixed(1)+' m/s';
    get('.sh-read span').textContent=step?'雨线偏离竖直方向 '+(Math.atan2(u,5)*180/Math.PI).toFixed(1)+'°':'雨滴对地速率　5 m/s';
    get('.sh-read span+span').textContent=!step?'木板在挡板左侧':gap>0?'淋雨段（蓝色） '+gap.toFixed(1)+' m':gap===0?'临界状态 · 刚好遮住':'遮雨区超出左端 '+(-gap).toFixed(1)+' m';
    get('.sh-calc').textContent=u.toFixed(1)+' × 0.20 = '+d.toFixed(2)+' m';
    get('.sh-hint').textContent=gap>0?'左端还有一段会淋雨，试着加快。':gap<0?'已经遮住了。还能再慢一点吗？':'刚好遮住！再慢一档，左端就会淋雨。';
    paint();
  }
  function tick(t){
    const dt=Math.min(60,t-last)*.035;last=t;
    travel+=dt*Number(slider.value);fall+=dt*5;paint();frame=requestAnimationFrame(tick);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;run.textContent='播放'}
  function reveal(show){
    proof.hidden=!show;answer.textContent=show?'收起推导':'查看推导';answer.setAttribute('aria-expanded',String(show));
  }
  function reset(){
    stop();travel=fall=0;slider.value=[7,3,3,5,5][step];slider.hidden=step===3;get('.sh-row label').textContent=step===3?'临界车速':'车速';get('.sh-reset').hidden=step===3;
    reveal(false);notes.textContent=initial;
    el.querySelectorAll('.sh-vote button').forEach(n=>n.removeAttribute('aria-pressed'));update();
  }
  run.onclick=()=>{if(frame)return stop();last=performance.now();run.textContent='暂停';frame=requestAnimationFrame(tick)};
  slider.oninput=update;get('.sh-reset').onclick=reset;answer.onclick=()=>reveal(proof.hidden);
  el.querySelectorAll('.sh-vote button').forEach((b,i)=>b.onclick=()=>{
    el.querySelectorAll('.sh-vote button').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    slider.value=4;update();
    notes.textContent=['正确。左端离挡板最远，最先露在遮雨区外。','各处离挡板的距离不同。看看雨线先到达哪里。','右端紧靠挡板。留意离挡板最远的那一端。'][i];
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function sync(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.sh-story>div').forEach((n,i)=>n.hidden=i!==step);reset();
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
