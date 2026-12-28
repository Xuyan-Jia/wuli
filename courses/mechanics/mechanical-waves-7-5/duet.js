import {prepareArt,finishArt} from '../../../shared/components/prepare-art.js';
import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindDuet(deck){
  const page=document.getElementById('mw-7-5-02');
  const [field,chart]=Array.from(page.querySelectorAll('canvas'),el=>el.getContext('2d'));
  const density=scaleCanvas(field);
  scaleCanvas(chart);
  const [play,view,flip]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),out=page.querySelector('.duet-tools output');
  const tau=2*Math.PI,lambda=90,k=tau/lambda,x0=176,h=135,dx=540;
  // The upper branch of the hyperbola with distance difference λ/2.
  const a=lambda/4,q=a*Math.sqrt(1+dx*dx/(h*h-a*a));
  const probes=[[x0+dx,240,'P','#ffdb8c'],[x0+dx,240-q,'Q','#ffa3a2']];
  let amp=false,sign=1,frame=0,step=0,ready=false;
  // 45 samples per wavelength even on the smaller phone raster.
  // Probe values below always use the exact analytical phases.
  const stride=density<2?2:1,w=980/stride,hPixels=480/stride;
  const buffer=document.createElement('canvas');
  buffer.width=w;buffer.height=hPixels;
  const ctx=buffer.getContext('2d'),image=ctx.createImageData(w,hPixels),pixels=new Uint32Array(image.data.buffer);
  const re=new Float32Array(pixels.length),im=re.slice();
  const reverseRe=re.slice(),reverseIm=im.slice();
  function palette(stops){
    return Uint32Array.from({length:1025},(_,n)=>{
      const t=n*(stops.length-1)/1024,j=Math.min(stops.length-2,Math.floor(t));
      const [r,g,b]=stops[j].map((v,m)=>Math.round(v+(stops[j+1][m]-v)*(t-j)));
      return 0xff000000|(b<<16)|(g<<8)|r;
    });
  }
  const wave=palette([[4,9,34],[5,28,58],[12,74,99],[21,146,161],[84,215,205],[232,255,236]]);
  const bands=palette([[4,10,28],[10,39,61],[21,90,105],[77,143,139],[229,163,81],[255,231,165]]);
  function pair(x,y){
    const u=k*Math.hypot(x-x0,y-240+h),v=k*Math.hypot(x-x0,y-240-h);
    return [(Math.cos(u)+sign*Math.cos(v))/2,(Math.sin(u)+sign*Math.sin(v))/2];
  }
  let row=0;
  function* prepare(){
    // Two mirrored sources. Compute the phase table once for both
    // polarities instead of recalculating trigonometry after every flip.
    while(row<480){
      const y=row;
      let j=w*y/stride;
      for(let x=0;x<980;x+=stride,j++){
        const u=k*Math.sqrt((x-x0)**2+(y-240+h)**2);
        const v=k*Math.sqrt((x-x0)**2+(y-240-h)**2);
        const a=Math.cos(u)/2,b=Math.cos(v)/2,c=Math.sin(u)/2,d=Math.sin(v)/2;
        re[j]=a+b;im[j]=c+d;
        reverseRe[j]=a-b;reverseIm[j]=c-d;
      }
      row+=stride;
      if(row%8===0)yield;
    }
    ready=true;
  }
  prepareArt(prepare);
  function text(c,s,x,y,color,size=33){
    c.font='italic '+size+'px KaTeX_Main,serif';c.textAlign='center';c.textBaseline='middle';
    c.strokeStyle='#061626';c.lineWidth=7;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);
  }
  function dot(c,x,y,color,r){
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();c.strokeStyle='#071729';c.lineWidth=3;c.stroke();
  }
  function drawMap(t){
    if(!ready)finishArt(prepare());
    const cos=Math.cos(t),sin=Math.sin(t);
    const real=sign===1?re:reverseRe,imag=sign===1?im:reverseIm;
    for(let j=0;j<pixels.length;j++){
      const u=real[j],v=imag[j];
      pixels[j]=amp?bands[Math.round(1024*Math.min(1,u*u+v*v)**.5)]:wave[Math.round(512*(1+u*cos+v*sin))];
    }
    ctx.putImageData(image,0,0);field.drawImage(buffer,0,0,980,480);
    for(const [y,name] of [[240-h,'S₁'],[240+h,'S₂']]){
      dot(field,x0,y,'#fffcf5',10);text(field,name,x0-40,y,'#ffffff',34);
    }
    for(const [x,y,name,color] of probes){
      dot(field,x,y,color,9);text(field,name,x+34,y-15,color,36);
    }
  }
  function records(t){
    const c=chart,x0=65,w=332,x=x0+w*t/tau;
    c.clearRect(0,0,430,360);
    c.strokeStyle='#c3dbe8a8';c.lineWidth=2;
    c.beginPath();c.moveTo(x,7);c.lineTo(x,302);c.stroke();
    probes.forEach(([px,py,name,color],n)=>{
      const y=80+151*n,[u,v]=pair(px,py);
      const ordinate=p=>y-59*(u*Math.cos(p)+v*Math.sin(p));
      text(c,name,25,y,color,35);
      c.strokeStyle='#668594';c.lineWidth=2;c.beginPath();c.moveTo(x0,y);c.lineTo(x0+w,y);c.stroke();
      c.beginPath();for(let j=0;j<=w;j++)c.lineTo(x0+j,ordinate(tau*j/w));
      c.strokeStyle=color;c.lineWidth=4;c.stroke();dot(c,x,ordinate(t),color,9);
    });
    for(const [f,s] of [[0,'0'],[.5,'T/2'],[1,'T']])text(c,s,x0+w*f,328,'#efeee3',30);
  }
  function draw(){
    const time=+slider.value/100,t=time*tau;
    if(!frame)page.dataset.map=amp?'amp':'wave';
    out.textContent=time.toFixed(2)+' T';
    if(!frame){
      view.textContent=amp?'看位移':'看振幅';
      page.querySelector('.duet-state').textContent=sign===1?'同相　0':'反相　π';
      flip.textContent=sign===1?'切换为反相':'切换为同相';
    }
    if(!frame)play.textContent=time===1?'重演':'播放';
    if(!(amp&&frame))drawMap(t);
    if(step<2)records(t);
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  play.onclick=()=>{
    play.blur();if(frame){stop();draw();return}
    const start=performance.now()-50*(slider.value%100);play.textContent='暂停';
    function tick(now){
      const old=slider.value;
      slider.value=Math.max(0,(now-start)/50);
      if(+slider.value===100)stop();else frame=requestAnimationFrame(tick);
      if(!frame || slider.value!==old)draw();
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();draw()};slider.onpointerup=()=>slider.blur();
  view.onclick=()=>{view.blur();stop();amp=!amp;draw()};
  flip.onclick=()=>{flip.blur();stop();sign=-sign;draw()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;
    sign=1;amp=step>0;slider.value=0;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
