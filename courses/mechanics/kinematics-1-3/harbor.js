export function initHarbor(deck){
  const slide=document.getElementById('mk-1-3-07');
  const get=id=>slide.querySelector('#hb-'+id);
  const slider=slide.querySelector('input');
  const show=(id,on)=>get(id).style.display=on?'':'none';
  const svg=(parent,name,attrs)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',name);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    get(parent).append(node);
  };
  for(let i=0;i<172;i++){
    const y=525+i*47%363,x=740+i*109%875;
    svg('water','path',{d:'M'+x+' '+y+'h'+(12+i*19%92),stroke:Math.abs(x-1410)<56?'#ffcd85':'#b8eeeb','stroke-width':i%3+1,opacity:y>622?.12:.55});
  }
  const g=10,speed=20,target=20*Math.sqrt(3),scale=16;
  const hits=new Set();
  let state='ready',frame,elapsed=0,step;
  function model(angle){
    const rad=angle*Math.PI/180;
    const vx=speed*Math.cos(rad),vy=speed*Math.sin(rad),T=2*vy/g;
    const point=t=>[833+scale*vx*t,518-scale*(vy*t-g*t*t/2)];
    const path=t=>'M833 518Q'+[833+scale*vx*t/2,518-scale*vy*t/2]+' '+point(t);
    return {rad,vx,vy,T,L:T*vx,point,path};
  }
  function draw(t){
    const angle=slider.valueAsNumber;
    const {rad,vx,vy,T,L,point,path}=model(angle);
    const game=step===7;
    const [x,y]=point(t);
    get('ball').setAttribute('cx',x);
    get('ball').setAttribute('cy',y);
    get('v').setAttribute('d','M'+[x,y]+'l'+[vx*8,(g*t-vy)*8]);
    get('vxy').setAttribute('d','M833 518h'+8*vx+'v'+(-8*vy));
    get('arc').setAttribute('d','M905 518A72 72 0 0 0 '+[833+72*Math.cos(rad),518-72*Math.sin(rad)]);
    get('path').setAttribute('d',path(game?t:T));
    show('path',step>=2);
    show('proj',step===1);
    show('alpha',step<=1);
    show('v',step!==2&&step!==4&&step!==6&&(!game||state==='ready'));
    show('buoy',step>=6);
    show('memory',game&&hits.size>0);
    get('angle').textContent='α = '+angle+'°';
    slider.setAttribute('aria-valuetext',angle+' 度');
    const info=['抛出点与落点等高','初速度的水平与竖直分量','红箭头表示瞬时速度','两种分运动同时开始、同时结束','轨迹方程描述球经过的位置','最高点处，水平速度仍不为零','射程是起点到落点的水平距离'];
    get('info').textContent=game?'用时 '+t.toFixed(2)+' s　 水平距离 '+(vx*t).toFixed(2)+' m':info[step];
    if(game&&state==='done'){
      const delta=L-target;
      if(Math.abs(delta)<.01){
        hits.add(angle);
        get('memory').setAttribute('d',Array.from(hits,a=>model(a).path(model(a).T)).join(' '));
        show('memory',true);
        get('feedback').textContent=hits.size===2?'30° 与 60° 都命中！哪次飞得更久？':angle+'° 命中！再找另一个角度。';
      }else get('feedback').textContent=delta>0?'飞过浮标 '+delta.toFixed(2)+' m。':'还差 '+(-delta).toFixed(2)+' m。';
    }
  }
  function resetFlight(){
    cancelAnimationFrame(frame);
    elapsed=0;
    state='ready';
    get('launch').textContent='投球';
    get('feedback').textContent='';
    draw(0);
  }
  function update(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.hb-story>div').forEach((panel,i)=>panel.hidden=i!==step);
    slide.querySelector('.hb-controls').hidden=step!==7;
    slider.value=step===7?'45':'60';
    hits.clear();
    get('snap').replaceChildren();
    const {vx,vy,T,point}=model(60);
    if(step===2)for(const t of [0,T/2,T]){
      const [x,y]=point(t);
      svg('snap','path',{d:'M'+[x,y]+'l'+[vx*8,(g*t-vy)*8],stroke:'#b42612','stroke-width':7,'marker-end':'url(#hb-head)'});
      svg('snap','circle',{cx:x,cy:y,r:9,fill:'#fff5cc',stroke:'#173746','stroke-width':4});
    }
    resetFlight();
    if(step===3||step===5)draw(T/2);
    if(step===4||step===6)draw(T);
  }
  get('launch').onclick=()=>{
    get('launch').blur();
    if(state==='running'){
      cancelAnimationFrame(frame);
      state='paused';
      get('launch').textContent='继续';
      return;
    }
    if(state==='done')resetFlight();
    const {T}=model(slider.valueAsNumber);
    const start=performance.now()-elapsed*1000;
    state='running';
    get('launch').textContent='暂停';
    function tick(now){
      elapsed=Math.max(0,Math.min(T,(now-start)/1000));
      if(elapsed>=T){
        state='done';
        get('launch').textContent='再投';
      }else frame=requestAnimationFrame(tick);
      draw(elapsed);
    }
    tick(matchMedia('(prefers-reduced-motion: reduce)').matches?start+1000*T+1:start);
  };
  get('reset').onclick=()=>{get('reset').blur();hits.clear();slider.value=45;resetFlight()};
  slider.oninput=resetFlight;
  slider.onpointerup=()=>slider.blur();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
