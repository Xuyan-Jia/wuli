import {scaleCanvas} from '../../../shared/components/canvas-scale.js';

export function bindCoda(deck){
  const page=document.getElementById('mw-7-7-11');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button');
  const time=page.querySelector('input'),clock=page.querySelector('output');
  const gold='#ffcf79',ice='#86ebdc',paper='#fff7df',tau=2*Math.PI;
  let step=0,frame=0;
  function line(x,y,a,b,color=paper,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function mark(x,y,color,r=11){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
  }
  function label(s,x,y,color=paper){
    c.font='36px "Noto Sans CJK SC",sans-serif';c.textAlign='center';
    c.lineWidth=9;c.strokeStyle='#0b2530';c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function curve(y,fn,color,width=4,start=20){
    c.beginPath();
    for(let x=start;x<=1460;x+=3)c.lineTo(x,y-fn(x));
    c.lineTo(1460,y-fn(1460));c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function arrow(a,b,y,color){
    const end=b-Math.sign(b-a)*20;
    line(a,y,b,y,color,4);line(b,y,end,y-10,color,4);line(b,y,end,y+10,color,4);
  }
  function draw(){
    const t=time.value/100,phase=t*tau;
    clock.value=t.toFixed(2)+' T';
    c.clearRect(0,0,1480,388);
    const wave=x=>Math.cos(tau*(x-220)/400-phase);
    if(step===0){
      line(20,194,1460,194,'#84c9d177');
      for(let i=12;i>0;i--)curve(194,x=>110*wave(x+100*i/12),'rgba(134,235,220,'+(.43-.03*i)+')',2);
      curve(194,x=>110*wave(x),ice,6);
      const peak=220+400*t;
      arrow(peak,peak+135,54,ice);label('波峰',peak+65,40,ice);
      mark(peak,84,paper,9);
      line(620,75,620,320,gold);
      mark(620,194-110*wave(620),gold,15);label('P',620,363,gold);
      line(820,353,1220,353,ice);for(const x of [820,1220])line(x,340,x,366,ice);label('λ',1020,365,ice);
    }else if(step===1){
      for(const [y,a,title] of [[106,75,'A'],[289,37.5,'A / 2']]){
        line(190,y,1460,y,'#84c9d177');
        label(title,85,y+12,gold);
        for(let x=190;x<1460;x+=8)line(x,y,x,y-a*wave(x),'#86ebdc55',3);
        curve(y,x=>a*wave(x),ice,5,190);
        line(188,y-a,188,y+a,gold,3);
      }
    }else if(step===2){
      // At the aperture each incident crest seeds an outgoing semicircle.
      const slit=625,L=172;
      for(let i=-5;i<=6;i++){
        const r=(t-i)*L;
        if(r<0){line(slit+r,5,slit+r,383,ice,4);continue}
        c.beginPath();c.arc(slit,194,r,-tau/4,tau/4);c.strokeStyle=ice;c.lineWidth=4;c.stroke();
      }
      line(slit,0,slit,183,gold,14);line(slit,205,slit,388,gold,14);
      arrow(148,365,194,gold);label('平面波',252,156);
      label('窄缝',550,96,gold);label('衍射波',1090,206);
    }else if(step===3){
      const k=x=>tau*(x-140)/400;
      line(20,194,1460,194,'#84c9d177');
      for(const sign of [-1,1]){
        if(sign>0)c.setLineDash([16,14]);
        curve(194,x=>62*Math.sin(k(x)+sign*phase),sign<0?ice:'#ffa78c',3);
        c.setLineDash([]);
        arrow(740+sign*90,740-sign*90,sign<0?37:354,sign<0?ice:'#ffa78c');
      }
      curve(194,x=>124*Math.sin(k(x))*Math.cos(phase),paper,6);
      for(let x=140;x<1460;x+=200)mark(x,194,gold);
      label('波节',140,155,gold);label('白线 · 合成波',1190,45);
    }else{
      const ear=1190-200*t;
      for(let n=-1;n<=5;n++){
        const x=1190+400*(t-n);
        for(let i=8;i>0;i--)line(x-i*7,66,x-i*7,330,'rgba(134,235,220,'+(.30-i*.034)+')',5);
        line(x,66,x,330,ice,5);
      }
      line(20,194,1460,194,'#84c9d177');
      arrow(110,320,150,ice);label('声波',210,116,ice);
      for(let n=1;n<=3;n++)mark(1190-400*n/3,194,n<=1.5*t?gold:'#73969d',6);
      mark(ear,194,gold,17);arrow(ear-25,ear-183,194,gold);
      label('听者',ear,260,gold);label('已遇到 '+Math.floor(1.5*t)+' 个波峰',1110,370,gold);
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function rewind(){stop();time.value=0;draw()}
  play.onclick=()=>{
    play.blur();
    if(frame){stop();return}
    if(time.value===time.max)time.value=0;
    const origin=performance.now()-time.value*40;
    play.textContent='暂停';
    function tick(now){
      const value=Math.min(200,Math.floor((now-origin)/40));
      if(+time.value!==value){time.value=value;draw()}
      if(value>=200)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  reset.onclick=()=>{reset.blur();rewind()};
  time.oninput=()=>{stop();draw()};time.onpointerup=()=>time.blur();
  function sync(){
    if(deck.getCurrentSlide()!==page){if(frame)stop();return}
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;rewind();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
