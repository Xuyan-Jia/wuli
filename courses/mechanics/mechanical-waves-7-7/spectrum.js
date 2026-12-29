import {scaleCanvas} from '../../../shared/components/canvas-scale.js';

export function bindSpectrum(deck){
  const page=document.getElementById('mw-7-7-09');
  const c=page.querySelector('canvas').getContext('2d');
  scaleCanvas(c);
  const input=page.querySelector('input');
  const [wavelength,state,velocity]=page.querySelectorAll('output');
  const lines=[410.289,434.168,486.268,656.461];
  const left=172,right=1432,x=nm=>left+(nm-380)*(right-left)/340;
  const paper='#fff7df',gold='#ffcf79',mint='#86ebdc';
  const spectrum=c.createLinearGradient(left,0,right,0);
  for(const [nm,color] of [[380,'#573582'],[405,'#8755db'],[435,'#4768f4'],[465,'#168dff'],[487,'#15cef3'],[513,'#2ed798'],[545,'#9add55'],[575,'#f2e750'],[595,'#ffac41'],[625,'#fb5436'],[660,'#e42c44'],[720,'#6e1635']]){
    spectrum.addColorStop((nm-380)/340,color);
  }
  function line(a,b,d,e,color,width=2){
    c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function label(s,a,b,color=paper,size=39){
    c.font=size+'px "Noto Sans CJK SC",sans-serif';c.textAlign='center';c.fillStyle=color;c.fillText(s,a,b);
  }
  function band(y,k){
    c.fillStyle=spectrum;c.fillRect(left,y,right-left,86);
    const shade=c.createLinearGradient(0,y,0,y+86);
    shade.addColorStop(0,'#07082855');shade.addColorStop(.5,'#fffac715');shade.addColorStop(1,'#07082855');
    c.fillStyle=shade;c.fillRect(left,y,right-left,86);
    for(let i=0;i<4;i++){
      const a=x(lines[i]*k);
      for(const [w,col] of [[25,'#03061126'],[15,'#03061155'],[8,'#050717']])line(a,y,a,y+86,col,w);
    }
  }
  let step;
  function draw(){
    const beta=Number(input.value)/1000;
    // Recession has negative V here. The last panel uses a scale factor only.
    const k=step===4?1.05:Math.sqrt((1-beta)/(1+beta));
    c.clearRect(0,0,1480,372);
    band(64,1);band(214,k);
    label('参考',72,121);label('观测',72,271);
    for(let i=0;i<4;i++){
      const a=x(lines[i]),b=x(lines[i]*k),col=i===3?gold:paper;
      label(['Hδ','Hγ','Hβ','Hα'][i],a,47,col,35);
      line(a,150,b,214,col,i===3?4:2);
      if(i===3){
        c.fillStyle=gold;c.beginPath();c.moveTo(b,225);c.lineTo(b-10,206);c.lineTo(b+10,206);c.fill();
      }
    }
    for(let nm=380;nm<=720;nm+=10){
      const major=nm%50===0;
      line(x(nm),302,x(nm),major?321:311,major?paper:'#54858c');
      if(major)label(nm,x(nm),358,paper,32);
    }
    label('λ / nm',72,354,mint,32);
    wavelength.value='656.5 nm → '+(lines[3]*k).toFixed(1)+' nm';
    state.value=step===4?'宇宙学红移　z = 0.05':beta>0?'靠近 · 蓝移':beta<0?'远离 · 红移':'相对静止';
    state.style.color=k>1?'#ff9980':k<1?'#8fcaff':mint;
    velocity.value=(beta<0?'−':beta>0?'+':'')+Math.abs(beta).toFixed(3);
  }
  input.oninput=draw;input.onpointerup=()=>input.blur();
  page.querySelector('button').onclick=e=>{e.currentTarget.blur();input.value=0;draw()};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.fragment.visible').length;
    page.dataset.step=step;input.value=[0,40,-40,-40,0][step];draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
