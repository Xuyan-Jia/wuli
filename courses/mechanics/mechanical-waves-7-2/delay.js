import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindDelay(deck){
  const slide=document.getElementById('mw-7-2-02');
  const ctx=slide.querySelector('canvas').getContext('2d');
  scaleCanvas(ctx);
  const slider=slide.querySelector('input'),out=slide.querySelector('output');
  const O=455,L=832,amp=62,top=111,bottom=320;
  const gold='#ffd18a',ice='#89f1e1',paper='#fff9ed';
  let step=0;
  function line(x,y,a,b,c,w=2){
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);
    ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();
  }
  function text(s,x,y,c,math=false){
    ctx.font=math?'46px KaTeX_Math,serif':'42px KaTeX_Main,serif';
    ctx.fillStyle=c;ctx.textAlign='center';ctx.lineWidth=10;ctx.lineJoin='round';
    ctx.strokeStyle='#09202e';ctx.strokeText(s,x,y);ctx.fillText(s,x,y);
  }
  function draw(){
    const n=Number(slider.value),shift=n*L/8,P=O+shift;
    const part=s=>['',s+'/8',s+'/4','3'+s+'/8',s+'/2','5'+s+'/8','3'+s+'/4','7'+s+'/8',s][n];
    out.textContent='x = '+part('λ')+(step?'　Δt = '+part('T'):'');
    slider.setAttribute('aria-valuetext',out.textContent);
    ctx.clearRect(0,0,1600,430);
    function y(base,x,offset){return base-amp*Math.sin(2*Math.PI*(x-O+offset)/L)}
    for(const base of [top,bottom]){
      const offset=base===top?shift:0;
      const color=base===top?'#84bbdb':ice;
      for(let x=O-104;x<=1495;x+=104){
        line(x,base-87,x,base+87,'#76bbcc25');
        line(x,base-6,x,base+6,'#9bbbc4');
      }
      line(308,base,1510,base,'#8cbbcc');
      for(const d of [-1,1])line(1510,base,1494,base+8*d,'#8cbbcc',3);
      ctx.beginPath();
      for(let x=310;x<=1488;x+=2)ctx.lineTo(x,y(base,x,offset));
      ctx.save();ctx.lineWidth=5;ctx.shadowColor=color;ctx.shadowBlur=17;
      ctx.strokeStyle=color;ctx.stroke();ctx.restore();
      for(let x=O-128;x<=1488;x+=32){
        ctx.beginPath();ctx.arc(x,y(base,x,offset),4,0,2*Math.PI);ctx.fillStyle=paper;ctx.fill();
      }
      text('x',1526,base+44,paper,true);
    }
    text('过去',149,top-14,'#aedcf1');
    text(step?'t − Δt':'t − ?',149,top+45,paper);
    text('现在',149,bottom-14,ice);
    text('t',149,bottom+45,paper,true);
    const a=y(top,O,shift),b=y(bottom,P,0);
    if(step){
      ctx.save();ctx.setLineDash([10,9]);line(O,a,P,b,gold,3);ctx.restore();
      const angle=Math.atan2(b-a,shift),m=(O+P)/2,h=(a+b)/2;
      for(const d of [-.5,.5])line(m,h,m-19*Math.cos(angle+d),h-19*Math.sin(angle+d),gold,4);
    }
    for(const [x,v,base,name] of [[O,a,top,'O'],[P,b,bottom,'P']]){
      line(x,base-86,x,base+86,gold+'ad',2);
      ctx.beginPath();ctx.arc(x,v,14,0,2*Math.PI);ctx.fillStyle=gold;ctx.fill();
      ctx.strokeStyle='#081e29';ctx.lineWidth=4;ctx.stroke();
      const side=[0,-1,1,1,1,-1,1,1,-1][n];
      text(name,x+44*side,base-(n===2?78:n<4?66:n===8?30:52),gold,true);
    }
    text('O',O,bottom+59,paper,true);
  }
  document.fonts.ready.then(draw);
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  function reset(){slider.value=2;draw()}
  slide.querySelector('button').onclick=e=>{reset();if(e.detail)e.currentTarget.blur()};
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
