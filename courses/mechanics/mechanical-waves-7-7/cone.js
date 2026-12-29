import {scaleCanvas} from '../../../shared/components/canvas-scale.js';

export function bindCone(deck){
  const page=document.getElementById('mw-7-7-10');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [speed,distance]=page.querySelectorAll('input');
  const [readout,status]=page.querySelectorAll('output');
  const gold='#ffcf79',ice='#8ff4ea',white='#fff7df';
  function line(x,y,u,v,color=white,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function circle(x,y,r,color,fill=false){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);
    if(fill){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=2;c.stroke()}
  }
  function label(s,x,y,color=white){
    c.font='34px "Noto Sans CJK SC",sans-serif';c.textAlign='center';
    c.strokeStyle='#09202b';c.lineWidth=8;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function draw(){
    const step=+page.dataset.step,ground=step===3;
    const m=[0.6,1,+speed.value/10,2][step],mu=Math.asin(1/m);
    const h=230,ear=210,y=ground?204:280;
    // Snap the nearest slider tick to the exact intersection.
    const d=+distance.value===1732?Math.sqrt(3):+distance.value/1000;
    const x=ground?ear+h*d:570;
    c.clearRect(0,0,900,560);
    readout.value='= '+m.toFixed(1);
    status.value=ground?(d===Math.sqrt(3)?'此刻到达':d>Math.sqrt(3)?'已经扫过':'尚未到达'):
      step===2?'μ = '+(mu*180/Math.PI).toFixed(1)+'°':'v 为飞行速度，u 为声速';
    c.save();
    if(ground){c.beginPath();c.rect(0,0,900,y+h);c.clip()}
    line(0,y,x+137,y,'#9ae9ea80');
    for(let r=660;r>0;r-=30){
      const a=x-r*m;
      if(a+r<0)continue;
      circle(a,y,r,'rgba(127,233,232,'+(.67-.00082*r)+')');
      circle(a,y,4,ice,true);
    }
    if(m>1){
      for(const sign of [-1,1]){
        const u=x-1200*Math.cos(mu),v=y+sign*1200*Math.sin(mu);
        line(x,y,u,v,'#ffbc6030',13);line(x,y,u,v,gold,4);
      }
      c.beginPath();c.arc(x,y,99,Math.PI,Math.PI+mu);c.strokeStyle=gold;c.lineWidth=3;c.stroke();
      label('μ',x-143*Math.cos(mu/2),y-143*Math.sin(mu/2)+9,gold);
      if(!ground){
        const r=30*Math.min(7,Math.floor(510/(30*m))),a=x-m*r,b=a+r/m,f=y+r*Math.cos(mu);
        circle(a,y,r,white);line(a,y,b,f);line(a,y,x,y);
        circle(a,y,7,white,true);circle(b,f,6,white,true);
        label('vt',(a+x)/2,y+39);label('ut',(a+b)/2-37,(y+f)/2+20);
      }
    }
    line(x+23,y,x+135,y,gold,4);line(x+135,y,x+116,y-10,gold,4);line(x+135,y,x+116,y+10,gold,4);
    label('v',x+86,y-19,gold);
    circle(x,y,19,'#ffbd5844',true);circle(x,y,10,gold,true);
    c.restore();
    if(ground){
      const impact=x-h/Math.tan(mu);
      c.setLineDash([9,8]);line(ear,y,ear,y+h);c.setLineDash([]);
      label('h',ear+26,y+h/2);
      line(0,y+h,900,y+h,ice,3);
      circle(impact,y+h,13,gold,true);circle(ear,y+h,18,white);
      label('听者',ear,y+h+57);
      if(d>.6){line(ear,y-83,x,y-83);for(const a of [ear,x])line(a,y-95,a,y-71);label('d',(ear+x)/2,y-106)}
    }
  }
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;
    speed.value=20;distance.value=0;draw();
  }
  for(const a of [speed,distance]){a.oninput=draw;a.onpointerup=()=>a.blur()}
  page.querySelector('button').onclick=e=>{distance.value=1732;draw();e.currentTarget.blur()};
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
