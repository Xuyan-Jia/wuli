// SI units. The speed slider proposes a measurement; impossible readings are retained for discussion.
export function reading(v){
  const start=2*9.8*4,end=.5*2*v*v;
  return {start,end,delta:end-start};
}
export function at(deg){
  const r=deg*Math.PI/180,c=Math.cos(r),s=Math.sin(r);
  return {x:660-490*c,y:150+490*s,c,s};
}
export function mountTrack(deck){
  const page=document.getElementById('we-3-4-09');
  const el=id=>page.querySelector('#tr-'+id);
  const set=(id,key,v)=>el(id).setAttribute(key,v);
  const place=(id,x,y)=>{set(id,'x',x);set(id,'y',y)};
  const angle=el('angle'),speed=el('speed');
  el('marks').innerHTML=Array.from({length:91},(_,i)=>
    '<path transform="rotate('+(-i)+' 660 150)" d="M100 150h'+(i%10===0?43:i%5===0?29:14)+'" stroke-width="'+(i%5?2:4)+'"/>').join('');
  el('rule').innerHTML=Array.from({length:6},(_,i)=>{
    const y=720-112*i;
    return '<path d="M149 '+y+'H770" stroke="#7ea8b2" stroke-width="2"/><text x="91" y="'+(y+14)+'">'+20*i+'</text>';
  }).join('');
  let stage=-1;
  function draw(){
    const deg=stage===1?angle.valueAsNumber:0;
    const {x,y,c,s}=at(deg);
    set('bead','cx',x);set('bead','cy',y);
    set('frame','transform','translate('+x+' '+y+') rotate('+(-deg)+')');
    set('weight','d','M'+x+' '+y+'v131l-13-22m13 22 13-22');
    place('N',x+184*c,y-184*s+14);
    place('f',x-170*s+29*c,y-170*c-29*s+12);
    place('v',x+163*s+29*c,y+163*c-29*s+13);
    place('G',x-23,y+181);
    el('deg').textContent=deg+'°';
    el('note').textContent=stage===0?'从 A 静止释放，测得 B 点速率':'箭头只表示方向，不比较大小';
    const v=stage===3?speed.valueAsNumber/10:6;
    const {start,end,delta}=reading(v);
    const top=720-5.6*end;
    set('kin','y',top);set('kin','height',5.6*end);
    set('diff','y',720-5.6*Math.max(start,end));set('diff','height',5.6*Math.abs(delta));
    set('K','y',690);
    el('K').textContent=Number(end.toFixed(2));
    el('reading').textContent=v.toFixed(1)+' m/s';
    speed.setAttribute('aria-valuetext',v+' 米每秒');
    el('gap').textContent='机械能'+(delta>0?'增加 ':'减少 ')+Number(Math.abs(delta).toFixed(2))+' J';
    el('answer').textContent=delta>0?'读数过高。仅靠重力加速，末动能不可能超过初始势能。':'读数未超过上限。机械能减少的部分可由摩擦耗散解释。';
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(stage===n)return;
    page.dataset.track=stage=n;
    angle.value=45;speed.value=100;
    draw();
  }
  angle.oninput=speed.oninput=draw;
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
