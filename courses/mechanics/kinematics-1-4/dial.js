const paper='#fff4da',aqua='#75eddd',gold='#ffcf64',red='#ffa187',ink='#171831';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const add=([x,y],dx,dy)=>[x+dx,y+dy];
const label=([x,y],s,c=paper)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
const line=(p,q,c,w=3,dash='')=>`<path d="M${p}L${q}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" fill="none"/>`;
const dot=([x,y],r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${ink}" stroke-width="3" fill="${c}"/>`;
const point=([x,y],r,a)=>[x+r*Math.cos(a),y-r*Math.sin(a)];
function arc(o,r,a,b,c,w){
  if(b<=a)return '';
  return `<path d="M${point(o,r,a)}A${r} ${r} 0 ${b-a>Math.PI?1:0} 0 ${point(o,r,b)}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
}
function arrow([x,y],dx,dy,c,w=9){
  const l=Math.hypot(dx,dy),h=Math.min(l*.45,25);
  if(l<1)return '';
  return `<path transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})" d="M0 ${-w/2}H${l-h}V${-h/2}L${l} 0 ${l-h} ${h/2}V${w/2}H0Z" stroke="${ink}" stroke-width="2" fill="${c}"/>`;
}
function dialFace(o,r){
  const [x,y]=o;
  return `<defs>
    <radialGradient id="dl-night"><stop stop-color="#42406a"/><stop offset="1" stop-color="${ink}"/></radialGradient>
    <radialGradient id="dl-light"><stop stop-color="#fffdd2"/><stop offset=".3" stop-color="#ffa956"/><stop offset="1" stop-color="#ff954a" stop-opacity="0"/></radialGradient>
    <linearGradient id="dl-falloff" x2="0" y2="1"><stop stop-color="#171831" stop-opacity="0"/><stop offset="1" stop-color="#171831"/></linearGradient>
    <clipPath id="dl-frame"><path d="M870 0H1600V${r>200?900:470}H870Z"/></clipPath>
  </defs><g clip-path="url(#dl-frame)">
  <circle cx="${x}" cy="${y}" r="${r+210}" fill="url(#dl-night)"/>
  ${repeat(120,i=>dot([875+i*97%730,i*133%882],1+i%3*.46,paper).replace('stroke-width="3"','stroke-width="0"'))}
  <g opacity=".48">${repeat(28,i=>arc(o,r+52+6*i,i*2.47,i*2.47+.4+(i%8)*.18,['#c6b8f5','#f69c6d','#5ad6ca'][i%3],1+i%2))}</g>
  ${dot(o,r-5,'#222248')}
  ${arc(o,r-22,2.03,5.68,'#414486',26)}
  ${arc(o,r-45,2.03,4.17,'#c55151',19)}
  ${arc(o,r-45,4.17,5.68,'#f29d55',19)}
  ${arc(o,r-71,2.03,3.09,'#238c92',33)}
  ${arc(o,r-71,3.09,4.58,'#674989',33)}
  ${arc(o,r-90,3.05,5.68,'#e27762',4)}
  ${repeat(60,i=>line(point(o,r+13,i*Math.PI/30),point(o,r+(i%5?20:29),i*Math.PI/30),'#9c9cc2',i%5?2:4))}
  <circle cx="${x}" cy="${y}" r="${r}" stroke="#d4cfe6" stroke-width="4" fill="none"/>
  ${r<200?'<rect x="870" width="730" y="400" height="70" fill="url(#dl-falloff)"/>':''}
  </g>`;
}
function graph(t,step,span){
  const xy=(s,v)=>[984+222*s,751-34*v];
  const area=(start,end,c)=>end>start?`<polygon fill="${c}" opacity=".72" points="${[xy(start,0),xy(start,3*start),xy(end,3*end),xy(end,0)].join(' ')}"/>`:'';
  const p=xy(t,3*t);
  return line(xy(0,3),xy(1,3),'#a6a3bf',2,'7 6')+line(xy(0,6),xy(2,6),'#a6a3bf',2,'7 6')+
    area(0,Math.min(1,t),step===3&&span==='second'?'#45506c':aqua)+area(1,t,gold)+
    line(xy(1,0),xy(1,3),paper,3,'7 6')+line(xy(2,0),xy(2,6),paper,3,'7 6')+
    arrow(xy(0,0),545,0,paper,5)+arrow(xy(0,0),0,-270,paper,5)+
    line(xy(0,0),xy(2,6),paper,5)+dot(p,11,t>1?gold:aqua)+
    label([1082,505],'v (m/s)')+label([1511,805],'t (s)')+
    label([950,797],'0')+label([949,662],'3')+label([949,560],'6')+
    label([1206,799],'1')+label([1428,799],'2');
}
function diagram(o,r,t,step,span){
  const a=.5*t*t,p=point(o,r,a),start=point(o,r,0);
  let s=dot(o,7,paper)+label(add(o,-29,40),'O')+label(add(start,45,34),'O′');
  if(step===0){
    s+=line(o,start,paper,4,'9 7')+label(add(o,124,-19),'R = 3 m')+
      arc(o,r,0,.84,gold,8)+arrow(point(o,r,.80),-36,-29,gold,9)+
      label([1200,766],'起点速率　0 m/s');
  }else{
    s+=line(o,p,'#e6dbef',3,'8 7')+dot(start,7,paper);
    if(step!==2)s+=arc(o,r,0,Math.min(a,.5),step===3&&span==='second'?'#737692':aqua,13)+arc(o,r,.5,a,gold,13);
    if(step===1){
      s+=arrow(p,-135*t*Math.sin(a),-135*t*Math.cos(a),aqua);
      if(t>.3)s+=label(add(p,42-135*t*Math.sin(a),12-135*t*Math.cos(a)),'v',aqua);
    }
    if(step===2){
      const len=184;
      const n=[-len*Math.cos(a),len*Math.sin(a)],b=[-len*Math.sin(a),-len*Math.cos(a)];
      const total=add(n,...b);
      const tip=add(p,...total);
      s+=line(add(p,...n),tip,paper,3,'8 6')+line(add(p,...b),tip,paper,3,'8 6')+
        arrow(p,...n,aqua)+arrow(p,...b,red)+arrow(p,...total,gold,12)+
        label(add(p,n[0]+28,n[1]+44),'aₙ',aqua)+label(add(p,b[0]+40,b[1]-5),'a<tspan dy="9" font-size="30">τ</tspan>',red)+
        label(add(tip,-29,-14),'a',gold)+label([1200,766],'t = 1 s　　|a| ≈ 4.24 m/s²');
    }else{
      s+=graph(t,step,span)+label(add(o,10,91),'t = '+t.toFixed(2)+' s');
    }
  }
  return s+dot(p,30,'url(#dl-light)').replace('stroke-width="3"','stroke-width="0"')+dot(p,12,paper);
}
export function bindDial(deck){
  const el=document.getElementById('mk-1-4-06');
  const get=q=>el.querySelector(q);
  const slider=get('#dl-time'),first=get('#dl-first'),play=get('#dl-play');
  let step,o,r,t,span,frame;
  function draw(){
    get('#dl-plot').innerHTML=diagram(o,r,t,step,span);
    slider.value=t;
    get('#dl-distance').textContent='第 2 秒内已走　'+Math.max(0,1.5*(t*t-1)).toFixed(2)+' m';
  }
  function select(key,value){
    el.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===value)));
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    first.textContent=t<1?'继续':'演示第 1 秒';
    play.textContent=t===2?'重播':'播放';
  }
  function toggle(btn,end){
    if(frame){stop();return}
    if(t>=end)t=0;
    const start=performance.now()-t*4000;
    btn.textContent='暂停';
    function tick(now){
      t=Math.min(end,Math.max(0,Math.round((now-start)/40)/100));
      draw();
      if(t<end)frame=requestAnimationFrame(tick);
      else stop();
    }
    draw();frame=requestAnimationFrame(tick);
  }
  slider.oninput=()=>{t=Number(slider.value);stop();draw()};
  slider.onpointerup=()=>slider.blur();
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    b.blur();
    const data=b.dataset;
    if(data.constant){
      select('constant',data.constant);
      get('#dl-hint').textContent=data.constant==='no'?'对。速率增大，法向分量也增大。':'再想一想，法向分量也恒定吗？';
    }
    if(data.span){
      span=data.span;select('span',span);
      get('#dl-note').textContent=span==='all'?'这两块面积合起来是前 2 秒的路程。':'对。金色梯形对应上方的金色圆弧。';
      draw();
    }
    if(data.moment){t=Number(data.moment);stop();draw()}
    if(b===first||b===play)toggle(b,b===first?1:2);
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;
    el.dataset.step=step;
    el.querySelectorAll('.dl-story>div').forEach((x,i)=>x.hidden=i!==step);
    const large=step===0||step===2;
    o=large?[1190,394]:[1210,246];r=large?264:176;
    t=step===0?0:step<3?1:2;span='all';
    select('span',null);select('constant',null);
    get('#dl-hint').textContent='';get('#dl-note').textContent='';
    get('.dl-map').innerHTML=dialFace(o,r)+'<g id="dl-plot"></g>';
    stop();draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
