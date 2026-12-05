/* P04/05/06/09/10: local SVG diagrams, lossless nondispersive model. */
const $=id=>document.getElementById(id), pi=Math.PI;
const blue='#286b82',gold='#9a651d',violet='#745698',ink='#192f3c',muted='#486273';
const line=(x1,y1,x2,y2,color=muted,width=2,extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
const text=(x,y,s,size=23,color=ink,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" ${extra}>${s}</text>`;
const path=(d,c,w=3,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const arrow=(x1,y1,x2,y2,c,w=4)=>{const a=Math.atan2(y2-y1,x2-x1),L=11;const bx=x2-L*Math.cos(a),by=y2-L*Math.sin(a);return line(x1,y1,x2,y2,c,w)+`<polygon points="${x2},${y2} ${bx+5*Math.sin(a)},${by-5*Math.cos(a)} ${bx-5*Math.sin(a)},${by+5*Math.cos(a)}" fill="${c}"/>`};
const ray=(pts,c)=>pts.slice(1).map((p,i)=>arrow(...pts[i],...p,c)).join('');
const rect=(x,y,w,h,c,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${rx}"/>`;
const value=id=>Number($(id).value);
function fill(id,out,format){const e=$(id);$(out).textContent=format(value(id));e.style.setProperty('--fill',`${100*(value(id)-Number(e.min))/(Number(e.max)-Number(e.min))}%`)}
function listen(ids,fn){ids.forEach(id=>$(id).addEventListener('input',fn));fn()}
function click(id,fn){$(id).addEventListener('click',e=>{fn();if(e.detail)e.currentTarget.blur()})}
function wave(fn,a,b,cy,scale=30){return Array.from({length:401},(_,j)=>{const u=j/400;return `${j?'L':'M'}${(a+(b-a)*u).toFixed(2)} ${(cy-scale*fn(u)).toFixed(2)}`}).join(' ')}
// P04: x increases to the right, y increases downward. Tangential direction preserved.
let showSecond=true;
function drawRays(){
 const i=value('ray-angle')*pi/180,n=value('ray-index'),r=Math.asin(Math.sin(i)/n),d=value('ray-thickness');
 const A=[258,151],B=[A[0]+d*Math.tan(r),A[1]+d],C=[A[0]+2*d*Math.tan(r),A[1]];
 const top=24, dy=A[1]-top, run=dy*Math.tan(i);
 let s=rect(12,151,776,d,'#dbe9e9')+rect(12,151+d,776,338-151-d,'#e9e1ce')+line(12,151,788,151,muted)+line(12,151+d,788,151+d,muted);
 s+=text(22,32,'空气  n₁ = 1',22)+text(22,181,`薄膜  n₂ = ${n.toFixed(2)}`,22)+text(22,330,'基底  n₃（示意）',21);
 s+=line(A[0],50,A[0],151+d,muted,1.5,'stroke-dasharray="5 6"');
 s+=arrow(A[0]-run,top,...A,ink)+arrow(...A,A[0]+run,top,blue);
 const arc=(cx,cy,R,ang,down=false)=>{const sx=cx,sy=cy+(down?R:-R),ex=cx+(down?1:-1)*R*Math.sin(ang),ey=cy+(down?1:-1)*R*Math.cos(ang);return path(`M${sx} ${sy} A${R} ${R} 0 0 ${down?0:0} ${ex} ${ey}`,muted,1.5)};
 s+=arc(...A,43,i)+text(A[0]-22,98,'i',21)+text(A[0]+18,139,'A',19);
 if(showSecond){
   s+=ray([A,B,C,[C[0]+run,top]],gold)+arc(...A,45,r,true)+text(A[0]+8,218,'r',20)+text(B[0]+10,B[1]+22,'B',19)+text(C[0]+8,C[1]+26,'C',19);
 }
 s+=text(A[0]+run+8,top+15,'1',24,blue,'font-weight="600"');
 if(showSecond)s+=text(Math.min(766,C[0]+run+8),top+15,'2',24,gold,'font-weight="600"');
 s+=line(752,151,752,151+d,muted,1.7)+line(741,151,763,151,muted)+line(741,151+d,763,151+d,muted)+text(732,151+d/2+6,'d',23,muted,'text-anchor="end"');
 s+=text(400,355,`折射角 r = ${(r*180/pi).toFixed(1)}° · 膜厚与波长不按实际比例`,20,muted,'text-anchor="middle"');
 $('film-rays').innerHTML=s;
 fill('ray-angle','ray-angle-out',v=>`${v}°`);fill('ray-index','ray-index-out',v=>v.toFixed(2));fill('ray-thickness','ray-thickness-out',v=>`${v} 格`);
 for(const [id,on] of [['ray-one',!showSecond],['ray-two',showSecond]]){$(id).classList.toggle('is-selected',on);$(id).setAttribute('aria-pressed',String(on))}
}
listen(['ray-angle','ray-index','ray-thickness'],drawRays);click('ray-one',()=>{showSecond=false;drawRays()});click('ray-two',()=>{showSecond=true;drawRays()});click('ray-reset',()=>{$('ray-angle').value=35;$('ray-index').value=1.5;$('ray-thickness').value=90;showSecond=true;drawRays()});
// P05: two secondary cylindrical wavefronts, clipped to the right of the aperture.
function drawComparison(){
 let s=`<defs><clipPath id="young-right"><rect x="246" y="6" width="399" height="290"/></clipPath></defs>`+rect(10,6,640,290,'#faf9f3',8);
 for(let x=25;x<230;x+=37)s+=line(x,26,x,270,blue,2.2,'opacity=".48"');
 s+=arrow(32,147,212,147,ink,3)+line(244,12,244,85,ink,8)+line(244,99,244,191,ink,8)+line(244,205,244,289,ink,8);
 for(const [y,c] of [[92,blue],[198,gold]]){for(let R=35;R<490;R+=37)s+=`<circle cx="244" cy="${y}" r="${R}" fill="none" stroke="${c}" stroke-width="2" opacity=".55" clip-path="url(#young-right)"/>`;s+=`<circle cx="244" cy="${y}" r="5" fill="${c}"/>`}
 s+=line(625,15,625,285,ink,4)+text(635,314,'观察屏',22,muted,'text-anchor="end"')+text(235,314,'双缝',22,muted,'text-anchor="end"')+text(22,314,'同一入射波阵面',22,muted);
 $('young-diagram').innerHTML=s;
 let b=rect(12,12,636,285,'#faf9f3',8)+rect(12,148,636,94,'#dbe9e9')+line(12,148,648,148)+line(12,242,648,242);
 const A=[225,148],B=[265,242],C=[305,148];b+=arrow(112,15,...A,ink)+arrow(...A,338,15,blue)+ray([A,B,C,[418,15]],gold)+text(351,36,'1',23,blue)+text(431,36,'2',23,gold)+text(28,205,'透明薄膜',24)+text(20,315,'同一入射波的两部分',22,muted);
 $('split-diagram').innerHTML=b;
}
drawComparison();
// Animation only runs when explicitly requested; pause on slide change or hidden tab.
const animations=[];
function makePlay(button,time,update){let active=false,raf=0,previous=0,clock=0;const stop=()=>{active=false;cancelAnimationFrame(raf);$(button).textContent='▶ 播放';$(button).setAttribute('aria-pressed','false')};const tick=now=>{if(!active)return;const dt=previous?Math.min((now-previous)/1000,.1):0;previous=now;clock=(clock+dt/4)%1;$(time).value=clock;update();raf=requestAnimationFrame(tick)};click(button,()=>{if(active){stop();return}active=true;previous=0;clock=value(time);$(button).textContent='Ⅱ 暂停';$(button).setAttribute('aria-pressed','true');raf=requestAnimationFrame(tick)});$(time).addEventListener('pointerdown',stop);$(time).addEventListener('input',stop);animations.push(stop);return stop;}
// P06: same physical spatial window 3λ₀, same temporal frequency.
function drawMedium(){const n=value('medium-index'),t=value('medium-time'),x=151,w=605;let s='';for(const [j,idx,c] of [[0,1,muted],[1,n,blue]]){const y=92+146*j;s+=rect(x,y-47,w,94,j?'#dbe9e9':'#f9f7f0',5);for(let k=0;k<=6;k++)s+=line(x+k*w/6,y-45,x+k*w/6,y+45,'#adc2c5',1);s+=arrow(x,y,x+w+15,y,muted,1.5)+text(782,y+7,'x',21)+text(12,y-9,j?'介质':'真空',26)+text(12,y+23,`n = ${idx.toFixed(2)}`,22,muted)+path(wave(u=>Math.sin(2*pi*(3*idx*u-t)),x,x+w,y,31),c,3.5);
 const peak=x+w*(.25+t)/(3*idx),end=peak+w/(3*idx);s+=path(`M${peak} ${y-55} v-8 H${end} v8`,gold,2)+text((peak+end)/2,y-73,j?'λ₀/n':'λ₀',23,gold,'text-anchor="middle"');}
 s+=path(`M${x} 300 v12 H${x+w} v-12`,muted,2)+text(x+w/2,338,'相同空间窗口：3λ₀ · E/E₀',23,muted,'text-anchor="middle"');$('medium-waves').innerHTML=s;
 fill('medium-index','medium-index-out',v=>v.toFixed(2));fill('medium-time','medium-time-out',v=>v.toFixed(2));$('medium-speed').textContent=(1/n).toFixed(3);$('medium-lambda').textContent=(1/n).toFixed(3);
}
listen(['medium-index','medium-time'],drawMedium);const stopMedium=makePlay('medium-play','medium-time',drawMedium);click('medium-reset',()=>{stopMedium();$('medium-index').value=1.5;$('medium-time').value=0;drawMedium()});
// P09: wave phases measured at x=0. No artificial superposition across the interface.
function drawReflection(){const n1=value('reflect-n1'),n2=value('reflect-n2'),t=value('reflect-time'),r=(n1-n2)/(n1+n2),tr=2*n1/(n1+n2),R=r*r,T=n2/n1*tr*tr;const left=127,mid=449,right=771;let s=rect(left,24,mid-left,292,'#f5f2e9',4)+rect(mid,24,right-mid,292,'#dbe9e9',4)+line(mid,23,mid,319,muted,2,'stroke-dasharray="6 5"')+text(left+9,19,`n₁ = ${n1.toFixed(1)}`,22,muted)+text(mid+13,19,`n₂ = ${n2.toFixed(1)}`,22,muted);
 const rows=[{y:78,name:'入射 Eᵢ',a:left,b:mid,c:blue,f:u=>Math.cos(2*pi*(1.3*n1*(u-1)-t)),dir:1},{y:170,name:'反射 Eᵣ',a:left,b:mid,c:violet,f:u=>r*Math.cos(2*pi*(-1.3*n1*(u-1)-t)),dir:-1},{y:262,name:'透射 Eₜ',a:mid,b:right,c:gold,f:u=>tr*Math.cos(2*pi*(1.3*n2*u-t)),dir:1}];
 for(const row of rows){const {y,a,b,c,f,dir}=row;s+=text(6,y+6,row.name,22,c)+line(left,y,right,y,muted,1,'opacity=".42"')+path(wave(f,a,b,y,23),c,3.2);if(row.name!=='反射 Eᵣ'||Math.abs(r)>1e-10)s+=arrow(dir>0?a+16:b-16,y-34,dir>0?a+75:b-75,y-34,c,2.5);const v=f(dir===-1||row.name==='入射 Eᵢ'?1:0);s+=`<circle cx="${mid}" cy="${y-23*v}" r="4" fill="${c}"/>`}
 s+=text(mid,341,'x = 0 · 界面',22,muted,'text-anchor="middle"')+text(770,341,'x',22,muted);$('reflection-waves').innerHTML=s;
 fill('reflect-n1','reflect-n1-out',v=>v.toFixed(1));fill('reflect-n2','reflect-n2-out',v=>v.toFixed(1));fill('reflect-time','reflect-time-out',v=>v.toFixed(2));$('reflection-phase').textContent=Math.abs(r)<1e-10?'无反射 · 相位无定义':r<0?'π · 反相':'0 · 同相';$('reflection-R').textContent=`${(100*R).toFixed(1)}%`;$('reflection-T').textContent=`${(100*T).toFixed(1)}%`;
}
listen(['reflect-n1','reflect-n2','reflect-time'],drawReflection);const stopReflect=makePlay('reflect-play','reflect-time',drawReflection);click('reflect-swap',()=>{const a=value('reflect-n1');$('reflect-n1').value=value('reflect-n2');$('reflect-n2').value=a;drawReflection()});click('reflect-reset',()=>{stopReflect();$('reflect-n1').value=1;$('reflect-n2').value=2;$('reflect-time').value=0;drawReflection()});
// P10: boundary amplitudes, propagation directions, not literal field-vector lengths.
$('boundary-diagram').innerHTML=rect(8,8,316,185,'#f1eee5',6)+rect(324,8,318,185,'#dbe9e9',6)+line(324,8,324,194,muted,2)+text(25,36,'介质 n₁',24)+text(344,36,'介质 n₂',24)+arrow(64,84,315,84,blue)+arrow(315,144,64,144,violet)+arrow(333,84,605,84,gold)+text(130,70,'Eᵢ',24,blue)+text(130,173,'Eᵣ',24,violet)+text(470,70,'Eₜ',24,gold)+text(324,216,'x = 0',22,muted,'text-anchor="middle"');
export function bindExperimentLifecycle(deck){deck.on('slidechanged',()=>animations.forEach(stop=>stop()));document.addEventListener('visibilitychange',()=>{if(document.hidden)animations.forEach(stop=>stop())})}
