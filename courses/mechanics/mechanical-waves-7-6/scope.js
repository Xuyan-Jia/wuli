import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindScope(deck){
  const page=document.getElementById('mw-7-6-04');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button'),[time,pos]=page.querySelectorAll('input');
  const [clock,where,amp,phase]=page.querySelectorAll('output');
  const blue='#82dfff',red='#ff9987',gold='#ffda8d',white='#fff8ec';
  const cos=z=>Math.cos(2*Math.PI*z),Y=v=>117-43*v;
  let step=0,frame=0;
  function line(x,y,u,v,col,w=2){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function label(s,x,y,col=white,size=34){
    c.font=size+'px KaTeX_Main,serif';c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y);
  }
  function panel(spatial,x,t){
    const x0=spatial?106:856,X=u=>x0+564*u,probe=X(spatial?x+.5:t);
    const B=2*cos(x);
    function curve(f,color,w){
      c.beginPath();
      for(let j=0;j<=564;j++)c.lineTo(x0+j,Y(f(j/564)));
      c.strokeStyle=color;c.lineWidth=w;c.stroke();
    }
    for(let i=-2;i<=2;i++){
      line(x0,Y(i),X(1),Y(i),i===0?'#adcad9':'#a7c7e52b');
      if(i%2===0)label(String(i).replace('-','−'),x0-48,Y(i)+9);
    }
    label('y / A',x0-52,74,white,30);
    for(let j=0;j<=4;j++){
      const v=j/4;
      line(X(v),Y(-2),X(v),Y(2),'#a7c7e54f');
      label((spatial?['−1/2','−1/4','0','1/4','1/2']:['0','1/4','1/2','3/4','1'])[j],X(v),248);
    }
    label(spatial?'x/λ':'t/T',X(1)+41,128);
    if(step===0){
      curve(z=>cos(spatial?t-(z-.5):z-x),blue,4);
      c.setLineDash([12,6]);curve(z=>cos(spatial?t+(z-.5):z+x),red,4);c.setLineDash([]);
    }else if(spatial){
      for(const sign of [1,-1])curve(z=>sign*2*cos(z-.5),blue+'68',2);
    }
    c.shadowColor='#ffcd7677';c.shadowBlur=14;
    curve(z=>spatial?2*cos(z-.5)*cos(t):B*cos(z),gold,6);
    c.shadowBlur=0;
    if(!spatial&&step===3){
      c.setLineDash([9,10]);curve(z=>2*cos(z),blue,3);c.setLineDash([]);
    }
    line(probe,13,probe,219,white+'bd',2);
    c.beginPath();c.arc(probe,Y(B*cos(t)),11,0,2*Math.PI);
    c.fillStyle=gold;c.fill();c.strokeStyle='#071322';c.lineWidth=3;c.stroke();
  }
  function draw(){
    const t=time.value/100,x=pos.value/100;
    const b=Math.abs(x)===.25?0:2*cos(x);
    clock.value=t.toFixed(2)+' T';where.value=x.toFixed(2).replace('-','−')+' λ';
    amp.value='空间系数  '+b.toFixed(2).replace('-','−')+' A　　 振幅  '+Math.abs(b).toFixed(2)+' A';
    phase.value=b===0?'观察点在波节，振幅为零，振动相位无定义。':b<0?'系数为负，观察点与原点反相，相位差为 π。':'系数为正，观察点与原点同相。';
    c.clearRect(0,0,1500,275);panel(true,x,t);panel(false,x,t);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){stop();time.value=[12,10,0,0][step];pos.value=[15,10,40,50][step];draw()}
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
