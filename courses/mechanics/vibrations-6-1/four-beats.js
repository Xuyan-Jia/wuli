// School exercise 1: four quarter-period states, plus one continuous time probe.
const NS='http://www.w3.org/2000/svg',A=.02,VM=.03,W=VM/A,T=2*Math.PI/W,AM=A*W*W;
const clean=x=>Math.abs(x)<1e-10?0:x;
const signed=(n,d)=>Math.abs(n)<.5*10**(-d)?(0).toFixed(d):(n<0?'−':'+')+Math.abs(n).toFixed(d);
const compact=(n,d)=>Math.abs(n)<.5*10**(-d)?'0':signed(n,d);
export function fourBeatsState(u){
 const q=2*Math.PI*u,x=clean(-A*Math.sin(q)),v=clean(-VM*Math.cos(q)),a=clean(-W*W*x);
 return {u,t:u*T,x,v,a};
}
function node(tag,attrs={},text=''){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!=='')e.textContent=String(text);return e}
export function initFourBeats(deck){
 const slide=document.getElementById('mk-6-1-10');if(!slide)return;
 const get=id=>slide.querySelector('#vqb-'+id),panels=[...slide.querySelectorAll('.vqb-story>div')],scrub=get('scrub'),play=get('play');
 const jumps=[...slide.querySelectorAll('[data-beat]')],signs=[...slide.querySelectorAll('[data-sign]')],plate=[];
 let step=0,u=0,frame=0,choice=null,revealed=false;
 for(let i=0;i<4;i++){
  const cx=247+i*172,s=fourBeatsState(i/4),g=node('g',{id:'vqb-plate-'+i,'text-anchor':'middle'}),border=node('rect',{x:cx-80,y:62,width:160,height:267,rx:5,fill:'#e2ba7c','fill-opacity':.055,stroke:'#dfb777','stroke-width':1.7,visibility:'hidden'});
  const title=node('text',{x:cx,y:89,class:'vqb-time'},['0','T/4','T/2','3T/4'][i]),time=node('text',{id:'vqb-t-'+i,x:cx,y:117,class:'vqb-detail'},s.t.toFixed(2)+' s');
  const rail=node('path',{d:`M${cx-61} 151H${cx+61} M${cx-61} 145V157 M${cx} 142V160 M${cx+61} 145V157`,fill:'none',stroke:'#b6c5bb','stroke-width':2.1});
  const dot=node('circle',{id:'vqb-p-'+i,cx:cx+61*s.x/A,cy:151,r:9,fill:'#f2d498',stroke:'#223139','stroke-width':2});
  const x=node('text',{id:'vqb-x-'+i,x:cx,y:213,class:'vqb-num',fill:'#e9d8b6'},compact(s.x*100,0));
  const v=node('text',{id:'vqb-v-'+i,x:cx,y:265,class:'vqb-num',fill:'#86d5cf'},compact(s.v,3));
  const a=node('text',{id:'vqb-a-'+i,x:cx,y:318,class:'vqb-num',fill:'#efab76'},'?');
  const unknown=node('text',{x:cx,y:162,class:'vqb-num',fill:'#8d9b96'},'?');
  g.append(border,title,time,rail,dot,unknown,x,v,a);get('plates').append(g);plate.push({border,title,time,rail,dot,unknown,x,v,a,s});
 }
 const show=(el,v)=>el.setAttribute('visibility',v?'visible':'hidden');
 const accelShown=()=>step===3||(step===2&&revealed);
 function plates(){
  const active=Math.round(u*4)%4,aligned=Math.abs(u*4-Math.round(u*4))<1e-7;
  for(let i=0;i<4;i++){
   const p=plate[i],known=step>0||i===0;show(p.border,aligned&&i===active);show(p.time,step>0||i===0);show(p.dot,known);show(p.unknown,!known);
   p.x.textContent=known?compact(p.s.x*100,0):'—';p.v.textContent=known?compact(p.s.v,3):'—';
   p.a.textContent=accelShown()?compact(p.s.a,3):'?';
  }
 }
 function vector(key,x,y,val,max,on){
  const dx=84*val/max,zero=Math.abs(dx)<.001,line=get('vector-'+key),dot=get('zero-'+key),label=get('zero-'+key+'-label');
  line.setAttribute('d',`M${x} ${y}H${x+dx}`);show(line,on&&!zero);dot.setAttribute('cx',x);label.setAttribute('x',x+12);show(dot,on&&zero);show(label,on&&zero);
  const m=get(key+'head'),n=Math.min(14,Math.max(.01,Math.abs(dx)*.8));m.setAttribute('markerWidth',n);m.setAttribute('markerHeight',n);
 }
 function draw(q){
  u=Math.max(0,Math.min(1,q));const s=fourBeatsState(u),bx=496+252*s.x/A;
  for(const k of ['u','t','x','v','a'])slide.dataset[k]=s[k].toFixed(9);
  get('particle').setAttribute('cx',bx);get('guide').setAttribute('d',`M${bx} 407V510`);
  vector('v',bx,463,s.v,VM,true);vector('a',bx,499,s.a,AM,accelShown());show(get('a-question'),!accelShown());get('a-question').setAttribute('x',bx);
  scrub.value=Math.round(u*1000);get('time').textContent='t = '+s.t.toFixed(2)+' s';get('fraction').textContent='t/T = '+u.toFixed(3);
  get('x').textContent='x = '+signed(s.x*100,2)+' cm';get('v').textContent='v = '+signed(s.v,3)+' m/s';get('a').textContent='a = '+signed(s.a,3)+' m/s²';
  get('a').hidden=!accelShown();play.textContent=frame?'暂停':u===1?'重播':'播放';
  for(const b of jumps)b.setAttribute('aria-pressed',String(Math.abs(Number(b.dataset.beat)-u)<1e-8));
  plates();
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 function seek(q){stop();draw(q)}
 play.addEventListener('click',()=>{if(frame){seek(u);play.blur();return}const startU=u===1?0:u,start=performance.now();function tick(now){const q=Math.min(1,startU+(now-start)/6500);frame=q<1?requestAnimationFrame(tick):0;draw(q)}frame=requestAnimationFrame(tick);draw(startU);play.blur()});
 scrub.addEventListener('input',()=>seek(Number(scrub.value)/1000));
 get('reset').addEventListener('click',()=>{seek(step===2?.25:0);get('reset').blur()});
 for(const b of jumps)b.addEventListener('click',()=>{seek(Number(b.dataset.beat));b.blur()});
 function renderQuiz(){
  for(const b of signs){b.setAttribute('aria-pressed',String(Number(b.dataset.sign)===choice));b.disabled=revealed;if(revealed)b.dataset.result=Number(b.dataset.sign)===1?'yes':'no';else delete b.dataset.result}
  get('reveal').textContent=revealed?'重新判断':'核对';get('values').hidden=!revealed;
  get('note').textContent=revealed?(choice===1?'正确：负端位置，正向最大加速度。':choice===null?'负端位置，a = +aₘ；平衡处 a = 0。':'负端不是负加速度：回复加速度指向 O。'):'先判断 T/4 的 a；核对后显示全表。';
  draw(.25);
 }
 for(const b of signs)b.addEventListener('click',()=>{choice=Number(b.dataset.sign);renderQuiz();b.blur()});
 get('reveal').addEventListener('click',()=>{revealed=!revealed;if(!revealed)choice=null;renderQuiz();get('reveal').blur()});
 function update(){
  if(deck.getCurrentSlide()!==slide){stop();return}
  step=slide.querySelectorAll('.fragment.visible').length;slide.dataset.step=String(step);panels.forEach((p,i)=>p.hidden=step!==i);
  get('controls').hidden=step!==1&&step!==3;get('jumps').hidden=step!==1&&step!==3;get('quiz').hidden=step!==2;get('values').hidden=step===0||step===2;
  get('cap').textContent=['由已知初态，推知其余三拍','四拍等时 · 位置与速度','停在负端 · 先判断加速度','四拍合起来 · 一个完整周期'][step];
  get('note').textContent=['仅给定第一拍的条件；其余三拍待求。','每拍 T/4 ≈ 1.05 s；v 箭长按 vₘ 归一化。','','箭长各按最大幅值归一化；零向量为点。'][step];
  choice=null;revealed=false;seek(step===2?.25:0);if(step===2)renderQuiz();
 }
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);update();
}
