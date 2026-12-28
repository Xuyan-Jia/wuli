export function bindRadial(deck){
  const page=document.getElementById('mw-7-7-06');
  const canvas=page.querySelector('canvas'),c=canvas.getContext('2d');
  const slider=page.querySelector('input');
  const [angle,speed,echo]=page.querySelectorAll('output');
  const x=374,y=367,R=283,pi=Math.PI;
  const gold='#ffcf79',aqua='#86ebdc',ink='#081b24',white='#fff6dc';
  c.scale(2,2);
  function line(x1,y1,x2,y2,color,w=2){
    c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function arc(a,b,r,start,end,color,w=2){
    c.beginPath();c.arc(a,b,r,start,end);c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function label(s,a,b,color,size=34){
    c.font=size+'px "Noto Sans CJK SC", sans-serif';c.textAlign='center';
    c.strokeStyle=ink;c.lineWidth=7;c.strokeText(s,a,b);c.fillStyle=color;c.fillText(s,a,b);
  }
  function arrow(a,b,t,length,color){
    c.save();c.translate(a,b);c.rotate(t);
    const head=Math.min(26,length*.65);
    line(0,0,length-head*.7,0,color,Math.min(7,length*.4));
    c.fillStyle=color;c.beginPath();c.moveTo(length,0);c.lineTo(length-head,-head*.5);
    c.lineTo(length-head,head*.5);c.fill();c.restore();
  }
  function draw(){
    const deg=+slider.value,t=deg*pi/180,dx=R*Math.cos(t),dy=-R*Math.sin(t);
    const v=deg===90?0:20*Math.cos(t);
    angle.value=deg+'°';
    speed.value=(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(2)+' m/s';
    echo.value=v>0?'高于发射频率':v<0?'低于发射频率':'等于发射频率';
    c.clearRect(0,0,910,500);
    // Heading dial, with a fixed range axis toward the radar.
    const wash=c.createRadialGradient(x,y,6,x,y,R);
    wash.addColorStop(0,'#102b34');wash.addColorStop(1,'#16515a');
    c.beginPath();c.arc(x,y,R,pi,2*pi);c.fillStyle=wash;c.fill();
    for(let j=1;j<=4;j++)arc(x,y,R*j/4,pi,2*pi,'#9ed7d74d');
    line(x-R,y,841,y,'#d2eeea99',2);
    for(let j=0;j<=180;j+=2){
      const a=j*pi/180,cs=Math.cos(a),sn=Math.sin(a);
      const r=j%30===0?R+19:j%10===0?R+12:R+6;
      line(x+R*cs,y-R*sn,x+r*cs,y-r*sn,'#b3d8d7',2);
      if(j%30===0){
        if(j>0&&j<180)line(x,y,x+R*cs,y-R*sn,'#a1e6e533',1.6);
        label(j+'°',x+(R+51)*cs,y-(R+51)*sn+10,white,29);
      }
    }
    if(deg){
      c.beginPath();c.moveTo(x,y);c.arc(x,y,R,-t,0);c.fillStyle='#ffbe591c';c.fill();
      arc(x,y,86,-t,0,gold,3);
    }
    c.setLineDash([7,7]);
    line(x+dx,y+dy,x+dx,y+53,aqua,2);
    line(x,y,x,y+53,aqua,2);
    c.setLineDash([]);
    arrow(x,y,-t,R,gold);
    if(v)arrow(x,y+46,v>0?0:pi,Math.abs(dx),aqua);
    else arc(x,y+46,6,0,2*pi,aqua,6);
    label('径向分量',x+dx/2,y+98,aqua,37);
    // Car viewed from above. Nose and velocity share the same heading.
    c.save();c.translate(x,y);c.rotate(-t);
    c.beginPath();c.roundRect(-36,-18,72,36,10);c.fillStyle=gold;c.fill();
    c.strokeStyle=ink;c.lineWidth=4;c.stroke();
    c.fillStyle=ink;c.fillRect(-24,-12,9,24);c.fillRect(7,-13,12,26);
    c.fillStyle=white;c.fillRect(28,-13,5,7);c.fillRect(28,6,5,7);
    c.restore();
    for(let i=0;i<3;i++)arc(841,y,34+20*i,pi-.53,pi+.53,aqua,4);
    line(836,y-28,836,y+28,white,10);
    line(852,y-17,852,y+17,white,7);
    label('雷达',822,y+100,white,38);
    label('视线',742,y-65,white,34);
  }
  function point(e){
    if(slider.disabled)return;
    const box=canvas.getBoundingClientRect();
    const a=(e.clientX-box.left)*910/box.width-x,b=y-(e.clientY-box.top)*500/box.height;
    if(Math.hypot(a,b)<45)return;
    slider.value=Math.round(Math.atan2(Math.max(0,b),a)*180/pi);draw();
  }
  canvas.onpointerdown=e=>{
    if(slider.disabled)return;
    canvas.setPointerCapture(e.pointerId);point(e);
  };
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))point(e)};
  slider.oninput=draw;slider.onpointerup=()=>slider.blur();
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    const i=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=i;slider.disabled=i!==3;
    slider.value=[0,60,90,120][i];draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
