import {bindSolar} from "./solar.js";
import {bindFluid} from "./fluid.js";
import {bindHaul} from "./haul.js";
import {bindBelt} from "./belt.js";
import {bindFriction} from "./friction.js";
import {bindHooke} from "./hooke.js";
import {bindLantern} from "./lantern.js";
import {bindFlexure} from './flexure.js';
import {bindAltitude} from './altitude.js';
import {bindAtlas} from './atlas.js';
import {createSlides} from '../../../shared/components/slides.js';
const el=id=>document.getElementById('grav-'+id);

// Fixed seed keeps the illustrated sky and the surfaces stable on every slide entry.
function illustrate(){
  let seed=30227;
  const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const sky=el('stars').getContext('2d');
  const haze=sky.createRadialGradient(775,300,0,775,300,820);
  haze.addColorStop(0,'#143147');haze.addColorStop(1,'#050c1a');
  sky.fillStyle=haze;sky.fillRect(0,0,1600,900);
  for(let i=0;i<6500;i++){
    const x=rng()*1600,y=i<1300?rng()*570:505-.23*x+(rng()+rng()+rng()-1.5)*170;
    const r=i%153===0?2.1:rng()*.95;
    sky.fillStyle=i%4?'#ceeeff':'#ffd4a0';
    sky.globalAlpha=(i<1300 ? .27 : .08)+rng()*(i<1300 ? .62 : .31);
    sky.beginPath();sky.arc(x,y,r,0,Math.PI*2);sky.fill();
    if(r>2){sky.fillRect(x-6,y-.5,12,1);sky.fillRect(x-.5,y-6,1,12);}
  }
  const paper=Float32Array.from({length:65536},()=>rng()-.5);
  const sample=(x,y)=>paper[(x&255)+256*(y&255)];
  function noise(x,y){
    const a=Math.floor(x),b=Math.floor(y);
    const u=x-a,v=y-b;
    return (1-v)*((1-u)*sample(a,b)+u*sample(a+1,b))+v*((1-u)*sample(a,b+1)+u*sample(a+1,b+1));
  }
  for(const id of ['sun','moon']){
    const gas=id==='sun',canvas=el(id),n=canvas.width;
    const ctx=canvas.getContext('2d'),img=ctx.createImageData(n,n);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const x=(2*i+1)/n-1,y=(2*j+1)/n-1,z2=1-x*x-y*y;
      if(z2<=0)continue;
      const z=Math.sqrt(z2),k=4*(j*n+i);
      const u=Math.atan2(x,z),v=Math.asin(.97*y+.22*x);
      const rough=noise(u*8,v*8)+.42*noise(u*32,v*32)+.18*noise(u*82,v*82);
      const lat=v+.048*rough+.024*Math.sin(u*4+6*v);
      const flow=.5+.22*Math.sin(17*lat)+.16*Math.sin(39*lat+1)+.12*Math.sin(113*lat)+.22*rough;
      const light=Math.max(0,-.81*x-.42*y+.39*z);
      const rim=(1-z)**3;
      const rgb=gas?[191+73*flow,88+147*flow,42+145*flow]:[145+100*rough,189+88*rough,210+76*rough];
      for(let c=0;c<3;c++){
        img.data[k+c]=rgb[c]*(.065+1.06*Math.sqrt(light))+rim*(gas?[139,86,41]:[58,137,192])[c]+[1,5,13][c]+(rng()-.5)*12;
      }
      img.data[k+3]=255;
    }
    ctx.putImageData(img,0,0);
  }
}

function bindGravity(deck){
  const slide=document.getElementById('dyn-2-2-01');
  const lab=slide.querySelector('.grav-lab');
  const options=lab.querySelectorAll('.grav-vote button');
  const slider=el('slider');
  function vote(index){
    options.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    el('reply').value=['质量影响加速度。再想想第三定律。','对。两个天体的加速度也一样大吗？','试着交换施力者和受力者。'][index]??'先判断，再说说你的依据。';
  }
  options.forEach((b,i)=>b.onclick=e=>{if(e.detail)b.blur();vote(i);});
  function position(id,x,y){
    el(id).style.left=x+'px';
    if(y!==undefined)el(id).style.top=y+'px';
  }
  function draw(){
    const step=Number(lab.dataset.step);
    const ratio=step===2?slider.valueAsNumber/100:1;
    const factor=1/(ratio*ratio);
    const half=step?280*ratio:250;
    const x=800-half,y=800+half;
    position('sun',x,step?337:353);
    position('moon',y,step?337:353);
    position('m1',x);position('m2',y);
    el('line').setAttribute('d','M'+x+' 337H'+y);
    const length=225*factor;
    for(const [id,start,sign] of [['left',x,1],['right',y,-1]]){
      const arrow=el(id);
      arrow.setAttribute('d','M0 -6H'+(length-27)+'V-16L'+length+' 0l-27 16V6H0Z');
      arrow.setAttribute('transform','translate('+start+' 337) scale('+sign+' 1)');
    }
    position('f12',x+Math.max(159,length*.74));
    position('f21',y-Math.max(105,length*.74));
    el('rule').setAttribute('d',step===3?'':'M'+x+' 480V544M'+y+' 420V544M'+x+' 532H'+y);
    el('r').setAttribute('d','M720 528H852V519L880 532l-28 13V536H720Z');
    el('ratio').value='= '+ratio.toFixed(2);
    el('result').value=ratio===2?'= 1/4':(Number.isInteger(factor*100)?'= ':'≈ ')+factor.toFixed(3);
    slider.setAttribute('aria-valuetext',ratio.toFixed(2)+' 倍');
  }
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  el('reset').onclick=e=>{if(e.detail)e.target.blur();slider.value=100;draw();};
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    if(!step)vote(-1);
    slider.value=200;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
try{
  illustrate();
  const deck=await createSlides();
  bindGravity(deck);
  bindAtlas(deck);
  bindAltitude(deck);
  bindFlexure(deck);
  bindLantern(deck);
  bindHooke(deck);
  bindFriction(deck);
  bindBelt(deck);
  bindHaul(deck);
  bindFluid(deck);
  bindSolar(deck);
  document.documentElement.removeAttribute('data-wuli-startup');
}catch(error){
  document.documentElement.dataset.wuliStartup='error';
  throw error;
}
