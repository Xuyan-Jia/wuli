// Sagittal projection, paired limbs combined. Each segment is a uniform rod.
const N=600,T=1.2,scale=96,rad=Math.PI/180;
const add=([x,y],length,a)=>[x+length*Math.sin(a*rad),y-length*Math.cos(a*rad)];
const smooth=t=>{const u=Math.min(1,Math.max(0,t));return u*u*(3-2*u)};
const segments=[
  ['hip','shoulder',.48],['head','head',.08],['hip','knee',.20],
  ['knee','ankle',.10],['ankle','toe',.03],['shoulder','elbow',.06],
  ['elbow','wrist',.035],['wrist','hand',.015]
];
function shape(t){
  const q=smooth((t-.08)/.24)*smooth((.82-t)/.23);
  const p={hip:[0,0]};
  p.shoulder=add(p.hip,50,12*q);
  p.head=add(p.shoulder,18,42*q);
  p.knee=add(p.hip,42,180-131*q);
  p.ankle=add(p.knee,42,180+21*q);
  p.toe=add(p.ankle,16,165+21*q);
  p.elbow=add(p.shoulder,29,130*q);
  p.wrist=add(p.elbow,26,201*q);
  p.hand=add(p.wrist,11,205*q);
  const c=[0,0];
  for(const [a,b,m] of segments)for(let j=0;j<2;j++)c[j]+=m*(p[a][j]+p[b][j])/2;
  for(const v of Object.values(p)){v[0]-=c[0];v[1]-=c[1]}
  return p;
}
// Two-point quadrature integrates the rod's quadratic inertia exactly.
// Solve L = I ω + L_shape for constant L with 1½ turns and vertical entry.
function sample(p){
  return segments.flatMap(([a,b,m])=>[-1,1].map(sign=>{
    const s=.5+sign/Math.sqrt(12);
    return [...p[a].map((v,i)=>v+s*(p[b][i]-v)),m/2];
  }));
}
function flight(){
  const poses=Array.from({length:N+1},(_,i)=>shape(i/N));
  const points=poses.map(sample),integrals=[[0,0]];
  let inv=0,spin=0;
  for(let i=1;i<=N;i++){
    let I=0,J=0;
    points[i].forEach(([x,y,m],j)=>{
      const [a,b]=points[i-1][j];
      I+=m*((x+a)**2+(y+b)**2)/4;
      J+=m*(a*y-b*x);
    });
    inv+=1/I;spin+=J/I;
    integrals.push([inv,spin]);
  }
  const initial=.15,L=(3*Math.PI-initial+spin)/inv;
  return poses.map((p,i)=>{
    const t=i*T/N,angle=initial+L*integrals[i][0]-integrals[i][1];
    const c=Math.cos(angle),s=Math.sin(angle);
    const center=[159+scale*4.3*t,205+scale*(4.9*t*t-4.10*t)];
    for(const [name,[x,y]] of Object.entries(p))p[name]=[center[0]+c*x-s*y,center[1]+s*x+c*y];
    return {...p,center};
  });
}
function figure(p){
  const dot=(point,r,color)=>'<circle cx="'+point[0]+'" cy="'+point[1]+'" r="'+r+'" fill="'+color+'"/>';
  function limb(a,b,r,h,color){
    const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
    const edge=([x,y],w)=>[x-w*dy/l,y+w*dx/l];
    return '<path fill="'+color+'" d="M'+[edge(a,r),edge(b,h),edge(b,-h),edge(a,-r)].join('L')+'Z"/>'+dot(a,r,color)+dot(b,h,color);
  }
  const {hip,knee,ankle,toe,shoulder,head,elbow,wrist,hand}=p;
  const waist=hip.map((v,i)=>v+.36*(shoulder[i]-v));
  const skin='#ffe4bf',suit='#f17953',arm='#ffb781';
  return limb(ankle,toe,4,2.2,skin)+limb(knee,ankle,7,3.6,skin)+limb(hip,knee,11,6.8,skin)
    +limb(shoulder,head,6,5,skin)+dot(head,10,skin)
    +limb(hip,waist,11,8.5,suit)+limb(waist,shoulder,8.5,13,suit)+limb(shoulder,elbow,5.6,4.4,arm)
    +limb(elbow,wrist,4.4,2.9,arm)+limb(wrist,hand,3,1.9,arm);
}
export function bindDive(deck){
  const root=document.getElementById('mass-4-4-10');
  const get=id=>root.querySelector('#dv-'+id),time=get('time'),play=get('play');
  const frames=flight(),stills=frames.filter((_,i)=>i%120===0);
  let frame=0,part='head';
  const translate=([x,y])=>'translate('+x+' '+y+')';
  const trace=key=>'M'+frames.map(p=>p[key].map(v=>v.toFixed(2))).join('L');
  get('board').setAttribute('transform',translate([0,frames[0].toe[1]+4]));
  get('water').setAttribute('transform',translate([0,frames[N].hand[1]+2]));
  get('orbit').setAttribute('d',trace('center'));
  get('dots').innerHTML=stills.map(p=>'<circle r="7" transform="'+translate(p.center)+'"/>').join('');
  get('stills').innerHTML=stills.map(p=>'<g>'+figure(p)+'</g>').join('');
  function draw(n){
    time.value=n;
    const p=frames[n];
    get('clock').textContent=(T*n/N).toFixed(2)+' s';
    get('current').innerHTML=figure(p);
    get('center').setAttribute('transform',translate(p.center));
    get('bead').setAttribute('cx',p[part][0]);
    get('bead').setAttribute('cy',p[part][1]);
    [...get('stills').children].forEach((g,i)=>g.setAttribute('opacity',Math.min(1,Math.abs(n-i*120)/70)*(root.dataset.step<3?.66:.3)));
  }
  function select(key){
    part=key;
    for(const name of ['head','hip'])get(name).setAttribute('aria-pressed',key===name);
    get('other').setAttribute('d',trace(key));
    draw(+time.value);
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent='播放';
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(+time.value===N)draw(0);
    const start=performance.now()-8*Number(time.value);
    function tick(now){
      const n=Math.min(N,Math.max(0,Math.round((now-start)/8)));
      draw(n);
      if(n===N)stop();
      else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';
    frame=requestAnimationFrame(tick);
  };
  for(const key of ['head','hip'])get(key).onclick=()=>select(key);
  time.oninput=()=>{stop();draw(+time.value)};
  time.onchange=()=>time.blur();
  get('reset').onclick=()=>{stop();draw(0)};
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    [...root.querySelector('.dv-copy').children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    time.value=[240,120,360,240,360][step];
    select(step===4?'hip':'head');
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
