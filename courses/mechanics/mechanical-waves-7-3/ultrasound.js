import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import {prepareArt,finishArt} from '../../../shared/components/prepare-art.js';
// Coherent parallel line sources (cylindrical spreading approximation) on a circular arc, in a plane through the focus.
// This qualitative field is independent of the example's specified intensity.
function* pressureField(){
  const map=document.createElement('canvas');
  map.width=390;map.height=184;
  const g=map.getContext('2d'),im=g.createImageData(390,184);
  const re=[],imPart=[],sources=[];
  for(let i=0;i<4000;i++){
    const r=Math.max(1,i/4),phase=2*Math.PI*r/18;
    re.push(Math.cos(phase)/Math.sqrt(r));imPart.push(Math.sin(phase)/Math.sqrt(r));
  }
  for(let j=-32;j<=32;j++){
    const a=.5*j/32;
    sources.push([422-332*Math.cos(a),184+332*Math.sin(a)]);
  }
  for(let row=0;row<92;row++){
    yield;
    for(let col=0;col<390;col++){
      const x=2*col+1,y=2*row+1;
      if(x<422 && (422-x)**2+(184-y)**2>332**2)continue;
      let a=0,b=0;
      for(let j=0;j<sources.length;j++){
        const dx=x-sources[j][0],dy=y-sources[j][1];
        const n=Math.round(4*Math.sqrt(dx*dx+dy*dy));
        a+=re[n];b+=imPart[n];
      }
      const p=Math.min(1,Math.sqrt(a*a+b*b)*Math.sqrt(332)/sources.length);
      const light=Math.pow(p,.53),hot=Math.pow(p,1.65);
      const alpha=Math.min(1,x/60,(780-x)/84,y/32)*light;
      for(const k of [row,183-row]){
        const i=4*(k*390+col);
        im.data[i]=31+224*hot;im.data[i+1]=165+80*light;
        im.data[i+2]=203+40*light-129*hot;im.data[i+3]=255*alpha;
      }
    }
  }
  g.putImageData(im,0,0);return map;
}

export function bindUltrasound(deck){
  const page=document.querySelector('#mw-7-3-06'),c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const [play,reset]=page.querySelectorAll('button');
  const slider=page.querySelector('input'),out=page.querySelector('output');
  const gold='#ffd489',ice='#9deede',white='#fff9ed';
  const amplitude=40/Math.PI; // micrometres
  let field,frame=0;
  prepareArt(pressureField,map=>{field??=map});
  function label(s,x,y,size,color=white,align='center'){
    c.fillStyle=color;c.textAlign=align;c.font=size+'px KaTeX_Main,"Noto Sans CJK SC",serif';c.fillText(s,x,y);
  }
  function line(x,y,u,v,color,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function motion(){
    const t=+slider.value/100,offset=amplitude*Math.cos(Math.PI*t);
    out.textContent=t.toFixed(2)+' μs';
    c.clearRect(0,371,780,149);
    label('质点位移放大',30,404,32,ice,'left');
    label('ξ = '+(Math.abs(offset)<.05?'0.0':offset.toFixed(1))+' μm',748,404,35,gold,'right');
    line(60,431,720,431,ice);
    for(let j=-15;j<=15;j++){
      const x=390+j*22;
      line(x,431,x,431+(j%5?7:15),ice);
      if(j%5===0)label(String(j),x,476,30);
    }
    c.beginPath();c.arc(390+offset*22,431,10,0,2*Math.PI);
    c.shadowBlur=16;c.shadowColor=gold;c.fillStyle=gold;c.fill();c.shadowBlur=0;
  }
  function render(){
    c.clearRect(0,0,780,520);
    field??=finishArt(pressureField());c.drawImage(field,0,0,780,368);
    c.beginPath();c.arc(422,184,332,Math.PI-.5,Math.PI+.5);c.strokeStyle=ice;c.lineWidth=8;c.stroke();
    line(422,184,530,62,gold);label('几何焦点',620,68,37,gold);
    c.beginPath();c.arc(422,184,8,0,2*Math.PI);c.strokeStyle=white;c.lineWidth=3;c.stroke();
    label('声压幅值示意',606,350,29,ice);
    if(page.dataset.step==='3')motion();
    else{
      label('一个周期',188,412,34,ice);label('一个波长',575,412,34,ice);
      label('T = 2 μs',188,482,50);label('λ = 3 mm',575,482,50);
      line(390,386,390,489,'#4e7780');
    }
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='慢放'}
  function sample(){stop();slider.value=0;render()}
  play.onclick=()=>{
    play.blur();if(frame){stop();return}
    const start=performance.now()-30*(+slider.value%200);
    play.textContent='暂停';
    function tick(now){
      slider.value=Math.max(0,(now-start)/30);motion();
      if(+slider.value===200)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();motion()};
  slider.onpointerup=()=>slider.blur();
  reset.onclick=()=>{reset.blur();sample()};
  function sync(){
    if(deck.getCurrentSlide()!==page){stop();return}
    page.dataset.step=page.querySelectorAll('.fragment.visible').length;sample();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();document.fonts.ready.then(()=>{if(deck.getCurrentSlide()===page)render()});
}
