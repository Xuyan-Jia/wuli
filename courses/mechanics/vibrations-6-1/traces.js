import {state} from './force.js';

// Horizontal coordinate is t/T. A separate vertical scale belongs to each trace.
const tau=2*Math.PI;
export function sample(fraction){
  const {x,v,a}=state(tau*fraction);
  return [x,v,a];
}
const peaks=sample(0).map((u,i)=>Math.max(Math.abs(u),Math.abs(sample(.25)[i])));
export function point(i,f){
  return [100+800*f,86+186*i-62*sample(f)[i]/peaks[i]];
}
export function tangent(i,f){
  const [x,y]=point(i,f), slope=-62*tau*sample(f)[i+1]/(5*peaks[i]*800);
  const a=Math.max(100,x-120), b=Math.min(900,x+120);
  return 'M'+a+' '+(y+(a-x)*slope)+'L'+b+' '+(y+(b-x)*slope);
}
export function mountTraces(deck){
  const slide=document.getElementById('mv-6-1-04'), el=id=>slide.querySelector('#tr-'+id);
  const play=el('run'),clock=el('clock'),buttons=[...slide.querySelectorAll('.tr-vote button')];
  const svg=(parent,tag,attrs,text)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    if(text!=null)node.textContent=text;
    parent.append(node);
    return node;
  };
  const dots=['x','v','a'].map((key,i)=>{
    const color='var(--t'+key+')',y=86+186*i;
    const g=svg(el('traces'),'g',{});
    svg(g,'rect',{x:100,y:y-62,width:800,height:124,fill:'url(#tr-grid)',stroke:'#395766'});
    svg(g,'path',{d:[100,300,500,700,900].map(x=>'M'+x+' '+(y-62)+'v124').join(''),stroke:'#7695a1','stroke-width':1.8});
    svg(g,'path',{d:'M100 '+y+'H928l-14 -6m14 6 -14 6',stroke:'#94b1bf','stroke-width':2,fill:'none'});
    svg(g,'text',{x:80,y:y+10},'0');
    const ticks=svg(g,'g',{class:'tr-unit-'+i});
    for(const sign of [1,-1])svg(ticks,'text',{x:80,y:y-sign*62+10},(sign<0?'−':'')+peaks[i].toFixed(i?0:1));
    const d=Array.from({length:401},(_,j)=>(j?'L':'M')+point(i,j/400).join(' ')).join('');
    svg(g,'path',{d:d+'V'+y+'H100Z',fill:color,opacity:.085});
    for(const [w,o] of [[16,.07],[9,.14],[4.8,1]])svg(g,'path',{d,fill:'none',stroke:color,'stroke-width':w,opacity:o});
    const dot=svg(el('dots'),'g',{});
    svg(dot,'circle',{r:20,fill:color,opacity:.22});
    svg(dot,'circle',{r:10,fill:color,stroke:'#091b27','stroke-width':3});
    return dot;
  });
  let frame=0,f=0,beat=0;
  function draw(t){
    f=t;clock.value=t*100;
    const col=100+800*t;
    el('line').setAttribute('d','M'+col+' 10V530');
    for(const id of ['under','slope'])el(id).setAttribute('d',beat===1||beat===2?tangent(beat-1,t):'');
    sample(t).forEach((v,i)=>{
      dots[i].setAttribute('transform','translate('+point(i,t).join(' ')+')');
      const digits=i===0?3:2;
      const sign=Math.abs(v)<.5*10**(-digits)?'':v<0?'−':'+';
      el(['x','v','a'][i]).value=sign+Math.abs(v).toFixed(digits)+[' m',' m/s',' m/s²'][i];
    });
  }
  function pause(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=f===1?'重播':'播放';
  }
  function seek(t){draw(t);pause()}
  function vote(choice){buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===choice)))}
  buttons.forEach(b=>b.onclick=()=>vote(b.getAttribute('aria-pressed')==='true'?null:b));
  function sync(){
    pause();vote(null);
    if(deck.getCurrentSlide()!==slide)return;
    beat=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.beat=beat;
    seek([.5,.25,.5,.75][beat]);
  }
  clock.oninput=()=>seek(+clock.value/100);
  el('end').onclick=()=>seek(f===.5?1:.5);
  el('mid').onclick=()=>seek(f===.25 ? .75 : .25);
  el('reset').onclick=sync;
  play.onclick=()=>{
    if(frame){pause();return}
    if(f===1)draw(0);
    const origin=performance.now()-8000*f;
    function tick(now){
      draw(Math.min(1,Math.max(0,(now-origin)/8000)));
      if(f===1)pause();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);play.textContent='暂停';
  };
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  sync();
}
