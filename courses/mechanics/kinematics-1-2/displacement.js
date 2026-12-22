const P={x:220,y:420},Q={x:820,y:160};
const ORIGINS={O:{x:120,y:520},O2:{x:40,y:520}};
const ROUTES={
  direct:{name:'直线',path:'route-direct'},
  street:{name:'沿街道',path:'route-street'},
  park:{name:'绕行',path:'route-park'}
};

export function initDisplacement(deck){
  const slide=document.querySelector('#mk-1-2-02');
  if(!slide)return;
  const $=id=>slide.querySelector('#'+id);
  const routePaths=Object.fromEntries(Object.entries(ROUTES).map(([key,v])=>[key,$(v.path)]));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const displacement=Math.round(Math.hypot(Q.x-P.x,Q.y-P.y));
  let selected='street',origin='O',frame=0;

  function setPositionVectors(){
    const o=ORIGINS[origin];
    $('axis-x').setAttribute('d',`M ${o.x} ${o.y} H 950`);
    $('axis-y').setAttribute('d',`M ${o.x} ${o.y} V 72`);
    $('axis-y-label').setAttribute('x',o.x-22);
    $('rP').setAttribute('d',`M ${o.x} ${o.y} L ${P.x} ${P.y}`);
    $('rQ').setAttribute('d',`M ${o.x} ${o.y} L ${Q.x} ${Q.y}`);
    $('origin-mark').setAttribute('cx',o.x);
    $('origin-mark').setAttribute('cy',o.y);
    $('origin-label').setAttribute('x',o.x-22);
    $('origin-label').setAttribute('y',o.y+32);
    $('rP-label').setAttribute('x',(o.x+P.x)/2-26);
    $('rP-label').setAttribute('y',(o.y+P.y)/2-12);
    $('rQ-label').setAttribute('x',(o.x+Q.x)/2+8);
    $('rQ-label').setAttribute('y',(o.y+Q.y)/2-16);
    $('origin-toggle').textContent=origin==='O'?'更换原点 O → O′':'恢复原点 O';
    $('origin-toggle').setAttribute('aria-pressed',String(origin==='O2'));
    $('origin-note').textContent=origin==='O'
      ?'原点 O：位置矢量从 O 出发'
      :'原点 O′：位置矢量改变，位移不变';
  }

  function updateRouteReadout(){
    const length=Math.round(routePaths[selected].getTotalLength());
    $('route-name').textContent=ROUTES[selected].name;
    $('route-length').textContent=length+' m';
    $('displacement-length').textContent=displacement+' m';
    $('route-status').textContent=`路程 ${length} m`;
    slide.dataset.route=selected;
  }

  function placeTraveller(distance){
    const path=routePaths[selected],p=path.getPointAtLength(distance);
    $('traveller').setAttribute('cx',p.x);
    $('traveller').setAttribute('cy',p.y);
  }

  function selectRoute(key,animate=true){
    if(!ROUTES[key])return;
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
    if(step===0)selectRoute(selected,false);
  }

  slide.querySelector('.d02-route-controls').addEventListener('click',event=>{
    const button=event.target.closest('button[data-route]');
    if(button)selectRoute(button.dataset.route,true);
  });
  $('origin-toggle').addEventListener('click',()=>{
    origin=origin==='O'?'O2':'O';
    setPositionVectors();
  });
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,updateBeat);
  setPositionVectors();
  selectRoute(selected,false);
  updateBeat();
}
