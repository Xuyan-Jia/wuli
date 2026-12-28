import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindNodes(deck){
  const page=document.getElementById('mw-7-5-06');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,zero,reset]=page.querySelectorAll('button');
  const time=page.querySelector('input'),out=page.querySelector('output');
  const ice='#88f3ed',fire='#ffa186',gold='#ffda94',white='#fff8ea';
  const X=x=>85+136*x,Y=167,k=Math.PI/2;
  let step=0,frame=0;
  function label(text,x,y,col,size=36){
    c.font=size+'px KaTeX_Main,serif';c.textAlign='center';
    c.fillStyle=col;c.fillText(text,x,y);
  }
  function line(x,y,u,v,col,w=2){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function path(fn,col,w){
    c.beginPath();
    for(let j=0;j<=680;j++)c.lineTo(X(j/68),Y-54*fn(j/68));
    c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function dot(x,y,col,r){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill();
    c.strokeStyle='#081525';c.lineWidth=3;c.stroke();
  }
  function draw(){
    const t=time.value/100,a=t*2*Math.PI;
    const left=x=>-Math.cos(a-k*x),right=x=>Math.cos(a-k*(10-x));
    out.value='t = '+t.toFixed(2)+' T';
    c.clearRect(0,0,1530,328);
    line(X(0),Y,X(10),Y,'#aec5d3',2);
    for(let j=0;j<=10;j++){
      const col=step===3&&j%2?gold:white;
      line(X(j),Y-8,X(j),Y+8,col);
      label(String(j),X(j),316,col);
    }
    label('x / m',1491,275,white,29);
    label('A',41,Y+12,ice,43);label('B',1489,Y+12,fire,43);
    if(step<3){
      const p=step===0?5:step===1?4:3;
      for(const [start,end,col,name] of [[0,p,ice,'A'],[10,p,fire,'B']]){
        const mid=(X(start)+X(end))/2,dir=Math.sign(end-start);
        line(X(start),48,mid-dir*102,48,col,3);
        line(mid+dir*102,48,X(end),48,col,3);
        for(const s of [-1,1])line(X(end),48,X(end)-dir*17,48+s*9,col,3);
        label(step===0?'5 m':name==='A'?'x':'10 m − x',mid,59,col,37);
        line(X(start),48,X(start),Y+75,col+'55');
      }
      c.setLineDash([7,7]);line(X(p),48,X(p),257,white);c.setLineDash([]);
      path(left,ice,6);path(right,fire,4);
      label('P',X(p)+1,267,gold,35);dot(X(p),Y,gold,8);
    }else{
      for(let j=0;j<=32;j++)path(x=>-2*Math.cos(k*x)*Math.cos(Math.PI*j/32),'#91dbea42',1.6);
      path(x=>left(x)+right(x),gold,6);
      for(let j=1;j<10;j+=2)dot(X(j),Y,gold,12);
      for(let j=0;j<=10;j+=2)dot(X(j),Y-54*(left(j)+right(j)),ice,9);
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function set(t){stop();time.value=t;draw()}
  function preset(){set(step===3?0:12)}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-time.value*50;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.round(((now-start+5000)%5000)/50);draw();
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  zero.onclick=()=>{zero.blur();set(25)};
  reset.onclick=()=>{reset.blur();preset()};
  time.oninput=()=>{stop();draw()};time.onpointerup=()=>time.blur();
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
