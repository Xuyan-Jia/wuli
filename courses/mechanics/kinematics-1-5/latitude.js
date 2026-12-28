import {prepareArt,finishArt} from '../../../shared/components/prepare-art.js';
import land from './land.js';

const rad=Math.PI/180,omega=2*Math.PI/86400;
const gold='#ffc15d',ice='#87ffee',white='#fff8e5';
const label=(x,y,s,c=white,size=38)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle">${s}</text>`;
const line=(x,y,u,v,c=white,w=3,d='')=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const dot=(x,y,c=gold)=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="#06192f" stroke-width="3"/>`;
const cities=[['北京',40,116],['上海',31,121],['广州',23,113]];

// Cache the inverse orthographic projection. Each frame shifts only the
// longitude read from the offline land mask, leaving the illumination fixed.
function* globe(canvas){
  const map=document.createElement('canvas');
  map.width=1440;map.height=720;
  const ctx=map.getContext('2d');
  ctx.fill(new Path2D(land),'evenodd');
  const mask=ctx.getImageData(0,0,1440,720).data;
  const out=canvas.getContext('2d'),image=out.createImageData(640,640);
  const pixels=new Uint32Array(image.data.buffer);
  const start=new Int32Array(pixels.length).fill(-1),lon=new Uint16Array(pixels.length);
  const sea=new Uint32Array(pixels.length),earth=new Uint32Array(pixels.length);
  const rgba=new Uint8ClampedArray(4),packed=new Uint32Array(rgba.buffer);
  function color(r,g,b){rgba[0]=r;rgba[1]=g;rgba[2]=b;rgba[3]=255;return packed[0]}
  for(let i=0;i<pixels.length;i++){
    if(i%4096===0)yield;
    const x=(i%640-319.5)/320,y=(319.5-Math.floor(i/640))/320;
    if(x*x+y*y>=1)continue;
    const z=Math.sqrt(1-x*x-y*y);
    start[i]=1440*Math.floor(360-4*Math.asin(y)/rad);
    lon[i]=Math.floor(720+4*Math.atan2(x,z)/rad);
    const light=Math.max(0,.72*z-.52*x+.45*y),edge=(1-z)**4;
    sea[i]=color(4+6*light+55*edge,27+49*light+145*edge,66+94*light+169*edge);
    earth[i]=color(11+85*light+70*edge,63+130*light+135*edge,88+88*light+140*edge);
  }
  let previous;
  return degrees=>{
    const shift=Math.round(degrees*4);
    if(previous===shift)return;
    previous=shift;
    for(let i=0;i<pixels.length;i++){
      if(start[i]<0)continue;
      const ix=start[i]+(lon[i]+shift+1440)%1440;
      pixels[i]=mask[ix*4+3]>125?earth[i]:sea[i];
    }
    out.putImageData(image,0,0);
  };
}

function frame(){
  let grid='';
  for(let a=0;a<90;a+=15){
    const dx=320*Math.cos(a*rad),dy=320*Math.sin(a*rad);
    grid+=line(-dx,dy,dx,dy,white,1.4);
    if(a)grid+=line(-dx,-dy,dx,-dy,white,1.4)+
      `<ellipse rx="${dy}" ry="320" stroke="${white}" stroke-width="1.4" fill="none"/>`;
  }
  return `<g transform="translate(400 422)">
    <circle r="321" fill="none" stroke="#95e7ff" stroke-width="3"/>
    <g opacity=".32">${grid}</g>
    <g id="lt-dynamic"></g></g>`;
}

export function bindLatitude(deck){
  const el=document.querySelector('#mk-1-5-04'),get=s=>el.querySelector(s);
  const play=get('#lt-play'),lat=get('#lt-lat');
  let paint,step,deg,angle,raf;
  function select(key,val){
    el.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===val));
  }
  function draw(){
    const phi=deg*rad,r=320*Math.cos(phi),y=-320*Math.sin(phi);
    const speed=deg===90?0:omega*6370000*Math.cos(phi);
    const cross=step>0&&step<4;
    let art=cross?'<circle r="318" fill="#02142e" opacity=".76"/>':'';
    art+=line(0,-365,0,355,white,2,'9 7')+label(0,-376,'地轴',white,32);
    if(step===0){
      cities.forEach(([name,a,b],i)=>{
        const u=320*Math.cos(a*rad)*Math.sin((b-92)*rad),v=-320*Math.sin(a*rad);
        const h=-239+74*i;
        art+=line(u,v,245,h,gold)+dot(u,v)+label(305,h+11,name,gold);
      });
      art+=line(-320,0,320,0,ice)+label(-238,45,'赤道',ice,34)
        +label(0,409,'北京 40° N　 上海 31° N　 广州 23° N');
    }else if(cross){
      art+=line(-320,0,320,0,white,3)+label(-226,47,'赤道',white,34)
        +line(0,0,r,y,white,5)+line(-r,y,0,y,gold,3,'8 7')+line(0,y,r,y,gold,6)
        +`<path d="M0 ${y+22}h22v-22M87 0A87 87 0 0 0 ${87*Math.cos(phi)} ${-87*Math.sin(phi)}" fill="none" stroke="${white}" stroke-width="3"/>`
        +label(117,-23,'φ')+label(151,-81,'R')+label(r/2,y-19,'r',gold,44)
        +dot(0,0,white)+label(-32,43,'O')+dot(0,y)+label(-28,y-18,'C',gold)
        +dot(r,y)+label(r+32,y-13,'P',gold)+label(0,410,'北京　 /　 过地轴的经线剖面');
      if(step===3)art+=line(r-10,y,77,y,ice,10)
        +`<path d="M51 ${y}l32 -17v34Z" fill="${ice}"/>`+label(118,y+49,'aₙ',ice,45);
    }else{
      art+=line(-r,y,r,y,gold,5);
      if(Math.cos(angle*rad)>=0||deg===90)art+=dot(r*Math.sin(angle*rad),y);
      art+=label(0,408,`v = ${Math.round(speed)} m/s　　aₙ = ${(omega*speed).toFixed(4)} m/s²`,ice);
    }
    get('#lt-dynamic').innerHTML=art;
  }
  function setLatitude(a){
    deg=a;lat.value=a;
    get('#lt-deg').textContent=a+'°';
    select('lat',String(a));
    get('#lt-note').textContent=a===90?'北极在地轴上，自转线速度为零。':
      a===60?'半径减半，速率与向心加速度都减半。':
      `速率约为赤道的 ${(100*Math.cos(a*rad)).toFixed(1)}%。`;
    draw();
  }
  function pause(){cancelAnimationFrame(raf);raf=0;play.textContent='演示自转'}
  function home(){pause();angle=0;paint?.(92);setLatitude(0)}
  play.onclick=()=>{
    play.blur();
    if(raf)return pause();
    const start=performance.now()-angle/0.03;
    play.textContent='暂停';
    function tick(now){
      angle=Math.max(0,(now-start)*0.03)%360;
      paint?.(92-angle);draw();
      raf=requestAnimationFrame(tick);
    }
    raf=requestAnimationFrame(tick);
  };
  get('#lt-home').onclick=e=>{e.target.blur();home()};
  lat.oninput=()=>setLatitude(+lat.value);
  lat.onpointerup=()=>lat.blur();
  el.querySelectorAll('[data-lat]').forEach(b=>b.onclick=()=>{b.blur();setLatitude(+b.dataset.lat)});
  el.querySelectorAll('[data-city]').forEach(b=>b.onclick=()=>{
    b.blur();select('city',b.dataset.city);
    get('#lt-reply').textContent={
      same:'用时相同，绕行一周的路程也相同吗？',
      40:'北京纬度最高，离地轴更近还是更远？',
      31:'再比较上海和广州到地轴的距离。',
      23:'对，广州离地轴最远，纬线圈最长。'
    }[b.dataset.city];
  });
  const preparing=prepareArt(()=>globe(get('canvas')),render=>{
    paint=render;
    paint?.(92-(angle||0));
  });
  function update(){
    pause();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.lt-story>div').forEach((node,i)=>node.hidden=i!==step);
    get('#lt-reply').textContent='';select('city',null);
    get('.lt-map svg').innerHTML=frame();
    if(!paint && !preparing)paint=finishArt(globe(get('canvas')));
    angle=0;paint?.(92);
    setLatitude(step===4?0:40);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
