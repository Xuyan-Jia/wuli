// All coordinates are illustrative SVG units, not measurements from a real car.
const DEG = Math.PI / 180;
const sidePoints = [{x:-151,y:-27}, {x:152,y:-28}];
const turn = {x:463,y:426,r:281,from:-151,to:-33};
const phases = ['观察','平动','制动前倾','转弯'];
const transformPoint = ({x,y}, pose) => {
  const cos=Math.cos(pose.angle*DEG), sin=Math.sin(pose.angle*DEG);
  return {x:pose.x+x*cos-y*sin, y:pose.y+x*sin+y*cos};
};
const sidePose = (phase,t) => phase === 2
  ? {x:301+172*(2*t-t*t),y:278,angle:11.5*t*t*(3-2*t)}
  : {x:270+360*t,y:278,angle:0};
const turnPose = t => {
  const angle=turn.from+(turn.to-turn.from)*t, rad=angle*DEG;
  return {x:turn.x+turn.r*Math.cos(rad),y:turn.y+turn.r*Math.sin(rad),angle:angle+90};
};
const poseString = ({x,y,angle}) => `translate(${x} ${y}) rotate(${angle})`;
const attributes = (el, values) => Object.entries(values).forEach(([k,v])=>el.setAttribute(k,v));

export function bindCarStudy(deck) {
  const slide=document.getElementById('mk-1-1-04');
  if(!slide)return;
  const nodes=new Map([...slide.querySelectorAll('[id^="p4-"]')].map(el=>[el.id.slice(3),el]));
  const get=id=>nodes.get(id);
  const input=get('time'), play=get('play'), progress=get('progress');
  const pointMode=get('point-mode'), bodyMode=get('body-mode'), svg=get('art');
  const cues=[...slide.querySelectorAll('.p4-cues .fragment')];
  let phase=0,t=.7,mode='body',running=false,frame=0,lastTime=null,atPreview=true;
  const t0=turnPose(0), t1=turnPose(1);
  const path=`M${t0.x} ${t0.y}A${turn.r} ${turn.r} 0 0 1 ${t1.x} ${t1.y}`;
  for(const id of ['road-outer','road-inner','route'])attributes(get(id),{d:path});
  const dot=(id,p)=>attributes(get(id),{cx:p.x,cy:p.y});
  const line=(id,a,b)=>attributes(get(id),{x1:a.x,y1:a.y,x2:b.x,y2:b.y});

  function renderSide(){
    const from=sidePose(phase,0),now=sidePose(phase,t);
    attributes(get('start-car'),{transform:poseString(from)});
    get('start-car').style.visibility=t<.04?'hidden':'';
    attributes(get('wheels'),{transform:`translate(${now.x} ${now.y})`});
    attributes(get('body'),{transform:poseString(now)});
    for(const [i,k] of ['a','b'].entries()){
      const start=transformPoint(sidePoints[i],from),end=transformPoint(sidePoints[i],now);
      dot(k,end); dot(k+'0',start); line('v'+k,start,end); line('v'+k+'-halo',start,end);
      const short=Math.hypot(end.x-start.x,end.y-start.y)<15;
      get('v'+k).style.visibility=short?'hidden':'';
      get('v'+k+'-halo').style.visibility=short?'hidden':'';
      get(k+'0').style.visibility=short?'hidden':'';
      const y=end.y-76;
      line('guide-'+k,{x:end.x,y:end.y-9},{x:end.x,y:y+8});
      attributes(get('label-'+k),{x:end.x,y});
    }
  }
  function render(){
    const percent=Math.round(t*100);
    input.value=String(percent);progress.value=percent+'%';
    input.setAttribute('aria-valuetext',phases[phase]+'，'+percent+'%');
    if(phase===3){
      const pose=turnPose(t);
      attributes(get('top-body'),{transform:poseString(pose)});dot('center',pose);
      svg.setAttribute('aria-label',mode==='point'?'俯视弯道，以车身中心一点表示行驶路线':'俯视弯道，车身中心沿路线移动，箭头表示车头朝向');
    }else{
      renderSide();
      svg.setAttribute('aria-label',phase===0?'侧视汽车：在灰色起始轮廓和当前车身上比较 A、B 两点':'侧视汽车：两根箭头从 A、B 的起始位置指到当前位置');
    }
  }
  function showPlay(){
    play.setAttribute('aria-pressed',String(running));
    play.innerHTML=running?'<span aria-hidden="true">Ⅱ</span> 暂停':'<span aria-hidden="true">▶</span> '+(t>.995?'重播':'播放');
  }
  function stop(){running=false;cancelAnimationFrame(frame);lastTime=null;showPlay();}
  function tick(time){
    if(!running)return;
    if(lastTime!==null)t=Math.min(1,t+Math.min(time-lastTime,64)/3150);
    lastTime=time;render();
    if(t>=1){stop();return;}
    frame=requestAnimationFrame(tick);
  }
  function selectMode(next){
    mode=next; slide.dataset.mode=mode;
    pointMode.setAttribute('aria-pressed',String(mode==='point'));
    bodyMode.setAttribute('aria-pressed',String(mode==='body'));
    render();
  }
  function sync(){
    const next=cues.reduce((n,cue)=>n+Number(cue.classList.contains('visible')),0);
    if(next!==phase){stop();phase=next;t=phase===2?.85:phase===3?.63:.7;atPreview=true;if(phase!==3)mode='body';}
    slide.dataset.phase=String(phase);
    const live=deck.getCurrentSlide()===slide;
    if(!live)stop();
    input.disabled=!live;play.disabled=!live;
    pointMode.disabled=bodyMode.disabled=!live||phase!==3;
    selectMode(mode);showPlay();
  }
  input.addEventListener('input',()=>{stop();atPreview=false;t=Number(input.value)/100;render();showPlay();});
  play.addEventListener('click',()=>{
    if(running){stop();return;}
    // The first play starts at the ghost; subsequent plays resume from the chosen position.
    if(t>=.995||atPreview)t=0;
    atPreview=false;
    running=true;lastTime=null;render();showPlay();frame=requestAnimationFrame(tick);
  });
  pointMode.addEventListener('click',()=>selectMode('point'));
  bodyMode.addEventListener('click',()=>selectMode('body'));
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
