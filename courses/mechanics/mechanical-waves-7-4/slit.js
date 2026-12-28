import {prepareArt,finishArt} from '../../../shared/components/prepare-art.js';
// Fourier series of a uniformly illuminated slit. Propagate each transverse
// wavenumber independently, retaining decaying terms near the aperture.
function* aperture(a){
  const period=4096,k=Math.PI/32, re=new Float32Array(401*131),im=re.slice();
  const y=new Float64Array(131);
  for(let n=0;n<=128;n++){
    if(n%4===0)yield;
    const q=2*Math.PI*n/period, coef=n?2*Math.sin(q*a/2)/(n*Math.PI):a/period;
    const h=Math.sqrt(Math.abs(k*k-q*q));
    for(let j=0;j<=130;j++)y[j]=coef*Math.cos(2*j*q);
    for(let i=0;i<=400;i++){
      const r=q>k?Math.exp(-2*i*h):Math.cos(2*i*h),s=q>k?0:Math.sin(2*i*h);
      if(q>k&&r<1e-6)break;
      for(let j=0,b=i*131;j<=130;j++){
        re[b+j]+=y[j]*r;im[b+j]+=y[j]*s;
      }
    }
  }
  return {re,im};
}
export function bindSlit(deck){
  const page=document.querySelector('#mw-7-4-03'),c=page.querySelector('canvas').getContext('2d');
  const [play,reset]=page.querySelectorAll('button'),slider=page.querySelector('input'),out=page.querySelector('output');
  const field=document.createElement('canvas');field.width=520;field.height=260;
  const ctx=field.getContext('2d'),img=ctx.createImageData(520,260),buf=new Uint32Array(img.data.buffer);
  const colors=new Uint32Array(513),cache=new Map();
  const stops=[[4,13,33],[6,29,57],[9,60,83],[17,115,138],[76,193,193],[219,255,241],[255,255,250]];
  for(let i=0;i<=512;i++){
    const t=Math.min(5.999,Math.max(0,2.25+1.8*Math.asinh((i-256)/47))),m=Math.floor(t);
    const rgb=stops[m].map((v,j)=>Math.round(v+(t-m)*(stops[m+1][j]-v)));
    colors[i]=(255<<24)|(rgb[2]<<16)|(rgb[1]<<8)|rgb[0];
  }
  let phase=0,frame=0,step=0;
  // Both preset fields are independent of time. Work in small batches
  // while the earlier slides are on screen, and resume on a direct jump.
  const jobs=new Map([256,64].map(a=>[a,aperture(a)]));
  prepareArt(function*(){
    for(const [a,job] of jobs){
      while(!cache.has(a)){
        const part=job.next();
        if(part.done)cache.set(a,part.value);
        yield;
      }
    }
  });
  function draw(){
    const a=32*slider.value,C=Math.cos(phase),S=Math.sin(phase);
    out.textContent='a = '+a/64+' λ';
    slider.setAttribute('aria-valuetext',a/64+' 倍波长');
    if(!cache.has(a))cache.set(a,finishArt(jobs.get(a)??aperture(a)));
    const {re,im}=cache.get(a);
    // Same nonlinear display curve at all slit widths.
    const color=u=>colors[Math.max(0,Math.min(512,Math.round(256+135*u)))];
    for(let x=0;x<520;x++){
      const left=color(Math.cos((x-120)*Math.PI/16-phase));
      for(let j=0;j<=130;j++){
        const b=(x-120)*131+j;
        const v=x<120?left:step?color(re[b]*C+im[b]*S):colors[186];
        buf[(130-j)*520+x]=v;
        if(j<130)buf[(130+j)*520+x]=v;
      }
    }
    ctx.putImageData(img,0,0);c.fillStyle="#071828";c.fillRect(0,0,1040,520);c.drawImage(field,-1,-1,1040,520);
    function line(x,y,u,v,col,w){
      c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke();
    }
    const gold='#ffd18c';
    c.save();c.shadowColor='#00182a';c.shadowBlur=5;
    for(const sign of [-1,1]){
      const edge=260+sign*a/2;
      c.setLineDash([12,10]);line(240,edge,1040,edge,'#fff9e3cc',2);c.setLineDash([]);
      line(240,edge,240,260+sign*260,'#071624',19);
      line(240,edge,240,260+sign*260,gold,8);
    }
    line(39,260,173,260,'white',4);
    for(const j of [-1,1])line(173,260,150,260+j*13,'white',4);
    const p=280*131+96,dy=step?-78*(re[p]*C+im[p]*S):0;
    c.font='italic 37px KaTeX_Main,serif';c.fillStyle='#fff8d8';c.fillText('P',750,80);
    if(step)line(800,10,800,126,gold,2);
    line(783,68,817,68,gold,2);
    c.beginPath();c.arc(800,68+dy,9,0,Math.PI*2);c.fillStyle=gold;c.fill();c.strokeStyle='#071628';c.lineWidth=3;c.stroke();
    c.restore();
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function sample(){
    stop();phase=0;slider.value=step===2?2:8;slider.disabled=step!==2;draw();
  }
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-phase*320;
    play.textContent='暂停';
    function tick(t){phase=((t-start)/320)%(2*Math.PI);draw();frame=requestAnimationFrame(tick)}
    frame=requestAnimationFrame(tick);
  };
  reset.onclick=()=>{reset.blur();sample()};
  slider.oninput=draw;slider.onpointerup=()=>slider.blur();
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;page.dataset.step=step;sample();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
