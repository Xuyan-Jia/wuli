// One normalized time coordinate drives all three traces and both exact derivative tangents.
const ns='http://www.w3.org/2000/svg';
const X=130,W=670,AMP=61,centers=[101,286,471];
const colors=['#e7d8b4','#89d5d1','#efa873'];
const variables=['x','v','a'],units=['x/A','v/(ωA)','a/(ω²A)'];
export function vibrationState(u, springState){
  const s=springState(u);
  return {x:s.x,v:s.v,a:s.F};
}
const sign=n=>Math.abs(n)<.0005?'0.000':(n<0?'−':'+')+Math.abs(n).toFixed(3);
const pt=(u,value,i)=>[X+W*u,centers[i]-AMP*value];
function node(tag,attrs={},content=''){
  const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(content)e.textContent=content;return e;
}
function pathFor(i, springState){
  return 'M'+Array.from({length:321},(_,n)=>pt(n/320,vibrationState(n/320,springState)[variables[i]],i).map(v=>v.toFixed(3)).join(' ')).join(' L');
}
export function initVibrationKinematics(deck,springState){
  const slide=document.getElementById('mk-6-1-03');if(!slide)return;
  const get=id=>slide.querySelector('#vk-'+id),rows=get('rows'),dots=get('active-dots'),pairs=get('pairs'),play=get('play'),scrub=get('scrub');
  const panels=[...slide.querySelectorAll('.vk-story>div')],graphs=[],ghosts=[],markers=[],tangents=[];
  let step=0,u=.125,frame=0;
  for(let i=0;i<3;i++){
    const y=centers[i],color=colors[i],g=node('g',{id:'vk-row-'+i});
    g.append(node('path',{d:`M130 ${y-61}H800 M130 ${y+61}H800 M130 ${y-74}V${y+74} M297.5 ${y-74}V${y+74} M465 ${y-74}V${y+74} M632.5 ${y-74}V${y+74} M800 ${y-74}V${y+74}`,stroke:'#98a8a8','stroke-opacity':'.23','stroke-dasharray':'4 6',fill:'none'}));
    g.append(node('path',{d:`M115 ${y}H816 M130 ${y-76}V${y+76}`,stroke:'#b8c4c4','stroke-width':1.5,fill:'none'}));
    // Write each dimensionless ordinate as an actual fraction, not as a raw physical variable.
    g.append(node('text',{x:59,y:y-17,class:'vk-graph-label','text-anchor':'middle',fill:color},variables[i]),
      node('line',{x1:27,x2:91,y1:y-7,y2:y-7,stroke:color,'stroke-width':1.5}),
      node('text',{x:59,y:y+25,class:'vk-graph-label','text-anchor':'middle',fill:color},['A','ωA','ω²A'][i]));
    for(const [p,label] of [[-1,'−1'],[0,'0'],[1,'+1']])g.append(node('text',{x:119,y:y-AMP*p+8,class:'vk-tick','text-anchor':'end'},label));
    const curve=node('path',{id:'vk-trace-'+i,class:'vk-trace',stroke:color,d:pathFor(i,springState)});g.append(curve);graphs.push(curve);
    const ghost=node('text',{x:465,y:y-12,class:'vk-ghost','text-anchor':'middle'},['','待求：位移图的斜率','待求：速度图的斜率'][i]);g.append(ghost);ghosts.push(ghost);
    if(i<2){
      const tangent=node('line',{id:'vk-tangent-'+i,class:'vk-tangent',stroke:colors[i+1],'clip-path':`url(#vk-${variables[i]}-clip)`});g.append(tangent);tangents.push(tangent);
    }
    if(i<2)g.append(node('line',{x1:30,x2:824,y1:y+92,y2:y+92,stroke:'#778788','stroke-opacity':'.5'}));
    rows.append(g);
    const marker=node('circle',{id:'vk-dot-'+i,r:7,fill:color,stroke:'#202b31','stroke-width':2.5});dots.append(marker);markers.push(marker);
  }
  for(const [time,label] of [[.375,'A'],[.625,'B']]){
    const x=X+W*time;const state=vibrationState(time,springState);
    pairs.append(node('line',{x1:x,x2:x,y1:25,y2:550,stroke:'#f0d7af','stroke-width':1.8,'stroke-dasharray':'7 7',opacity:.7}));
    for(let i=0;i<3;i++){
      const [,y]=pt(time,state[variables[i]],i);pairs.append(node('circle',{cx:x,cy:y,r:10,stroke:colors[i],'stroke-width':2.5,fill:'#202b31'}));
    }
    const [,y]=pt(time,state.v,1);pairs.append(node('text',{x:x+15,y:y-13,fill:'#f1dfba','font-size':32},label));
  }
  function draw(value){
    u=Math.min(1,Math.max(0,value));const s=vibrationState(u,springState);
    slide.dataset.u=u.toFixed(6);for(const key of variables)slide.dataset[key]=s[key].toFixed(6);
    const x=X+W*u;get('cursor').setAttribute('x1',x);get('cursor').setAttribute('x2',x);
    for(let i=0;i<3;i++){
      const visible=step>=i,marker=markers[i],y=centers[i]-AMP*s[variables[i]];
      graphs[i].setAttribute('visibility',visible?'visible':'hidden');ghosts[i].setAttribute('visibility',visible?'hidden':'visible');
      marker.setAttribute('visibility',visible?'visible':'hidden');marker.setAttribute('cx',x);marker.setAttribute('cy',y);
      get(variables[i]).hidden=!visible;get(variables[i]).textContent=units[i]+' = '+sign(s[variables[i]]);
      if(i<2){
        // y = c - AMP*f(u), x = X+W*u.  dy/dx = -AMP/W * 2π * next.
        const slope=-AMP/W*2*Math.PI*s[variables[i+1]],dx=64;
        const line=tangents[i];line.setAttribute('visibility',visible?'visible':'hidden');
        line.setAttribute('x1',x-dx);line.setAttribute('x2',x+dx);line.setAttribute('y1',y-slope*dx);line.setAttribute('y2',y+slope*dx);
      }
    }
    scrub.value=Math.round(u*1000);get('time').textContent='t/T = '+u.toFixed(3);
    for(const [id,t] of [['A',.375],['B',.625]])get(id).setAttribute('aria-pressed',String(Math.abs(u-t)<1e-7));
    play.textContent=frame?'暂停':u===1?'重播':u===0?'播放一周':'继续播放';
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(t){stop();draw(t)}
  play.addEventListener('click',()=>{if(frame){seek(u);play.blur();return;}const startU=u===1?0:u,start=performance.now();function tick(now){const t=Math.min(1,startU+(now-start)/8000);frame=t<1?requestAnimationFrame(tick):0;draw(t)}frame=requestAnimationFrame(tick);draw(startU);play.blur()});
  scrub.addEventListener('input',()=>seek(Number(scrub.value)/1000));
  get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
  for(const [id,t] of [['A',.375],['B',.625]])get(id).addEventListener('click',()=>{seek(t);get(id).blur()});
  get('check').addEventListener('click',()=>{const answer=get('answers'),show=answer.hidden;answer.hidden=!show;get('check').setAttribute('aria-expanded',String(show));get('check').textContent=show?'收起判断':'揭晓判断';get('check').blur()});
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return}
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
    pairs.setAttribute('visibility',step===3?'visible':'hidden');get('pair-controls').hidden=step!==3;play.hidden=step===3;get('reset').hidden=step===3;
    get('answers').hidden=true;get('check').textContent='揭晓判断';get('check').setAttribute('aria-expanded','false');
    seek([.125,.25,.375,.375][step]);
  }
  update();for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
