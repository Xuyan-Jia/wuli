import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindAbsorb(deck){
  const page=document.querySelector('#mw-7-3-08');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const slider=page.querySelector('input'),[play,reset]=page.querySelectorAll('button');
  const [distance,amplitude,intensity]=page.querySelectorAll('output');
  const gold='#ffd283',sea='#8cf4db',ink='#fff8e9';
  const alpha=Math.LN2,X=x=>138+310*x,Y=v=>183-151*v;
  const A=x=>Math.exp(-alpha*x);
  let phase=Math.PI/2,frame=0;
  function line(x,y,u,v,color,width=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function label(s,x,y,align='center',color=ink){
    c.font='33px KaTeX_Main,serif';c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y);
  }
  function curve(fn,color,width){
    c.beginPath();
    for(let i=0;i<=930;i++)c.lineTo(X(i/310),Y(fn(i/310)));
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function ratio(name,n){
    if(Number.isInteger(n))return name+' = '+(n?'1/'+2**n:'1');
    return name+' ≈ '+(2**(-n)).toFixed(3);
  }
  function draw(){
    const x=+slider.value/100,step=+page.dataset.step;
    distance.textContent='x = '+x.toFixed(2)+' m';
    amplitude.textContent=ratio('A / A₀',x);
    intensity.textContent=step===2?ratio('I / I₀',2*x):'I / I₀ = ?';
    c.clearRect(0,0,1600,400);
    for(let j=0;j<=6;j++){
      const u=X(j/2);line(u,24,u,349,j%2?'#accbc625':'#accbc64a',1.5);
      label(String(j/2),u,385);
    }
    for(const v of [-1,0,1]){
      line(130,Y(v),1100,Y(v),v?'#accbc630':'#779ba3',1.6);
      label(v===0?'0':v>0?'A₀':'−A₀',116,Y(v)+10,'right');
    }
    label('ξ',97,96);label('x / m',1116,237);
    const wave=u=>A(u)*Math.cos(4*Math.PI*u-phase);
    for(let j=0;j<=930;j+=4){
      const v=wave(j/310);line(138+j,Y(0),138+j,Y(v),'#72ffe344',2);
    }
    c.setLineDash([11,8]);curve(A,gold,3);curve(u=>-A(u),gold,3);c.setLineDash([]);
    c.shadowBlur=15;c.shadowColor=sea;curve(wave,sea,4);c.shadowBlur=0;
    line(X(x),22,X(x),349,ink,2);
    c.beginPath();c.arc(X(x),Y(A(x)),9,0,Math.PI*2);c.fillStyle=gold;c.fill();
    c.lineWidth=3;c.strokeStyle='#071722';c.stroke();
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function sample(){stop();slider.value=100;phase=Math.PI/2;draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now(),initial=phase;
    play.textContent='暂停';
    function tick(now){
      phase=(initial+Math.max(0,now-start)*Math.PI/1500)%(2*Math.PI);
      draw();frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=draw;slider.onpointerup=()=>slider.blur();
  reset.onclick=()=>{reset.blur();sample()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.fonts.ready.then(draw);
}
