const colors=['#ffde50','#61ebff','#ff889e'];
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const start=155,baseline=719,scale=16;
const g=10,vy=20,duration=2*vy/g;
export function position(vx,t){
  return {x:vx*t,y:vy*t-g*t*t/2};
}
function stadium(){
  const light=`<g transform="translate(60 408) rotate(-12)">
    <path d="M0 35L-28 236M0 35L15 236" stroke="#396582" stroke-width="7"/>
    <circle r="152" fill="url(#kk-glow)"/>
    ${repeat(4,row=>repeat(7,col=>`<rect x="${col*16-47}" y="${row*16-28}" width="12" height="12" rx="2" fill="#fff9cf"/>`))}
  </g>`;
  return `<defs>
    <linearGradient id="kk-sky" x2="0" y2="1"><stop stop-color="#071a36"/><stop offset=".52" stop-color="#0d3256"/><stop offset="1" stop-color="#365c89"/></linearGradient>
    <linearGradient id="kk-grass" x2="0" y2="1"><stop stop-color="#12866f"/><stop offset="1" stop-color="#074639"/></linearGradient>
    <radialGradient id="kk-glow"><stop stop-color="#cfffee" stop-opacity=".74"/><stop offset="1" stop-color="#64dcff" stop-opacity="0"/></radialGradient>
    <g id="kk-ball">
      <circle r="20" fill="#fff9e9" stroke="#071832" stroke-width="3"/>
      ${repeat(5,i=>`<path transform="rotate(${72*i})" d="M0 -6L0 -16M-6 -18L0 -13 6 -18Z" fill="#102640" stroke="#102640" stroke-width="1.5"/>`)}
      <path fill="#102640" d="M0 -8L8 -2 5 7H-5L-8 -2Z"/>
    </g>
  </defs>
  <rect width="1600" height="655" fill="url(#kk-sky)"/>
  ${repeat(76,i=>`<circle cx="${i*277%1600}" cy="${322+i*37%190}" r="${i%3+0.6}" opacity=".35"/>`)}
  ${light}<g transform="translate(1600 0) scale(-1 1)">${light}</g>
  <path d="M0 486Q800 666 1600 486V666H0Z" fill="#10263f" stroke="#69a5bb" stroke-width="5"/>
  ${repeat(11,row=>repeat(135,i=>{
    const x=i*12+(row%2)*5;
    const y=501+row*13+88*(1-((x-800)/800)**2)*(1-row/11);
    return `<path d="M${x} ${y.toFixed(1)}h7" stroke="${['#71b5c7','#faad85','#4d7ea6','#f8e5ad','#32557e'][i*(row+1)%5]}" stroke-width="4" opacity="${.15+(i*41+row*31)%7*.065}"/>`;
  }))}
  <path d="M0 558Q800 697 1600 558" fill="none" stroke="#385673" stroke-width="10"/>
  <rect y="646" width="1600" height="254" fill="url(#kk-grass)"/>
  ${repeat(12,i=>`<path d="M${i*143} 646h69l${(i-5)*75} 254h-142Z" fill="#052e3c" opacity=".16"/>`)}
  <path d="M0 655H1600M800 655V900M0 788H1600" stroke="#cbffe3" stroke-width="3" opacity=".55"/>
  <ellipse cx="800" cy="722" rx="162" ry="44" fill="none" stroke="#cbffe3" stroke-width="3" opacity=".49"/>
  <rect y="801" width="1600" height="99" fill="#061e32"/>
  <path d="M155 362V719H1540M155 399H1512" fill="none" stroke="#fff6cf" stroke-dasharray="10 10" stroke-width="2"/>
  <text x="183" y="381" font-style="italic">H</text><text x="108" y="756">O</text>
  ${colors.map((color,i)=>`<g class="kk-track">
    <path fill="none" stroke="#071a33" stroke-width="11" opacity=".8"/>
    <path fill="none" stroke="${color}" stroke-width="6"/>
    <circle cy="399" r="7" fill="${color}"/>
    <g class="kk-label"><circle r="24" fill="${color}" stroke="#09253d" stroke-width="3"/><text y="12" text-anchor="middle" fill="#09253d">${i+1}</text></g>
  </g>`).join('')}
  <path id="kk-guide" stroke="#fffadc" stroke-width="3" stroke-dasharray="12 8"/>
  ${colors.map(color=>`<g class="kk-player"><ellipse cy="719" rx="29" ry="7" fill="#05253a" opacity=".45"/><g><circle r="24" fill="${color}"/><use href="#kk-ball"/></g></g>`).join('')}`;
}

