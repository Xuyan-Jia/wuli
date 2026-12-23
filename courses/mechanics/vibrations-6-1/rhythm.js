// P05: two independent linear oscillators, real SI scales and one shared time axis.
const NS='http://www.w3.org/2000/svg';
const X=110,W=670,Y=375,YS=370,RAIL=477,RS=760,END=6;
const BASE={A:.2,k:20,m:1};
const clean=n=>Math.abs(n)<1e-10?0:n;
export function rhythmState({A,k,m,t}){
 const omega=Math.sqrt(k/m),T=2*Math.PI/omega,nu=1/T;
 return {A,k,m,t,omega,T,nu,x:clean(A*Math.cos(omega*t)),v:clean(-A*omega*Math.sin(omega*t))};
}
const sign=(n,d)=>Math.abs(n)<.5*10**(-d)?(0).toFixed(d):(n<0?'−':'+')+Math.abs(n).toFixed(d);
const tx=t=>X+W*t/END,yy=x=>Y-YS*x;
function node(tag,attrs={},content=''){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(content)e.textContent=content;return e}
function trace(p){return 'M'+Array.from({length:481},(_,j)=>{const t=END*j/480;return [tx(t),yy(rhythmState({...p,t}).x)].map(v=>v.toFixed(3)).join(' ')}).join(' L')}
export function initVibrationRhythm(deck){
 const slide=document.getElementById('mk-6-1-05');if(!slide)return;
 const get=id=>slide.querySelector('#vr-'+id),panels=[...slide.querySelectorAll('.vr-story>div')],scrub=get('scrub'),play=get('play'),as=get('A'),ks=get('k'),ms=get('m');
 let step=0,t=.28,A=.3,k=20,m=1,frame=0;
 const grid=get('gridlines'),ticks=get('ticks');
 for(let n=0;n<=6;n++){const x=tx(n);grid.append(node('path',{d:`M${x} 252V500`}));ticks.append(node('text',{x,y:526,'text-anchor':'middle'},String(n)))}
 for(let n=-3;n<=3;n++){const y=yy(n/10);grid.append(node('path',{d:`M110 ${y}H780`}));ticks.append(node('text',{x:99,y:y+9,'text-anchor':'end'},n===0?'0':sign(n/10,2)))}
 get('base-curve').setAttribute('d',trace(BASE));
 function draw(time){
  t=Math.max(0,Math.min(END,time));const s=rhythmState({A,k,m,t}),b=rhythmState({...BASE,t}),x=tx(t),top=yy(A),bottom=yy(-A),right=RAIL+RS*A,left=RAIL-RS*A;
  for(const [data,key] of [['amplitude','A'],['k','k'],['m','m'],['time','t'],['omega','omega'],['period','T'],['nu','nu'],['x','x'],['v','v']])slide.dataset[data]=s[key].toFixed(6);
  slide.dataset.baseX=b.x.toFixed(6);
  get('base-mass').setAttribute('cx',RAIL+RS*b.x);get('exp-mass').setAttribute('cx',RAIL+RS*s.x);
  get('rail-exp').setAttribute('x1',left);get('rail-exp').setAttribute('x2',right);
  get('endpoints').setAttribute('d',`M${left} 124V150 M${right} 124V150`);
  get('amp-rail').setAttribute('d',`M${RAIL} 160V174 M${RAIL} 167H${right} M${right} 160V174`);
  get('amp-rail-label').setAttribute('x',(RAIL+right)/2);
  get('envelopes').setAttribute('d',`M110 ${top}H780 M110 ${bottom}H780`);
  get('amp').setAttribute('d',`M801 ${top}H815 M808 ${top}V375 M801 375H815`);get('amp-label').setAttribute('y',(top+Y)/2+10);
  const end=tx(s.T);get('period-line').setAttribute('d',`M110 229H${end} M110 221V${top} M${end} 221V${top}`);get('period-label').setAttribute('x',(110+end)/2);
  for(const [id,cx] of [['period-start',X],['period-end',end]]){get(id).setAttribute('cx',cx);get(id).setAttribute('cy',top)}
  get('period-mark').setAttribute('visibility',step>=1?'visible':'hidden');get('one-sec').setAttribute('visibility',step===2?'visible':'hidden');
  get('cursor').setAttribute('d',`M${x} 251V500`);
  for(const [id,px] of [['base-dot',b.x],['exp-dot',s.x]]){get(id).setAttribute('cx',x);get(id).setAttribute('cy',yy(px))}
  get('x').textContent='x = '+sign(s.x,3)+' m';get('v').textContent='v = '+sign(s.v,2)+' m/s';get('period').textContent='T = '+s.T.toFixed(3)+' s';get('freq').textContent='ν = '+s.nu.toFixed(3)+' Hz';get('omega').textContent='ω = '+s.omega.toFixed(2)+' rad/s';
  get('v').hidden=step!==1;get('period').hidden=step===0;get('freq').hidden=step<2;get('omega').hidden=step<2;
  scrub.value=t;get('time').textContent='t = '+t.toFixed(3)+' s';play.textContent=frame?'暂停':t===END?'重播':t===0?'播放':'继续播放';
 }
 function redraw(){get('exp-curve').setAttribute('d',trace({A,k,m}));draw(t)}
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(time){stop();draw(time)}
 scrub.addEventListener('input',()=>seek(Number(scrub.value)));get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 play.addEventListener('click',()=>{if(frame){seek(t);play.blur();return;}const startT=t===END?0:t,start=performance.now();function tick(now){const q=Math.min(END,startT+(now-start)/2000);frame=q<END?requestAnimationFrame(tick):0;draw(q)}frame=requestAnimationFrame(tick);draw(startT);play.blur()});
 as.addEventListener('change',()=>{stop();A=Number(as.value);redraw();as.blur()});
 ks.addEventListener('change',()=>{stop();k=Number(ks.value);redraw();ks.blur()});ms.addEventListener('change',()=>{stop();m=Number(ms.value);redraw();ms.blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  stop();step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
  ks.disabled=step<3;ms.disabled=step<3;if(step<3){k=20;m=1;ks.value='20';ms.value='1'}
  t=[.28,rhythmState({A,k,m,t:0}).T,1,.6][step];get('note').textContent=['同一时间轴，实线为实验，虚线为基准。','T 标出两个相同的运动状态（x=A，v=0）。','浅铜色窗宽度为 1 s；频率 ν 即循环数率。','改变 k、m 或 A；对照基准的虚线节奏。'][step];redraw();
 }
 update();for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
