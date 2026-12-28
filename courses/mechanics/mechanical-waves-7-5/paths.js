import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindPaths(deck){
  const page=document.getElementById('mw-7-5-03');
  const [scene,graph]=Array.from(page.querySelectorAll('canvas'),e=>e.getContext('2d'));
  scaleCanvas(scene);scaleCanvas(graph);
  const [play,reset,flip]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),out=page.querySelector('output');
  const ice='#88f3ed',fire='#ffa186',paper='#fff8ea',gold='#ffd48d';
  const tau=Math.PI*2,L=177,x0=120;
  let step=0,frame=0,phase=0,offset=0;
  function label(c,s,x,y,color,size=35){
    c.font='italic '+size+'px KaTeX_Main,serif';c.fillStyle=color;
    c.textAlign='center';c.textBaseline='middle';c.lineWidth=7;c.strokeStyle='#0c2032';
    c.strokeText(s,x,y);c.fillText(s,x,y);
  }
  function point(c,x,y,color,r){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();c.strokeStyle='#091829';c.lineWidth=3;c.stroke();
  }
  function line(c,x,y,u,v,col,w){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function ray(n,px,py){
    const c=scene,Y=240+(n?L:-L),col=n?fire:ice;
    const angle=Math.atan2(py-Y,px-x0),dist=Math.hypot(px-x0,py-Y);
    c.save();c.translate(x0,Y);c.rotate(angle);
    const clip=c.createLinearGradient(0,-134,0,134);
    for(const [f,a] of [[0,'00'],[.3,'aa'],[.5,'ff'],[.7,'aa'],[1,'00']])clip.addColorStop(f,col+a);
    // Crest radii satisfy ωt + φ₀ − kr = 2πn.
    const cycles=(phase+(n?offset:0))%1;
    for(let j=-1;j<=4;j++){
      const radius=(j+cycles)*L;
      for(let m=12;m>=0;m--){
        const r=radius-m*5;if(r<=0||r>810)continue;
        c.globalAlpha=Math.min(1,r/35)*Math.min(1,(810-r)/95)*(m===0?1:.34*(1-m/13));
        c.beginPath();c.arc(0,0,r,-.61,.61);c.strokeStyle=clip;c.lineWidth=m===0?4:1.8;c.stroke();
      }
    }
    c.globalAlpha=1;line(c,0,0,dist,0,col,2.8);
    for(let x=L;x<dist-1;x+=L)line(c,x,-9,x,9,col,3);
    c.restore();
    point(c,x0,Y,col,11);label(c,n?'S₂':'S₁',x0-50,Y,col,41);
    const t=.49;
    label(c,(n?'r₂ = '+(dist/L).toFixed(2):'r₁ = 3.00')+' λ',x0+t*(px-x0),Y+t*(py-Y)+(n?41:-36),col,35);
    return dist/L;
  }
  function curves(d1,d2){
    const c=graph;
    c.clearRect(0,0,590,255);
    line(c,56,109,550,109,'#6e889a',2);
    line(c,56,7,56,208,'#6e889a',2);
    const x=56+phase*494;
    line(c,x,7,x,208,'#eef3ff77',2);
    for(const [d,col,n] of [[d1,ice,0],[d2-offset,fire,1]]){
      const y=f=>109-84*Math.cos(tau*(f-d));
      c.beginPath();
      for(let j=0;j<=494;j++)c.lineTo(j+56,y(j/494));
      c.lineWidth=n?4:6;c.strokeStyle=col;c.setLineDash(n?[13,10]:[]);c.stroke();c.setLineDash([]);
      point(c,x,y(phase),col,n?7:11);
      label(c,n?'y₂':'y₁',23,n?158:47,col,32);
    }
    for(const [t,s] of [[0,'0'],[.5,'T/2'],[1,'T']])label(c,s,56+494*t,232,paper,30);
  }
  function draw(){
    const c=scene,r=3+slider.value/100;
    // Intersect the two circles, in wavelength units. S₁ and S₂ are 2λ apart.
    const dy=(9-r*r)/4,py=240+dy*L,px=x0+L*Math.sqrt(9-(dy+1)**2);
    c.clearRect(0,0,820,480);
    if(step===3){
      c.setLineDash([5,8]);c.beginPath();c.arc(x0,240-L,3*L,Math.asin(.1875/3),Math.asin(1/3));c.strokeStyle='#ffd48d99';c.lineWidth=3;c.stroke();c.setLineDash([]);
    }
    const d1=ray(0,px,py),d2=ray(1,px,py);
    point(c,px,py,gold,11);label(c,'P',px+34,py-22,gold,43);
    if(step===3){
      curves(d1,d2);
      const v=Math.round(200*(offset+d1-d2))/100;
      const diff=v===0?'0':(v<0?'−':'')+(Math.abs(v)===1?'':Math.abs(v).toFixed(2))+'π';
      out.textContent=(offset?'波源反相':'波源同相')+'　 Δφ = '+diff;
      flip.textContent=offset?'让波源同相':'让波源反相';
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function sample(){stop();offset=0;slider.value=50;phase=0;draw()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-phase*4200;
    play.textContent='暂停';
    function tick(now){phase=((now-start)/4200+1)%1;draw();frame=requestAnimationFrame(tick)}
    frame=requestAnimationFrame(tick);
  };
  reset.onclick=()=>{reset.blur();sample()};
  flip.onclick=()=>{flip.blur();offset=.5-offset;draw()};
  slider.oninput=draw;slider.onpointerup=()=>slider.blur();
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;sample();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
