export function bindSweep(deck){
  const page=document.getElementById('rb-5-3-02');
  const el=id=>page.querySelector('#sweep-'+id),range=el('range');
  const buttons=page.querySelectorAll('button');
  const ink='#122e48',red='#b43820',teal='#00675e',gold='#ffc13c',paper='#f7f0df';
  const label=(x,y,t,c=ink)=>'<text x="'+x+'" y="'+y+'" style="fill:'+c+'">'+t+'</text>';
  const path=(d,c=ink,w=3,dash='none')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
  const circle=(x,y,r,c,b=ink,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'"/>';
  function arrow(x,y,u,v,c){
    const a=Math.atan2(v,u)*180/Math.PI,L=Math.hypot(u,v);
    return '<g transform="translate('+x+' '+y+') rotate('+a+')">'+path('M0 0H'+(L-14),c,7)+'<path fill="'+c+'" d="M'+L+' 0l-25 -11 4 11 -4 11Z"/></g>';
  }
  const rad=d=>d*Math.PI/180;
  const ox=360,oy=398,r=222;
  const point=(d,R=r)=>[ox+R*Math.cos(rad(d)),oy-R*Math.sin(rad(d))];
  function arc(d,R){
    return 'M'+(ox+R)+' '+oy+'A'+R+' '+R+' 0 0 0 '+point(d,R).join(' ');
  }
  let base=circle(ox,oy,r,ink,ink,3)+circle(ox,oy,r-21,paper,ink);
  for(let d=0;d<360;d+=3){
    base+=path('M'+point(d,r-3).join(' ')+'L'+point(d,r-(d%15?9:18)).join(' '),paper,d%15?1:3);
  }
  base+=path('M93 398H628',ink,2,'8 8');
  for(let d=0;d<12;d++)base+=circle(...point(30*d,r-39),3,ink,ink,0);
  function wheel(step,d){
    const [x,y]=point(d),A=rad(d),s=Math.sin(A),c=Math.cos(A);
    const color=d<=90?teal:red;
    let g=base;
    if(step===0){
      g+=path(arc(180,r+25),teal,5)+'<path d="M113 410l-12 -27h24Z" fill="'+teal+'"/>';
      g+=circle(ox-r,oy,10,paper,teal,4)+label(ox-r-38,oy+92,'π')+label(x+38,oy+92,'<tspan font-style="normal">0</tspan>');
    }else{
      for(const [lo,hi,shade] of [[0,Math.min(90,d),teal],[90,d,red]]){
        if(hi<=lo)continue;
        const sector='M'+point(lo).join(' ')+'A222 222 0 0 0 '+point(hi).join(' ');
        g+='<path d="'+sector+'L360 398Z" fill="'+shade+'" opacity=".10"/>'+path(sector,shade,8);
      }
      if(d>0){
        g+=path(arc(d,78),ink,3);
        if(d>=30)g+=label(...point(d/2,117),'θ');
      }
    }
    g+=path('M360 398L'+x+' '+y,ink,6);
    if(step!==3)g+=label(ox+136*c-36*s,oy-136*s-36*c,'r');
    if(step===1||step===2){
      const dx=-136*s*c,dy=-136*c*c;
      g+=path('M'+(x+dx)+' '+(y+dy)+'L'+x+' '+(y-136),ink,3,'7 6');
      g+=arrow(x,y,dx,dy,color);
      g+=label(x+dx-35*Math.sign(c),y+dy-20,'F<tspan baseline-shift="sub" font-size="30">t</tspan>',color);
    }
    g+=arrow(x,y,0,-136,ink)+label(x+(x<ox?-40:40),y-104,'F');
    g+=circle(x,y,12,gold,ink,4)+label(x+(c<0?-36:36),y+34,'P');
    g+=circle(ox,oy,20,ink)+circle(ox,oy,8,gold)+label(ox,oy+67,'O');
    el('wheel').innerHTML=g;
  }
  const X=d=>90+3.25*d,Y=d=>172-107*Math.cos(rad(d));
  function curve(a,b){
    let s='M'+X(a)+' '+Y(a);
    for(let i=a+1;i<=b;i++)s+='L'+X(i)+' '+Y(i);
    return s;
  }
  function area(a,b,c){
    return '<path d="'+curve(a,b)+'V172H'+X(a)+'Z" fill="'+c+'" opacity=".32"/>';
  }
  const full=path(curve(0,180),ink,5);
  function chart(d){
    let g=area(0,Math.min(90,d),teal);
    if(d>90)g+=area(90,d,red);
    g+=path('M90 65H675M90 279H675M675 65V279','#b8b9a6',2,'6 6');
    g+=path('M90 296V45m-8 16 8-16 8 16M75 172H710m-16 -8 16 8 -16 8');
    g+=label(197,31,'M<tspan baseline-shift="sub" font-size="26">z</tspan> / (N·m)')+label(735,186,'θ');
    g+=label(46,77,'2')+label(44,291,'−2')+label(63,211,'0')+label(675,150,'π')+label(X(90),228,'π/2');
    g+=full+path('M'+X(d)+' 172V'+Y(d),d>90?red:teal,4)+circle(X(d),Y(d),10,gold);
    el('chart').innerHTML=g;
    const work=2*Math.sin(rad(d));
    el('out').textContent='θ = '+d+'°　　A = '+work.toFixed(2)+' J';
    el('balance').textContent=d===180?'半圈合计　2 J − 2 J = 0 J':d===90?'力矩为零，累计功最大。':d<90?'正力矩，累计功增加。':'负力矩，累计功减少。';
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',d===90*i));
  }
  function update(){
    const d=Number(range.value);wheel(3,d);chart(d);
  }
  buttons.forEach((b,i)=>b.onclick=()=>{range.value=i*90;update();});
  range.oninput=update;
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.sweep-cues .visible').length;
    page.dataset.step=step;
    if(step===3){range.value=180;update();}else wheel(step,[0,35,145][step]);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
