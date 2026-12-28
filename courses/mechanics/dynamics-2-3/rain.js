import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
// Gunn & Kinzer (1949). Equivalent diameter in mm, terminal speed in m/s.
const samples=[2.06,2.47,3.27,4.03,4.64,5.17,5.65,6.09,6.49,6.90,7.27,7.57,7.82,8.06,8.26,8.44,8.60,8.72,8.83,8.92,8.98,9.03,9.07,9.09,9.12,9.14,9.16];
const diameter=i=>i===0 ? .5 : (i+2)/5;
const el=id=>document.getElementById('rain-'+id);

function shower(){
  const c=el('land').getContext('2d');
  scaleCanvas(c);
  let seed=2304;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function stroke(d,color,w=1){
    c.strokeStyle=color;c.lineWidth=w;c.stroke(new Path2D(d));
  }
  function fill(d,color){c.fillStyle=color;c.fill(new Path2D(d))}
  const sky=c.createLinearGradient(0,0,0,900);
  for(const [h,col] of [[0,'#112c41'],[.46,'#416679'],[.72,'#afc3bc'],[.82,'#668995'],[1,'#25465c']])sky.addColorStop(h,col);
  c.fillStyle=sky;c.fillRect(0,0,1600,900);
  for(let j=0;j<4;j++){
    const base=469+j*60;
    let d='M0 728';
    for(let x=0;x<=1600;x+=4){
      const y=base+38*Math.sin(x/103+j*3)+28*Math.sin(x/48+j)+10*Math.sin(x/17)+rand()*7;
      d+='L'+x+' '+y;
    }
    fill(d+'V728Z',['#8caaaf66','#abc1be80','#355e6c99','#284658bb'][j]);
  }
  for(let n=0;n<680;n++){
    const x=rand()*1600,y=726+rand()*174;
    stroke('M'+x+' '+y+'h'+(4+rand()*70),'#d6ede044',rand()*2);
  }
  // Curved bridge deck, posts, stone arch and a single vermilion umbrella.
  const deck=x=>627+.00067*(x-1345)**2;
  fill('M780 841Q1345 413 1910 841V927H1570C1550 601 1120 604 1080 927H780Z','#142f3c');
  stroke('M1051 916C1092 568 1585 574 1601 923','#5b7679',6);
  for(let x=802;x<1630;x+=52){
    const y=deck(x);
    stroke('M'+x+' '+(y-62)+'v80','#112c38',10);
    fill('M'+(x-8)+' '+(y-62)+'l8-10 8 10Z','#123343');
  }
  for(const dy of [0,-26,-55]){
    let d='M800 '+(deck(800)+dy);
    for(let x=805;x<=1610;x+=5)d+='L'+x+' '+(deck(x)+dy);
    stroke(d,'#0f2a37',dy===0?22:8);
    stroke(d,'#a5c4bf',1.6);
  }
  c.save();c.translate(1340,628);
  fill('M-24 0L-8-78Q5-105 22-77L35-12L17-13L25 0H13L4-11L-12 0Z','#081f2d');
  c.rotate(-.15);
  stroke('M0-152V-46','#3c2420',4);
  fill('M-107-87Q-79-138 0-143Q76-138 107-87Q0-105-107-87Z','#d8442a');
  for(let x=-90;x<100;x+=18)stroke('M0-143Q'+(x*.74)+'-131 '+x+' '+(-97+x*x*.00093),'#7c1e19',1.4);
  stroke('M-107-87Q-79-138 0-143Q76-138 107-87','#ff9060',3);
  c.restore();
  for(let i=0;i<2200;i++){
    const x=rand()*1650,y=rand()*1050-150,l=20+rand()*128;
    stroke('M'+x+' '+y+'l'+(-l*.23)+' '+l,i%3?'#e4f6f328':'#0a314126',.5+rand());
  }
  const wash=c.createLinearGradient(730,0,1120,0);
  wash.addColorStop(0,'#f6f2e8');wash.addColorStop(.32,'#f6f2e8f9');wash.addColorStop(1,'#f6f2e800');
  c.fillStyle=wash;c.fillRect(0,0,1600,900);
  for(let i=0;i<65000;i++){
    c.fillStyle=i%2?'#fefdec10':'#1538480e';c.fillRect(rand()*1600,rand()*900,1.4,1.4);
  }
}

export function bindRain(deck){
  const lab=document.querySelector('.rain'),slider=el('dia');
  shower();
  const x=d=>91+110*d,y=v=>265-22*v;
  const label=(a,b,t)=>`<text x="${a}" y="${b}" text-anchor="middle">${t}</text>`;
  let axes='<path d="M91 23V265H771" stroke="#193f48" stroke-width="3" fill="none"/>';
  for(const v of [0,5,10]){
    axes+=label(56,y(v)+11,v);
    if(v)axes+=`<path d="M91 ${y(v)}H750" stroke="#8cacaa" stroke-dasharray="6 8"/>`;
  }
  for(let d=1;d<=6;d++)axes+=label(x(d),306,d);
  el('chart').innerHTML=axes+label(180,32,'v<tspan dy="7" font-size="25">T</tspan><tspan dy="-7"> (m/s)</tspan>')+label(769,240,'d (mm)')+
    samples.map((v,i)=>`<circle cx="${x(diameter(i))}" cy="${y(v)}" r="5.5" fill="#146763"/>`).join('')+
    '<circle id="rain-ref" cx="311" cy="122.22" r="14" stroke="#134d51" stroke-width="3" fill="none"/><path id="rain-guide" stroke="#b43728" fill="none" stroke-width="2" stroke-dasharray="7 6"/><circle id="rain-point" r="11" fill="#b43728" stroke="#fff" stroke-width="2"/>';
  function show(){
    const i=+slider.value,d=diameter(i),v=samples[i],step=+lab.dataset.step;
    const X=x(d),Y=y(v);
    el('ref').style.display=step===4?'':'none';
    const percent=Math.round(100*Math.abs(v/samples[8]-1));
    el('compare').textContent=i===8?'参照雨滴的极限速度为 6.49 m/s。':
      '相比 2 mm 雨滴，极限速度'+(i>8?'增加':'减小')+'约 '+percent+'%。';
    el('guide').setAttribute('d',`M91 ${Y}H${X}V265`);
    el('point').setAttribute('cx',X);el('point').setAttribute('cy',Y);
    el('mm').value=d.toFixed(1)+' mm';
    slider.setAttribute('aria-valuetext',el('mm').value);
    el('reading').textContent=step===2?'受力平衡':'极限速度 '+v.toFixed(2)+' m/s';
    // Exaggerated cross section, not a fit of the observed aspect ratio.
    const flat=Math.max(0,d-1)/4.6;
    const s=step===2 ? .88 : .6+.19*d;
    el('drop').setAttribute('transform',`translate(250 180) scale(${s} ${s*(1-.29*flat)})`);
    const bottom=100-24*flat,shoulder=55+42*flat;
    el('edge').setAttribute('d',`M-100 0C-100-133 100-133 100 0C100 ${55+18*flat} ${shoulder} ${bottom} 0 ${bottom}C${-shoulder} ${bottom} -100 ${55+18*flat} -100 0Z`);
  }
  slider.oninput=show;
  slider.onpointerup=()=>slider.blur();
  const votes=lab.querySelectorAll('button');
  for(const button of votes)button.onclick=e=>{
    for(const v of votes)v.setAttribute('aria-pressed',String(v===button));
    if(e.detail)button.blur();
  };
  function sync(){
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    slider.value=step===4?18:8;
    show();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
