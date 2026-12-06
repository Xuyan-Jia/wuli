// Two coherent point sources: equal-amplitude scalar model, not a photograph.
// All distances use the same arbitrary spatial unit. Colour and edge taper are artistic.
const canvas = document.getElementById('interference-field');
const slider = document.getElementById('phase');
const output = document.getElementById('phase-value');
const reset = document.getElementById('phase-reset');
const ctx = canvas.getContext('2d', {alpha:false});
const w = canvas.width, h = canvas.height, size = w*h;
const separation = 1.1, wavelength = .19, scale = w/4.2;
const real = new Float32Array(size), imag = new Float32Array(size), taper = new Float32Array(size);
const image = ctx.createImageData(w,h);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=(x-w/2)/scale,v=(y-h/2)/scale,k=y*w+x;
  const r1=Math.hypot(u+separation/2,v),r2=Math.hypot(u-separation/2,v);
  const phase=2*Math.PI*(r2-r1)/wavelength;
  real[k]=Math.cos(phase);imag[k]=Math.sin(phase);
  taper[k]=Math.max(0,Math.min(1,(1-Math.pow(Math.abs(u)/2.12,4))*(1-Math.pow(Math.abs(v)/1.58,4))));
}
function draw(){
  const angle=Number(slider.value),phi=angle*Math.PI/180,c=Math.cos(phi),s=Math.sin(phi);
  output.value=angle+'°';
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const k=y*w+x,p=4*k;
    const I=Math.max(0,Math.min(1,.5*(1+real[k]*c-imag[k]*s)));
    const value=Math.pow(I,2.5)*taper[k];
    const warm=.5+.5*Math.sin((x/w-.5)*Math.PI);
    image.data[p]=16+value*(61+153*warm);
    image.data[p+1]=27+value*(147+28*warm);
    image.data[p+2]=33+value*(153-51*warm);
    image.data[p+3]=255;
  }
  ctx.putImageData(image,0,0);
  for(const sign of [-1,1]){
    const x=w/2+sign*separation/2*scale,y=h/2;
    ctx.beginPath();ctx.arc(x,y,5,0,2*Math.PI);ctx.fillStyle='#fff0bc';ctx.fill();
    ctx.beginPath();ctx.arc(x,y,10,0,2*Math.PI);ctx.strokeStyle='#fff0bc';ctx.lineWidth=1;ctx.stroke();
  }
}
let frame=0;
function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);}
slider.addEventListener('input',schedule);
reset.addEventListener('click',()=>{slider.value='0';schedule();});
draw();
