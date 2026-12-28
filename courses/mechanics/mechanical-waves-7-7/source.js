import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
export function bindSource(deck){
  const page=document.getElementById('mw-7-7-03');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button');
  const [clock,speed]=page.querySelectorAll('input');
  const [time,velocity,result]=page.querySelectorAll('output');
  const gold='#ffcf79',mint='#86ebdc',coral='#ff9980',paper='#fff7df';
  const S=460,L=400,Y=200,tau=Math.PI*2;
  let frame=0,fresh=true;
  function line(x,y,u,v,col,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function label(s,x,y,col=paper){
    c.font='40px "Noto Sans CJK SC",sans-serif';c.textAlign='center';c.fillStyle=col;
    c.lineWidth=9;c.strokeStyle='#081b24';c.strokeText(s,x,y);c.fillText(s,x,y);
  }
  function dot(x,r,col){
    c.beginPath();c.arc(x,Y,r,0,tau);c.fillStyle=col;c.fill();
    c.lineWidth=3;c.strokeStyle='#081b24';c.stroke();
  }
  function front(x,r,col){
    c.beginPath();c.arc(x,Y,r,0,tau);
    for(const [w,alpha] of [[24,.07],[11,.16],[4,1]]){
      c.lineWidth=w;c.globalAlpha=alpha;c.strokeStyle=col;c.stroke();
    }
    c.globalAlpha=1;
    dot(x,7,col);
  }
  function span(a,b,y,title,col){
    line(a,y,b,y,col,3);
    for(const x of [a,b]){
      c.setLineDash([5,7]);line(x,Y,x,y,col+'a0');c.setLineDash([]);
      line(x,y-10,x,y+10,col,4);
    }
    label(title,(a+b)/2,y+(y<Y?-18:47),col);
  }
  function draw(){
    const t=clock.value/100,b=speed.value/100,x=S+b*t*L;
    const first=S+t*L,second=S+b*L+(t-1)*L;
    time.value=t.toFixed(2)+' T';
    velocity.value=(b<0?'−':b>0?'+':'')+Math.abs(b).toFixed(2)+' u';
    result.value='波长 '+(1-b).toFixed(2)+' λ　频率比 '+Number((1/(1-b)).toFixed(2));
    c.clearRect(0,0,1520,415);
    c.save();c.beginPath();c.rect(20,0,1480,410);c.clip();
    line(30,Y,1480,Y,'#c4ece780');
    front(S,t*L,mint);
    if(t>=1)front(S+b*L,(t-1)*L,coral);
    c.restore();
    if(t>=1){
      span(second,first,79,b?'λ′':'λ',gold);
      if(t===1){
        span(S,first,346,'uT',mint);
        if(b)span(S,S+b*L,262,b<0?'|vₛ|T':'vₛT',coral);
      }else{
        span(second,first,330,(1-b).toFixed(2)+' λ',paper);
      }
      dot(second,Math.abs(x-second)<20?24:12,coral);
    }
    dot(first,12,mint);
    dot(x,16,gold);
    label('S',x,163,gold);
    dot(1425,17,paper);label('R',1425,157);
    label('①  先发',178,44,mint);
    if(t>=1)label('②  后发',178,96,coral);
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
  function preset(){
    const i=+page.dataset.step;
    stop();fresh=true;clock.value=[100,100,175,175][i];speed.value=[0,25,25,-25][i];draw();
  }
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    if(fresh||+clock.value===200)clock.value=0;
    fresh=false;
    const start=performance.now()-clock.value*32;
    play.textContent='暂停';
    function tick(now){
      clock.value=Math.round((now-start)/32);draw();
      if(+clock.value===200)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  for(const el of [clock,speed]){
    el.oninput=()=>{stop();fresh=false;draw()};el.onpointerup=()=>el.blur();
  }
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  sync();
}
