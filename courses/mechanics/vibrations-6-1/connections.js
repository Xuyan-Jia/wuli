// Example 6.3: ideal massless spring networks, common mass, constrained translation.
const M=.20,G=9.8,P=M*G,A=.02,L=70,S=900,FS=45,TOP_S=76,TOP_P=146,Y0=216;
const clean=n=>Math.abs(n)<1e-10?0:n;
export function connectedState(k1,k2,t=0,moving=false){
 const ks=k1*k2/(k1+k2),kp=k1+k2,ds=P/ks,dp=P/kp,delta1=P/k1,delta2=P/k2;
 const ws=Math.sqrt(ks/M),wp=Math.sqrt(kp/M),nus=ws/(2*Math.PI),nup=wp/(2*Math.PI);
 const xs=moving?clean(A*Math.cos(ws*t)):0,xp=moving?clean(A*Math.cos(wp*t)):0;
 const tension=ks*(ds+xs),s1=tension/k1,s2=tension/k2,p1=k1*(dp+xp),p2=k2*(dp+xp);
 return {k1,k2,t,ks,kp,ds,dp,delta1,delta2,ws,wp,nus,nup,xs,xp,tension,s1,s2,p1,p2};
}
function coil(cx,start,end){
 const from=start+7,to=end-7,n=14,p=[[cx,start],[cx,from]];
 for(let i=1;i<n;i++)p.push([cx+(i%2===1?-22:22),from+(to-from)*i/n]);
 p.push([cx,to],[cx,end]);return 'M'+p.map(q=>q.map(v=>v.toFixed(3)).join(' ')).join(' L');
}
function bracket(cx,a,b){return `M${cx-6} ${a}H${cx+6} M${cx} ${a}V${b} M${cx-6} ${b}H${cx+6}`}
export function initConnections(deck){
 const slide=document.getElementById('mk-6-1-13');if(!slide)return;
 const get=id=>slide.querySelector('#vsc-'+id),panels=[...slide.querySelectorAll('.vsc-story>div')],choices=[...slide.querySelectorAll('[data-connect]')],k1input=get('k1'),k2input=get('k2'),ts=get('time-slider'),play=get('play');
 let step=0,k1=20,k2=30,t=0,frame=0,choice=null;
 const show=(el,on)=>el.setAttribute('visibility',on?'visible':'hidden');
 function arrow(id,cx,y,F){get(id).setAttribute('d',`M${cx} ${y}V${y-FS*F}`)}
 function draw(){
  const s=connectedState(k1,k2,t,step===3),joint=TOP_S+L+S*s.s1,sy=Y0+S*(s.ds+s.xs),py=Y0+S*(s.dp+s.xp);
  for(const key of Object.keys(s))slide.dataset[key]=s[key].toFixed(9);
  get('series1').setAttribute('d',coil(213,TOP_S,joint));get('series2').setAttribute('d',coil(213,joint,sy));get('joint').setAttribute('cy',joint);
  get('parallel1').setAttribute('d',coil(570,TOP_P,py));get('parallel2').setAttribute('d',coil(710,TOP_P,py));
  get('s-mass').setAttribute('transform',`translate(0 ${sy})`);get('p-mass').setAttribute('transform',`translate(0 ${py})`);
  get('s1-label').setAttribute('y',(TOP_S+joint)/2+6);get('s2-label').setAttribute('y',(joint+sy)/2+6);
  get('s-d1').setAttribute('d',bracket(294,TOP_S+L,joint));get('s-d1-label').setAttribute('y',(TOP_S+L+joint)/2+10);
  get('s-d2').setAttribute('d',bracket(294,joint+L,sy));get('s-d2-label').setAttribute('y',(joint+L+sy)/2+10);
  get('s-total').setAttribute('d',bracket(395,Y0,sy));get('s-total-label').setAttribute('y',(Y0+sy)/2+10);
  get('p-total').setAttribute('d',bracket(818,Y0,py));get('p-total-label').setAttribute('y',(Y0+py)/2+10);
  // During oscillation, these two dotted horizontal lines are the static equilibrium datums.
  get('s-eq').setAttribute('d',`M42 ${Y0+S*s.ds}H417`);get('p-eq').setAttribute('d',`M439 ${Y0+S*s.dp}H834`);
  arrow('s-f1',147,joint,s.tension);arrow('s-f2',147,sy,s.tension);get('s-f1-label').setAttribute('y',joint-FS*s.tension/2+10);get('s-f2-label').setAttribute('y',sy-FS*s.tension/2+10);
  arrow('p-f1',515,py,s.p1);arrow('p-f2',766,py,s.p2);get('p-f1-label').setAttribute('y',py+30);get('p-f2-label').setAttribute('y',py+30);
  k1input.value=k1;k2input.value=k2;ts.value=Math.round(t*1000);get('k1-val').textContent=k1+' N/m';get('k2-val').textContent=k2+' N/m';
  get('ds').textContent='δₛ = '+(100*s.ds).toFixed(1)+' cm';get('dp').textContent='δₚ = '+(100*s.dp).toFixed(1)+' cm';
  get('ks').textContent='kₛ = '+s.ks.toFixed(1)+' N/m';get('kp').textContent='kₚ = '+s.kp.toFixed(1)+' N/m';
  get('component1').textContent=step===1?'δ₁ = '+(100*s.delta1).toFixed(1)+' cm':'F₁ = '+s.p1.toFixed(2)+' N';
  get('component2').textContent=step===1?'δ₂ = '+(100*s.delta2).toFixed(1)+' cm':'F₂ = '+s.p2.toFixed(2)+' N';
  get('nus').textContent='νₛ = '+s.nus.toFixed(2)+' Hz';get('nup').textContent='νₚ = '+s.nup.toFixed(2)+' Hz';
  get('time').textContent='t = '+t.toFixed(3)+' s';play.textContent=frame?'暂停':t===2?'重播':t===0?'释放':'继续';
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();t=Math.max(0,Math.min(2,q));draw()}
 for(const [el,key] of [[k1input,'1'],[k2input,'2']])el.addEventListener('input',()=>{stop();if(key==='1')k1=Number(el.value);else k2=Number(el.value);t=0;draw()});
 ts.addEventListener('input',()=>seek(Number(ts.value)/1000));get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 play.addEventListener('click',()=>{if(frame){seek(t);play.blur();return}const startT=t===2?0:t,start=performance.now();function tick(now){t=Math.min(2,startT+(now-start)/4000);frame=t<2?requestAnimationFrame(tick):0;draw()}frame=requestAnimationFrame(tick);t=startT;draw();play.blur()});
 for(const b of choices)b.addEventListener('click',()=>{choice=b.dataset.connect;for(const btn of choices)btn.setAttribute('aria-pressed',String(btn===b));get('prediction').textContent='下一拍核对';b.blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
  get('choices').hidden=step!==0;get('inputs').hidden=step===0;get('static').hidden=step===0||step===3;get('stiffness').hidden=step===0;get('kp').hidden=step===1;get('components').hidden=step!==1&&step!==2;get('controls').hidden=step!==3;get('frequency').hidden=step!==3;
  get('s-forces').style.display=step===1?'':'none';get('p-forces').style.display=step===2?'':'none';
  for(const id of ['s-d1','s-d1-label','s-d2','s-d2-label','s-total','s-total-label','p-total','p-total-label'])show(get(id),step!==3);
  for(const id of ['s-eq','p-eq'])show(get(id),step===3);
  get('s-caption').textContent=['等重 P，比较静伸长。','张力均为 P。','伸长相加。',''][step];
  get('p-caption').textContent=['横梁仅沿导向竖直平动。','横梁仅沿导向竖直平动。','两弹簧伸长同，承担力可不同。',''][step];
  get('note').textContent=['示意：两重物质量均为 0.20 kg，g = 9.8 m/s²。',choice===null?'串联同受力；改变 k₁、k₂ 观察伸长差异。':choice==='s'?'预测正确：串联静伸长较大，因此更软。':'串联更软，静伸长更大；比较同一质量。','试令 k₁ = k₂，得到教材两根相同弹簧的情形。','同一时钟、同质量、同振幅 2 cm，慢放比较。'][step];
  if(step===0){choice=null;k1=20;k2=30;for(const b of choices)b.setAttribute('aria-pressed','false');get('prediction').textContent='先选择'}
  seek(0);
 }
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
