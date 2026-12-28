import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindPair(deck){
  const page=document.getElementById('mw-7-4-02');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,count,reset]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),output=page.querySelector('output');
  const sea='#80eee1',gold='#ffd185',ink='#eef5ff';
  const R=100,X=1160,Y=220,L=382,tau=2*Math.PI;
  let dense=false,frame=0,paused=false;
  function line(x,y,u,v,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function arc(x,y,r,color,width,angle){
    c.beginPath();
    if(angle===undefined)c.arc(x,y,r,0,tau);
    else c.arc(x,y,r,angle-Math.PI/2,angle+Math.PI/2);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function dot(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
  }
  function vector(x,y,angle,length,color){
    c.save();c.translate(x,y);c.rotate(angle);
    line(0,0,length,0,color,2.5);
    line(length-13,-7,length,0,color,2.5);
    line(length-13,7,length,0,color,2.5);c.restore();
  }
  function label(s,x,y,color){
    c.fillStyle=color;c.font='34px KaTeX_Main,serif';c.textAlign='center';c.fillText(s,x,y);
  }
  function draw(){
    const d=+slider.value,step=+page.dataset.step;
    output.textContent='Δt = '+(d/R).toFixed(2)+' T';
    count.textContent=dense?'稀疏取点':'加密取点';
    c.clearRect(0,0,1600,440);
    line(800,22,800,418,'#62839e70',1.4);
    // Same spatial scale and speed. One period advances one wavelength R.
    const n=dense?32:16,spacing=tau*R/n;
    const points=[];
    for(let i=0;i<(step?n:1);i++){
      const a=i*tau/n;
      points.push([X+R*Math.cos(a),Y+R*Math.sin(a),a]);
    }
    const m=step?Math.ceil((184+d)/spacing):0;
    for(let j=-m;j<=m;j++)points.push([L,Y+spacing*j,0]);
    for(let j=-2;j<=2;j++){
      const y=Y+78*j;
      line(114,y,L,y,'#6389a3aa');
      vector(118,y,0,187,'#9bcfd9');
    }
    for(let j=1;j<8;j++)if(j!==7)vector(X+24*Math.cos(j*tau/8),Y+24*Math.sin(j*tau/8),j*tau/8,58,'#84bcce');
    line(X,Y,X+R,Y,sea,3);dot(X,Y,5,ink);
    label('R₀',X+47,Y-12,sea);
    c.save();c.beginPath();c.rect(0,36,798,368);c.rect(801,0,799,440);c.clip();
    if(d>0)for(const [x,y,a] of points)
      arc(x,y,d,step?(dense?'#dbeaff7a':'#dbeaffaa'):ink,step?1.9:3,a);
    line(L,36,L,404,sea,4);arc(X,Y,R,sea,4);
    if(step===2&&d){
      c.shadowBlur=16;c.shadowColor=gold;
      line(L+d,36,L+d,404,gold,5);arc(X,Y,R+d,gold,5);c.shadowBlur=0;
    }
    for(const [x,y,a] of points){
      dot(x,y,dense&&step?3.6:5.5,sea);
      if(step===2&&d)dot(x+d*Math.cos(a),y+d*Math.sin(a),4.5,gold);
    }
    c.restore();
    if(step!==1){
      for(const x of [L,X+R]){
        line(x,Y,x+d,Y,ink,3);dot(x,Y,7,sea);
        if(d)dot(x+d,Y,6,step?gold:ink);
        label('u Δt',x+153,Y+10,ink);
        if(d){c.setLineDash([3,5]);line(x+d+5,Y,x+112,Y,'#d6e2ef99');c.setLineDash([])}
      }
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function sample(){stop();dense=false;paused=false;slider.value=80;draw()}
  play.onclick=()=>{
    play.blur();
    if(frame){stop();paused=true;return}
    const start=performance.now()-(paused?50*(+slider.value%100):0);
    paused=false;play.textContent='暂停';
    function tick(now){
      slider.value=Math.max(0,(now-start)/50);draw();
      if(+slider.value===100)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  count.onclick=()=>{count.blur();dense=!dense;draw()};
  slider.oninput=()=>{stop();paused=true;draw()};
  slider.onpointerup=()=>slider.blur();
  reset.onclick=()=>{reset.blur();sample()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;
    if(!+page.dataset.step)sample();else draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.fonts.ready.then(draw);
}

