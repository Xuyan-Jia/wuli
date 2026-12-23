const ink='#092d34',cream='#fff6df',mint='#85eed7',gold='#ffd185',coral='#ff876d';
const origin=[1205,403],scale=21,b=.2,rotation=1.2-Math.log(13)/b;
const add=([x,y],[u,v])=>[x+u,y+v];
const radial=(r,a)=>[r*Math.cos(a),-r*Math.sin(a)];
const dot=([x,y],r,c,stroke=ink,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
const label=(y,s,c=cream)=>`<text x="1205" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
// For r = r0 exp(bθ), ρ = r sqrt(1+b²) = ρ0 + bs. Here ρ0 = 1 m.
function at(rho){
  const theta=rotation+Math.log(rho)/b,tangent=theta+Math.atan2(1,b);
  const p=add(origin,radial(scale*rho/Math.hypot(1,b),theta));
  const normal=tangent+Math.PI/2;
  return {p,tangent,normal,center:add(p,radial(scale*rho,normal))};
}
function arrow(p,a,l,c,id){
  const h=Math.min(l*.5,23),w=Math.min(14,l*.34);
  return `<path data-sh14="${id}" transform="translate(${p}) rotate(${-a*180/Math.PI})" d="M0 -5H${l-h}V${-w}L${l} 0l-${h} ${w}V5H0Z" fill="${c}" stroke="${ink}" stroke-width="4" paint-order="stroke"/>`;
}
function engraving(){
  const d='M'+repeat(721,i=>at(Math.pow(13,i/720)).p.join(',')+' ');
  const ribs=repeat(105,i=>{
    const rho=Math.pow(13,i/104),a=at(rho),z=at(rho*Math.exp(-2*Math.PI*b));
    const ctrl=add(a.p,radial(8*rho,a.normal-.55));
    return `<path d="M${a.p}Q${ctrl} ${z.p}" stroke="${i%4?'#548d85':'#e8c384'}" stroke-width="${i%4?1.3:2.5}" opacity=".55" fill="none"/>`;
  });
  return `<defs>
    <radialGradient id="sh14-pearl"><stop stop-color="#ffce8e"/><stop offset=".22" stop-color="#218783"/><stop offset="1" stop-color="#103640"/></radialGradient>
    <path id="sh14-spiral" d="${d}"/>
  </defs>
  ${repeat(120,i=>dot(add(origin,radial(282+(i*47)%61,i*2.4)),i%8?1.4:3.4,i%4?'#558b88':gold,'none'))}
  ${repeat(20,i=>{
    const a=i*2*Math.PI/20;
    return `<path d="M${add(origin,radial(297,a))}L${add(origin,radial(i%5?308:330,a))}" stroke="#799d94" stroke-width="2"/>`;
  })}
  <path d="${d}L${origin}Z" fill="url(#sh14-pearl)" opacity=".72"/>
  ${ribs}
  <g fill="none"><use href="#sh14-spiral" stroke="${ink}" stroke-width="13"/><use href="#sh14-spiral" stroke="${mint}" stroke-width="6"/></g>
  <g class="sh14-dynamic"></g>`;
}
export function bindShell(deck){
  const el=document.querySelector('#mk-1-4-14'),get=s=>el.querySelector(s),slider=get('#sh14-time'),play=get('#sh14-play');
  get('.sh14-map').innerHTML=engraving();
  let step=0,t=5,frame=0;
  function draw(){
    const rho=1+.4*t,{p,tangent,normal,center}=at(rho);
    let g='';
    if(step<2){
      if(step===1)g+=repeat(16,i=>dot(at(1+.8*i).p,8,gold));
      g+=arrow(p,tangent,109,cream,'v')+label(795,step?'金色点间隔 2 s　·　白箭头为速度':'白箭头沿切线指向运动方向');
    }else{
      g+=`<circle class="sh14-circle" cx="${center[0]}" cy="${center[1]}" r="${rho*scale}" fill="none" stroke="${gold}" stroke-width="4" stroke-dasharray="12 8"/>
        <path d="M${p}L${center}" stroke="${gold}" stroke-width="4"/>`;
      if(step===3)g+=arrow(p,normal,360/rho,coral,'normal');
      if(step!==3)g+=dot(center,6,gold,ink,1);
      if(step===4)g+=arrow(p,tangent,88,cream,'v');
      g+=label(790,step===3?'红箭头　法向加速度':'金色虚线　曲率圆',step===3?coral:gold);
      const read=get('.sh14-story>div:not([hidden]) .sh14-read');
      if(read)read.innerHTML=step===2?(t===5?'A':'B')+' 点　　ρ = '+rho+' m':
        t.toFixed(1)+' s　 ρ = '+rho.toFixed(2)+' m　 a<sub>n</sub> ≈ '+(4/rho).toFixed(2)+' m/s²';
    }
    get('.sh14-dynamic').innerHTML=g+dot(p,9,cream,ink,3);
    el.querySelectorAll('[data-site14]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.site14)===t));
    slider.value=t;
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent=t===30?'重播':'播放';
  }
  function start(){
    const from=t===30?0:t,begin=performance.now();
    play.textContent='暂停';
    function tick(now){
      t=Math.min(30,from+Math.max(0,now-begin)/500);
      draw();
      if(t<30)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  slider.oninput=()=>{t=Number(slider.value);stop();draw()};
  slider.onpointerup=()=>slider.blur();
  el.addEventListener('click',ev=>{
    const b=ev.target.closest('button');
    if(!b)return;
    b.blur();
    if(b===play){if(frame)stop();else start();return}
    if(b.dataset.speed14){
      el.querySelectorAll('[data-speed14]').forEach(x=>x.setAttribute('aria-pressed',x===b));
      get('#sh14-hint').textContent=b.dataset.speed14==='same'?'对。弧长坐标随时间均匀增加。':'想一想，s 对 t 的导数会变吗？';
    }
    if(b.dataset.site14){t=Number(b.dataset.site14);stop();draw()}
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.sh14-story>div').forEach((x,i)=>x.hidden=i!==step);
    get('#sh14-hint').textContent='';
    el.querySelectorAll('[data-speed14]').forEach(x=>x.removeAttribute('aria-pressed'));
    t=step<2?20:5;stop();draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
