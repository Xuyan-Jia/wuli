import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindFlow(deck){
  const page=document.getElementById('mw-7-3-04');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);c.translate(0,90);
  const [play,reset]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),out=page.querySelector('output');
  const ink='#fff9ef',mint='#91f7e2',gold='#ffd184';
  const X=q=>280+600*q;
  function label(s,x,y,size=35,color=ink,align='center'){
    c.fillStyle=color;c.textAlign=align;c.font=size+'px KaTeX_Main,"Noto Sans CJK SC",serif';c.fillText(s,x,y);
  }
  function line(x,y,u,v,color,weight=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=weight;c.stroke();
  }
  function dot(x,y,r,fill,stroke){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=3;c.stroke();
  }
  function draw(){
    const t=+slider.value/1000,step=+page.dataset.step;
    out.textContent='t = '+t.toFixed(3)+' T';
    c.clearRect(0,-90,1600,555);
    const phase=q=>2*Math.PI*(t-q);
    const displacement=q=>114-77*Math.cos(phase(q));
    const density=q=>403-125*Math.sin(phase(q))**2;
    label('位移',85,86,40,mint,'left');label('ξ / A',85,145,40,mint,'left');
    label('能量密度',66,324,40,gold,'left');label('w / wₘₐₓ',66,382,36,gold,'left');
    for(const y of [37,114,191,278,403]){
      line(280,y,1480,y,y===114||y===403?'#8ba7b1':'#385568',1.5);
      label(y===191?'−1':y===114||y===403?'0':'1',262,y+10,29,ink,'right');
    }
    for(let i=0;i<=8;i++){
      const x=X(i/4);line(x,30,x,410,i%2?'#a1d2dc22':'#a1d2dc55',1.5);
      if(i%2===0)label(['0','λ/2','λ','3λ/2','2λ'][i/2],x,449);
    }
    label('x',1534,412);
    // The luminous columns end on the analytic energy profile.
    const fill=c.createLinearGradient(0,278,0,403);
    fill.addColorStop(0,'#ffda86');fill.addColorStop(.55,'#f69e47aa');fill.addColorStop(1,'#ed70332b');
    c.fillStyle=fill;
    for(let x=0;x<=1200;x+=4){
      const y=density(x/600);c.fillRect(279+x,y,2,403-y);
    }
    for(const [fn,color] of [[displacement,mint],[density,gold]]){
      c.beginPath();
      for(let j=0;j<=1200;j++)c.lineTo(280+j,fn(j/600));
      c.strokeStyle=color;c.lineWidth=5;c.shadowBlur=18;c.shadowColor=color;c.stroke();c.shadowBlur=0;
    }
    if(step){
      for(let i=-1;i<4;i++){
        const q=.25+t+i/2;if(q<0||q>2)continue;
        const x=X(q);
        c.setLineDash([7,7]);line(x,114,x,278,'#fff6dcab');c.setLineDash([]);
        dot(x,114,7,mint,'#071722');dot(x,278,7,gold,'#071722');
      }
    }
    if(step===1){
      const a=X(.25+t),b=X(.75+t);
      line(a,235,b,235,ink);for(const x of [a,b])line(x,225,x,245,ink,3);
      c.fillStyle='#0f2d3b';c.fillRect(a+104,211,92,47);label('λ/2',a+150,246,37);
    }
    if(step===2){
      const a=X(.25),b=X(.25+t);
      dot(a,278,10,'#071722',ink);
      line(a,278,b,278,ink,3);
      dot(b,278,11,ink,'#071722');label('P',b+26,259,35);
      line(1260,-40,1470,-40,ink,3);line(1448,-52,1470,-40,ink,3);line(1448,-28,1470,-40,ink,3);
      label('u',1225,-30,40);
    }
  }
  let frame=0;
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function sample(){stop();slider.value=[0,0,250][+page.dataset.step];draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-12*(+slider.value%500);
    play.textContent='暂停';
    function tick(now){
      slider.value=Math.max(0,(now-start)/12);draw();
      if(+slider.value===500)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();draw()};
  slider.onpointerup=()=>slider.blur();
  reset.onclick=()=>{reset.blur();sample()};
  function sync(){
    if(deck.getCurrentSlide()!==page){stop();return}
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;sample();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.fonts.ready.then(draw);
}
