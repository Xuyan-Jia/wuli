export function bindPairs(deck){
  const page=document.getElementById('rb-5-2-05'),el=id=>document.getElementById('pair5-'+id);
  const layer=el('drawing'),slider=el('slider'),orange='#ff995e',mint='#82f0dc';
  let frame,step,moment=4;
  function add(tag,attrs,text=''){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
    node.textContent=text;layer.append(node);return node;
  }
  function pair(y,left,right,detail){
    const end=Math.sqrt(287**2-y**2);
    add('path',{d:'M'+(-end)+' '+y+'H'+end,stroke:'#e4dabc','stroke-width':3,'stroke-dasharray':'9 8'});
    for(const [x,dir,color,name] of [[left,1,orange,'A'],[right,-1,mint,'B']]){
      const length=100;
      add('path',{d:'M0 -6H72V-17L'+length+' 0 72 17V6H0Z',transform:'translate('+x+' '+y+') scale('+dir+' 1)',fill:color});
      add('circle',{cx:x,cy:y,r:13,stroke:'#fdefcd','stroke-width':4,fill:color});
      if(detail){
        add('text',{x,y:y-29},name);
        add('text',{x:x+dir*66,y:y-28,style:'fill:'+color},'f');
      }
    }
  }
  function diagram(){
    layer.replaceChildren();
    const d=Number(slider.value)/100,y=-900*d;
    if(d>=.06)add('path',{d:'M-176 '+y+'L0 0 148 '+y,stroke:'#94b6c0',fill:'none','stroke-width':2,'stroke-dasharray':'5 7'});
    pair(y,-176,148,true);
    if(d){
      const b=Math.min(24,-y*.65);
      add('path',{d:'M0 0V'+y,stroke:'#ffdc8a','stroke-width':6});
      add('path',{d:'M0 '+y+'h'+(-b)+'v'+b+'h'+b,stroke:'#ffdc8a','stroke-width':3,fill:'none'});
      add('text',{x:25,y:d<.08?-67:y*.64+12},'d');
    }
    el('d').textContent=d.toFixed(2)+' m';
    const mag=(5*d).toFixed(2);
    el('pair').innerHTML='M<sub>A</sub> = '+(d?'−':'')+mag+' N·m　 M<sub>B</sub> = '+(d?'+':'')+mag+'   N·m';
  }
  function snapshot(t){
    const alpha=moment/2,angle=.5*alpha*t*t;
    el('rotor').setAttribute('transform','rotate('+(-angle*180/Math.PI)+')');
    el('time').textContent='t = '+t.toFixed(2)+' s　 θ = '+(Math.abs(angle)<.005?0:angle).toFixed(2).replace('-','−')+' rad';
  }
  function reset(run){
    cancelAnimationFrame(frame);
    layer.replaceChildren();
    const sign=Math.sign(moment);
    for(const [i,id] of ['minus','still','plus'].entries())el(id).setAttribute('aria-pressed',String(i-1===sign));
    if(sign){
      add('path',{d:'M0 -133A133 133 0 0 0 -133 0',transform:'scale('+sign+' 1)',fill:'none',stroke:mint,'stroke-width':7});
      add('path',{d:'M-151 -12L-132 29 -115 -12Z',transform:'scale('+sign+' 1)',fill:mint});
    }
    add('path',{d:'M24 0H294',stroke:'#ffeac6','stroke-width':3,'stroke-dasharray':'8 9'});
    el('accel').textContent='α = '+(sign>0?'+2':sign<0?'−2':'0')+' rad/s²';
    if(!run||matchMedia('(prefers-reduced-motion: reduce)').matches)return snapshot(1);
    const start=performance.now();
    function tick(now){
      const t=Math.min(1,Math.max(0,(now-start)/1000));
      snapshot(t);
      if(t<1)frame=requestAnimationFrame(tick);
    }
    snapshot(0);frame=requestAnimationFrame(tick);
  }
  slider.oninput=diagram;
  ['minus','still','plus'].forEach((id,i)=>el(id).onclick=()=>{moment=4*(i-1);reset(true);});
  el('play').onclick=()=>reset(true);
  function sync(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.pair5-cues .visible').length;
    page.dataset.step=step;
    el('rotor').removeAttribute('transform');layer.replaceChildren();
    if(!step){slider.value=16;diagram();}
    else if(step===1){pair(-166,-152,177);pair(-63,-228,193);pair(125,-183,212);}
    else{moment=4;reset(false);}
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  sync();
}
