import {prepareArt,finishArt} from '../../../shared/components/prepare-art.js';
const el=id=>document.getElementById('alt-'+id);

// Seeded cloud bands and a grazing light over the illustrated horizon.
function* paintEarth(){
  let seed=71;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const map=new Float32Array(65536);
  for(let i=0;i<map.length;i++)map[i]=random();
  const at=(x,y)=>map[(x&255)+256*(y&255)];
  function noise(x,y){
    const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;
    return (1-b)*((1-a)*at(i,j)+a*at(i+1,j))+b*((1-a)*at(i,j+1)+a*at(i+1,j+1));
  }
  for(const name of ['dawn','earth']){
    const sky=name==='dawn';
    const canvas=el(name),ctx=canvas.getContext('2d');
    const {width:w,height:h}=canvas;
    const image=ctx.createImageData(w,h);
    for(let j=0;j<h;j++){
      if(j%4===0)yield;
      for(let i=0;i<w;i++){
        const x=(i-w/2)/250,y=(j-250)/250;
        const z=Math.sqrt(Math.max(0,1-x*x-y*y));
        const depth=sky?j-328-(i-605)**2/5400:250*(1-Math.hypot(x,y));
        if(!sky&&depth<0)continue;
        const sun=sky?Math.exp(-((i-615)**2/42000+(j-330)**2/2300)):0;
        const k=4*(j*w+i);
        let red,green,blue;
        if(depth<0){
          const haze=Math.exp(depth/23);
          const line=Math.exp(depth/5);
          red=3+10*haze+160*line;
          green=12+105*haze+130*line;
          blue=29+196*haze+80*line;
        }else{
          const u=sky?i/73:Math.atan2(x,z)*4;
          const v=sky?Math.sqrt(depth)*1.15:y*5;
          const swirl=v+.86*Math.sin(u+.45*v)+noise(u,v);
          const land=noise(u*.64,swirl*.71)+.22*noise(u*2,v*2)>.73;
          const f=noise(u*2,swirl*2)*.48+noise(u*7,v*7)*.25+noise(u*19,v*21)*.17+random()*.1;
          const cloud=Math.min(1,Math.max(0,(f-.45)*3.45));
          const light=sky?Math.exp(-depth/165):.13+.91*Math.max(0,.74*z-.56*x-.37*y);
          const rim=Math.exp(-depth/(sky?27:7));
          red=4+light*((land?55:5)+cloud*158)+rim*139;
          green=15+light*((land?106:76)+cloud*132)+rim*148;
          blue=29+light*((land?102:150)+cloud*96)+rim*122;
        }
        image.data[k]=red+sun*420;
        image.data[k+1]=green+sun*200;
        image.data[k+2]=blue+sun*80;
        image.data[k+3]=255;
      }
    }
    ctx.putImageData(image,0,0);
    if(sky){
      for(let i=0;i<530;i++){
        ctx.fillStyle='rgba(222,243,255,'+(random()*.7)+')';
        ctx.fillRect(random()*w,random()*315,1.6,1.6);
      }
    }
  }
}

export function bindAltitude(deck){
  const slide=document.getElementById('dyn-2-2-03');
  const lab=slide.querySelector('.alt-lab');
  const slider=el('slider');
  const votes=lab.querySelectorAll('.alt-vote button');
  const presets=lab.querySelectorAll('.alt-controls button');
  let painted=prepareArt(paintEarth);
  const R=6370,g0=9.8;
  const ratio=u=>1/(1+u)**2;
  const X=u=>115+540*u,Y=p=>705-540*p;
  function mark(x,y,value,anchor){
    const label=document.createElementNS('http://www.w3.org/2000/svg','text');
    label.setAttribute('x',x);label.setAttribute('y',y);
    label.setAttribute('text-anchor',anchor);
    label.textContent=value;
    el('marks').append(label);
  }
  let grid='';
  mark(90,741,'0','end');
  for(const u of [.25,.5,.75,1]){
    grid+='M115 '+Y(u)+'H655M'+X(u)+' 165V705';
    mark(94,Y(u)+11,u,'end');
    mark(X(u),750,u,'middle');
  }
  el('grid').setAttribute('d',grid);
  const curve=Array.from({length:541},(_,i)=>[X(i/540),Y(ratio(i/540))].join(' ')).join('L');
  el('path').setAttribute('d','M'+curve);
  el('fill').setAttribute('d','M'+curve+'V705H115Z');
  function draw(){
    const h=slider.valueAsNumber,u=h/R,p=ratio(u);
    el('point').setAttribute('cx',X(u));
    el('point').setAttribute('cy',Y(p));
    el('cross').setAttribute('d','M115 '+Y(p)+'H'+X(u)+'V705');
    el('height').value='= '+h+' km';
    el('value').value='≈ '+(g0*p).toFixed(2)+' m/s²';
    el('percent').value='约为地表值的 '+(p*100).toFixed(1)+'%';
    slider.setAttribute('aria-valuetext',h+' 千米');
    presets.forEach((b,i)=>b.setAttribute('aria-pressed',String(h===[0,400,R][i])));
  }
  function vote(index){
    votes.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    el('reply').value=['漂浮时，地球还在吸引航天员吗？','先比较离地高度和地球半径。','试着用平方反比定律验证。'][index]??'先估计，再计算。';
  }
  votes.forEach((button,i)=>button.onclick=e=>{if(e.detail)button.blur();vote(i);});
  presets.forEach((button,i)=>button.onclick=e=>{if(e.detail)button.blur();slider.value=[0,400,R][i];draw();});
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    if(!painted){finishArt(paintEarth());painted=true;}
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(!step)vote(-1);
    slider.value=400;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
