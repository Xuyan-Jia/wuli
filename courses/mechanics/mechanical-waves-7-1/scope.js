import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindScope(deck){
  const slide=document.getElementById('mw-7-1-12');
  const ctx=slide.querySelector('canvas').getContext('2d');
  scaleCanvas(ctx);
  const range=slide.querySelector('input'), output=slide.querySelector('output');
  const ice='#79f4e4',gold='#ffc66f',white='#fffaea';
  const x0=180,period=820,mid=194,amp=105;
  const x=t=>x0+period*t, y=t=>mid-amp*Math.sin(2*Math.PI*t);
  let step=0;
  function line(a,b,c,d,color,w=2){
    ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);
    ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
  }
  function label(s,a,b,color=white){
    ctx.font='42px KaTeX_Main, serif';ctx.textAlign='center';
    ctx.fillStyle=color;ctx.fillText(s,a,b);
  }
  function point(a,b,color){
    ctx.beginPath();ctx.arc(a,b,11,0,2*Math.PI);
    ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#061725';ctx.lineWidth=4;ctx.stroke();
  }
  function trace(lag,color,dashed,opacity){
    ctx.save();ctx.globalAlpha=opacity;
    ctx.beginPath();
    for(let i=0;i<=1300;i++)ctx.lineTo(x0+i,y(i/period-lag));
    if(dashed)ctx.setLineDash([23,11]);
    ctx.strokeStyle=color;ctx.shadowColor=color;ctx.shadowBlur=14;
    ctx.lineWidth=dashed?6:7;ctx.stroke();ctx.restore();
  }
  function draw(){
    const shift=Number(range.value)/100;
    const aligned=shift===.25;
    output.textContent=aligned?'T/4　重合':shift.toFixed(2)+' T';
    range.setAttribute('aria-valuetext',output.textContent);
    ctx.clearRect(0,0,1600,390);
    for(let i=0;i<=24;i++){
      const a=x(i/16);
      line(a,55,a,324,i%4?'#174054':'#396272',i%4?1:2);
      line(a,mid-5,a,mid+5,'#9abac2');
    }
    for(let i=-4;i<=4;i++){
      const b=mid+i*amp/4;
      line(x0,b,1480,b,i%4?'#184052':'#477987',i%4?1:2);
    }
    line(x0,mid,1510,mid,'#96c5ce',2);
    line(x0,324,x0,40,'#96c5ce',2);
    ctx.fillStyle='#96c5ce';
    for(const [a,b,c,d] of [[1512,mid,-18,0],[x0,38,0,18]]){
      ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a+c+d*.4,b+d+c*.4);
      ctx.lineTo(a+c-d*.4,b+d-c*.4);ctx.fill();
    }
    label('y/mm',98,42);label('1',135,mid-amp+13);label('−1',119,mid+amp+13);
    label('t',1522,mid+45);
    for(const [i,s] of ['0','T/2','T','3T/2'].entries())label(s,x(i/2),370);
    if(shift)trace(.25,gold,true,.22);
    trace(0,ice,false,1);
    trace(.25-shift,gold,true,step===3?.24:1);
    if(step===1||step===2&&!shift){
      for(const t of [.25,.5]){
        line(x(t),20,x(t),mid-amp,white);
        point(x(t),mid-amp,t===.25?ice:gold);
      }
      line(x(.25),34,x(.375)-45,34,white,3);
      line(x(.375)+45,34,x(.5),34,white,3);
      label('Δt',x(.375),48);
    }
    if(step===3){
      const dx=.19,dy=amp*2*Math.PI*dx;
      line(x(.5-dx),mid-dy,x(.5+dx),mid+dy,white,4);
      point(x(.5),mid,white);
      label('切线',x(.5)+96,mid-19);
    }
  }
  function set(value){range.value=value;draw()}
  range.oninput=draw;
  range.onpointerup=()=>range.blur();
  slide.querySelector('#os-match').onclick=()=>set(25);
  slide.querySelector('#os-reset').onclick=()=>set(0);
  slide.addEventListener('click',e=>{if(e.detail&&e.target.matches('button'))e.target.blur()});
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;set(0);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
