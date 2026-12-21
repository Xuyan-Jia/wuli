// User-controlled figures on P05 onward. A slide's phase always follows Reveal fragments.
export function bindPositionLesson(deck) {
  for (const slide of deck.getSlides().filter(el=>el.matches('.kin-study'))) {
    const sync=()=>{
      slide.dataset.step=String(slide.querySelectorAll('.st-cues .visible').length);
      slide.querySelectorAll('.st-control input,.st-control button').forEach(e=>e.disabled=deck.getCurrentSlide()!==slide);
    };
    for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
    sync();
  }
  buildFirstCoordinateAxis(document.getElementById("mk-1-1-06"));
  bindCoordinates(document.getElementById("mk-1-1-06"));
  bindNaturalPosition(document.getElementById("mk-1-1-08"));
  bindMotionLaw(document.getElementById("mk-1-1-09"));
  bindCircle(document.getElementById("mk-1-1-10"));
  bindVole(document.getElementById("mk-1-1-11"));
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
    set('X',{x:716,y:oy+16});set('Y',{x:ox+20,y:55});
    set('radius',{'marker-end':step==='2'?'url(#st-circle-arrow)':'none',d:`M${cx} ${cy}L${x-12*Math.cos(angle)} ${y+12*Math.sin(angle)}`});
    set('projection',{d:`M${x} ${oy}V${y}H${ox}`});
    set('theta',{d:`M${cx+59} ${cy}A59 59 0 ${degrees>180?1:0} 0 ${ax} ${ay}`});
    set('theta-label',{x:cx+73*Math.cos(angle/2),y:cy-73*Math.sin(angle/2)-5,visibility:degrees<34||degrees>340?'hidden':'visible'});
    set('travel',{'stroke-dasharray':degrees+' 360',visibility:degrees===0?'hidden':'visible'});
    set('point',{cx:x,cy:y});
    const topEdge=Math.sin(angle)>.88, bottomEdge=Math.sin(angle)<-.9;
    set('label',{
      x:topEdge?x+(x>450?47:-49):bottomEdge?x+44:x+37*Math.cos(angle),
      y:topEdge?y+13:bottomEdge?y+8:y-31*Math.sin(angle)+14,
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
