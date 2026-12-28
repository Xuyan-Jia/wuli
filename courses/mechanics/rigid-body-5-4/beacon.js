const tau=2*Math.PI,rad=Math.PI/180,tilt=48*rad;
export const frequency=(2e7/6e3)**2/(45*86400);
export function beam(phase){
  return [Math.sin(tilt)*Math.cos(phase),-Math.cos(tilt),Math.sin(tilt)*Math.sin(phase)];
}
export function intensity(phase,degrees){
  const [x,y]=beam(phase),a=degrees*rad;
  const dot=Math.abs(x*Math.sin(a)-y*Math.cos(a));
  return Math.max(0,1-(1-dot)/(1-Math.cos(12*rad)))**2;
}
export function bindBeacon(deck){
  const page=document.getElementById('rb-5-4-20'),get=k=>page.querySelector('#bn-'+k);
  const c=get('sky').getContext('2d'),play=get('play'),slider=get('phase'),modes=[...get('modes').children];
  let step=0,frame=0,view=48,seed=122;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const layer=()=>{const el=document.createElement('canvas');el.width=760;el.height=620;const g=el.getContext('2d');g.translate(380,311);return g;};
  let stars,star;
  function glow(g,x,y,r,colors){
    const grad=g.createRadialGradient(x,y,0,x,y,r);
    colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));
    g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
  }
  function prepare(){
    stars=layer();star=layer();
    glow(stars,0,0,370,['#3e79d9','#19285e','#08112b00']);
    for(let i=0;i<2100;i++){
      const x=rand()*754-377,y=rand()*610-305,r=rand()**6*1.7+.32;
      stars.fillStyle='rgba(202,225,255,'+rand()*.88+')';stars.fillRect(x,y,r,r);
    }
    star.beginPath();star.arc(0,0,97,0,tau);star.clip();
    glow(star,-26,-35,160,['#fffbd5','#ffa971','#c13a54','#43184b','#141244']);
    for(let i=0;i<4800;i++){
      const x=rand()*200-100,y=rand()*200-100;
      star.fillStyle=rand()>.5?'#ffeb9570':'#54144550';
      star.fillRect(x,y,1+rand()*3,1+rand()*2);
    }
    glow(star,0,0,98,['#ffffff00','#ffffff00','#ffffff00','#ffffff00','#ffecc6']);
  }
  function line(pts,color,width=2){
    c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function draw(){
    if(!stars)prepare();
    const phase=Number(slider.value)*rad,[x,y,z]=beam(phase),d=Math.hypot(x,y);
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,760,620);c.drawImage(stars.canvas,0,0);
    c.translate(380,311);
    c.setLineDash([8,10]);line([[0,-296],[0,296]],'#e7edffac',2);c.setLineDash([]);
    c.font='40px "Zhuque Fangsong",serif';c.fillStyle='#d9e4ff';c.fillText('自转轴',-141,-252);
    // Dipole field lines r = r_eq sin²λ, projected from magnetic coordinates.
    const nx=-y/d,ny=x/d;
    for(const size of [146,206,281]){
      for(let j=0;j<12;j++){
        const az=tau*j/12,px=nx*Math.cos(az)-x*z/d*Math.sin(az),py=ny*Math.cos(az)-y*z/d*Math.sin(az);
        const pts=[];
        for(let i=0;i<=70;i++){
          const a=i*Math.PI/70,r=size*Math.sin(a)**2;
          pts.push([r*(x*Math.cos(a)+px*Math.sin(a)),r*(y*Math.cos(a)+py*Math.sin(a))]);
        }
        line(pts,j%3?'#84bbff46':'#79edff80',j%3?1.5:2.5);
      }
    }
    for(const sign of [-1,1]){
      c.save();c.rotate(Math.atan2(y*sign,x*sign));
      const end=407*d;
      const gradient=c.createLinearGradient(0,0,end,0);
      gradient.addColorStop(0,'#ffffff');gradient.addColorStop(.45,'#8fddff80');gradient.addColorStop(1,'#579eff00');
      for(const w of [12,5,1.5]){
        const b=407*Math.tan(w*rad);
        c.beginPath();c.moveTo(0,0);c.lineTo(end,-b);c.lineTo(end,b);c.fillStyle=gradient;c.fill();
      }
      c.restore();
    }
    glow(c,0,0,134,['#ffecba','#f68ab3','#ff997100']);
    c.drawImage(star.canvas,-380,-311);
    for(const sign of [-1,1])if(sign*z>=-.03)glow(c,sign*95*x,sign*95*y,26,['#fff','#a2f4ffad','#a2f4ff00']);
    if(step>=3){
      const a=view*rad,X=333*Math.sin(a),Y=-333*Math.cos(a),v=intensity(phase,view);
      c.setLineDash([7,8]);line([[X*.31,Y*.31],[X,Y]],'#ffe295',3);c.setLineDash([]);
      if(v>0)glow(c,X,Y,36,['#ffffbc','#ffc07000']);
      c.beginPath();c.arc(X,Y,10,0,tau);c.fillStyle='#ffdb83';c.fill();
      c.strokeStyle='#08112b';c.lineWidth=6;c.strokeText('观测者',X-8,Y+65);c.fillText('观测者',X-8,Y+65);
      const data=[];let last=0;
      for(let i=0;i<=580;i++){
        const value=intensity(phase+(i-580)*tau/215,view);
        if(i===0||i===580||value>0||last>0||intensity(phase+(i-579)*tau/215,view)>0)
          data.push(i+' '+(109-92*value).toFixed(2).replace('.00',''));
        last=value;
      }
      get('trace').setAttribute('d','M'+data.join('L'));
      get('status').textContent=view===48?'每转一周，收到一次脉冲':'辐射束始终扫不到观测者';
    }
    play.textContent=frame?'暂停':slider.value===slider.max?'重放':Number(slider.value)?'继续':'播放';
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===(view===48?0:1)));
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function set(v){stop();slider.value=v;draw();}
  play.onclick=()=>{
    if(frame)return set(slider.value);
    if(slider.value===slider.max)slider.value=0;
    const start=performance.now()-Number(slider.value)*8;
    function tick(now){
      slider.value=(now-start)/8;
      frame=slider.value===slider.max?0:requestAnimationFrame(tick);draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  modes.forEach((b,i)=>b.onclick=()=>{view=i?22:48;draw();});
  slider.oninput=()=>set(slider.value);
  slider.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.bn-cues .visible').length;page.dataset.step=step;view=48;
    set([0,18,0,0,1080][step]);
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)set(slider.value);});
  sync();
}
