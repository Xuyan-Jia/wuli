const ink='#192e38',blue='#143eae',red='#b52916',green='#006553';
const ray=(a,r)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)];
const add=([x,y],[u,v])=>[x+u,y+v];
const line=(p,q,c,w=3,d='')=>`<path d="M${p}L${q}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const label=([x,y],s,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
function vector([x,y],[u,v],c,id,w=10){
  const l=Math.hypot(u,v);
  if(!l)return '';
  return `<path data-vector="${id}" transform="translate(${x} ${y}) rotate(${Math.atan2(v,u)*180/Math.PI})" fill="${c}" d="M0 ${-w/2}H${l-25}v-10L${l} 0l-25 ${10+w/2}v-10H0Z"/>`;
}
// A broken ring of colour outside the measured orbit.
function print(){
  const bands=[[0,52,286,14,'#e8a836'],[56,129,286,14,ink],[130,212,294,30,'#e76c42'],[213,266,286,14,blue],[270,336,286,14,'#e8a836'],[337,359,286,14,green]];
  return bands.map(([a,b,r,w,c])=>`<path d="M${ray(a,r)}A${r} ${r} 0 0 1 ${ray(b,r)}" fill="none" stroke="${c}" stroke-width="${w}"/>`).join('')+
    Array.from({length:120},(_,i)=>line(ray(i*3,260),ray(i*3,i%5?267:277),ink,i%5?1.5:3)).join('')+
    '<circle r="248" fill="none" stroke="#192e38" stroke-width="5"/><circle r="7" fill="#192e38"/>'+label([-28,45],'O');
}
export function bindOrbit(deck){
  const el=document.querySelector('#mk-1-4-09'),get=s=>el.querySelector(s),ratio=get('#ob-ratio');
  let step=0,place='top',braking=false;
  const select=(key,value)=>el.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===value));
  const art=get('.ob-art');
  art.innerHTML='<g transform="translate(1198 428)">'+print()+'<g class="ob-dynamic"></g></g>';
  function draw(){
    let g='';
    if(step<3){
      const angle=step<2?180:place==='top'?270:360;
      const p=ray(angle,248);
      g+=vector([-335,0],[677,0],ink,'x',3)+vector([0,330],[0,-667],ink,'y',3)+label([332,49],'x')+label([35,-318],'y');
      g+=label([-244,-29],'−4')+label([246,50],'4')+label([34,-230],'4');
      // Keep the velocity tangent while travelling between the two sample points.
      const arrowGroup=`<g class="ob-hand" style="transform:rotate(${angle}deg)">`+
        vector([248,0],[0,-174],blue,'v')+(step?vector([248,0],[-134,0],red,'a'):'')+'<circle cx="248" r="12" fill="#192e38"/></g>';
      g+=arrowGroup+label(add(p,ray(angle-90,206)),'v',blue);
      if(step)g+=label(add(ray(angle,152),angle===270?[34,0]:[0,-25]),'a',red);
      g+=label([0,372],'坐标单位　m');
    }else{
      const p=ray(-45,248),n=ray(135,128),q=Number(ratio.value),t=ray(45,128*q);
      const N=add(p,n),T=add(p,t),A=add(N,t);
      g+=line([0,0],p,ink,3,'8 8')+line(add(p,ray(225,200)),p,ink,3,'8 8');
      g+=vector(p,ray(45,211),blue,'v',17)+label([338,25],'v',blue)+label(add(p,[33,-16]),'M');
      g+=vector(p,n,green,'normal')+label(add(N,[-58,-14]),'a<tspan dy="10" font-size="32">n</tspan>',green);
      if(step===4||braking){
        if(q){
          g+=line(T,A,green,3,'9 7')+line(N,A,ink,3,'9 7');
          g+=vector(p,t,ink,'tangent',8)+label(add(T,[43,-21]),'a<tspan dy="10" font-size="32">τ</tspan>');
        }
        g+=vector(p,add(n,t),red,'total',q?10:7)+label(add(A,q>0?[0,49]:q<0?[-34,-15]:[25,39]),'a',red);
      }
      g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="11" fill="#192e38"/>';
      g+=label([0,372],step===3&&!braking?'法向分量指向 O':q===0?'合加速度与法向加速度重合':'虚线补全平行四边形');
      get('#ob-result').textContent=q>0? '加速，合加速度与速度成锐角。':q<0?'减速，合加速度与速度成钝角。':'此刻合加速度与速度垂直。';
    }
    get('.ob-dynamic').innerHTML=g;
  }
  el.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    b.blur();
    const {spin,place:next,brake}=b.dataset;
    if(spin){
      select('spin',spin);
      get('#ob-feedback').textContent=spin==='ccw'?'对，最左端的速度向下。':'顺时针绕行时，最左端的速度向上。';
    }
    if(next&&next!==place){
      const from=place==='top'?270:360;
      place=next;select('place',place);
      get('#ob-top').hidden=place!=='top';get('#ob-right').hidden=place!=='right';
      draw();
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        get('.ob-hand').animate([{transform:'rotate('+from+'deg)'},{transform:'rotate('+(from===270?0:270)+'deg)'}],{duration:800});
        get(".ob-dynamic").querySelectorAll("text").forEach(t=>t.animate([{opacity:0},{opacity:0,offset:0.86},{opacity:1}],800));
      }
    }
    if(brake){
      select('brake',brake);braking=brake==='against';ratio.value=-1;
      get('#ob-reply').textContent=braking?'对，切向加速度与速度反向。':'右下方与速度同向，速率会增大。';
      draw();
    }
  });
  ratio.oninput=draw;ratio.onpointerup=()=>ratio.blur();
  function update(){
    if(deck.getCurrentSlide()!==el)return;
    step=el.querySelectorAll('.fragment.visible').length;el.dataset.step=step;
    el.querySelectorAll('.ob-story>div').forEach((x,i)=>x.hidden=i!==step);
    place='top';braking=false;ratio.value=1;
    get('#ob-top').hidden=false;get('#ob-right').hidden=true;
    get('#ob-feedback').textContent=get('#ob-reply').textContent='';
    select('spin',null);select('brake',null);select('place',place);
    draw();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
