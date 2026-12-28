// User-controlled figures on P05 onward. A slide's phase always follows Reveal fragments.
export function bindPositionLesson(deck, warn=console.error) {
  const init=(name,fn)=>{try{fn()}catch(error){warn(name,error)}};
  for (const slide of deck.getSlides().filter(el=>el.matches('.kin-study'))) {
    const sync=()=>{
      slide.dataset.step=String(slide.querySelectorAll('.st-cues .visible').length);
      slide.querySelectorAll('.st-control input,.st-control button').forEach(e=>e.disabled=deck.getCurrentSlide()!==slide);
    };
    for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.onSlide(slide.id,event,sync);
    sync();
  }
  init('P06 坐标法',()=>{
    const slide=document.getElementById('mk-1-1-06');
    buildFirstCoordinateAxis(slide);
    bindCoordinates(slide);
  });
  init('P07 位矢法',()=>bindVector(document.getElementById('mk-1-1-07')));
  init('P08 自然坐标',()=>bindNaturalPosition(document.getElementById('mk-1-1-08')));
  init('P09 运动方程',()=>bindMotionLaw(document.getElementById('mk-1-1-09')));
  init('P10 圆周运动',()=>bindCircle(document.getElementById('mk-1-1-10')));
  init('P11 例题',()=>bindVole(document.getElementById('mk-1-1-11')));
  init('P05 参考系',()=>bindRail(deck));
}

function bindRail(deck){
  const rail=document.getElementById('mk-1-1-05');
  if(!rail)return;
  const slider=rail.querySelector('#st-rail-time'),output=rail.querySelector('#st-rail-time-value');
  const play=rail.querySelector('#st-rail-play'),station=rail.querySelector('#st-rail-station-train');
  const carLayers=rail.querySelectorAll('#st-rail-car-world, #st-rail-car-sign');
  const end=Number(slider.max);
  let time=Number(slider.value),started=0,from=0,frame=null;
  function render(t){
    time=t;
    slider.value=String(t);
    const d=52*t;
    station.setAttribute('transform','translate('+d+' 0)');
    carLayers.forEach(layer=>layer.setAttribute('transform','translate('+(-d)+' 0)'));
    output.value=t.toFixed(1)+' s';
    slider.setAttribute('aria-valuetext',output.value);
  }
  function syncButton(){
    play.textContent=frame!==null?'暂停':time>=end?'重播':'播放';
  }
  function pause(){
    if(frame!==null) cancelAnimationFrame(frame);
    frame=null;syncButton();
  }
  function tick(now){
    render(Math.min(end,from+(now-started)/1000));
    if(time>=end)pause();
    else frame=requestAnimationFrame(tick);
  }
  play.addEventListener('click',()=>{
    if(frame!==null){pause();return;}
    from=time>=end?0:time;
    render(from);
    started=performance.now();
    frame=requestAnimationFrame(tick);
    syncButton();
  });
  slider.addEventListener('input',()=>{const t=Number(slider.value);pause();render(t);syncButton();});
  deck.on('slidechanged',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  new MutationObserver(()=>{
    if(document.body.classList.contains('we-active'))pause();
  }).observe(document.body,{attributes:true,attributeFilter:['class']});
  render(time);syncButton();
}

// Build the number line with tick marks, labels and P anchored to shared SVG groups.
function buildFirstCoordinateAxis(slide){
  const svg=slide?.querySelector('[data-beat="0"] svg');
  if(!svg)return;
  const ruler=svg.querySelector('#p6-ruler-generated');
  const labels=svg.querySelector('#p6-ruler-labels');
  const marker=svg.querySelector('.p6-tracer');
  const component=svg.querySelector('.p6-component');
  const ns='http://www.w3.org/2000/svg';
  const xFor=value=>64+(value+4)*104;
  const make=(tag,attrs,parent)=>{
    const el=document.createElementNS(ns,tag);
    for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value));
    parent.append(el);return el;
  };

  ruler.replaceChildren();
  labels.replaceChildren();

  // Ticks rise from the same baseline. The origin disc replaces the zero tick.
  const axisY=244;
  const origin=svg.querySelector('.p6-origin');
  origin.setAttribute('cx',xFor(0));
  origin.setAttribute('cy',axisY);
  for(let q=-16;q<=16;q++){
    const x=xFor(q/4);
    const major=q%4===0;
    if(q!==0){
      const height=major?27:q%2===0?17:10;
      make('line',{x1:x,x2:x,y1:axisY-height,y2:axisY,
        class:major?'p6-major-tick':'p6-subtick'},ruler);
    }
    if(!major)continue;
    const group=make('g',{transform:'translate('+x+' 0)'},labels);
    const label=make('text',{x:0,y:axisY+60,class:'p6-number'},group);
    if(q===0)label.classList.add('p6-origin-number');
    label.textContent=q===0?'O':String(q/4).replace('-','−');
  }

  const x3=xFor(3);
  marker.setAttribute('data-x',String(x3));
  marker.setAttribute('data-y',String(axisY));
  marker.setAttribute('transform','translate('+x3+' '+axisY+')');
  marker.dataset.dx=String(xFor(-3)-x3);
  component.setAttribute('d','M'+xFor(0)+' '+axisY+'H'+x3);
}

