const R=98, ox=270, oy=433, sweep=5*Math.PI/9;
export function radius(t,end,bow){
  return 2+(end-2)*t+bow*Math.sin(Math.PI*t)**2;
}
export function position(t,end,bow){
  const a=sweep*(t-.5),r=R*radius(t,end,bow);
  return [ox+r*Math.cos(a),oy+r*Math.sin(a)];
}
export const workFactor=end=>1/end-.5;
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const gold='#ffd584',aqua='#82f7ed',coral='#ff9173';
const label=(x,y,s,color=gold)=>'<text x="'+x+'" y="'+y+'" style="fill:'+color+'">'+s+'</text>';
const segment=(p,q,color,width=3,dash='none')=>'<path d="M'+p+'L'+q+'" stroke="'+color+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'"/>';
function arrow(x,y,u,v,color){
  const length=Math.hypot(u,v);
  return '<g transform="translate('+x+' '+y+') rotate('+Math.atan2(v,u)*180/Math.PI+')">'+
    segment([0,0],[length-15,0],color,6)+'<path fill="'+color+'" d="M'+length+' 0l-24 -12 5 12 -5 12Z"/></g>';
}
export function mountOrbit(deck){
  const page=document.getElementById('we-3-2-02');
  const get=id=>page.querySelector('#orb-'+id);
  const buttons=page.querySelectorAll('button');
  get('stars').innerHTML=seq(320,i=>{
    const x=(i*203.53)%840,y=(i*i*9.735+61)%890;
    return '<circle cx="'+x+'" cy="'+y+'" r="'+(.65+i%4*.38)+'" fill="#f5ecce" opacity="'+(.25+i%6*.105)+'"/>';
  });
  get('bands').innerHTML=seq(65,i=>{
    const y=i*3-98, d=3*Math.sin(i/3);
    return '<path d="M-100 '+y+'q19 '+d+' 40 3t44 1t49 0t70 -4" fill="none" stroke="'+
      ['#c78858','#f6dcb1','#f4c889','#a85230','#e29b62','#fff0c7'][Math.floor(3+2.9*Math.sin(i*.37+i%3*.45))]+'" stroke-width="'+(3+i%4)+'"/>';
  });
  get('grid').innerHTML=seq(4,i=>'<circle r="'+(i+1)*R+'" stroke="#d3bd8b" fill="none" stroke-width="1.3" opacity=".32"/>')+
    seq(180,i=>'<path transform="rotate('+i*2+')" d="M392 0H'+(i%5?399:407)+'" stroke="#ebcf90" opacity=".55" stroke-width="'+(i%5?1:2)+'"/>');
  let step=-1,end=4,bow=0;
  function render(){
    const point=t=>position(t,end,bow);
    const [ax,ay]=point(0),[bx,by]=point(1);
    const center=[ox,oy];
    const track=k=>'M'+seq(161,i=>(i?'L':'')+position(i/160,end,k));
    let lines=[...new Set([2,end])].map(r=>'<circle cx="'+ox+'" cy="'+oy+'" r="'+r*R+'" stroke="#99c9cc" stroke-width="2.5" fill="none" stroke-dasharray="9 9"/>').join('');
    lines+=segment(center,[ax,ay],'#a2d3d5')+segment(center,[bx,by],'#a2d3d5');
    if(bow) lines+='<path d="'+track(0)+'" stroke="#a4c3c2" stroke-width="3" stroke-dasharray="8 8" fill="none"/>';
    lines+='<path d="'+track(bow)+'" fill="none" stroke="'+gold+'" stroke-width="7"/>';
    get('lines').innerHTML=lines;
    let art=label(ax-20,ay-26,'a')+label(bx+16,by+31,'b');
    for(const [x,y] of [point(0),point(1)])art+='<circle cx="'+x+'" cy="'+y+'" r="11" fill="#fff2c7" stroke="#17364e" stroke-width="3"/>';
    // Local travel direction, sampled from the same parametric curve.
    for(const t of [.23,.78]){
      const [u,v]=point(t),[l,k]=point(t-.001),[j,h]=point(t+.001);
      const angle=Math.atan2(h-k,j-l)*180/Math.PI;
      art+='<path transform="translate('+u+' '+v+') rotate('+angle+')" d="M-13 -10L15 0L-13 10L-7 0Z" fill="#ffd584" stroke="#142137" stroke-width="2"/>';
    }
    if(step===3 && end===2){
      if(bow){
        art+=label(540,307,'负功',coral)+label(540,594,'正功',aqua);
      }else art+=label(504,450,'逐段为零',aqua);
    }
    if(step!==3){
      const [x,y]=point(.5);
      if(step!==1){
        art+=label(313,300,'r<tspan dy="12" font-size="32">a</tspan>',aqua)+label(405,666,'r<tspan dy="12" font-size="32">b</tspan>',aqua);
      }
      if(step<=1){
        art+=segment(center,[x,y],'#adc6d2',2,'5 7')+arrow(x,y,-146,0,coral)+label(x-110,y-20,'F',coral);
        art+='<circle cx="'+x+'" cy="'+y+'" r="13" fill="#fff4d4" stroke="#08283f" stroke-width="3"/>'+label(x+21,y-29,'m');
      }
      if(step===1){
        // Tangent of r(t) e_r at angle zero. Draw an enlarged differential triangle.
        const v=176,u=v*(end-2)/(3*sweep);
        art+=segment([x+u,y],[x+u,y+v],aqua,3,'8 7')+arrow(x,y,u,v,aqua)+arrow(x,y,u,0,gold);
        art+=label(x+u+12,y+11,'dr')+label(x+u+13,y+v,'d<tspan font-weight="bold">r</tspan>',aqua);
      }
    }
    get('overlay').innerHTML=art;
    get('caption').textContent=['金线表示质点的运动路径','青色为元位移，金色为径向投影','由近及远，引力做负功',end===2?'引力总功为零':end<2?'引力做正功':'引力做负功'][step];
    if(step===3){
      const k=workFactor(end);
      get('caption').textContent+='　'+(k===0?'A = 0':'A = '+(k<0?'−':'')+'G₀Mm / '+'('+Math.round(1/Math.abs(k))+'R)');
    }
    for(const b of buttons)b.setAttribute('aria-pressed',b.hasAttribute('data-end')?Number(b.dataset.end)===end:Number(b.dataset.bow)===bow);
  }
  for(const b of buttons)b.onclick=()=>{
    if(b.hasAttribute('data-end'))end=Number(b.dataset.end);
    else bow=Number(b.dataset.bow);
    render();
  };
  function update(){
    const next=page.querySelectorAll('.fragment.visible').length;
    if(next===step)return;
    page.dataset.gravity=step=next;
    end=4;bow=0;render();
  }
  update();
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
