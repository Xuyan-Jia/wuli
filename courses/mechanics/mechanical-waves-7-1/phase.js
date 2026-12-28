import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindPhase(deck){
  const slide=document.getElementById('mw-7-1-04');
  const ctx=slide.querySelector('canvas').getContext('2d');
  scaleCanvas(ctx);
  const numbers=slide.querySelectorAll('.ph-labels span');
  const buttons=[...slide.querySelectorAll('button')];
  const red='#af351d',teal='#00686c',ink='#173941';
  const x=j=>210+196*j, y=j=>147-96*Math.sin(j*Math.PI/2);
  const angles=['参照','π/2','π','3π/2','2π'];
  const opened=new Set();
  let step=0;
  function line(points,color,width){
    ctx.beginPath();
    for(const [a,b] of points)ctx.lineTo(a,b);
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  function arc(a,b,r,f,color,width){
    ctx.beginPath();ctx.arc(a,b,r,-Math.PI/2,(2*f-.5)*Math.PI);
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  function plot(){
    ctx.clearRect(0,0,1600,475);
    const ref=step<2?1:2;
    const end=ref+4;
    ctx.fillStyle='#16776a0c';ctx.fillRect(x(ref),17,784,245);
    for(let j=1;j<=6;j++){
      ctx.setLineDash([5,7]);
      line([[x(j),18],[x(j),262]],j===ref?red:'#81a39e',2);
    }
    ctx.setLineDash([]);
    line([[82,147],[1520,147]],ink,2.5);
    line([[1500,137],[1520,147],[1500,157]],ink,3);
    line([[210,268],[210,11]],ink,2.5);
    line([[200,31],[210,11],[220,31]],ink,3);
    const curve=[];
    for(let a=85;a<=1487;a++)curve.push([a,y((a-210)/196)]);
    line(curve,teal,8);
    for(let j=1;j<=6;j++){
      const color=j===ref?red:teal;
      const a=x(j),b=y(j),k=j-ref;
      const active=j>=ref&&j<=end;
      ctx.beginPath();ctx.arc(a,b,13,0,2*Math.PI);
      ctx.fillStyle=color;ctx.fill();
      arc(a,b,14,1,'#fff9ee',3);
      if(j===ref||step===3&&j===end)arc(a,b,21,1,red,3);
      if(step===3&&j%2===0){
        const sign=j===4?1:-1,tip=b+sign*83;
        line([[a,b+sign*25],[a,tip]],red,5);
        line([[a-10,tip-sign*16],[a,tip],[a+10,tip-sign*16]],red,5);
      }
      numbers[j-1].classList.toggle('ref',j===ref);
      const button=buttons[j-1];
      button.style.visibility=active?'visible':'hidden';
      button.disabled=!active||k===0||step%2===1;
      button.classList.toggle('ref',k===0);
      if(!active)continue;
      const shown=step===1||step===3||opened.has(j)||k===0;
      arc(a,401,59,1,k===0?red:'#b6cbc3',k===0?3:6);
      if(shown&&k>0)arc(a,401,59,k/4,teal,10);
      button.textContent=shown?angles[k]:'?';
      button.setAttribute('aria-label','质点 '+j+(shown?'，'+angles[k]:'，待作答'));
    }
  }
  buttons.forEach((button,i)=>{
    button.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();e.stopPropagation();button.blur();
        if(e.key==='ArrowRight')deck.next();else deck.prev();
      }
    };
    button.onclick=e=>{
      if(e.detail)button.blur();
      const j=i+1;
      if(opened.has(j))opened.delete(j);else opened.add(j);
      plot();
    };
  });
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;opened.clear();plot();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
