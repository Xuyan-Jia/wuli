// Thought question 6.7: displacement measured from b, not from the natural length at a.
const DL=16,YA=206,YB=350,SCALE=9,GX=489,GW=320,GY=279,GA=140/DL,CX=220;
const clean=n=>Math.abs(n)<1e-9?0:n;
const signed=(n,d=1)=>Math.abs(n)<.5*10**(-d)?(0).toFixed(d):(n<0?'−':'+')+Math.abs(n).toFixed(d);
export function liftedState(l1,u=0){
 const A=DL-l1,x0=-A,x=clean(-A*Math.cos(2*Math.PI*u)),phi=A>0?Math.PI:null;
 return {l1,u,A,x0,x,phi,stretch:DL+x};
}
function coil(end){
 const top=91,from=top+9,to=end-9,n=16,p=[[CX,top],[CX,from]];
 for(let i=1;i<n;i++)p.push([CX+(i%2===1?-23:23),from+(to-from)*i/n]);
 p.push([CX,to],[CX,end]);return 'M'+p.map(q=>q.map(x=>x.toFixed(3)).join(' ')).join(' L');
}
function bracket(cx,a,b){return `M${cx-6} ${a}H${cx+6} M${cx} ${a}V${b} M${cx-6} ${b}H${cx+6}`}
export function initLiftedSpring(deck){
 const slide=document.getElementById('mk-6-1-12');if(!slide)return;
 const get=id=>slide.querySelector('#vlt-'+id),panels=[...slide.querySelectorAll('.vlt-story>div')],amps=[...slide.querySelectorAll('[data-amp]')],phases=[...slide.querySelectorAll('[data-phase]')],lift=get('lift-slider'),ts=get('time-slider'),play=get('play');
 let step=0,l1=6,u=0,frame=0,ampChoice=null,phaseChoice=null,revealed=false;
 const show=(el,on)=>el.setAttribute('visibility',on?'visible':'hidden');
 function draw(){
  const s=liftedState(l1,u),c=YA+SCALE*l1,current=YB+SCALE*s.x,bar=328*l1/DL,rest=328-bar,moving=step===3;
  for(const k of ['l1','A','x0','x','u','stretch'])slide.dataset[k]=s[k].toFixed(8);slide.dataset.phi=s.phi===null?'undefined':String(s.phi);
  get('c-line').setAttribute('d',`M34 ${c}H424`);get('coil').setAttribute('d',coil(moving?current:c));
  get('mass').setAttribute('cy',moving?current:c);get('center').setAttribute('cy',moving?current:c);get('c-ghost').setAttribute('cy',c);show(get('c-ghost'),moving&&Math.abs(current-c)>2);
  get('c-label').setAttribute('y',c+8);
  get('ac').setAttribute('d',bracket(330,YA,c));get('cb').setAttribute('d',bracket(330,c,YB));
  get('ac-label').setAttribute('y',(YA+c)/2+10);get('cb-label').setAttribute('y',(c+YB)/2+10);get('cb-label').textContent=step===0?'?':'A';show(get('ac-label'),l1>=3);show(get('cb-label'),s.A>=3);
  for(const id of ['ab','ac','cb'])get(id).setAttribute('stroke-width',step===0&&(ampChoice==='ca'?'ac':ampChoice)===id?5:2.8);
  get('part-ac').setAttribute('width',bar);get('part-cb').setAttribute('x',481+bar);get('part-cb').setAttribute('width',rest);
  get('split').setAttribute('d',`M${481+bar} 202V263`);get('ac-bar-label').setAttribute('x',481+bar/2);get('cb-bar-label').setAttribute('x',481+bar+rest/2);get('cb-bar-label').textContent=step===0?'?':'A';
  show(get('ac-bar-label'),bar>=65);show(get('cb-bar-label'),rest>=60);
  get('right-delta1').textContent=l1+' cm';get('right-A').textContent=step===0?'?':s.A+' cm';
  if(moving){
   const p=Array.from({length:241},(_,i)=>[GX+GW*i/240,GY-GA*liftedState(l1,i/240).x]);get('wave').setAttribute('d','M'+p.map(q=>q.map(v=>v.toFixed(3)).join(' ')).join(' L'));
   const qx=GX+GW*u,qy=GY-GA*s.x;get('cursor').setAttribute('d',`M${qx} 139V419`);get('dot').setAttribute('cx',qx);get('dot').setAttribute('cy',qy);
   get('amp-lines').setAttribute('d',s.A===0?'':`M489 ${GY-GA*s.A}H809 M489 ${GY+GA*s.A}H809`);
  }
  lift.value=l1;ts.value=Math.round(u*1000);get('lift').textContent=l1+' cm';get('time').textContent=s.A===0?'无周期运动':'t/T = '+u.toFixed(3);ts.disabled=s.A===0;
  get('A').textContent='A = '+s.A+' cm';get('x').textContent=(moving?'x = ':'x₀ = ')+signed(moving?s.x:s.x0)+' cm';
  get('phi').textContent=s.A===0?'φ = 未定义':'φ = π';get('phi').hidden=step<2||(step===2&&!revealed&&s.A!==0);
  play.disabled=s.A===0;play.textContent=s.A===0?'无振动':frame?'暂停':u===1?'重播':u===0?'释放':'继续';
  if(step===2)get('cap').textContent=s.A===0?'c 与 b 重合 · 静止':'初始状态：负端，静止';
  if(step===3){get('cap').textContent=s.A===0?'c 与 b 重合 · 无振动':'一个周期，从负端开始';get('note').textContent=s.A===0?'c 与 b 重合，不振动；初相无定义。':'Δl₁ 改变，振幅随之改变；运动仍围绕 b。'}
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();u=Math.max(0,Math.min(1,q));draw()}
 function phaseUI(){
  const zero=l1===DL;
  for(const b of phases){b.disabled=revealed||zero;b.setAttribute('aria-pressed',String(Number(b.dataset.phase)===phaseChoice));if(revealed&&!zero)b.dataset.result=Number(b.dataset.phase)===2?'yes':'no';else delete b.dataset.result}
  get('phase-reveal').disabled=zero;get('phase-reveal').textContent=zero?'无初相':revealed?'重新判断':'核对';
  get('note').textContent=zero?'A = 0：静止，初相无定义，不能用 cos φ = x₀/A。':revealed?(phaseChoice===2?'正确：从负端静止释放，初相 π。':'初相 π（也可取 −π）；负端的余弦值为 −1。'):'先由负端位置与零初速确定余弦相位。';
 }
 lift.addEventListener('input',()=>{stop();l1=Number(lift.value);u=0;phaseChoice=null;revealed=false;if(step===2)phaseUI();draw()});
 ts.addEventListener('input',()=>seek(Number(ts.value)/1000));get('reset').addEventListener('click',()=>{seek(0);get('reset').blur()});
 play.addEventListener('click',()=>{if(l1===DL)return;if(frame){seek(u);play.blur();return}const startU=u===1?0:u,start=performance.now();function tick(now){u=Math.min(1,startU+(now-start)/5200);frame=u<1?requestAnimationFrame(tick):0;draw()}frame=requestAnimationFrame(tick);u=startU;draw();play.blur()});
 for(const b of amps)b.addEventListener('click',()=>{ampChoice=b.dataset.amp;for(const a of amps)a.setAttribute('aria-pressed',String(a===b));get('prediction').textContent='翻到下一拍核对';draw();b.blur()});
 for(const b of phases)b.addEventListener('click',()=>{phaseChoice=Number(b.dataset.phase);phaseUI();draw();b.blur()});
 get('phase-reveal').addEventListener('click',()=>{if(l1===DL)return;revealed=!revealed;if(!revealed)phaseChoice=null;phaseUI();draw();get('phase-reveal').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=i!==step);
  get('amp-choices').hidden=step!==0;get('setup').hidden=step===0;get('phase-choices').hidden=step!==2;get('controls').hidden=step!==3;get('values').hidden=step===0;
  get('lengths').style.display=step===3?'none':'';get('graph').style.display=step===3?'':'none';show(get('model-note'),step!==3);
  get('cap').textContent=['原长、静平衡、释放点','把总伸长分成两段','初始状态：负端，静止','一个周期，从负端开始'][step];
  get('note').textContent=['原题中 c 在 a、b 之间，无初速释放。',ampChoice===null?'cb = Δl − Δl₁，拖动 ca 观察振幅。':ampChoice==='cb'?'预测正确：cb 是上托距离，也是振幅。':'正确的是 cb；ca 是剩余伸长，不是振幅。','',''][step];
  if(step===0){l1=6;ampChoice=null;for(const b of amps)b.setAttribute('aria-pressed','false');get('prediction').textContent='先预测'}
  stop();u=0;phaseChoice=null;revealed=false;if(step===2)phaseUI();draw();
 }
 for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);update();
}
