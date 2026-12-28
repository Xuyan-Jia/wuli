import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindLayer(deck){
  const page=document.querySelector('#mw-7-3-02');
  const ctx=page.querySelector('canvas').getContext('2d');
  scaleCanvas(ctx);
  const [play,reset]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),out=page.querySelector('output');
  const ice='#99f1e5',gold='#ffcb77';
  function text(s,x,y,color,size=32,align='left'){
    ctx.fillStyle=color;ctx.font=size+'px "Noto Sans CJK SC",sans-serif';ctx.textAlign=align;ctx.fillText(s,x,y);
  }
  function draw(){
    const angle=+slider.value,theta=angle*Math.PI/180,s=Math.sin(theta);
    out.textContent=angle+'°';
    ctx.clearRect(0,0,700,435);
    // Equilibrium material coordinate X relative to the central sample.
    const x=X=>350+X+72*Math.cos(theta-X/145);
    const left=x(-40),right=x(40);
    text('平衡位置',12,40,ice,32);
    ctx.setLineDash([7,6]);ctx.strokeStyle=ice;ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(155,30);ctx.lineTo(310,30);ctx.lineTo(310,270);
    ctx.moveTo(390,30);ctx.lineTo(390,270);ctx.stroke();ctx.setLineDash([]);
    text(Math.abs(s)<1e-8?'无形变':s>0?'拉伸':'压缩',682,42,gold,40,'right');
    const light=ctx.createLinearGradient(0,65,0,265);
    ['#113641','#51a6b7','#c1fff4','#51a6b7','#113641'].forEach((v,i)=>light.addColorStop(i/4,v));
    ctx.save();ctx.beginPath();ctx.rect(10,65,680,200);ctx.clip();
    ctx.fillStyle=light;
    for(let X=-430;X<=430;X+=10){
      ctx.globalAlpha=0.7*Math.min(1,Math.max(0,(340-Math.abs(x(X)-350))/80));
      ctx.fillRect(x(X)-1.4,65,2.8,200);
    }
    ctx.restore();
    const shade=ctx.createLinearGradient(left,0,right,0);
    ['#ffc978b0','#ffc97816','#ffc978b0'].forEach((v,i)=>shade.addColorStop(i/2,v));
    ctx.fillStyle=shade;ctx.fillRect(left,65,right-left,200);
    ctx.fillStyle=gold;ctx.shadowBlur=14;ctx.shadowColor='#ffaa43';
    for(const end of [left,right])ctx.fillRect(end-2,65,4,200);
    ctx.shadowBlur=0;
    const fraction=s*s;
    for(const [i,title,color] of [[0,'动能密度',ice],[1,'弹性势能密度',gold]]){
      const y=313+65*i,visible=+page.dataset.step>i;
      text(title,6,y+14,color,40);
      ctx.fillStyle='#355361';ctx.fillRect(262,y-8,318,16);
      if(visible){ctx.fillStyle=color;ctx.fillRect(262,y-8,318*fraction,16)}
      text(visible?Math.round(100*fraction)+'%':'?',692,y+13,color,34,'right');
    }
    text('各自峰值为 100%',415,432,'#bee1e3',24,'center');
  }
  let frame=0;
  function pause(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function sample(){pause();slider.value=[0,90,270,45][+page.dataset.step];draw()}
  play.onclick=()=>{
    play.blur();if(frame){pause();return}
    const start=performance.now()-20*(+slider.value%360);
    play.textContent='暂停';
    function tick(now){slider.value=((now-start)/20+360)%360;draw();frame=requestAnimationFrame(tick)}
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{pause();draw()};
  slider.onpointerup=()=>slider.blur();
  reset.onclick=()=>{reset.blur();sample()};
  function sync(){
    if(deck.getCurrentSlide()!==page){pause();return}
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;sample();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.fonts.ready.then(draw);
}
