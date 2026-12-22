const P={x:800,y:500},Q={x:1400,y:250};
const ORIGINS={O:{x:1120,y:660},O2:{x:1350,y:660}};

export function initDisplacement(deck){
  const slide=document.querySelector('#mk-1-2-02');
  if(!slide)return;
  const $=id=>slide.querySelector('#'+id);
  const routePaths=Object.fromEntries(['street','direct','park'].map(key=>[key,$('route-'+key)]));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const displacement=Math.round(Math.hypot(Q.x-P.x,Q.y-P.y));
  let selected='street',origin='O',frame=0;

  function setPositionVectors(){
    const o=ORIGINS[origin];
    $('rP').setAttribute('d',`M ${o.x} ${o.y} L ${P.x} ${P.y}`);
    $('rQ').setAttribute('d',`M ${o.x} ${o.y} L ${Q.x} ${Q.y}`);
    $('origin-mark').setAttribute('cx',o.x);
    $('origin-mark').setAttribute('cy',o.y);
    $('origin-label').setAttribute('x',o.x-17);
    $('origin-label').setAttribute('y',o.y+55);
    $('origin-label').textContent=origin==='O'?'O':'O′';
    $('rP-label').setAttribute('x',(o.x+P.x)/2-64);
    $('rP-label').setAttribute('y',(o.y+P.y)/2+52);
    $('rQ-label').setAttribute('x',(o.x+Q.x)/2+32);
    $('rQ-label').setAttribute('y',(o.y+Q.y)/2+34);
    $('origin-toggle').textContent=origin==='O'?'平移原点':'恢复原点';
    $('origin-toggle').setAttribute('aria-pressed',String(origin==='O2'));
    $('origin-note').innerHTML=origin==='O'
      ?'把原点从 O 移到 O′，<br>两个位矢的差会变吗？'
      :'两个位矢减去同一平移量，<br>它们的差不变，位移不变。';
  }

  function updateRouteReadout(){
    const length=Math.round(routePaths[selected].getTotalLength());
    $('route-length').textContent=length+' m';
    $('displacement-length').textContent=slide.dataset.step==='0'?'?':displacement+' m';
    slide.dataset.route=selected;
  }

  function placeTraveller(distance){
    const path=routePaths[selected],p=path.getPointAtLength(distance);
    $('traveller').setAttribute('cx',p.x);
    $('traveller').setAttribute('cy',p.y);
  }

  function selectRoute(key,animate=true){
    selected=key;
    Object.entries(routePaths).forEach(([name,path])=>{
      path.classList.toggle('active',name===key);
      const button=slide.querySelector(`[data-route="${name}"]`);
      button.setAttribute('aria-pressed',String(name===key));
    });
    cancelAnimationFrame(frame);
    updateRouteReadout();
    const path=routePaths[selected],length=path.getTotalLength();
    slide.dataset.animation='running';
    if(!animate||reduced){
      placeTraveller(length);
      slide.dataset.animation='done';
      return;
    }
    const start=performance.now();
    function tick(now){
      const t=Math.min(1,(now-start)/1150);
      placeTraveller(length*t);
      if(t<1)frame=requestAnimationFrame(tick);
      else slide.dataset.animation='done';
    }
    tick(start);
  }

  function updateBeat(){
    if(deck.getCurrentSlide()!==slide){cancelAnimationFrame(frame);return;}
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=String(step);
    slide.querySelectorAll('.d02-lead>div').forEach((panel,i)=>panel.hidden=i!==step);
    $('origin-toggle').hidden=step<2;
    if(step<2)origin='O';
    setPositionVectors();
    selectRoute(selected,false);
  }

  slide.querySelector('.d02-route-controls').addEventListener('click',event=>{
    if(event.detail)event.target.closest('button')?.blur();
    const button=event.target.closest('button[data-route]');
    if(button)selectRoute(button.dataset.route,true);
  });
  $('origin-toggle').addEventListener('click',()=>{
    origin=origin==='O'?'O2':'O';
    setPositionVectors();
  });
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,updateBeat);
  // Contours are decorative. Only the square grid encodes distance.
  for(let i=0;i<34;i++){
    const line=document.createElementNS('http://www.w3.org/2000/svg','path');
    line.setAttribute('d','M620 930Q720 670 965 748T1350 580C1410 380 1630 530 1670 190');
    line.setAttribute('transform','translate('+(-i*6)+' '+(-i*19)+')');
    line.setAttribute('stroke-width',i%5===0?3:1.5);
    $('isolines').append(line);
  }
  updateBeat();
}
