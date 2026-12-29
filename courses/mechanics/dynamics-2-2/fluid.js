import {prepareArt,finishArt} from '../../../shared/components/prepare-art.js';
import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindFluid(deck){
  const slide=document.getElementById('dyn-2-2-10');
  const lab=slide.querySelector('.fluid');
  const el=id=>document.getElementById('fl-'+id);
  const canvas=el('field'),ctx=canvas.getContext('2d');
  scaleCanvas(ctx);
  const gold='#ffca80',mint='#8cf4ed',white='#f9f4e6';
  const speed=el('speed'),ratio=el('ratio'),mach=el('mach');
  let step=0,sign=1,paused=false,phase=0,last=0,frame=0,lines;
  function line(points,color,width=2){
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  function disc(x,y,r,color){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
  }
  function label(t,x,y,color=white,size=33,align='center'){
    ctx.font=size+'px Georgia,"Noto Serif CJK SC",serif';
    ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(t,x,y);
  }
  function arrow(x,y,length,color){
    if(!length)return;
    const s=Math.sign(length),end=x+length,h=Math.min(26,Math.abs(length)*.55);
    line([[x,y],[end-s*h*.75,y]],color,9);
    ctx.beginPath();ctx.moveTo(end,y);ctx.lineTo(end-s*h,y-h*.56);ctx.lineTo(end-s*h,y+h*.56);ctx.fillStyle=color;ctx.fill();
  }
  // Stokes stream function in the meridional plane. Match each upstream
  // impact parameter b, then integrate dx/u_x to space equal-time tracers.
  function* streamlines(){
    const result=[],a=105;
    for(let b=4;b<=242;b+=8){
      const pts=[];
      let time=0;
      for(let x=-440;x<=440;x+=4){
        let lo=0,hi=480;
        for(let j=0;j<20;j++){
          const y=(lo+hi)/2,q=a/Math.hypot(x,y);
          if(q>=1||y*y*(1-1.5*q+.5*q**3)<b*b)lo=y;
          else hi=y;
        }
        const y=(lo+hi)/2,r=Math.hypot(x,y),q=a/r,z=(x/r)**2;
        const ux=1-.75*q*(1+z)-.25*q**3*(1-3*z);
        time+=4/ux;
        pts.push({x,y,time,ux});
      }
      // Both halves of the same streamline are fixed in the ball's frame.
      const paths=[-1,1].map(side=>{
        const path=new Path2D();
        for(const p of pts)path.lineTo(p.x,side*p.y);
        return path;
      });
      result.push({pts,paths});
      yield;
    }
    return result;
  }
  // Do not solve the stream function when entering the page. If a jump
  // beats the idle queue, finish only the missing rows, once.
  const rows=streamlines();
  prepareArt(()=>rows,result=>{if(result)lines=result});
  function flow(){
    lines??=finishArt(rows);
    const v=step?speed.valueAsNumber:1;
    ctx.save();ctx.translate(430,330);
    ctx.beginPath();ctx.rect(-430,-211,860,422);ctx.clip();
    if(v)for(const side of [-1,1]){
      lines.forEach(({pts,paths},i)=>{
        ctx.strokeStyle=i%4?'#5098ba66':'#7ecddd99';ctx.lineWidth=i%4?1.2:2;
        ctx.stroke(paths[side<0?0:1]);
        for(let j=1;j<pts.length;j++){
          const a=pts[j-1],b=pts[j],period=146;
          const shift=((phase*sign+i*73.7+side*18-a.time)%period+period)%period;
          if(shift>b.time-a.time)continue;
          const f=shift/(b.time-a.time),x=a.x+4*f,y=side*(a.y+f*(b.y-a.y));
          disc(x,y,2.5,i%4?mint:white);
        }
      });
    }
    const glow=ctx.createRadialGradient(0,0,100,0,0,195);
    glow.addColorStop(0,'#ffb55d44');glow.addColorStop(1,'#ffb55d00');
    disc(0,0,195,glow);
    const metal=ctx.createRadialGradient(-46,-60,1,-23,-22,135);
    ['#fffce1','#ffda82','#d88b42','#713323','#311f2a','#f4b358'].forEach((c,i)=>metal.addColorStop([0,.24,.5,.73,.92,1][i],c));
    disc(0,0,105,metal);
    ctx.beginPath();ctx.arc(0,0,104,0,Math.PI*2);ctx.strokeStyle='#ffde99';ctx.lineWidth=2;ctx.stroke();
    ctx.restore();
    if(v){
      const length=step?v*118:242;
      arrow(430-length*sign/2,98,length*sign,mint);
      arrow(430,330,sign*v*(step?118:242),gold);
      disc(430,330,6,'#623326');
    }
  }
  function plot(){
    const a=ratio.valueAsNumber;
    const X=x=>121+x*207,Y=y=>538-43*y;
    for(let i=1;i<=3;i++){
      line([[X(i),Y(0)],[X(i),Y(9)]],'#375164');
      label(i,X(i),Y(0)+37);
    }
    for(const y of [1,2,4,6,9]){
      line([[X(0),Y(y)],[X(3),Y(y)]],'#375164');
      label(y,82,Y(y)+11);
    }
    line([[121,125],[121,538],[784,538]],white,3);
    label('0',89,572);label('阻力比',121,110,mint,32);
    label('速率比',801,518,white,29,'center');
    line([[121,538],[X(3),Y(3)]],mint,5);
    line(Array.from({length:151},(_,i)=>[X(i/50),Y((i/50)**2)]),gold,5);
    label('平方',593,221,gold,37);label('线性',626,495,mint,37);
    ctx.setLineDash([7,6]);line([[X(a),538],[X(a),Y(Math.max(a,a*a))]],white,3);ctx.setLineDash([]);
    disc(X(a),Y(a),12,mint);disc(X(a),Y(a*a),8,gold);
  }
  function waves(){
    const M=mach.valueAsNumber;
    ctx.save();ctx.beginPath();ctx.rect(0,95,860,478);ctx.clip();
    const x=578,y=338;
    for(let i=0;i<31;i++){
      const r=i*47+phase%47;
      ctx.beginPath();ctx.arc(x-M*r,y,r,0,Math.PI*2);
      ctx.lineWidth=3;ctx.strokeStyle='rgba(138,240,242,'+Math.exp(-r/630)+')';ctx.stroke();
    }
    ctx.restore();
    disc(x,y,14,gold);arrow(x,y,150*M,gold);
    ctx.fillStyle='#091f31';ctx.fillRect(x-44,y+24,88,48);
    label('声源',x,y+61,gold,34);
  }
  function render(){
    ctx.clearRect(0,0,860,650);
    if(step<2)flow();else if(step===2)plot();else waves();
  }
  function update(){
    const v=speed.valueAsNumber,r=ratio.valueAsNumber;
    const captions=['缓慢来流　·　固定小球','斯托克斯阻力　·　球固定','比较两种模型的阻力比','声源参考系　·　等时间隔发波'];
    const key=['小球受到的阻力向'+(sign>0?'右':'左'),'阻力大小  '+(6*Math.PI*.1*v).toFixed(2)+' μN',
      '线性  '+Number(r.toFixed(1))+' 倍　　平方  '+Number((r*r).toFixed(2))+' 倍','金色箭头表示声源相对空气的速度'];
    el('scene').textContent=captions[step];
    el('key').textContent=key[step];
    el('v').value=v.toFixed(1);el('r').value=r.toFixed(1);el('M').value=mach.valueAsNumber.toFixed(2);
    el('freeze').textContent=paused?'继续':'暂停';
    canvas.setAttribute('aria-label',captions[step]+'，'+key[step]);
    render();
  }
  function tick(now){
    if(!paused&&step!==2){
      const dt=last?Math.min(.08,(now-last)/1000):0;
      phase+=dt*(step===3?58:step===1?105*speed.valueAsNumber:128);
      render();
    }
    last=now;
    frame=requestAnimationFrame(tick);
  }
  el('reverse').onclick=e=>{if(e.detail)e.target.blur();sign*=-1;update();};
  el('freeze').onclick=e=>{if(e.detail)e.target.blur();paused=!paused;update();};
  for(const input of [speed,ratio,mach]){
    input.oninput=update;
    input.onpointerup=()=>input.blur();
  }
  function sync(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    sign=1;last=phase=0;paused=false;
    speed.value=1;ratio.value=2;mach.value=.94;
    update();
    if(step!==2)frame=requestAnimationFrame(tick);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
