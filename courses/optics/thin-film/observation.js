import { thinFilmOpticalPath, thinFilmIntensity, refractionAngle } from '../../../shared/physics/optics.js';
// P17: sweep thickness, not optical time. P18: compare two domains of the same model.
const $=id=>document.getElementById(id),num=id=>Number($(id).value);
const rad=deg=>deg*Math.PI/180;
const color=(I)=>[16,27,33].map((v,k)=>Math.round(v+I*([233,198,129][k]-v)));
const x=88,y=250,w=780,h=211;
$('wv-curve').innerHTML=`<g fill="#526e73" font-size="21"><text x="0" y="22">I/Iₘₐₓ</text><text x="868" y="321" text-anchor="end">膜厚 d / nm</text></g><g stroke="#b9c8c3" stroke-width="1" fill="none">${[0,.5,1].map(v=>`<path d="M${x} ${y-h*v}H${x+w}"/>`).join('')}${[0,200,400,600,800,1000].map(v=>`<path d="M${x+w*v/1000} ${y-h}V${y}" stroke-opacity=".6"/>`).join('')}</g><g fill="#526e73" font-size="21">${[0,.5,1].map(v=>`<text x="${x-12}" y="${y-h*v+7}" text-anchor="end">${v}</text>`).join('')}${[0,200,400,600,800,1000].map(v=>`<text x="${x+w*v/1000}" y="282" text-anchor="middle">${v}</text>`).join('')}</g><path id="wv-graph" fill="none" stroke="#236e80" stroke-width="3.6"/><path id="wv-guide" stroke="#98602d" stroke-width="1.5" stroke-dasharray="5 5"/><circle id="wv-point" r="7" fill="#98602d" stroke="#f6f3eb" stroke-width="2"/>`;
let lastShape='';
function update(){
 const d=num('wv-d'),n=num('wv-n'),i=num('wv-i'),lambda=num('wv-lambda'),phase=num('wv-phase')*Math.PI;
 const intensity=v=>thinFilmIntensity(v,1,n,rad(i),lambda,phase),I=intensity(d),opl=thinFilmOpticalPath(d,1,n,rad(i)),r=refractionAngle(rad(i),1,n);
 const shape=[n,i,lambda,phase].join(',');if(shape!==lastShape){$('wv-graph').setAttribute('d',Array.from({length:801},(_,j)=>`${j?'L':'M'}${(x+w*j/800).toFixed(2)} ${(y-h*intensity(1000*j/800)).toFixed(2)}`).join(' '));lastShape=shape;}
 const px=x+w*d/1000,py=y-h*I;$('wv-guide').setAttribute('d',`M${px} ${y}V${py}`);$('wv-point').setAttribute('cx',px);$('wv-point').setAttribute('cy',py);
 $('wv-d-out').textContent=d+' nm';$('wv-n-out').textContent=n.toFixed(2);$('wv-i-out').textContent=i+'°';$('wv-value').textContent=I.toFixed(3);$('wv-opl').textContent=opl.toFixed(1)+' nm';$('wv-r').textContent=(r*180/Math.PI).toFixed(1)+'°';$('wv-swatch').style.background=`rgb(${color(I).join(',')})`;
}
let running=false,frame=0,last=0,position=0;
function stop(){running=false;cancelAnimationFrame(frame);$('wv-play').textContent='▶ 扫描膜厚';$('wv-play').setAttribute('aria-pressed','false');}
function tick(now){if(!running)return;position=(position+(last?Math.min(.1,(now-last)/1000)*100:0))%1001;last=now;$('wv-d').value=Math.round(position);update();frame=requestAnimationFrame(tick);}
$('wv-play').addEventListener('click',()=>{if(running){stop();return}running=true;position=num('wv-d');last=0;$('wv-play').textContent='Ⅱ 暂停扫描';$('wv-play').setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);});
for(const id of ['wv-d','wv-n','wv-i','wv-lambda','wv-phase'])$(id).addEventListener('input',()=>{if(id==='wv-d')stop();update()});
$('wv-reset').addEventListener('click',()=>{stop();for(const [id,v] of Object.entries({'wv-d':200,'wv-n':1.5,'wv-i':0,'wv-lambda':589.3,'wv-phase':1}))$(id).value=v;update()});update();
function map(id,angular){const canvas=$(id),ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,img=ctx.createImageData(W,H);for(let j=0;j<H;j++)for(let k=0;k<W;k++){const rho=Math.hypot(k+.5-W/2,j+.5-H/2)/(H/2-3);const I=angular?(rho<=1?thinFilmIntensity(60000,1,1.5,rad(15*rho),589.3,Math.PI):0):thinFilmIntensity(1000*k/(W-1),1,1.5,0,589.3,Math.PI);const rgb=color(I),p=4*(j*W+k);img.data.set([...rgb,255],p);}ctx.putImageData(img,0,0);if(angular){ctx.strokeStyle='#627d82';ctx.lineWidth=1;ctx.beginPath();ctx.arc(W/2,H/2,H/2-3,0,2*Math.PI);ctx.stroke();}}
map('wv-angular',true);map('wv-thickness',false);
export function bindObservationLifecycle(deck){deck.on('slidechanged',stop);deck.on('fragmenthidden',e=>{if(e.fragment.closest('#l4-observation-17'))stop()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});}
