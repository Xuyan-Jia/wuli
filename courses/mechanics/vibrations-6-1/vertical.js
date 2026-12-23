// Textbook Example 6.2: ideal vertical spring, downward positive about static equilibrium.
const M=.20,K=10,A=.025,W=Math.sqrt(K/M),T=2*Math.PI/W,NU=1/T;
const Y0=208,L_SCALE=800,F_SCALE=55,clean=v=>Math.abs(v)<1e-10?0:v;
const signed=(v,d=2)=>Math.abs(v)<.5*10**(-d)?(0).toFixed(d):(v<0?'−':'+')+Math.abs(v).toFixed(d);
export function verticalState(g,x,u=0){
 const delta=M*g/K,P=M*g,f=-K*(delta+x),net=clean(P+f);
 return {g,u,x,delta,P,f,net,omega:W,T,nu:NU};
}
function coil(cx,end){
 const top=112,from=top+9,to=end-9,n=16;
 const p=[[cx,top],[cx,from]];
 for(let i=1;i<n;i++)p.push([cx+(i%2===1?-21:21),from+(to-from)*i/n]);
 p.push([cx,to],[cx,end]);return 'M'+p.map(q=>q.map(x=>x.toFixed(3)).join(' ')).join(' L');
}
function bracket(cx,a,b,w=6){return `M${cx-w} ${a}H${cx+w} M${cx} ${a}V${b} M${cx-w} ${b}H${cx+w}`}
export function initVerticalSpring(deck){
 const slide=document.getElementById('mk-6-1-11');if(!slide)return;
 const get=id=>slide.querySelector('#vvs-'+id),panels=[...slide.querySelectorAll('.vvs-story>div')],worlds=[...slide.querySelectorAll('[data-gravity]')],xs=get('x-slider'),ts=get('time-slider'),play=get('play');
 let step=0,u=0,x=0,g=9.8,frame=0;
 const show=(el,on)=>el.setAttribute('visibility',on?'visible':'hidden');
 get('natural-coil').setAttribute('d',coil(135,Y0));
 function arrow(key,cx,y,d,staticArrow=false){
  const line=get(staticArrow?'static-'+key:key),len=F_SCALE*d;
  line.setAttribute('d',`M${cx} ${y}V${y+len}`);
  if(!staticArrow){show(line,Math.abs(len)>1e-6);const marker=get(key+'-head'),n=Math.min(14,Math.max(.01,Math.abs(len)*.8));marker.setAttribute('markerWidth',n);marker.setAttribute('markerHeight',n)}
 }
 function draw(){
  const s=verticalState(g,x,u),eq=Y0+L_SCALE*s.delta,cy=eq+L_SCALE*x;
  for(const k of ['g','u','x','delta','P','f','net','omega','T','nu'])slide.dataset[k]=s[k].toFixed(9);
  get('static-coil').setAttribute('d',coil(372,eq));get('static-mass').setAttribute('transform',`translate(0 ${eq})`);
  get('equilibrium-line').setAttribute('d',`M60 ${eq}H834`);get('eq-label').setAttribute('y',eq+23);show(get('earth-reference'),step===3&&g===1.6);
  get('delta-bracket').setAttribute('d',bracket(237,Y0,eq));get('delta-label').setAttribute('y',(Y0+eq)/2+10);
  arrow('P',414,eq,s.P,true);arrow('f',330,eq,-s.P,true);get('static-P-label').setAttribute('y',Math.min(eq+F_SCALE*s.P+22,505));get('static-f-label').setAttribute('y',eq-F_SCALE*s.P-6);
  get('motion-coil').setAttribute('d',coil(626,cy));get('moving-mass').setAttribute('transform',`translate(0 ${cy})`);
  const top=eq-48,bottom=eq+54;get('axis').setAttribute('d',`M514 ${top}V${bottom} M509 ${bottom-10}L514 ${bottom}L519 ${bottom-10} M507 ${eq}H521`);
  get('axis-O').setAttribute('y',eq-7);get('axis-x').setAttribute('y',bottom+8);get('x-bracket').setAttribute('d',bracket(536,eq,cy,5));get('x-label').setAttribute('y',(eq+cy)/2+11);get('x-label').textContent=Math.abs(x)<1e-9?'0':'x';
  get('force-guide').setAttribute('d',`M653 ${cy}H822`);
  arrow('P',690,cy,s.P);arrow('f',749,cy,s.f);arrow('net',804,cy,s.net);const zero=s.net===0;get('net-zero').setAttribute('cy',cy);get('net-zero-label').setAttribute('y',cy+8);show(get('net-zero'),zero);show(get('net-zero-label'),zero);
  xs.value=Math.round(x*1000);ts.value=Math.round(u*1000);get('g').textContent='g = '+g.toFixed(1)+' m/s²';get('delta').textContent='δₛₜ = '+(s.delta*100).toFixed(1)+' cm';
  get('static-force-text').textContent=step===0?'P + f = 0':step===3?'g = '+g.toFixed(1)+' m/s²':step===1?'x 从 O 量起':'x = '+signed(x*100,1)+' cm';
  get('x-value').textContent='x = '+signed(x*100,1)+' cm';get('time').textContent='t/T = '+u.toFixed(3);
  get('period').textContent='T = '+T.toFixed(3)+' s';get('frequency').textContent='ν = '+NU.toFixed(3)+' Hz';
  get('force-P').textContent='P = '+signed(s.P)+' N';get('force-f').textContent='f = '+signed(s.f)+' N';get('force-net').textContent='Fᵣ = '+signed(s.net)+' N';
  play.textContent=frame?'暂停':u===1?'重播':u===0?'释放':'继续';
  for(const b of worlds)b.setAttribute('aria-pressed',String(Number(b.dataset.gravity)===g));
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();u=Math.max(0,Math.min(1,q));x=clean(A*Math.cos(2*Math.PI*u));draw()}
 xs.addEventListener('input',()=>{stop();x=Number(xs.value)/1000;draw()});
 ts.addEventListener('input',()=>seek(Number(ts.value)/1000));
 get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 play.addEventListener('click',()=>{if(frame){seek(u);play.blur();return}const startU=u===1?0:u,start=performance.now();function tick(now){const q=Math.min(1,startU+(now-start)/4200);u=q;x=clean(A*Math.cos(2*Math.PI*q));frame=q<1?requestAnimationFrame(tick):0;draw()}frame=requestAnimationFrame(tick);u=startU;x=clean(A*Math.cos(2*Math.PI*u));draw();play.blur()});
 for(const b of worlds)b.addEventListener('click',()=>{stop();g=Number(b.dataset.gravity);draw();b.blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
  for(const id of ['motion-title','motion-anchor','motion-coil','motion-group'])show(get(id),step>0);get('motion-group').style.display=step===0?'none':'';
  show(get('static-forces'),step===0);
  get('params').hidden=step>=2;get('displacement').hidden=step!==1;get('controls').hidden=step<2;get('world').hidden=step!==3;get('forces').hidden=step===0||step===3;
  get('cap').textContent=['同一轻弹簧，原长与静平衡','位移从静平衡量起','净回复力驱动简谐振动','改变重力，静平衡移动'][step];
  get('figure-note').textContent=step===0?'理想轻弹簧；两个力大小相等、方向相反。':'同一长度标尺；力箭头平移示意、共用力尺度。';
  get('note').textContent=['静伸长由重力与弹力平衡决定；不是振幅。','拖动位移，观察弹力与重力的差。','下拉 2.5 cm 后释放；演示慢放，t/T 为真实相位。','切换地球、月球，m、k 与相对平衡初态保持不变。'][step];
  stop();g=9.8;u=0;x=step===0?0:A;draw();
 }
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