// Travel along one coordinate only. Keep P and its projections synchronized.
function bindCoordinates(slide){
  if(!slide)return;
  const button=slide.querySelector('#p6-switch');
  const diagrams=[...slide.querySelectorAll('.p6-diagrams .st-beat')];
  let frame=0,position=0;
  function render(beat,t){
    position=t;
    const dot=beat.querySelector('.p6-tracer'),guide=beat.querySelector('.p6-guide');
    const dx=dot.dataset.dx*t,dy=dot.dataset.dy*t;
    dot.setAttribute('transform','translate('+(Number(dot.dataset.x ?? 0)+dx)+' '+(Number(dot.dataset.y ?? 0)+dy)+')');
    const k=1-2*t;
    if(Number(dot.dataset.dx)){
      // Avoid a tick showing through the ring around P at either endpoint.
      for(const tick of beat.querySelectorAll('.p6-major-tick')){
        const distance=Math.abs(tick.x1.baseVal.value-(Number(dot.dataset.x)+dx));
        tick.style.opacity=String(Math.min(1,Math.max(0,(distance-12)/12)));
      }
      guide.setAttribute('transform','translate('+(960*t)+' 0) scale('+k+' 1)');
    }else if(guide.querySelector('.p6-face')){
      const y=145+dy;
      guide.querySelector('.p6-face').setAttribute('d','M468 380V'+(y+80)+'L660 '+y+'V300Z');
      guide.querySelector('.p6-height').setAttribute('d','M660 300V'+y);
    }else{
      beat.querySelector('[data-x-tick]').setAttribute('y',t>.5?239:309);
      guide.setAttribute('transform','translate(0 '+(520*t)+') scale(1 '+k+')');
    }
    const label=dot.querySelector('text');
    label.textContent=t===0?label.dataset.plus:t===1?label.dataset.minus:'P';
  }
  function update(animate){
    cancelAnimationFrame(frame);
    const i=Number(slide.dataset.step),beat=diagrams[i];
    if(!beat)return;
    const target=animate&&button.getAttribute('aria-pressed')!=='true'?1:0;
    button.textContent='改变 '+['x','y','z'][i]+' 的符号';
    button.setAttribute('aria-pressed',String(Boolean(target)));
    if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return render(beat,target);
    const start=performance.now(),from=position;
    function tick(now){
      const t=Math.min(1,Math.max(0,(now-start)/520));
      render(beat,t===1?target:from+(target-from)*t*t*(3-2*t));
      if(t<1)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  button.addEventListener('click',()=>{update(true);button.blur();});
  new MutationObserver(()=>update(false)).observe(slide,{attributes:true,attributeFilter:['data-step','aria-hidden']});
  update(false);
}

// Reuse measured arc length, not the Bézier's parameter, to locate P.
export function bindNaturalPosition(slide) {
  if(!slide)return;
  const at=id=>slide.querySelector('#st-arc-'+id);
  const path=at('line'), range=at('range'), length=path.getTotalLength();
  const point=s=>path.getPointAtLength((s+4)*length/10);
  const set=(el,props)=>Object.entries(props).forEach(([k,v])=>el.setAttribute(k,v));
  const origin=point(0);
  set(at('zero'),{cx:origin.x,cy:origin.y});
  const dir = point(3.2), behind = point(3.15);
  const angle = Math.atan2(dir.y-behind.y,dir.x-behind.x) * 180 / Math.PI;
  set(at('direction'),{d:'M-30 -15L0 0 -30 15',transform:'translate('+dir.x+' '+dir.y+') rotate('+angle+')'});
  function render(){
    const s=Number(range.value),p=point(s),start=Math.min(4,s+4);
    const near=Math.abs(s)<.95;
    at('origin').textContent=s===0?'O = P':'O';
    set(at('origin'),{x:origin.x-(s===0?61:38),y:origin.y-32});
    set(at('point'),{cx:p.x,cy:p.y,visibility:s===0?'hidden':'visible'});
    set(at('point-name'),{x:p.x+(near?19:20),y:p.y+(near?45:-22),visibility:s===0?'hidden':'visible'});
    set(at('sample'),{'stroke-dasharray':Math.abs(s)+' 10','stroke-dashoffset':-start,visibility:s===0?'hidden':'visible'});
    set(at('chord'),{x1:origin.x,y1:origin.y,x2:p.x,y2:p.y,visibility:Math.abs(s)<.15?'hidden':'visible'});
    at('reading').value=(s>0?'+':s<0?'−':'')+Math.abs(s).toFixed(1)+' km';
  }
  range.addEventListener('input',render); render();
}

function bindMotionLaw(slide) {
  if(!slide)return;
  const get=id=>slide.querySelector('#st-law-'+id),range=get('time');
  function render(){
    const t=Number(range.value);
    const compare=slide.dataset.step==='1';
    const xa=t,xb=t*t/2.5;
    const close=compare&&Math.abs(xa-xb)<.14;
    for(const [id,x] of [['a',xa],['b',xb]]){
      const px=102+250*x,py=397-120*(x-1)**2;
      const marker=get(id),label=get(id+'-label');
      marker.setAttribute('cx',px);marker.setAttribute('cy',py);
      const leftSide=px>660;
      label.setAttribute('text-anchor',leftSide?'end':'start');
      label.setAttribute('x',px+(leftSide?-23:23));
      label.setAttribute('y',py+(id==='b'?48:-12));
      label.textContent=id==='b'?'B':!compare&&slide.dataset.step!=='2'?'P':'A';
      get(id+'-trace').setAttribute('d','M'+px+' '+(py+15)+'V397');
    }
    if(close) get('b-label').setAttribute('y',Number(get('b').getAttribute('cy'))+54);
    get('reading').value=t.toFixed(2);
  }
  range.addEventListener('input',render);
  new MutationObserver(render).observe(slide,{attributes:true,attributeFilter:['data-step']});
  render();
}

function bindCircle(slide) {
  if(!slide)return;
  const get=id=>slide.querySelector('#st-circle-'+id),range=get('time');
  const set=(name,props)=>Object.entries(props).forEach(([k,v])=>get(name).setAttribute(k,v));
  function render(){
    const degrees=Number(range.value),angle=degrees*Math.PI/180;
    const cx=404,cy=222,x=cx+160*Math.cos(angle),y=cy-160*Math.sin(angle);
    const step=slide.dataset.step,shifted=step==='4',ox=shifted?210:cx,oy=shifted?404:cy;
    const arcEnd=Math.min(degrees,359.99)*Math.PI/180,ax=cx+59*Math.cos(arcEnd),ay=cy-59*Math.sin(arcEnd);
    set('axes',{d:`M${ox} ${oy}H703l-14-7m14 7-14 7 M${ox} ${oy}V30l-7 14m7-14 7 14`});
    set('X',{x:716,y:oy+16});set('Y',{x:ox+24,y:36});
    set('radius',{'marker-end':step==='2'?'url(#st-circle-arrow)':'none',d:`M${cx} ${cy}L${x-12*Math.cos(angle)} ${y+12*Math.sin(angle)}`});
    set('projection',{d:`M${x} ${oy}V${y}H${ox}`});
    set('theta',{d:`M${cx+59} ${cy}A59 59 0 ${degrees>180?1:0} 0 ${ax} ${ay}`});
    set('theta-label',{x:cx+73*Math.cos(angle/2)+(Math.abs(degrees-180)<42?(degrees<=180?30:-30):0),y:cy-73*Math.sin(angle/2)-5,visibility:degrees<34||degrees>340?'hidden':'visible'});
    set('travel',{'stroke-dasharray':degrees+' 360',visibility:degrees===0?'hidden':'visible'});
    set('point',{cx:x,cy:y});
    const topEdge=Math.sin(angle)>.88, bottomEdge=Math.sin(angle)<-.9;
    const approaching=degrees>315&&degrees<360;
    set('start-label',{y:approaching?196:280});
    const nearStart=degrees<12||degrees===360;
    set('label',{
      x:nearStart?607:topEdge?x+(x>437?47:-49):bottomEdge?x+44:x+47*Math.cos(angle),
      y:approaching?Math.max(275,y+25):nearStart?196:topEdge?y+13:bottomEdge?y+8:y-46*Math.sin(angle)+14,
      'text-anchor':'middle'
    });
    get('center-label').textContent=shifted?'C':'O';
    get('reading').value=degrees+'°';
  }
  range.addEventListener('input',render);
  const sync=()=>render();
  new MutationObserver(sync).observe(slide,{attributes:true,attributeFilter:['data-step']});
  render();
}

function bindVole(slide) {
  if(!slide)return;
  const get=id=>slide.querySelector('#st-vole-'+id),range=get('time');
  const point=t=>[272+4.3*(-.31*t*t+7.2*t+28),202-4.3*(.22*t*t-9.1*t+30)];
  const route=Array.from({length:91},(_,i)=>point(i/5));
  get('route').setAttribute('d',route.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(''));
  for(let i=0;i<29;i++){
    const t=i*18/28,[x,y]=point(t),[u,v]=point(t+.05);
    const angle=Math.atan2(v-y,u-x)*180/Math.PI;
    const e=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
    for(const [k,value] of Object.entries({cx:0,cy:i%2?6:-6,rx:5,ry:3.3,transform:`translate(${x} ${y}) rotate(${angle})`}))e.setAttribute(k,value);
    get('tracks').append(e);
  }
  function render(){
    const t=Number(range.value),[x,y]=point(t);
    get('marker').setAttribute('transform',`translate(${x} ${y})`);
    const d=Math.hypot(x-272,y-202);
    const angle=Math.atan2(y-202,x-272),r=55;
    const ax=272+r*Math.cos(angle),ay=202+r*Math.sin(angle);
    get('angle').setAttribute('d','M327 202A55 55 0 0 '+(angle>=0?'1':'0')+' '+ax+' '+ay);
    const vis=Math.abs(angle)<.28?'hidden':'visible';
    get('angle').setAttribute('visibility',vis);
    get('angle-name').setAttribute('visibility',vis);
    get('angle-name').setAttribute('x',272+88*Math.cos(angle*.5));
    get('angle-name').setAttribute('y',202+91*Math.sin(angle*.5)+(angle>=0?22:-10));
    get('arrow-line').setAttribute('d',`M272 202L${x-13*(x-272)/d} ${y-13*(y-202)/d}`);
    get('guides').setAttribute('d',`M272 ${y}H${x}V202`);
    get('label').setAttribute('x',x+22);get('label').setAttribute('y',y<113||(y>190&&y<270)?y+41:y-15);
    get('reading').value=t.toFixed(1)+' s';
  }
  let last=slide.dataset.step;
  new MutationObserver(()=>{
    const n=slide.dataset.step;
    if(n!==last){if(n==='1')range.value='15';if(n==='3')range.value='5';last=n;render();}
  }).observe(slide,{attributes:true,attributeFilter:['data-step']});
  range.addEventListener('input',render);render();
}

// P07: oblique projection for decomposition; true-size axial sections for angles.
function bindVector(slide){
  if(!slide)return;
  const svg=slide.querySelector('.p7-svg');
  const buttons=[...slide.querySelectorAll('.v7-pick')];
  const coords=[-3,2,5], length=Math.hypot(...coords);
  const ink='#285456', jade='#08756e', red='#b34519';
  const line=(a,b,c=ink,w=3,d='')=>'<path d="M'+a+'L'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'" fill="none"/>';
  const dot=(p,c,r)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'" stroke="#f4f0e4" stroke-width="3"/>';
  const label=(x,y,s,c='')=>'<text x="'+x+'" y="'+y+'" class="'+c+'">'+s+'</text>';
  const poly=(pts,c,opacity)=>'<polygon points="'+pts.join(' ')+'" fill="'+c+'" opacity="'+opacity+'"/>';
  function arrow(a,b,c,w,margin=0){
    const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);
    const at=(u,v)=>[b[0]-((margin+u)*dx+v*dy)/n,b[1]-((margin+u)*dy-v*dx)/n];
    return line(a,at(3*w,0),c,w)+poly([at(0,0),at(4*w,1.55*w),at(3*w,0),at(4*w,-1.55*w)],c,1);
  }
  function scene(step){
    const map=(x,y,z=0)=>[245-51*x+123*y,382+20*x-54*z];
    const [x,y,z]=coords,O=map(0,0),X=map(x,0),Y=map(0,y),Z=map(0,0,z);
    const Q=map(x,y),A=map(x,0,z),B=map(0,y,z),P=map(x,y,z);
    let s=poly([map(2,-.6),map(-4,-.6),map(-4,2.65),map(2,2.65)],jade,.065);
    for(let i=-4;i<=2;i++)s+=line(map(i,-.6),map(i,2.65),'#a5bdb2',1.4);
    for(let i=0;i<=2;i++)s+=line(map(-4,i),map(2,i),'#a5bdb2',1.4);
    if(step>0){
      s+=poly([O,X,Q,Y],jade,.19)+poly([Y,Q,P,B],jade,.13)+poly([Z,A,P,B],jade,.075);
      for(const [a,b] of [[Z,A],[A,P],[P,B],[B,Z],[X,A],[Y,B],[X,Q],[Y,Q],[Q,P]])
        s+=line(a,b,'#497a77',2.6,'8 7');
      if(step===2)s+=poly([O,Q,P],red,.12)+line(O,Q,red,3,'9 7');
    }
    for(const end of [[66.5,452],[765,382],[245,35]])s+=arrow(O,end,ink,4.6);
    if(step>0){
      for(const end of [X,Y,Z])s+=line(O,end,jade,7)+dot(end,jade,8);
      const values=step===1?['x','y','z']:['−3','2','5'];
      const style=step===1?'':'v7-value';
      s+=label(441,309,values[0],style)+label(491,435,values[1],style)+label(205,127,values[2],style);
    }
    return s+arrow(O,P,red,9,13)+dot(O,ink,10)+dot(P,red,14)+
      label(43,489,'x')+label(789,397,'y')+label(216,55,'z')+label(244,439,'O')+
      label(687,68,'P','v7-hot')+label(429,195,'r','v7-hot');
  }
  function section(i){
    const a=Math.acos(coords[i]/length),R=308,O=[368,389];
    const at=(t,r)=>[O[0]+r*Math.cos(t),O[1]-r*Math.sin(t)];
    const P=at(a,R),H=[P[0],O[1]],axis='xyz'[i],angle='αβγ'[i];
    const arc=(r,t,c,w)=>'<path d="M'+at(0,r)+' A'+r+' '+r+' 0 0 0 '+at(t,r)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
    let s=arc(R,Math.PI,'#9bb9ae',2);
    for(let k=0;k<=180;k+=5)s+=line(at(k*Math.PI/180,R),at(k*Math.PI/180,R-(k%15?8:16)),ink,2);
    s+=poly([O,H,P],jade,.12)+arrow([28,389],[752,389],ink,4.5)+line(O,H,jade,8)+line(H,P,jade,3,'8 7');
    s+=arc(77,a,red,4)+arrow(O,P,red,9,13)+dot(O,ink,10)+dot(H,jade,8)+dot(P,red,14);
    const mid=at(a/2,i===1?169:128),v=at(a,209);
    return s+label(782,402,axis)+label(i===1?343:368,444,'O')+label(H[0],444,String(coords[i]).replace('-','−')+' cm','v7-value')+
      label(P[0]+(i===0?-30:30),P[1]-15,'P','v7-hot')+label(mid[0],mid[1]+14,angle,'v7-hot')+
      label(v[0]+(i===0?42:-40),v[1],'r','v7-hot')+label(394,528,angle+' ≈ '+(a*180/Math.PI).toFixed(1)+'°','v7-value');
  }
  function draw(i=0){
    const step=Number(slide.dataset.step||0);
    buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
    slide.querySelectorAll('.p7-dir>div').forEach((el,k)=>el.hidden=i!==k);
    svg.setAttribute('aria-label',step===3?'位矢与正'+ 'xyz'[i]+'轴的夹角及投影，长度单位厘米':'从原点 O 指向 P 的位矢，x 为负，y 和 z 为正');
    svg.innerHTML=step===3?section(i):scene(step);
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>draw(i)));
  new MutationObserver(()=>draw()).observe(slide,{attributes:true,attributeFilter:['data-step']});
  draw();
}
