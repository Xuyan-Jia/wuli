export function bindLayer(deck){
  const page=document.getElementById('mw-7-4-04');
  const c=page.querySelector('canvas').getContext('2d');
  const [play,reset]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),out=page.querySelector('output');
  const degree=Math.PI/180,i=40*degree,ice='#8bf4e6',sun='#ffd18c',lilac='#cdbaff';
  c.setTransform(2,0,0,2,1000,540);
  let step=0,frame=0,phase=0;
  function line(x,y,u,v,color,width){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function label(s,x,y,col,size=32,italic=false){
    c.font=(italic?'italic ':'')+size+'px KaTeX_Main,"Noto Sans CJK SC",sans-serif';
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;
    c.lineWidth=6;c.strokeStyle='#08192a';c.strokeText(s,x,y);c.fillText(s,x,y);
  }
  // Local x points away from the interface. Incoming phases travel toward x=0.
  function beam(angle,ratio,color,incoming=false){
    c.save();
    c.beginPath();c.rect(-500,angle<0?-270:0,1000,270);c.clip();
    c.rotate(angle);
    const w=173*Math.abs(Math.sin(angle)),L=68*ratio;
    const tint=c.createLinearGradient(0,-w,0,w);
    for(const [f,a] of [[0,'00'],[.18,'88'],[.5,'ff'],[.82,'88'],[1,'00']])tint.addColorStop(f,color+a);
    for(let n=-4;n<20;n++){
      const x=(n+(incoming?-phase:phase))*L;
      if(x>650||x< -175)continue;
      c.globalAlpha=.12;c.fillStyle=tint;c.fillRect(x-9,-w,10,2*w);
      c.globalAlpha=.86;line(x,-w,x,w,tint,3);
    }
    c.globalAlpha=1;
    const end=246/Math.abs(Math.sin(angle)),tip=incoming?176:end,dir=incoming?-1:1;
    line(0,0,end,0,'#071927',9);line(0,0,end,0,color,4);
    c.beginPath();c.moveTo(tip,0);c.lineTo(tip-dir*32,-12);c.lineTo(tip-dir*32,12);c.closePath();c.fillStyle=color;c.fill();
    c.restore();
  }
  function angleMark(a,b,s,col){
    c.beginPath();c.moveTo(0,0);c.arc(0,0,144,a,b);c.closePath();c.fillStyle='#081729a6';c.fill();
    c.beginPath();c.arc(0,0,72,a,b);c.strokeStyle=col;c.lineWidth=3;c.stroke();
    const m=(a+b)/2;
    label(s,112*Math.cos(m),112*Math.sin(m),col,39,true);
  }
  function draw(){
    const ratio=Number(slider.value)/100,r=Math.asin(ratio*Math.sin(i)),up=-Math.PI/2;
    slider.setAttribute('aria-valuetext',ratio.toFixed(2));
    out.textContent=ratio.toFixed(2);
    c.clearRect(-500,-270,1000,540);
    const sea=c.createLinearGradient(0,0,0,270);
    sea.addColorStop(0,'#393554');sea.addColorStop(1,'#151e39');
    c.fillStyle=sea;c.fillRect(-500,0,1000,270);
    beam(up-i,1,ice,true);
    if(step>0)beam(up+i,1,sun);
    if(step===2)beam(-up-r,ratio,lilac);
    angleMark(up-i,up,'i',ice);
    if(step>0)angleMark(up,up+i,'i′',sun);
    if(step===2)angleMark(-up-r,-up,'r',lilac);
    line(-500,0,500,0,'#f7eacb',3);
    c.setLineDash([10,9]);line(0,-211,0,270,'#e7f2ff',2);c.setLineDash([]);
    label('法线',0,-239,'#e7f2ff',28);
    c.beginPath();c.arc(0,0,7,0,Math.PI*2);c.fillStyle='#fffae5';c.fill();
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function sample(){stop();slider.value=65;slider.disabled=step!==2;phase=.38;draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-phase*2400;
    play.textContent='暂停';
    function tick(t){phase=((t-start)/2400)%1;draw();frame=requestAnimationFrame(tick)}
    frame=requestAnimationFrame(tick);
  };
  reset.onclick=()=>{reset.blur();sample()};
  slider.oninput=draw;slider.onpointerup=()=>slider.blur();
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;sample();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
