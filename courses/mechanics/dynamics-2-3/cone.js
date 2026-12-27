import katex from 'katex';
const gold='#ffcd80',ice='#82f5f2',cream='#fff1d2',pink='#ff9989';
const line=(x,y,u,v,c=cream,w=3,d='')=>
  `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const label=(x,y,t,c=cream,cls='')=>`<text x="${x}" y="${y}" class="${cls}" fill="${c}">${t}</text>`;
const ball=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#cn-brass)"/>`;
function arrow(x,y,dx,dy,c){
  const len=Math.hypot(dx,dy);
  return `<g transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})">
   ${line(0,0,len-20,0,c,6)}<path d="M${len} 0l-26 -11v22Z" fill="${c}"/></g>`;
}
// Frontal section through the suspension point, the centre and the bob.
function section(step){
  const x=222,y=119,l=448,c=9.8/(2*Math.PI**2),s=Math.sqrt(1-c*c);
  const u=x+l*s,v=y+l*c;
  let a=line(x,y,x,v+85,ice,2,'10 10')+line(x,y,u,v,gold,5)+line(x,v,u,v,ice,2,'9 8')
    +ball(x,y,12)+ball(x,v,6)+ball(u,v,23)+label(x-37,v+14,'O')
    +`<path d="M${x} ${y+84} A84 84 0 0 0 ${x+s*84} ${y+c*84}" fill="none" stroke="${gold}" stroke-width="3"/>`
    +label(x+62,y+129,'θ',gold);
  if(step<3){
    const dx=304*s,dy=304*c;
    a+=line(u-dx,v-dy,u-dx,v,ice,2,'8 7')
      +line(u-dx,v-dy,u,v-dy,ice,2,'8 7')+line(u,v-dy,u,v,ice,2,'8 7')
      +arrow(u,v,-dx,-dy,gold)+arrow(u,v,0,dy,pink)+arrow(u,v,-dx,0,ice)
      +label(448,166,'T',gold)+label(u+62,v+107,'mg',pink)
      +label(u-132,v+64,step===1?'合力':'T sin θ',ice,step===1?'cn-caption':'');
    if(step===2)a+=line(x,541,u,541,cream,2)+line(x,529,x,553)+line(u,529,u,553)+label((x+u)/2,531,'r');
    a+=label(390,645,step===1?'正视图　·　合力指向圆心':'半径等于绳的水平投影长度',cream,'cn-caption');
  }else{
    a+=line(98,y,192,y)+line(98,v,154,v)+arrow(114,(y+v)/2,0,(y-v)/2,ice)+arrow(114,(y+v)/2,0,(v-y)/2,ice)
      +label(67,248,'h',ice)+label(424,195,'l',gold)+label(426,v+55,'r',ice)
      +label(390,593,'h = l cos θ',ice)+label(390,666,'r = l sin θ',cream);
  }
  return a;
}
export function bindCone(deck){
  const el=id=>document.getElementById('cn-'+id),lab=document.querySelector('.cone-lab');
  const play=el('play'),slider=el('rate').querySelector('input');
  let phase=0,frame=0,last=0,radius,height,n;
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='慢放';
  }
  function position(){
    const x=390+radius*Math.cos(phase),y=height+.24*radius*Math.sin(phase);
    el('thread').setAttribute('x2',x);el('thread').setAttribute('y2',y);
    el('bob').setAttribute('transform',`translate(${x} ${y})`);
  }
  function tick(now){
    phase+=(now-last)*2*Math.PI*n/4000;last=now;
    position();frame=requestAnimationFrame(tick);
  }
  function orbit(){
    stop();phase=.27;
    n=slider.value/100;
    const h=9.8/(2*Math.PI*n)**2,c=h/.5;
    const x=390,y=198,l=354;
    radius=l*Math.sqrt(Math.max(0,1-c*c));
    height=y+l*Math.min(1,c)*Math.sqrt(1-.24**2);
    play.hidden=c>=1;
    el('read').textContent=n.toFixed(2)+' r/s';
    if(c>=1)el('live').textContent='此转速下没有非零半径的圆轨道。';
    else el('live').innerHTML=katex.renderToString(
      '\\theta='+ (Math.acos(c)*180/Math.PI).toFixed(1)+'^\\circ,\\quad h='+h.toFixed(3)+'\\,\\mathrm m');
    let art=line(x,y,x,607,'#92c8da',2,'8 9');
    if(c<1){
      const R=radius,H=height;
      art+=`<ellipse cx="390" cy="${H}" rx="${R}" ry="${.24*R}" fill="url(#cn-silk)" stroke="${ice}" stroke-width="3"/>`;
      for(let i=0;i<84;i++){
        const t=i*Math.PI/42;
        art+=line(x,y,x+R*Math.cos(t),H+.24*R*Math.sin(t),i%7?'#87def04d':'#b5faff99',1.4);
      }
      art+=ball(x,H,6);
    }
    art+=`<line id="cn-thread" x1="390" y1="198" stroke="${cream}" stroke-width="5"/>
      <g id="cn-bob">${ball(0,0,28)}</g>`+ball(x,y,13)
      +label(390,674,c>=1?'仅示竖直静止状态':'斜视图　·　四倍慢放',cream,'cn-caption');
    el('scene').innerHTML=art;position();
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame)return stop();
    play.textContent='暂停';last=performance.now();frame=requestAnimationFrame(tick);
  };
  slider.oninput=orbit;
  slider.onpointerup=()=>slider.blur();
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    el('controls').hidden=step>0&&step<4;
    el('rate').hidden=step!==4;
    slider.value=100;
    if(step===0||step===4)orbit();
    else el('scene').innerHTML=section(step);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
