export function initFlight(deck){
  const slide=document.getElementById('mk-1-3-02');
  const get=id=>slide.querySelector('#fl-'+id);
  const slider=slide.querySelector('input');
  const buttons=slide.querySelectorAll('button');
  const feedback=slide.querySelector('output');
  const point=t=>[76+36*8*t,450-36*(10*t-5*t*t)];
  const svg=(group,tag,attrs)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    get(group).append(node);
  };
  for(let i=0;i<=20;i++){
    svg('trail','use',{href:'#fl-orb',transform:'translate('+point(i/10)+')',opacity:i%5===0 ? .85 : .53});
  }
  const plot=(d,color,extra={})=>svg('arrows','path',{d,stroke:color,fill:'none','stroke-width':3,...extra});
  function arrow(x,y,dx,dy,color,width){
    const len=Math.hypot(dx,dy);
    if(!len)return;
    const head=Math.min(len,3*width);
    const rotation=Math.atan2(dy,dx)*180/Math.PI;
    const transform='translate('+x+' '+y+') rotate('+rotation+')';
    plot('M0 0H'+(len-head*.8),color,{transform,'stroke-width':width});
    svg('arrows','path',{transform,fill:color,d:'M'+len+' 0l-'+head+' '+head*.48+'v-'+head*.96+'Z'});
  }
  function render(){
    const step=Number(slide.dataset.step),avg=step===1;
    const t=step>=3?Number(slider.value):1;
    const h=avg?Number(slider.value):0;
    const [x,y]=point(t);
    const vx=8,vy=avg?-5*h:10-10*t;
    const dx=12*vx,dy=-12*vy;
    get('ball').setAttribute('transform','translate('+x+','+y+') scale(1.23)');
    get('arrows').replaceChildren();
    get("key").textContent=step===0?"":avg?"⟶ 平均速度":"⟶ 瞬时速度";
    if(!step)return;
    if(avg){
      const end=point(t+h);
      plot('M'+[x,y]+'L'+end,'#ffd45e',{'stroke-dasharray':'6 6'});
      svg('arrows','circle',{cx:end[0],cy:end[1],r:16,fill:'none',stroke:'#ffe177','stroke-width':3});
    }
    if(vy!==0){
      arrow(x,y,dx,0,'#ffa982',5);
      arrow(x+dx,y,0,dy,'#6ef3dc',5);
    }
    arrow(x,y,dx,dy,'#fffef1',7);
    const fmt=n=>n.toFixed(1).replace('-','−');
    const v=avg?"v̄":"v";
    const parts=[["x","8"],["y",fmt(vy)]];
    if(step===4)parts.push('v ≈ '+Math.hypot(vx,vy).toFixed(2));
    parts.push('m/s');
    get('read').replaceChildren(...parts.map(text=>{
      const el=document.createElement('span');
      if(Array.isArray(text)){
        const sub=document.createElement("sub");
        sub.textContent=text[0];
        el.append(v,sub," = "+text[1]);
      }else el.textContent=text;
      return el;
    }));
    get('clock').textContent=(avg?'Δt = ':'t = ')+fmt(avg?h:t)+' s';
    slider.setAttribute('aria-valuetext',get('clock').textContent);
  }
  function update(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.fl-story>div').forEach((el,i)=>el.hidden=i!==step);
    slide.querySelector('.fl-data').hidden=step===0;
    slide.querySelector('.fl-intro').hidden=step!==0;
    feedback.textContent='';
    buttons.forEach(el=>el.setAttribute('aria-pressed','false'));
    slider.min=step===1?'0.1':'0';
    slider.max=step===1?'1':'2';
    slider.step='0.1';
    slider.value=step===4?'0.5':'1';
    slider.setAttribute('aria-label',step===1?'测量间隔（秒）':'飞行时刻（秒）');
    render();
  }
  buttons.forEach((button,i)=>button.onclick=()=>{
    buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
    feedback.textContent=i?'对，球仍然向右运动。':'再看球影，水平间距变小了吗？';
    button.blur();
  });
  slider.oninput=render;
  slider.onpointerup=()=>slider.blur();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
