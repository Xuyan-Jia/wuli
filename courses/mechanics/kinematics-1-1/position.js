export function bindPositionStudy(deck){
 const slide=document.getElementById('mk-1-1-06');if(!slide)return;
 const $=s=>slide.querySelector(s),time=$('#p6-time'),play=$('#p6-play'),slow=$('#p6-slow'),fast=$('#p6-fast'),orbit=$('#p6-orbit');
 const R=2,TAU=2*Math.PI, cx=320,cy=195,r=153, ink='var(--e-ink)',muted='var(--e-muted)',rule='var(--e-rule)',gold='var(--e-gold)',vx='var(--e-x)',vy='var(--e-y)',vector='var(--e-vector)';let mult=1,raf=0,start=null,base=0;
 const point=(a,rr=r)=>[cx+rr*Math.cos(a),cy-rr*Math.sin(a)];
 const line=(a,b,c,w=1,dash='')=>`<path d="M${a.join(' ')}L${b.join(' ')}" stroke="${c}" stroke-width="${w}" fill="none"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
 const label=(x,y,s,c=muted,size=22,anchor='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${anchor}" stroke="var(--e-bg)" stroke-width="3" paint-order="stroke">${s}</text>`;
 const dot=(p,rr,c)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${rr}" fill="${c}" stroke="var(--e-bg)" stroke-width="2"/>`;
 const arrow=function arrow(a,b,c,w=2){const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<1)return '';const ux=(b[0]-a[0])/d,uy=(b[1]-a[1])/d,k=Math.min(w>=4?15:12,d*.4),half=w>=4?6:4.5,q=[b[0]-k*ux,b[1]-k*uy];return line(a,q,c,w)+`<path d="M${b.join(' ')}L${q[0]-half*uy} ${q[1]+half*ux}L${q[0]+half*uy} ${q[1]-half*ux}Z" fill="${c}"/>`;};
 const fixed=n=>(Math.abs(n)<.000005?0:n).toFixed(2).replace('-','−');
 const stage=()=>$('.eq-method:last-child').classList.contains('visible')?2:$('.eq-method:first-child').classList.contains('visible')?1:0;
 function circle(t,w,k){
 const a=w*t,P=point(a),O=[cx,cy],phi=a%TAU,axis='var(--e-axis)',track='var(--e-track)',tick='var(--e-tick)';
 let h=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${track}" stroke-width="2.6"/><circle cx="${cx}" cy="${cy}" r="${r+15}" fill="none" stroke="${tick}" stroke-width="1.1"/>`;
 for(let i=0;i<48;i++){const th=i*TAU/48;h+=line(point(th,r+5),point(th,r+(i%12===0?15:10)),i%12===0?track:tick,i%12===0?2:1.1)}
 h+=arrow([114,cy],[526,cy],axis,2.3)+arrow([cx,366],[cx,17],axis,2.3)+label(539,cy+6,'x',ink,26)+label(cx+17,23,'y',ink,26)+dot(O,4.5,ink)+label(cx-13,cy+23,'O',ink,22)+dot(point(0),4.5,axis)+label(cx+r+38,cy+35,'O′',ink,22);
 h+=arrow(point(2.10,r+25),point(2.29,r+25),gold,2.5)+label(158,44,'逆时针为正',muted,19);
 if(k>=1){
  if(phi>0.14&&phi<TAU-0.14){const q=point(phi,46);h+=`<path d="M${point(0,46).join(' ')}A46 46 0 ${phi>Math.PI?1:0} 0 ${q.join(' ')}" fill="none" stroke="${gold}" stroke-width="2.5"/>`;if(phi>.28&&phi<TAU-.28){const lab=point(phi/2,65);h+=label(lab[0]+(Math.abs(Math.cos(phi/2))<.18?14:0),lab[1]+6,'θ',gold,24);}}
  h+=line([P[0],cy],P,vx,2.5,'7 5')+line([cx,P[1]],P,vy,2.5,'7 5')+line(O,[P[0],cy],vx,4.3)+line(O,[cx,P[1]],vy,4.3)+arrow(O,P,vector,5);
  if(Math.abs(Math.sin(a))>.28&&Math.abs(Math.cos(a))>.28){const q=point(a,r*.57),nx=Math.sin(a),ny=Math.cos(a);h+=label(q[0]+16*nx,q[1]+16*ny+6,'r',vector,28);}
 }
 if(k>=2){if(a>=TAU-1e-8)h+=`<circle cx="${cx}" cy="${cy}" r="${r+15}" fill="none" stroke="${gold}" stroke-width="4.5" opacity=".67"/>`;if(phi>1e-7){const p=point(phi,r+15);h+=`<path d="M${point(0,r+15).join(' ')}A${r+15} ${r+15} 0 ${phi>Math.PI?1:0} 0 ${p.join(' ')}" fill="none" stroke="${gold}" stroke-width="5" stroke-linecap="round"/>`;}h+=label(160,352,'有向弧长 s',gold,23);}
 h+=dot(P,8.5,vector);const c=Math.cos(a),sn=Math.sin(a),lowerRight=c>.65&&sn<-.04,lx=P[0]+(lowerRight?-16:Math.abs(c)<.20?38:c<-.15?-19:19),ly=P[1]+(lowerRight?26:Math.abs(c)<.20?6:sn<-.6?27:-16);h+=label(lx,ly,'P',ink,25,lowerRight||c<-.15?'end':'start');h+=label(530,350,'R = 2 m',muted,21);return h;
}
 function render(){const t=Number(time.value),w=mult*Math.PI/3,k=stage();orbit.innerHTML=circle(t,w,k);$('#p6-clock').value=t.toFixed(1)+' s';$('#p6-xyout').value='('+fixed(R*Math.cos(w*t))+', '+fixed(R*Math.sin(w*t))+') m';$('#p6-sout').value='s = '+fixed(R*w*t)+' m';slow.setAttribute('aria-pressed',String(mult===1));fast.setAttribute('aria-pressed',String(mult===2));}
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;play.textContent='▶ 播放';play.setAttribute('aria-pressed','false');}
 function tick(now){if(start===null)start=now;time.value=String(Math.min(6,Math.round((base+(now-start)/1000)*10)/10));render();if(Number(time.value)>=6)stop();else raf=requestAnimationFrame(tick);}
 play.addEventListener('click',()=>{if(raf){stop();return;}if(Number(time.value)>=6)time.value='0';base=Number(time.value);start=null;render();play.textContent='Ⅱ 暂停';play.setAttribute('aria-pressed','true');raf=requestAnimationFrame(tick);});
 time.addEventListener('input',()=>{stop();render()});slow.addEventListener('click',()=>{stop();mult=1;render()});fast.addEventListener('click',()=>{stop();mult=2;render()});for(const e of [time,play,slow,fast])e.addEventListener('keydown',ev=>ev.stopPropagation());deck.on('fragmentshown',render);deck.on('fragmenthidden',render);deck.on('slidechanged',e=>{if(e.currentSlide!==slide)stop();render()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});render();
}
