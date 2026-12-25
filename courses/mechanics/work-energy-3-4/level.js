// The detour parameter assigns one third of the slider to each leg, not equal times.
export function route(n,detour){
  const angle=detour?Math.min(90,Math.max(0,(n-40)*2.25)):n;
  const radius=detour?2+Math.min(n,40,120-n)/40:2;
  const a=angle*Math.PI/180;
  return {angle,radius,x:430+110*radius*Math.cos(a),y:419-110*radius*Math.sin(a),
    work:1/radius-.5,force:80*(2/radius)**2};
}
function shell(r){
  // Orthographic projection with a tilted polar axis; split front and rear lines.
  const tilt=.33,C=Math.cos(tilt),S=Math.sin(tilt);
  const paths=['',''];
  function strand(point){
    let prev;
    for(let j=0;j<=120;j++){
      const [lat,lon]=point(j/120),u=r*Math.cos(lat),x=u*Math.cos(lon);
      const y=r*Math.sin(lat),z=u*Math.sin(lon);
      const p=x.toFixed(1)+' '+(C*y-S*z).toFixed(1);
      if(prev)paths[Number(S*y+C*z>=0)]+='M'+prev+'L'+p;
      prev=p;
    }
  }
  for(let i=0;i<12;i++)strand(t=>[Math.PI*(t-.5),Math.PI*i/6]);
  for(let i=-2;i<=2;i++)strand(t=>[i*Math.PI/6,2*Math.PI*t]);
  const wire=(i)=>'<path d="'+paths[i]+'" fill="none" stroke="#87dfd3" stroke-width="2" opacity="'+(i?.53:.12)+'"/>';
  return [wire(0),'<circle r="'+r+'" fill="url(#iso-shell)" stroke="#99e5e0" stroke-width="3"/>'+wire(1)];
}
export function mountLevel(deck){
  const page=document.getElementById('we-3-4-04');
  const get=id=>page.querySelector('#iso-'+id),arc=get('angle'),path=get('path');
  const mesh=[];
  for(let j=1;j<10;j++){
    const t=j/10;
    mesh.push('M'+(59+311*t)+' '+(-117*t)+'l431 117M'+(59+431*t)+' '+(117*t)+'l311 -117');
  }
  get('mesh').innerHTML='<path d="'+mesh.join('')+'" fill="none"/>';
  const a=shell(219),b=shell(342);
  get('spheres').innerHTML=b[0]+a[0]+'<circle r="108" fill="url(#iso-core)" stroke="#ffcb78" stroke-width="3"/>'+a[1]+b[1];
  let stage=-1;
  function draw(){
    const detour=stage===3,n=detour?path.valueAsNumber:arc.valueAsNumber;
    const {x,y,angle,radius,force,work}=route(n,detour);
    get('probe').setAttribute('transform','translate('+x+' '+y+') rotate('+(-angle)+')');
    get('force').setAttribute('d','M0 0H'+(-force)+'l15 -11m-15 11l15 11');
    get('deg').textContent=angle+'°';
    get('radius').textContent='r = '+radius.toFixed(3).replace(/\.?0+$/,'')+' R';
    get('travel').setAttribute('d',!detour?'':n<=40?'M650 419H'+x:
      'M650 419H760A330 330 0 0 0 '+(n<80?x+' '+y:'430 89V'+y));
    get('caption').textContent=!detour?'橙色为引力　青色为切向位移':n===0?'从 A 出发':n===40?'到达外圈　负功':n<40?'向外移动　负功':n===80?'走完外弧　累计功不变':n<80?'沿外圈移动　这一段功为零':n<120?'向内移动　正功':'到达 B　正负功恰好抵消';
    get('work').textContent='累计引力功 '+(work===0?'0':('≈ −'+Math.abs(work).toFixed(3)+' GMm/R'));
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(stage===n)return;
    page.dataset.level=stage=n;
    arc.value=45;path.value=120;
    draw();
  }
  arc.oninput=path.oninput=draw;
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
