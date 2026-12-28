export function bindFringe(deck){
  const page=document.getElementById('mw-7-5-05');
  const slider=page.querySelector('input'),out=page.querySelector('output');
  const reset=page.querySelector('button'),canvas=page.querySelector('canvas');
  const c=canvas.getContext('2d');
  c.scale(2,2);
  const gold='#ffd48d',ice='#88f3ed',paper='#fff8ea';
  const X=d=>444+360*d,Y=i=>422-59*i;
  const intensity=d=>4*Math.cos(Math.PI*d)**2;
  let step=0;
  function line(x,y,u,v,col,w=2){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function label(s,x,y,size=34){
    c.font=size+'px KaTeX_Main,serif';c.fillStyle=paper;c.textAlign='center';c.fillText(s,x,y);
  }
  // Cache the stationary field separately from the probe.
  const field=document.createElement('canvas');
  field.width=canvas.width;field.height=canvas.height;
  function paint(){
    c.clearRect(0,0,900,492);
    for(let j=-720;j<=720;j++){
      const d=j/720,v=intensity(d)/4;
      const col='rgb('+[9+246*v,24+208*v,40+133*v].join(',')+')';
      c.fillStyle=col;c.fillRect(X(d),12,.5,112);
      if(step===3)line(X(d),Y(2),X(d),Y(v*4),v>.5?'#ffc47044':'#66e8eb44',.5);
    }
    for(const i of [0,2,4]){
      if(i===2)c.setLineDash([10,8]);
      line(84,Y(i),804,Y(i),i===2?'#fdfaf0ac':'#9bb6c177');
      c.setLineDash([]);label(i+'',50,Y(i)+11);
    }
    label('I / I₀',34,156,29);
    for(const d of [-1,-.5,0,.5,1]){
      line(X(d),124,X(d),422,'#badde52f');
      label(String(d).replace('-','−'),X(d),463);
    }
    label('δ / λ',864,435);
    c.beginPath();
    for(let j=-360;j<=360;j++)c.lineTo(444+j,Y(intensity(j/360)));
    c.strokeStyle=gold;c.lineWidth=5;c.stroke();
    const f=field.getContext('2d');f.clearRect(0,0,field.width,field.height);f.drawImage(canvas,0,0);
  }
  function probe(){
    const d=slider.value/100,i=intensity(d),x=X(d),y=Y(i);
    c.clearRect(0,0,900,492);c.drawImage(field,0,0,900,492);
    line(x,8,x,422,'#06151c',7);line(x,8,x,422,ice,3);
    c.beginPath();c.arc(x,y,11,0,Math.PI*2);c.fillStyle=ice;c.fill();c.strokeStyle='#091928';c.lineWidth=4;c.stroke();
    out.value='δ = '+d.toFixed(2).replace('-','−')+' λ      I = '+i.toFixed(2)+' I₀';
  }
  function preset(){slider.value=[25,50,0,25][step];probe()}
  slider.oninput=probe;slider.onpointerup=()=>slider.blur();
  reset.onclick=()=>{reset.blur();preset()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;paint();preset();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
