export function bindTrace(deck){
  const page=document.getElementById('rb-5-2-12');
  const el=id=>page.querySelector('#trace-'+id);
  const ink='#153545',red='#b83d1b',green='#00675e';
  const text=(x,y,t,tag=false)=>'<text x="'+x+'" y="'+y+'" class="'+(tag?'tr-tag':'')+'">'+t+'</text>';
  const path=(d,c,w=3,dash='none')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
  const X=m=>115+1250*m,Y=a=>465-160*a;
  const samples=Array.from({length:5},(_,i)=>{
    const left=.85-.05*i,right=.95+.05*i,dm=right-left;
    return {left,right,dm,a:(9.8*dm-.4)/2};
  });
  let n=0,step=0;
  function plot(){
    let s='';
    for(let i=0;i<=27;i++)s+=path('M'+X(i*.02)+' 65V529',i%5?'#cad6c9':'#94b8ad',1.5);
    for(let j=-4;j<=25;j++)s+=path('M115 '+Y(j*.1)+'H790',j%5?'#cad6c9':'#94b8ad',1.5);
    s+=path('M115 535V50m-9 18 9-18 9 18M103 465H809m-18 -9 18 9 -18 9',ink,4);
    s+=text(173,36,'<tspan font-style="italic">a</tspan> / (m·s⁻²)')+text(677,588,'Δm / kg');
    for(let i=0;i<=5;i++){
      s+=text(i?X(.1*i):76,514,i?(i*.1).toFixed(1):'0');
      if(i)s+=text(57,Y(.5*i)+11,(.5*i).toFixed(1));
    }
    if(step>0){
      s+=path('M240 '+Y(.29)+'L740 '+Y(2.25),green,6);
      if(step===2){
        s+=path('M240 '+Y(.29)+'H740V105',red,4,'10 6');
        s+=text(505,399,'0.40 kg',true)+text(628,298,'1.96 m/s²',true);
        s+=text(196,382,'0.29',true)+text(703,76,'2.25',true);
      }
      if(step===3){
        s+=path('M115 '+Y(-.2)+'L240 '+Y(.29),red,5,'10 7');
        s+=path('M115 497V554H157',red,3)+text(314,572,'b = −0.20 m/s²',true);
        s+='<circle cx="115" cy="497" r="8" fill="'+red+'"/>';
      }
    }
    samples.slice(0,step?5:n+1).forEach(({dm,a},i)=>{
      const x=X(dm),y=Y(a);
      if(!step&&i===n){
        s+=path('M115 '+y+'H'+x+'V465',red,3,'7 6');
        s+=text(x-44,y-31,a.toFixed(2),true);
      }
      s+='<circle cx="'+x+'" cy="'+y+'" r="11" stroke="#fff8e4" stroke-width="4" fill="'+red+'"/>';
    });
    el('plot').innerHTML=s;
  }
  function draw(){
    const {left,right,dm,a}=samples[n];
    let s='<defs><linearGradient id="trace-gold"><stop stop-color="#a66218"/><stop offset=".33" stop-color="#fbd583"/><stop offset="1" stop-color="#bd711d"/></linearGradient></defs>';
    for(let j=0;j<2;j++){
      const x=j?465:155;
      s+=path('M'+(x-106)+' 110h212',ink,7);
      s+=path('M'+(x-96)+' 108l46 -101m146 101l-46 -101',ink,3);
      s+='<rect x="'+(x-75)+'" y="80" width="150" height="26" fill="'+(j?red:green)+'"/>';
      s+=text(x,169,(j?'m₂ = ':'m₁ = ')+(j?right:left).toFixed(2)+' kg');
      for(let k=0;k<(j?n:4-n);k++)s+='<rect x="'+(x-47)+'" y="'+(62-18*k)+'" width="94" height="16" rx="4" fill="url(#trace-gold)" stroke="#734821"/>';
    }
    el('pans').innerHTML=s;
    el('reading').textContent='Δm = '+dm.toFixed(2)+' kg　 a = '+a.toFixed(2)+' m/s²';
    el('back').disabled=n===0;el('add').disabled=n===4;
    plot();
  }
  el('back').onclick=()=>{if(n>0)n--;draw();};
  el('add').onclick=()=>{if(n<4)n++;draw();};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.trace-cues .visible').length;
    page.dataset.step=step;
    if(!step)n=0;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