export function initKick(deck){
  const slide=document.getElementById('mk-1-3-18');
  const get=id=>slide.querySelector('#kk-'+id);
  const list=s=>[...slide.querySelectorAll(s)];
  slide.querySelector('.kk-field').innerHTML=stadium();
  const players=list('.kk-player'),tracks=list('.kk-track'),choices=list('[data-ball]');
  const [clock,speed]=list('input'),play=get('play'),fire=get('fire');
  let step=0,frame=0;
  const velocities=()=>[6,12,+speed.value];
  function paths(){
    velocities().forEach((vx,i)=>{
      const end=start+scale*vx*duration,mid=(start+end)/2;
      const d=`M${start} ${baseline}Q${mid} ${baseline-scale*vy*duration/2} ${end} ${baseline}`;
      const [shadow,line,peak,label]=tracks[i].children;
      shadow.setAttribute('d',d);line.setAttribute('d',d);
      peak.setAttribute('cx',mid);
      label.setAttribute('transform',`translate(${end} 770)`);
    });
    get('vx').textContent='3 号　'+speed.value+' m/s';
  }
  function draw(t){
    clock.value=t;
    const y=baseline-scale*position(0,t).y;
    const moving=step===2||step===5;
    get('guide').setAttribute('d',moving?`M${start} ${y}H1512`:'');
    velocities().forEach((vx,i)=>{
      const x=start+scale*position(vx,t).x;
      players[i].setAttribute('transform',`translate(${x} 0)`);
      players[i].lastElementChild.setAttribute('transform',`translate(0 ${y})`);
    });
    play.textContent=frame?'暂停':t===duration?'重新踢出':t?'继续':'同步踢出';
    fire.textContent=frame?'暂停':t>0&&t<duration?'继续':'试踢';
    get('time').textContent='t = '+t.toFixed(2)+' s';
    const captions=['从左到右，落点依次为 1、2、3。','最高点等高　→　竖直初速度相等',
      `演示　g = 10 m/s²　　竖直初速度 20 m/s　　高度 ${position(0,t).y.toFixed(2)} m　　滞空时间 4 s`,
      '射程越大，水平初速度越大。','竖直分量　3 = 2 = 1　　 水平分量　3 > 2 > 1',
      `3 号球　射程 ${4*speed.value} m　　最高点 20 m　　滞空时间 4 s`];
    get('foot').textContent=captions[step];
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function seek(t){stop();draw(t)}
  function toggle(){
    this.blur();
    if(frame)return seek(+clock.value);
    const startTime=performance.now()-(+clock.value%duration)*1500;
    function tick(now){
      const t=Math.max(0,Math.round((now-startTime)/15)/100);
      if(t>=duration)return seek(duration);
      draw(t);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  play.onclick=fire.onclick=toggle;
  clock.oninput=()=>seek(+clock.value);
  speed.oninput=()=>{paths();seek(duration)};
  for(const input of [clock,speed])input.onpointerup=()=>input.blur();
  get('apex').onclick=()=>{get('apex').blur();seek(duration/2)};
  get('answer').onclick=()=>{get('answer').hidden=true;get('speed').hidden=false};
  choices.forEach(b=>b.onclick=()=>{
    b.blur();
    choices.forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
    get('hint').textContent=b.dataset.ball==='all'?'对。三球的竖直运动完全相同。':'先看最高点。滞空时间由哪个分量决定？';
  });
  function update(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    list('.kk-story>div').forEach((e,i)=>e.hidden=i!==step);
    choices.forEach(b=>b.removeAttribute('aria-pressed'));
    get('hint').textContent='';
    get('answer').hidden=false;
    get('speed').hidden=true;
    speed.value=20;
    paths();seek([1,2,0,4,1.5,4][step]);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
