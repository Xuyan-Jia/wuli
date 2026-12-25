export function bindBalance(deck){
  const page=document.getElementById('rb-5-2-09');
  const svg=page.querySelector('#balance-plate'), response=page.querySelector('#balance-response');
  const ink='#142f42',red='#bb4026',green='#007366',blue='#3457a0',gold='#e7ac42';
  const points=[[120,86],[672,146],[352,534]], colors=[red,blue,green];
  const C=[0,1].map(k=>points.reduce((s,p,i)=>s+(i+1)*p[k],0)/6);
  const B=[94,C[1]],P=points[1];
  const circle=([x,y],r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const label=(x,y,t,c=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'">'+t+'</text>';
  function arrow([x,y],[u,v],c,outline=false){
    const d=Math.hypot(u-x,v-y),a=Math.atan2(v-y,u-x)*180/Math.PI;
    return '<g transform="translate('+x+' '+y+') rotate('+a+')" fill="'+c+'"'+(outline?' stroke="#f6f2e5" stroke-width="4" paint-order="stroke"':'')+'><rect y="-3" width="'+(d-20)+'" height="6"/><path d="M'+d+' 0l-26 -11 4 11 -4 11Z"/></g>';
  }
  function loop(){
    let q=[235,202],s='';
    points.forEach((p,i)=>{
      const next=p.map((x,j)=>q[j]+(x-C[j])*(i+1)*.30);
      s+=arrow(q,next,colors[i]);q=next;
    });
    return s+label(112,206,'mR₁',red)+label(162,56,'2mR₂',blue)+label(388,127,'3mR₃',green);
  }
  page.querySelector('#balance-loop').innerHTML=loop();
  let guess=null;
  const prompt=response.innerHTML;
  function draw(){
    const step=+page.dataset.step;
    let s='<path d="M120 86L672 146L352 534Z" fill="#e9e3cf" stroke="'+ink+'" stroke-width="6"/>';
    points.forEach((p,i)=>{
      const r=46*Math.sqrt(i+1);
      s+=circle(p,r,colors[i])+circle(p,r-5,'#f6f2e5')+circle(p,r-10,colors[i]);
    });
    if(step===1)points.forEach((p,i)=>{s+=arrow(C,p,colors[i],true);});
    if(step>=2){
      s+=arrow(B,C,red)+label(199,395,'h',red);
      if(step===2){
        s+=arrow(B,P,ink,true)+arrow(C,P,green,true)+label(307,216,'r')+label(586,334,'R',green);
      }
      s+=circle(B,14,ink)+circle(B,6,gold)+label(94,393,'B');
    }
    points.forEach((p,i)=>{s+=circle(p,8,'#fff8e1')+circle(p,4,ink);});
    s+=label(120,181,'m')+label(673,64,'2m')+label(508,560,'3m');
    if(step===1)s+=label(286,176,'R₁',red)+label(586,334,'R₂',blue)+label(342,416,'R₃',green);
    if(step>0)s+=circle(C,15,ink)+circle(C,7,gold)+label(469,351,'C');
    if(step<2&&guess){
      const [x,y]=guess;
      s+='<g transform="translate('+x+' '+y+')" stroke="#f6f2e5" stroke-width="3"><circle r="22" fill="none"/><path d="M-30 0H30M0-30V30" stroke-width="10"/><path d="M-30 0H30M0-30V30" stroke="#da5e12" stroke-width="5"/></g>';
    }
    svg.innerHTML=s;
  }
  svg.addEventListener('click',e=>{
    if(page.dataset.step!=='0')return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    e.preventDefault();e.stopPropagation();
    guess=[p.x,p.y];draw();
    response.textContent='可重新点选，也可翻页核对。十字标记会保留。';
  });
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.balance-cues .visible').length;
    if(!step){guess=null;response.innerHTML=prompt;}
    page.dataset.step=step;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
