const ink='#112e48',paper='#f5f0de',white='#fffbeb',orange='#ff8049',mint='#62f4d1',gold='#ffdb65';
const rad=Math.PI/180,angles=[90,35,145];
const text=(x,y,s,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${s}</text>`;
const line=(x,y,u,v,c,w=2,d='')=>`<path d="M${x} ${y}L${u} ${v}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const circle=(r,c,b='none',w=0)=>`<circle r="${r}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function vector(x,y,angle,length,c,id,w=10){
  if(length<.001)return '';
  const head=Math.min(23,length*.43),height=Math.min(14,length*.36);
  const shaft=Math.min(w/2,height/2);
  return `<path data-bg15="${id}" transform="translate(${x} ${y}) rotate(${angle-90})" d="M0 ${-shaft}H${length-head}V${-height}L${length} 0l-${head} ${height}V${shaft}H0Z" fill="${c}" stroke="${ink}" stroke-width="3" paint-order="stroke"/>`;
}
function face(){
  return circle(194,'none',ink,2)+circle(186,ink)+circle(154,'none','#487084',1.5)+
    repeat(72,i=>`<g transform="rotate(${i*5})">${line(0,-180,0,i%3?-173:-162,i%3?'#7395a0':paper,i%3?2:3)}</g>`)+
    line(-153,0,153,0,'#77929c',1.5,'6 7')+line(0,-153,0,153,'#77929c',1.5,'6 7');
}
function pointers(degrees,step){
  const a=degrees*rad,x=104*Math.sin(a),y=-104*Math.cos(a);
  let s=degrees?`<path d="M0 -189A189 189 0 0 1 ${189*Math.sin(a)} ${-189*Math.cos(a)}" fill="none" stroke="#ce471b" stroke-width="7"/>`:'';

  if(degrees===90)s+='<path d="M0 -27H27V0" stroke="#ffd677" stroke-width="3" fill="none"/>';
  else if(degrees>0)s+=`<path d="M0 0V-50A50 50 0 0 1 ${50*Math.sin(a)} ${-50*Math.cos(a)}Z" fill="#df8c43" fill-opacity=".34" stroke="#f6bc65" stroke-width="2"/>`;
  // Translate the projections clear of the original vectors.
  if(step===1||step===4){
    s+=line(-61,y,x,y,mint,2,'5 5');
    s+=vector(-61,0,y<0?0:180,Math.abs(y),mint,'tangent');
  }
  if((step===2||step===4)&&x>0.001){
    const h=degrees>90?-65:65;
    s+=line(x,h,x,y,gold,2,'5 5');
    s+=vector(0,h,90,x,gold,'normal');
  }
  return s+vector(0,0,0,144,white,'v',degrees===0?21:14)+vector(0,0,degrees,104,orange,'a',9)+circle(9,paper,ink,3);
}
export function bindBearing(deck){
  const el=document.querySelector('#mk-1-4-15'),get=s=>el.querySelector(s),plate=get('.bg15-plate'),slider=get('#bg15-angle');
  const play=get('#bg15-sweep');
  let step=0,frame=0;
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent='演示';
  }
  function sweep(){
    const start=performance.now(),initial=Number(slider.value)===180?0:Number(slider.value);
    play.textContent='暂停';
    function tick(now){
      slider.value=Math.min(180,initial+Math.max(0,now-start)/60);
      adjust();
      if(Number(slider.value)<180)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  const dial=face();
  function adjust(){
    const a=Number(slider.value);
    get('.bg15-live').innerHTML=pointers(a,4);
    get('#bg15-result').textContent=a+'°　'+(a===90?'速率变化率为零':a<90?'速率增大':'速率减小')+'　·　'+(a===0||a===180?'此刻不转向':'向右偏转');
    el.querySelectorAll('[data-angle15]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.angle15)===a));
  }
  slider.oninput=()=>{stop();adjust()};
  slider.onpointerup=()=>slider.blur();
  el.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    b.blur();
    if(b===play){if(frame)stop();else sweep();return}
    stop();
    const {pick15,turn15,angle15}=b.dataset;
    b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    if(pick15)get('#bg15-hint').textContent={a:'两箭头垂直，速率变化率为零。',b:'对，加速度沿速度方向的投影为正。',c:'夹角是钝角，速率正在减小。'}[pick15];
    if(turn15)render(true);
    if(turn15)get('#bg15-turn').textContent=turn15==='all'?'对，黄色箭头都指向右方。':'再看 (a)，整个加速度都垂直于速度。';
    if(angle15){slider.value=angle15;adjust()}
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.bg15-story>div').forEach((x,i)=>x.hidden=i!==step);
    el.querySelectorAll('button').forEach(b=>b.removeAttribute('aria-pressed'));
    get('#bg15-hint').textContent=get('#bg15-turn').textContent='';
    render(false);
  }
  function render(revealed){
    const legend='<rect x="951" y="77" width="582" height="85" rx="4" fill="#112e48"/>'+
      vector(981,120,90,65,white,'key-v')+text(1121,134,'速度',white)+
      vector(1228,120,90,65,orange,'key-a')+text(1402,134,'加速度',orange);
    if(step===4){
      plate.innerHTML=legend+'<g transform="translate(1205 480) scale(1.43)">'+dial+'<g class="bg15-live"></g></g>'+
        text(1055,828,'青色　切向','#00645b')+text(1360,828,'黄色　法向','#885004');
      slider.value=60;adjust();return;
    }
    const captions=[['直角','锐角','钝角'],['切向为零','切向向上','切向向下'],['法向向右','法向向右','法向向右'],['速率变化率为零','速率增大','速率减小']];
    plate.innerHTML=legend+angles.map((a,i)=>{
      const x=293+507*i;
      return `<g transform="translate(${x} 397)">${dial}${pointers(a,step===2&&!revealed?0:step)}</g>`+
        text(x,644,'('+'abc'[i]+')　'+captions[step===2&&!revealed?0:step][i],step===3?'#9a3318':ink);
    }).join('');
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
