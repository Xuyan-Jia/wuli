import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindRegions(deck){
  const page=document.getElementById('mw-7-6-05');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button'),[time,pos]=page.querySelectorAll('input');
  const [clock,where,result]=page.querySelectorAll('output');
  const X=x=>748+880*x,Y=199,blue='#82dfff',coral='#ff9987',gold='#ffda8d',paper='#fff8ec';
  const cos=x=>Math.cos(2*Math.PI*x);
  let step=0,frame=0;
  function line(x,y,u,v,col,w=2){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function label(s,x,y,col=paper,size=35){
    c.font=size+'px KaTeX_Main,"Noto Sans CJK SC",sans-serif';
    c.textAlign='center';c.fillStyle=col;c.fillText(s,x,y);
  }
  function dot(x,y,col,r){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);
    c.fillStyle=col;c.fill();c.strokeStyle='#090f20';c.lineWidth=4;c.stroke();
  }
  function draw(){
    const t=time.value/100,q=pos.value/100,atNode=Math.abs(cos(q))<1e-10;
    const y=x=>Y-119*cos(x)*cos(t);
    clock.value=t.toFixed(2)+' T';where.value=q.toFixed(2).replace('-','−')+' λ';
    const state=atNode?'Q 是波节，相位无定义':cos(q)<0?'P 与 Q 同相':'P 与 Q 反相';
    result.value='P 的振幅 2A　　Q 的振幅 '+(atNode?'0':(2*Math.abs(cos(q))).toFixed(2)+'A')+'　　'+state;
    c.clearRect(0,0,1520,410);
    for(let i=-75;i<=75;i++){
      const x=i/100,h=119*Math.abs(cos(x));
      const col=step===3&&cos(x)<0?coral:blue;
      line(X(x),Y-h,X(x),Y+h,col+'73',3);
    }
    line(X(-.75),Y,X(.75),Y,'#e8f3ff88');
    for(let j=-3;j<=3;j++){
      const x=j/4,u=X(x),node=j%2!==0;
      const marked=(step===1&&node)||(step===2&&!node);
      if(marked){
        c.setLineDash([6,7]);line(u,54,u,335,gold+'a6');c.setLineDash([]);
        label(node?'波节':'波腹',u,41,gold);
      }
      line(u,337,u,347,paper);
      label(['−3/4','−1/2','−1/4','0','1/4','1/2','3/4'][j+3],u,386,marked?gold:paper,38);
    }
    line(X(.75),Y,1429,Y,paper);label('x / λ',1474,210);
    c.shadowBlur=15;c.shadowColor='#ffe9aeaa';c.lineWidth=6;c.strokeStyle=paper;
    c.beginPath();
    for(let i=-660;i<=660;i++)c.lineTo(748+i,y(i/880));
    c.stroke();c.shadowBlur=0;
    if(step===1||step===2){
      for(let j=step===1?-3:-2;j<=3;j+=2)dot(X(j/4),y(j/4),gold,12);
    }
    if(step===3){
      for(const [x,name] of [[-.5,'P'],[q,'Q']]){
        line(X(x),56,X(x),325,gold+'aa',2);
        label(name,X(x),45,gold,42);dot(X(x),y(x),gold,13);
      }
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){stop();time.value=[14,9,0,0][step];pos.value=-35;draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-time.value*60;
    play.textContent='暂停';
    function tick(now){
      time.value=Math.round(((now-start+6000)%6000)/60);
      draw();frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{stop();draw()};pos.oninput=draw;
  for(const el of [time,pos])el.onpointerup=()=>el.blur();
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
