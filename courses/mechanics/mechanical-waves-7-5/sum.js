import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindSum(deck){
  const page=document.getElementById('mw-7-5-04');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const slider=page.querySelector('input'),[toggle,reset]=page.querySelectorAll('button');
  const [second,total,angle]=page.querySelectorAll('output');
  const ice='#88f3ed',fire='#ffa186',gold='#ffd48d';
  let b=1,step=0;
  function line(x,y,u,v,color,width=2,arrow=false){
    c.strokeStyle=c.fillStyle=color;c.lineWidth=width;
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
    if(!arrow)return;
    c.save();c.translate(u,v);c.rotate(Math.atan2(v-y,u-x));
    c.beginPath();c.moveTo(0,0);c.lineTo(-21,10);c.lineTo(-21,-10);c.fill();c.restore();
  }
  function draw(){
    const deg=Number(slider.value),a=deg*Math.PI/180;
    const r=300*b,x=375+r*Math.cos(a),y=355-r*Math.sin(a);
    const A=Math.hypot(x-75,355-y)/300;
    c.clearRect(0,0,760,440);
    for(let i=0;i<=90;i++){
      const t=i*Math.PI/90,u=375+r*Math.cos(t),v=355-r*Math.sin(t);
      line(75,355,u,v,'#ffdb9238',1.5);
      line(u,v,375+(r+(i%5?6:16))*Math.cos(t),355-(r+(i%5?6:16))*Math.sin(t),fire,i%5?1:2);
    }
    line(375,355,711,355,'#93afb8');
    if(step===1){
      c.setLineDash([8,8]);line(x,y,x,355,'#fff8ea');c.setLineDash([]);
    }
    c.beginPath();c.arc(375,355,72,-a,0);c.lineWidth=3;c.strokeStyle=fire;c.stroke();
    // Separate coincident arrows into parallel tracks near the baseline.
    const gap=26*Math.max(0,1-(355-y)/75);
    if(gap>0){
      c.setLineDash([4,4]);
      line(75,355-gap,75,355+gap,"#fff8ea99");
      line(375,355,375,355+gap,"#fff8ea99");
      line(x,y-gap,x,y,"#fff8ea99");
      c.setLineDash([]);
    }
    line(75,355+gap,375,355+gap,ice,6,true);
    line(375,355,x,y,fire,6,true);
    if(A>.08)line(75,355-gap,x,y-gap,gold,7,true);
    else line(75,355-gap,x,y-gap,gold,7);
    c.beginPath();c.arc(x,y-gap,9,0,2*Math.PI);c.fillStyle=gold;c.fill();
    second.value=b===1?'1':'0.5';
    total.value=A.toFixed(2);
    angle.value=deg+'°';
    toggle.textContent=b===1?'第二列波振幅减半':'恢复等振幅';
  }
  function preset(){slider.value=[90,60,0,180][step];b=1;draw()}
  slider.oninput=draw;slider.onpointerup=()=>slider.blur();
  toggle.onclick=()=>{toggle.blur();b=b===1?.5:1;draw()};
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
