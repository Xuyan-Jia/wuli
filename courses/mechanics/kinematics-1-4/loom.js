const ink='#242838',paper='#fff4da',blue='#153fba',red='#c1321b',green='#00644e',purple='#752594';
const O=[1195,323],B=[1000,708],scale=50;
const plus=([x,y],[a,b])=>[x+a,y+b];
const line=(p,q,c,w=3,d='')=>`<path d="M${p}L${q}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" fill="none"/>`;
const text=([x,y],s,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
const circle=([x,y],r,c,w=0,rim=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${rim}" stroke-width="${w}"/>`;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const radial=(r,a)=>[r*Math.sin(a),r*Math.cos(a)];
function arrow(p,u,c,key){
  const length=Math.hypot(...u);
  if(!length)return '';
  const h=Math.min(23,length*.45);
  return `<path data-lm-vector="${key}" transform="translate(${p}) rotate(${Math.atan2(u[1],u[0])*180/Math.PI})" fill="${c}" stroke="${paper}" stroke-width="4" paint-order="stroke" d="M0 -5H${length-h}V-14L${length} 0l-${h} 14V5H0Z"/>`;
}
function print(){
  return `<defs><pattern id="lm-weave" width="12" height="12" patternUnits="userSpaceOnUse">
    <path d="M0 2H12M2 0V12" stroke="#9f633e" stroke-width="1.6" opacity=".38"/></pattern></defs>
    <circle cx="1195" cy="323" r="276" fill="#f5bc41"/>
    <path d="M1195 47a276 276 0 0 0 0 552Z" fill="url(#lm-weave)"/>
    <path d="M930 110H1500M915 540H1497" stroke="#242838" stroke-width="3"/>
    <path d="M900 110h77v38h-77ZM1438 502h77v38h-77Z" fill="#c1321b"/>
    <path d="M912 617h574v158H912z" fill="#f5bc41"/>
    <path d="M912 617h85v158h-85zM1401 617h85v158h-85z" fill="url(#lm-weave)"/>
    ${repeat(80,i=>line(plus(O,radial(251,i*Math.PI/40)),plus(O,radial(i%5?260:272,i*Math.PI/40)),ink,2))}
    <g class="lm-live"></g>`;
}
export function bindLoom(deck){
  const el=document.querySelector('#mk-1-4-11'),get=s=>el.querySelector(s),slider=get('#lm-time'),play=get('#lm-play');
  get('.lm-scene').innerHTML=print();
  let t=0,R=3,step=0,frame=0;
  function draw(){
    const s=1.5*t*t,v=3*t,r=scale*R,a=s/R;
    const pos=plus(O,radial(r,a)),flat=plus(B,[s*scale,0]);
    const tangent=l=>[l*Math.cos(a),-l*Math.sin(a)];
    let g=circle(O,r,paper,5)+line(B,[1300,B[1]],ink,5)+circle(O,6,ink);
    g+=line(O,pos,'#746549',3,'8 7')+text(plus(O,[-25,-11]),'O');
    if(s>0)g+=`<path d="M1195 ${323+r}A${r} ${r} 0 0 0 ${pos}" fill="none" stroke="${red}" stroke-width="13"/>`+line(B,flat,red,13);
    g+=repeat(7,i=>line(plus(O,radial(r-12,i/R)),plus(O,radial(r+12,i/R)),ink,3)+
      line([1000+scale*i,695],[1000+scale*i,721],ink,3));
    if(step<=2){
      g+=arrow(pos,tangent(19*v),blue,'round-speed')+arrow(flat,[19*v,0],blue,'line-speed');
      g+=text([1195,150],'圆轨道')+text([1195,666],'直轨道');
      g+=text([1195,829],step===2?'红色　路程　　 蓝色　速度':'第 1 秒末　·　每格 1 m');
    }else if(step===3){
      const at=tangent(97),an=radial(-97,a);
      g+=line(plus(pos,at),plus(plus(pos,at),an),green,3,'7 6')+line(plus(pos,an),plus(plus(pos,at),an),purple,3,'7 6');
      g+=arrow(pos,at,green,'tangent')+arrow(pos,an,purple,'normal')+arrow(pos,plus(at,an),ink,'result')+arrow(flat,[97,0],green,'line-tangent');
      g+=text([1195,150],'加速度分解')+text([1195,666],'只有切向分量',green);
      g+=text([990,830],'切向',green)+text([1180,830],'法向',purple)+text([1394,830],'合加速度');
    }else{
      const n=v*v/R;
      g+=arrow(pos,radial(-4.8*n,a),purple,'normal');
      g+=text([1195,R===4?191:150],'R = '+R+' m')+text([1195,666],'法向分量为零');
      g+=text([1195,830],'紫色箭头　法向加速度',purple);
      get('#lm-normal').textContent='圆周上　aₙ = 36 / '+R+' = '+n+' m/s²';
    }
    get('.lm-live').innerHTML=g+circle(pos,13,ink,4,paper)+circle(flat,13,ink,4,paper);
    get('#lm-read').textContent=t.toFixed(2)+' s　　路程 '+s.toFixed(2)+' m　　速率 '+v.toFixed(2)+' m/s';
    el.querySelectorAll('[data-sec]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.sec)===t));
    el.querySelectorAll('[data-radius]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.radius)===R));
    slider.value=t;
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent=t===2?'重播':'播放';
  }
  function start(){
    const initial=t===2?0:t,begin=performance.now();
    play.textContent='暂停';
    function tick(now){
      t=Math.min(2,Math.round(100*initial+Math.max(0,now-begin)/40)/100);
      draw();
      if(t<2)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  slider.oninput=()=>{t=Number(slider.value);stop();draw()};
  slider.onpointerup=()=>slider.blur();
  el.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    b.blur();
    if(b===play){if(frame)stop();else start();return}
    const {vote,sec,radius}=b.dataset;
    if(vote){
      el.querySelectorAll('[data-vote]').forEach(x=>x.setAttribute('aria-pressed',x===b));
      get('#lm-hint').textContent={tie:'对。两者的速率始终相等。',arc:'转弯会让速率增加得更快吗？',line:'比较路程时，圆弧能用弦代替吗？'}[vote];
    }
    if(sec)t=Number(sec);
    if(radius)R=Number(radius);
    stop();draw();
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.lm-story>div').forEach((x,i)=>x.hidden=i!==step);
    get('#lm-hint').textContent='';
    el.querySelectorAll('[data-vote]').forEach(x=>x.setAttribute('aria-pressed','false'));
    R=3;t=[1,1,0,1,2][step];stop();draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
