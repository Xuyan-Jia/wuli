// Time fraction -> mean anomaly -> eccentric anomaly. Screen y points down.
export function orbit(t,e=.6,a=320){
  const mean=2*Math.PI*t,b=Math.sqrt(1-e*e);
  let E=mean;
  for(let i=0;i<9;i++)E-=(E-e*Math.sin(E)-mean)/(1-e*Math.cos(E));
  const c=Math.cos(E),s=Math.sin(E),den=1-e*c;
  const x=420+a*c,y=330-a*b*s,ox=420+a*e;
  const vx=-s/den,vy=-b*c/den,p=Math.hypot(vx,vy);
  const ux=vx/p,uy=vy/p,along=(ox-x)*ux+(330-y)*uy;
  const hx=x+along*ux,hy=y+along*uy;
  return {x,y,ox,hx,hy,p,d:Math.hypot(hx-ox,hy-330),ux,uy,along};
}

export function bindOrbit(deck){
  const page=document.getElementById('rb-5-4-02'),el=id=>page.querySelector('#orr-'+id);
  const play=el('play'),range=el('time'),rows=el('data').children;
  let frame=0;
  function path(id,d){el(id).setAttribute('d',d);}
  function sky(e,a){
    const b=a*Math.sqrt(1-e*e);
    el('track').setAttribute('rx',a);el('track').setAttribute('ry',b);
    let marks='',dots='';
    for(let i=0;i<180;i++){
      const u=2*Math.PI*i/180,c=Math.cos(u),s=Math.sin(u),l=i%5?5:15;
      marks+='<path d="M'+(420+(a+26)*c)+' '+(330+(b+26)*s)+'l'+l*c+' '+l*s+'"/>';
    }
    for(let i=0;i<48;i++){
      const {x,y}=orbit(i/48,e,a);
      dots+='<circle cx="'+x+'" cy="'+y+'" r="4"/>';
    }
    el('ruler').innerHTML=marks;
    el('dots').innerHTML=dots;
  }
  function draw(){
    const step=Number(page.dataset.step);
    const t=step===0?.125:step===1?.25-.6/(2*Math.PI):range.value/1000;
    const {x,y,ox,hx,hy,p,d,ux,uy,along}=step?orbit(t):orbit(t,0,245);
    const r=Math.hypot(x-ox,y-330),dir=step===0?1:(along>0?-1:1);
    el('sun').setAttribute('transform','translate('+ox+' 330)');
    el('body').setAttribute('cx',x);el('body').setAttribute('cy',y);
    const center='M'+ox+' 330',at='M'+x+' '+y;
    path('radius',center+'L'+(x+17*(ox-x)/r)+' '+(y+17*(330-y)/r));
    path('vector',at+'l'+100*p*ux+' '+100*p*uy);
    // Keep the tangent through both the planet and the perpendicular foot.
    const margin=Math.max(0,Math.min(68,(Math.min(hy,680-hy)-4)/Math.max(.001,Math.abs(uy))));
    const lo=Math.min(0,along)-(along<0?margin:68);
    const hi=Math.max(0,along)+(along>0?margin:68);
    path('tangent',at+'l'+lo*ux+' '+lo*uy+' '+(hi-lo)*ux+' '+(hi-lo)*uy);
    path('area',center+'L'+hx+' '+hy+'L'+x+' '+y+'Z');
    path('normal',Math.abs(along)>2?center+'L'+hx+' '+hy:'');
    const h='M'+hx+' '+hy;
    path('corner',Math.abs(along)<30&&step!==0?'':h+'l'+dir*25*ux+' '+dir*25*uy+' '+25*(ox-hx)/d+' '+25*(330-hy)/d+' '+(-dir*25*ux)+' '+(-dir*25*uy));
    [p/2,d/128,p*d/256].forEach((v,i)=>{
      rows[i].querySelector('b').style.width=25*v+'%';
      rows[i].querySelector('output').value=v.toFixed(2)+' ×';
    });
    play.textContent=frame?'暂停':range.value===range.max?'重放':range.value==='0'?'播放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function pause(){stop();draw();}
  play.onclick=()=>{
    if(frame)return pause();
    if(range.value===range.max)range.value=0;
    const start=performance.now()-range.value*14;
    function tick(t){
      range.value=(t-start)/14;
      frame=range.value===range.max?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  el('reset').onclick=()=>{range.value=0;pause();};
  range.oninput=pause;
  range.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.orr-cues .visible').length;
    page.dataset.step=step;range.value=0;
    sky(step ? .6 : 0,step?320:245);draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)pause();});
  sync();
}
