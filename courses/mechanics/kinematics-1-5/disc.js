const tau=2*Math.PI, density=650000, speed=1.3;
export function reading(r){
  return {omega:speed/r,minutes:Math.PI*density*(r*r-.022**2)/speed/60,alpha:-(speed**2)/(tau*density*r**3)};
}

// A stationary reflection field over a moving disc. The hub mark, not the
// spectrum, follows the rotation. Only the selected track is highlighted.
function surface(){
  const c=document.createElement('canvas'); c.width=c.height=1360;
  const g=c.getContext('2d');g.scale(2,2);g.translate(340,340);
  function ring(r,w,color){
    g.beginPath();g.arc(0,0,r,0,tau);g.strokeStyle=color;g.lineWidth=w;g.stroke();
  }
  const light=g.createConicGradient(-.41,0,0);
  const colors=['#b9cfe2','#dff9fc','#4c7897','#254164','#172740','#203e6f','#7796da','#afe2ff','#bcfff2','#ebffe2','#ffe6a3','#ff968f','#a061a7','#494d93','#354569','#172942','#1c3449','#51748c','#b9cfe2'];
  for(let i=0;i<=72;i++)light.addColorStop(i/72,colors[i%18]);
  ring(176,280,light);
  ring(309,9,'#c3dfee99');ring(314,2,'#f3ffff');ring(306,4,'#112742ba');
  ring(205,179,'#0c1e3545');
  for(let j=117;j<295;j+=.95)ring(j,.37,'rgba(232,255,255,'+(.12+.11*Math.cos(j*4))+')');
  for(const r of [116,295])ring(r,1.5,'#d8f7ff');
  ring(77,74,'#071522a6');ring(66,42,'#0b1929aa');
  for(const r of [39,44,64,68,82,89,108,111])ring(r,1.4,'#c6f3ff96');
  for(let i=0;i<120;i++){
    g.rotate(tau/120);g.fillStyle='#d5edfc9c';g.fillRect(0,92,1,i%5?4:10);
  }
  return c;
}
export function bindDisc(deck){
  const el=document.getElementById('mk-1-5-07');
  const get=s=>el.querySelector(s),slider=get('input'),spin=get('.cd-spin'),plate=surface();
  const g=get('canvas').getContext('2d');
  let step=0,angle=0,frame=0,last=0,answered=false;
  function draw(){
    const r=+slider.value/1000,R=r*5260,{omega,minutes}=reading(r);
    g.setTransform(2,0,0,2,720,674);g.clearRect(-360,-337,720,680);
    g.drawImage(plate,-340,-340,680,680);
    function circle(x,y,r,w,color,fill=false){
      g.beginPath();g.arc(x,y,r,0,tau);g.lineWidth=w;g.strokeStyle=color;g.fillStyle=color;
      if(fill)g.fill();else g.stroke();
    }
    g.save();g.rotate(-angle-.82);g.fillStyle='#071324';g.fillRect(268,-6,48,12);
    g.fillStyle='white';g.fillRect(269,-3,47,6);g.restore();
    if(step===3)circle(0,0,(R+116)/2,Math.max(.01,R-116),'#0426389c');
    if(step===2)circle(0,0,R,17,'#ffc351ed');
    circle(0,0,R,5,'#102632');circle(0,0,R,2.3,'#87fff0');
    g.fillStyle='#06111e';g.fillRect(-4,-3,R+4,6);
    g.fillStyle='#fff';g.fillRect(0,-1.3,R,2.6);
    circle(0,0,5,1,'#fff',true);
    g.font='italic 32px Georgia,serif';g.fillStyle='#06111e';g.fillRect(R/2-19,-48,38,39);
    g.fillStyle='#fff';g.fillText('r',R/2-7,-19);
    g.save();g.shadowBlur=26;g.shadowColor='#ff4645';circle(R,0,14,1,'#ff4341',true);
    circle(R,0,7,1,'white',true);g.restore();
    if(step===2||step===3||(frame&&step!==0)){
      const label=step===2?'窄环示意 · 宽度放大':step===3?'已读 '+minutes.toFixed(1)+' 分钟':'瞬时转速 · 1/20 慢放';
      g.fillStyle='#071627';g.fillRect(-148,151,296,52);g.fillStyle='#ffe8bb';
      g.font='25px system-ui';g.textAlign='center';g.fillText(label,0,186);g.textAlign='start';
    }
    get('.cd-r').textContent=(r*100).toFixed(1)+' cm';
    get('.cd-speed').hidden=!step&&!answered;
    get('.cd-w').textContent=omega.toFixed(1)+' rad/s';
  }
  function animate(t){
    angle+=reading(slider.value/1000).omega*Math.min(60,t-last)/20000;
    last=t;draw();frame=requestAnimationFrame(animate);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;spin.textContent='慢放';}
  function reset(){
    stop();angle=0;answered=false;
    slider.value=[22,56,40,40,50][step];slider.disabled=step===4;
    get('.cd-feedback').textContent='';
    el.querySelectorAll('.cd-vote button').forEach(b=>b.removeAttribute('aria-pressed'));
    draw();
  }
  spin.onclick=()=>{if(frame){stop();draw();return;}last=performance.now();spin.textContent='暂停';frame=requestAnimationFrame(animate)};
  slider.oninput=draw;get('.cd-reset').onclick=reset;
  el.querySelectorAll('.cd-vote button').forEach((b,i)=>b.onclick=()=>{
    answered=true;
    el.querySelectorAll('.cd-vote button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    get('.cd-feedback').textContent=['一圈变长，再多转几圈，每秒会读得更多。','若每秒圈数不变，外圈每秒读过的长度会增加。','正确。一圈更长，每秒读过的圈数就更少。'][i];
    draw();
  });
  // Return pointer focus to the deck so the next arrow key advances.
  el.addEventListener('click',event=>{
    if(event.detail>0)event.target.closest('button,input')?.blur();
  });
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.cd-story>div').forEach((node,i)=>node.hidden=i!==step);
    reset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
