import {prepareArt} from '../../../shared/components/prepare-art.js';
import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import {bindOrbit} from './orbit.js';
import {bindWedge} from './wedge.js';
import {bindCanopy} from './canopy.js';
import {bindSonic} from './sonic.js';
import {bindBearing} from './bearing.js';
import {bindDrift} from './drift.js';
import {bindFerry} from './ferry.js';
import {bindWind} from './wind.js';
import {bindShelter} from './shelter.js';
import {bindStrobe} from './strobe.js';
import {bindRain} from './drizzle.js';
import {bindMap} from './railmap.js';
import {createSlides} from '../../../shared/components/slides.js';

const ink='#122936',ivory='#fff2ca',red='#bb412c',scale=116;
function brush(c){
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
  function path(points,color,w=0){
    c.beginPath();for(const pt of points)c.lineTo(...pt);
    if(w){c.lineWidth=w;c.strokeStyle=color;c.stroke()}else{c.closePath();c.fillStyle=color;c.fill()}
  }
  return {rect,dot,path};
}

// Paint the scenery once. The nearer layers travel farther in the moving view.
function landscape(density){
  let seed=79;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function layer(rate,paint){
    const sheet=document.createElement('canvas');sheet.width=2100*density;sheet.height=440*density;
    const c=sheet.getContext('2d');c.scale(density,density);paint(c,brush(c));
    return (ctx,offset)=>ctx.drawImage(sheet,rate*offset*density,0,1600*density,440*density,0,0,1600,440);
  }
  return [
    layer(0,(c,{rect,dot,path})=>{
      const sky=c.createLinearGradient(0,0,0,355);
      ['#76a9b3','#ffd89a','#f58456'].forEach((color,i)=>sky.addColorStop(i/2,color));
      rect(0,0,2100,440,sky);dot(359,117,84,'#fff1b8');
      for(let i=0;i<43;i++){
        const x=rand()*2040,y=rand()*160,w=25+rand()*230;
        path([[x,y],[x+w*.45,y-1-rand()*6],[x+w,y],[x+15,y+2]],'#fff3ce59');
      }
      for(let i=0;i<43000;i++){
        const x=rand()*1700,y=rand()*290,color=rand()<.5?'#fff4c724':'#71312a14';
        if(density===1.5 || i%3===0)rect(x,y,1.4,1.4,color);
      }
    }),
    layer(.06,(c,{path})=>{
      const mountains=[[0,132,272],[193,80,285],[516,157,234],[780,195,283],[1050,146,278],[1516,67,310],[1310,22,355],[1750,97,265]];
      for(const [x,y,w] of mountains){
        const p=[[x-w,338],[x-w*.57,y+115],[x-w*.39,y+98],[x-w*.22,y+43],[x-w*.14,y+46],[x,y],[x+w*.18,y+38],[x+w*.27,y+78],[x+w*.48,y+95],[x+w,338]];
        path(p,'#be7965');
        path([p[5],[x-9,y+68],[x-w*.17,y+131],[x+35,y+121],[x+90,338],...p.slice(6).reverse()],'#645c6b');
        path([...p.slice(2,6) , [x-4,y+33],[x-w*.16,y+75],[x-w*.19,y+58]],'#ffe7bd');
        path([p[5],p[6],p[7],[x+w*.13,y+48],[x+w*.13,y+68]],'#e3b79b');
        for(let j=0;j<12;j++){
          const a=x+rand()*w*.29,b=y+(a-x)/w*244+rand()*55;
          path([[a,b],[a+rand()*36,b+40],[a+rand()*130,b+112]],'#ecb18535');
        }
      }
    }),
    ...['#64546a','#324759','#183643'].map((color,i)=>layer([.14,.29,.53][i],(c,{path})=>{
      const ridge=x=>179+i*55+52*Math.sin(x/245+i*.81-1.1)+14*Math.sin(x/77+.4*i);
      const points=[];
      for(let x=0;x<=2110;x+=5){
        const y=ridge(x)+rand()*6;points.push([x,y]);
        if(i){
          const h=(5+rand()*12)*i;
          for(let j=0;j<3;j++)path([[x,y-h+j*h*.24],[x-h*.18,y-h*.44+j*h*.24],[x+h*.18,y-h*.44+j*h*.24]],color);
        }
      }
      path([...points,[2100,440],[0,440]],color);
    })),
    layer(1,(c,{rect,path})=>{
      rect(0,372,2100,5,ivory);rect(0,377,2100,12,ink);
      for(let x=0;x<2100;x+=28)rect(x,380,18,4,'#976044');
      for(let x=0;x<2140;x+=120){
        path([[x,389],[x+60,437],[x+120,389]],ink,9);rect(x-4,388,8,54,ink);
      }
      rect(0,434,2100,6,ink);
      for(const x of [104,1530,1994]){
        rect(x,153,8,220,ink);rect(x-12,148,32,12,ink);
        rect(x-7,161,22,26,ivory);rect(x-12,187,32,6,ink);
        path([[x-18,148],[x+4,127],[x+26,148]],ink);
      }
    })
  ];
}
function render(c,layers,step,time,train){
  const {rect,dot,path}=brush(c);
  const shift=4*time*scale,offset=train?shift:0;
  for(const paint of layers)paint(c,offset);
  const x=580+shift-offset,y=265-5*time*(1-time)*scale;
  c.save();c.translate(x,0);
  // An open test wagon between two passenger coaches.
  for(let i=-3;i<=2;i++){
    const left=i*510-255;
    if(x+left>1610 || x+left+526<0)continue;
    rect(left-6,338,526,10,ink);
    for(const a of [56,99,411,454]){
      dot(left+a,352,20,ink);dot(left+a,352,13,'#516168');dot(left+a,352,6,'#ebb779');
    }
    rect(left+5,313,500,31,ink);rect(left+6,314,498,22,red);
    rect(left+6,315,498,4,'#ffbd68');
    if(!i){
      for(let j=-224;j<=224;j+=32)rect(j,320,3,15,'#732c26');
      continue;
    }
    rect(left+6,216,498,100,red);
    rect(left+6,220,498,64,'#ffd590');
    rect(left+6,295,498,4,'#ffc576');
    path([[left,216],[left+12,201],[left+492,201],[left+510,216]],ink);
    for(let j=0;j<9;j++){
      const u=left+j*54+17;
      rect(u,228,42,48,ink);rect(u+3,231,36,40,'#35505a');
      path([[u+3,231],[u+26,231],[u+6,270],[u+3,270]],'#849395');
      rect(u+20,228,3,48,ink);
    }
    rect(left+221,282,65,31,red);rect(left+220,282,3,33,ink);rect(left+286,282,3,33,ink);
  }
  rect(-45,304,90,10,ink);rect(-23,276,46,28,ink);rect(-15,276,30,28,'#e9ac52');
  rect(-30,274,60,8,ink);rect(-22,284,44,5,red);
  c.restore();
  if(step){
    const at=t=>[580+(train?0:4*t*scale),265-5*t*(1-t)*scale];
    const curve=Array.from({length:101},(_,i)=>at(i/100));
    path(curve,ink,7);path(curve,ivory,3);
    for(let i=0;i<=10;i++){const [a,b]=at(i/10);dot(a,b,7,ink);dot(a,b,4,ivory)}
    dot(580,265,12,ink);dot(580,265,8,ivory);
  }
  if(step===0){
    // Mark the direction of travel without revealing the ball's trajectory.
    rect(600,139,280,55,ink);
    c.fillStyle=ivory;c.font='bold 27px sans-serif';c.fillText('列车匀速',620,176);
    path([[752,166],[846,166]],ivory,5);
    path([[861,166],[837,154],[837,178]],ivory);
  }
  if(step>=3){
    const arrow=(dx,dy,color)=>{
      const ux=Math.sign(dx),uy=Math.sign(dy);
      // Start just outside the ball; use the same length scale on both axes.
      const length=Math.hypot(dx,dy),head=Math.min(23,length*.7);
      const sx=x+ux*17,sy=y+uy*17,tx=sx+dx,ty=sy+dy;
      const bx=tx-ux*head,by=ty-uy*head;
      c.lineJoin='round';c.lineCap='round';
      path([[sx,sy],[bx,by]],ink,12);path([[sx,sy],[bx,by]],color,6);
      const tri=[[tx,ty],[bx-uy*head*.55,by+ux*head*.55],[bx+uy*head*.55,by-ux*head*.55],[tx,ty]];
      path(tri,ink,6);path(tri,color);
      c.lineCap='butt';c.lineJoin='miter';
    };
    if(!train)arrow(92,0,'#ffcc5e');
    if(step===4&&Math.abs(5-10*time)>.01)arrow(0,-(5-10*time)*23,'#76ffe2');
  }
  dot(x,y,17,ink);dot(x,y,13,'#ff5833');dot(x-4,y-5,5,'#fff0bc');
}
function bind(deck){
  const el=document.querySelector('#mk-1-6-01'),get=s=>el.querySelector(s);
  const c=get('canvas').getContext('2d'),density=scaleCanvas(c,1.5);
  const layers=landscape(density);
  const times=[0,100,100,50,25],presets=[];
  // Compose the four fixed train/ground views once. Moving frames and
  // user-selected times still use the live trajectory and parallax layers.
  prepareArt(function*(){
    const {width,height}=c.canvas;
    if(width*height*4*4>20*1024*1024)return;
    for(let i=1;i<times.length;i++){
      const image=document.createElement('canvas');
      image.width=width;image.height=height;
      const ctx=image.getContext('2d');ctx.scale(density,density);
      render(ctx,layers,i,times[i]/100,i===1||i===3);
      presets[i]=image;
      yield;
    }
  });
  const slider=get('input'),play=get('.sm-play'),note=get('.sm-note');
  const frames=[...el.querySelectorAll('.sm-frames button')],votes=[...el.querySelectorAll('.sm-vote button')];
  let step=0,train=false,frame=0,start=0;
  function draw(){
    const t=Number(slider.value)/100;
    if(!frame && presets[step] && t===times[step]/100 && train===(step===1||step===3)){
      c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(presets[step],0,0);c.restore();
    }else render(c,layers,step,t,train);
    frames.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===(train?0:1))));
    get('output').textContent=t.toFixed(2)+' s';
    get('.sm-speed span').textContent='水平　'+(train?0:4)+' m/s';
    get('.sm-speed span+span').textContent='竖直　'+(5-10*t).toFixed(1)+' m/s';
    get('.sm-answer').textContent=train?'相对车厢，球在这一瞬间静止。':'相对站台，球仍以 4 m/s 向右运动。';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=Number(slider.value)%100?'继续':'回放'}
  function tick(now){
    const old=slider.value;
    slider.value=Math.min(100,Math.round((now-start)/40));
    if(slider.value!==old)draw();
    if(slider.value==='100')stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(slider.value==='100')slider.value=0;
    start=performance.now()-Number(slider.value)*40;
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();draw()};
  frames.forEach((b,i)=>b.onclick=()=>{train=i===0;draw()});
  votes.forEach((b,i)=>b.onclick=()=>{
    votes.forEach(v=>v.setAttribute('aria-pressed',String(v===b)));
    note.textContent=['球离开筒口后，会失去向前的速度吗？','如果落回筒口，球和车的水平速度有什么关系？','发射筒给了球额外向前的速度吗？'][i];
  });
  el.addEventListener('click',e=>{if(e.detail)e.target.closest('button,input')?.blur()});
  function update(){
    stop();if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.sm-story>div').forEach((n,i)=>n.hidden=i!==step);
    get('.sm-frames').hidden=step===0;
    frames.forEach((b,i)=>b.disabled=step<3);
    get('.sm-vote').hidden=note.hidden=step!==0;
    get('.sm-lab').hidden=step===0;
    get('.sm-row').classList.toggle('fixed',step===3);
    play.hidden=slider.hidden=step===3;
    votes.forEach(b=>b.removeAttribute('aria-pressed'));
    note.textContent='选一个落点，再看两次回放。';
    train=step===1||step===3;slider.value=times[step];
    play.textContent=step===4?'播放':'回放';draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
createSlides().then(deck=>{bind(deck);bindMap(deck);bindRain(deck);bindStrobe(deck);bindShelter(deck);bindWind(deck);bindFerry(deck);bindDrift(deck);bindBearing(deck);bindSonic(deck);bindCanopy(deck);bindWedge(deck);bindOrbit(deck)}).catch(e=>{
  const node=document.querySelector('#failure');node.hidden=false;node.textContent=e.message;console.error(e);
});
