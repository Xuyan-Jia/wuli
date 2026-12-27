const rad=Math.PI/180,green='#83eed6',gold='#ffd180',red='#ff897b',white='#fff4dc';
const plus=([x,y],[u,v])=>[x+u,y+v];
const polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
const label=(p,s,c=white)=>'<text x="'+p[0]+'" y="'+p[1]+'" fill="'+c+'">'+s+'</text>';
const path=(a,b,c,w=3,style='')=>'<path d="M'+a+'L'+b+'" stroke="'+c+'" stroke-width="'+w+'" '+style+'/>';
const dot=(p,r,c)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'"/>';
const tip=color=>'marker-end="url(#ax-'+color+')"';
const dashed='stroke-dasharray="9 8"';
export function vectors(angle,phase=0){
  const t=phase*2*Math.PI;
  return {r:polar(2,t),p:polar(3,t+angle*rad),z:Math.abs(angle)%180===0?0:6*Math.sin(angle*rad)};
}

export function bindAxis(deck){
  const page=document.getElementById('rb-5-4-03'),el=id=>page.querySelector('#ax-'+id);
  const angle=el('angle'),time=el('time'),play=el('play');
  let frame=0,flipped=false;
  function draw(){
    const step=Number(page.dataset.step),circle=step===3,tilt=step===1||circle;
    const a=circle?90:step===2?Number(angle.value):flipped?-120:60;
    const k=tilt ? .53 : 1;
    const O=circle?[432,320]:tilt?[316,320]:[260,320];
    const phase=circle?time.value/1000*2*Math.PI+.27:tilt ? .20 : 0;

    const {r,p,z}=vectors(a,phase/(2*Math.PI));
    const R=[r[0]*140,-k*r[1]*140],P=[p[0]*208/3,-k*p[1]*208/3];
    const A=plus(O,R),B=plus(O,P),C=plus(A,P);
    const point=(u,v)=>plus(O,[R[0]*u+P[0]*v,R[1]*u+P[1]*v]);
    let area='',axes='',labels='';
    if(!circle&&z){
      area='<path d="M'+O+'L'+A+'L'+C+'L'+B+'Z" fill="url(#ax-glass)"/>';
      for(let i=1;i<30;i++){
        const u=i/30;
        area+=path(point(u,0),point(u,1),'#a9f6da',1.6,'opacity=".47"');
      }
      area+=path(B,C,green,2,dashed)+path(O,B,gold,3,dashed+' '+tip('gold'));
      if(!tilt&&Math.abs(a)>=18){
        const end=point(0,90/208);
        area+='<path d="M350 320A90 90 0 0 '+(a<0?1:0)+' '+end+'" stroke="'+white+'" stroke-width="3" fill="none"/>';
        if(step===0)labels+=label(plus(O,[57,-18]),'φ');
      }
    }
    if(step===0){
      area+=path(B,[B[0],O[1]],white,2.5,dashed);
      area+='<path d="M364 300h20v20" stroke="'+white+'" stroke-width="3" fill="none"/>';
    }
    if(circle){
      area='<ellipse cx="432" cy="320" rx="280" ry="'+280*k+'" stroke="'+green+'" fill="none" stroke-width="3"/>';
    }
    axes+=path(O,A,green,circle||a===180||a===-180?14:7,tip('green'))+path(A,C,gold,7,tip('gold'));
    axes+=dot(A,10,white);
    if(!circle){
      labels+=label(plus(O,[-66,26]),'O');
      labels+=label(plus(point(.52,0),[0,a<0?-22:54]),'r',green);
      labels+=label(plus(C,[15,a<0?47:-22]),'p',gold);
    }
    if(tilt){
      const end=plus(O,[0,-z*42]);
      axes+=path(O,end,red,7,tip('red'));
      labels+=label(plus(end,[-43,15]),'L',red);
      if(circle&&(R[1]<0||Math.abs(R[0])>35))labels+=label([432,389],'O');
    }else if(step===2){
      if(z){
        axes+=dot(O,27,red)+dot(O,22,'#09172a');
        axes+=z>0?dot(O,7,red):path(plus(O,[-12,-12]),plus(O,[12,12]),red,5)+path(plus(O,[-12,12]),plus(O,[12,-12]),red,5);
      }
      el('deg').value='θ = '+a+'°';
      el('reading').value=(z>0?'屏外　+':z<0?'屏内　−':'无方向　')+Math.abs(z).toFixed(2)+' kg·m²/s';
      el('lab').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.deg)===a));
    }
    if(tilt||step===0||!z)axes+=dot(O,10,white);
    el('surface').innerHTML=area;
    el('axes').innerHTML=axes;
    el('labels').innerHTML=labels;
    play.textContent=frame?'暂停':time.value===time.max?'重放':time.value==='0'?'播放':'继续';
  }
  function plane(){
    const step=Number(page.dataset.step),k=step%2 ? .53 : 1;
    let s='';
    for(const r of [100,200,300,400]){
      const rx=r*(k===1 ? .78 : 1);
      s+='<ellipse cx="432" cy="320" rx="'+rx+'" ry="'+rx*k+'" stroke="#619cab" stroke-width="1" stroke-dasharray="4 7" opacity=".45" fill="none"/>';
    }
    if(k<1){
      s+='<ellipse cx="432" cy="320" rx="400" ry="212" fill="url(#ax-glass)" opacity=".4"/>';
      for(let i=-7;i<=7;i++){
        const x=432+i*50,h=k*Math.sqrt(400**2-(i*50)**2);
        s+=path([x,320-h],[x,320+h],'#81c4cb',1,'opacity=".23"');
        s+=path([432-h/k,320+i*50*k],[432+h/k,320+i*50*k],'#81c4cb',1,'opacity=".23"');
      }
    }
    el('plane').innerHTML=s;
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function pause(){stop();draw();}
  play.onclick=()=>{
    if(frame)return pause();
    if(time.value===time.max)time.value=0;
    const start=performance.now()-time.value*10;
    function tick(t){
      time.value=(t-start)/10;
      frame=time.value===time.max?0:requestAnimationFrame(tick);
      draw();
    }
    frame=requestAnimationFrame(tick);draw();
  };
  el('reset').onclick=()=>{time.value=0;pause();};
  el('flip').onclick=()=>{flipped=!flipped;draw();};
  el('lab').querySelectorAll('button').forEach(b=>b.onclick=()=>{angle.value=b.dataset.deg;draw();});
  time.oninput=pause;angle.oninput=draw;
  for(const control of [time,angle])control.addEventListener('keydown',e=>e.stopPropagation());
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.ax-cues .visible').length;
    flipped=false;angle.value=60;time.value=0;plane();draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)pause();});
  sync();
}
