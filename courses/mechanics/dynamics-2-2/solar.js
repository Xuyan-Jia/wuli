import {scaleCanvas} from '../../../shared/components/canvas-scale.js';
import {prepareArt,finishArt} from '../../../shared/components/prepare-art.js';
export function bindSolar(deck){
  const slide=document.getElementById('dyn-2-2-11');
  const lab=slide.querySelector('.solar');
  const el=id=>document.getElementById('sol-'+id);
  const art=el('art'),g=art.getContext('2d');
  scaleCanvas(g);
  const gold='#ffcc81',ice='#8aebff',white='#fff4dd',tau=2*Math.PI;
  let seed=207;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  const stars=Array.from({length:500},()=>[random()*850,random()*695,random()*1.4,random()*.64]);
  function disk(x,y,r,fill){
    g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=fill;g.fill();
  }
  function gradient(x,y,r,stops){
    const grad=g.createRadialGradient(x,y,0,x,y,r);
    stops.forEach(([t,c])=>grad.addColorStop(t,c));
    return grad;
  }
  function halo(x,y,r,c){
    disk(x,y,r,gradient(x,y,r,[[0,c],[1,c.slice(0,7)+'00']]));
  }
  function label(s,x,y,c=white,size=40){
    g.font=size+'px Georgia,"Noto Serif CJK SC",serif';
    g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y);
  }
  function arrow(x,y,d,c){
    g.save();g.translate(x,y);g.scale(Math.sign(d),1);
    const l=Math.abs(d);
    g.fillStyle=c;g.fillRect(0,-5,l-20,10);
    g.beginPath();g.moveTo(l-26,-15);g.lineTo(l,0);g.lineTo(l-26,15);g.fill();g.restore();
  }
  // Cached, seeded multi-scale surface texture. An illustration, not solar data.
  let sun;
  function* makeSun(){
    const sun=document.createElement('canvas');sun.width=sun.height=1080;
    const ctx=sun.getContext('2d'),img=ctx.createImageData(1080,1080);
    const samples=new Float32Array(65536);
    for(let i=0;i<samples.length;i++)samples[i]=random();
    function noise(x,y){
      const i=Math.floor(x),j=Math.floor(y),p=i+256*j;
      let u=x-i,v=y-j;u*=u*(3-2*u);v*=v*(3-2*v);
      return (samples[p&65535]*(1-u)+samples[(p+1)&65535]*u)*(1-v)+
        (samples[(p+256)&65535]*(1-u)+samples[(p+257)&65535]*u)*v;
    }
    for(let j=0;j<1080;j++){
      if(j%4===0)yield;
      for(let i=0;i<1080;i++){
        const r2=((i-540)**2+(j-540)**2)/540**2;
        if(r2>1)continue;
        const z=Math.sqrt(1-r2);
        const x=i+42*noise(i/86,j/86)+8*noise(j/19,i/19);
        const y=j+46*noise(i/99,j/99)+9*noise(j/15,i/15);
        let sum=0;
        for(let k=0;k<6;k++){
          const size=120/2**k;
          sum+=Math.abs(noise(x/size,y/size)-.5)*(.97-.07*k);
        }
        const h=(1.05-sum*.55+.19*random())*(.55+.59*z)+.75*Math.exp(-z*17);
        const p=4*(i+1080*j);
        img.data[p]=150+210*h;img.data[p+1]=5+260*h*h;
        img.data[p+2]=6+125*h**4;img.data[p+3]=255;
      }
    }
    ctx.putImageData(img,0,0);
    return sun;
  }
  function solarDisk(cut){
    if(!sun && !preparing)sun=finishArt(makeSun());
    g.save();g.translate(424,350);
    halo(0,0,414,'#ff6d0870');halo(0,0,322,'#ff720acc');
    g.globalCompositeOperation='lighter';
    for(let k=0;k<13;k++){
      g.rotate(k===0?.19:tau/13);
      for(let j=0;j<38;j++){
        const h=(22+48*Math.cos(3*k)**4)*(1+j/70);
        g.strokeStyle='rgba(253,97,14,'+(.028+.014*Math.sin(j))+')';
        g.lineWidth=1.8;g.beginPath();g.moveTo(238,-62+j*.9);
        g.bezierCurveTo(255+h,-76+j,259+h*.85,54-j*.59,233,51+j*.5);g.stroke();
      }
    }
    g.restore();
    if(sun)g.drawImage(sun,154,80,540,540);
    else disk(424,350,270,gradient(424,350,270,[[0,'#fff6bd'],[.85,'#ffaf31'],[1,'#ff6816']]));
    if(!cut)return;
    g.save();g.translate(424,350);
    g.beginPath();g.moveTo(0,0);g.arc(0,0,271,-.79,.79);g.closePath();g.clip();
    disk(0,0,271,'#311e27');disk(0,0,192,'#89382a');disk(0,0,70,'#ffeaab');
    g.restore();
    arrow(564,350,-106,gold);arrow(581,350,106,ice);
    label('引力',537,309,gold,36);label('压强差合力',642,416,ice,34);
    disk(572,350,9,white);
  }
  function particle(x,y,r,p,inside=false){
    const c=p?gold:ice;
    halo(x,y,r*1.62,p?'#f5833444':'#409ee955');
    disk(x,y,r,gradient(x-r*.33,y-r*.4,r*1.55,[[0,'#fff9dc'],[.28,c],[.57,p?'#d85522':'#23649c'],[.81,'#180e27'],[.94,c]]));
    if(!inside){label(p?'+':'n',x,y+r*.21,'#1a1527',r*.77);return;}
    for(let i=0;i<3;i++){
      const a=i*tau/3-Math.PI/2;
      const u=x+r*.49*Math.cos(a),v=y+r*.49*Math.sin(a);
      disk(u,v,r*.28,'#091329db');label((p?'uud':'udd')[i],u,v+12,white,40);
    }
  }
  function nucleus(inside){
    halo(422,340,326,'#7641ab73');
    for(let i=0;i<42;i++){
      g.beginPath();g.ellipse(425,347,276+i*.82,134+i*.98,(i-21)*.009,0,tau);
      g.strokeStyle='rgba(198,156,255,.21)';g.lineWidth=1;g.stroke();
    }
    particle(307,343,115,true,inside);particle(544,343,115,false,inside);
    label('质子',307,579,gold);label('中子',544,579,ice);
    label(inside?'价夸克组成示意':'氘核',425,103);
  }
  let ranges=false,step=0,cut=false,inside=false,after=false,question=0;
  const questions=[
    ['弹簧的弹力和滑动摩擦力主要源于哪种相互作用？',1,'原子间的电磁作用与量子效应共同决定接触力。'],
    ['什么使星际气体向内聚集，形成恒星？',0,'引力是长程作用，使大量物质聚集。'],
    ['自由中子发生 β⁻ 衰变，哪种相互作用使它转变为质子？',3,'弱相互作用还使它放出电子和电子反中微子。'],
    ['哪种相互作用的剩余效应将质子和中子束缚成氘核？',2,'核力是短程作用，在飞米尺度上有显著影响。']
  ];
  const answers=lab.querySelectorAll('.sol-answers button');
  function quiz(){
    el('query').textContent=questions[question][0];
    el('feedback').textContent='';
    el('next').textContent=question===3?'回到首问':'下一问';
    answers.forEach(b=>b.setAttribute('aria-pressed','false'));
  }
  function compare(){
    label('作用范围',425,120,white,45);
    const data=[
      ['引力','长程',gold],['电磁相互作用','长程',gold],
      ['核子间的核力','约 10⁻¹⁵ m',ice],['弱相互作用','约 10⁻¹⁸ m',ice]
    ];
    data.forEach(([name,range,color],i)=>{
      const y=232+i*109;
      g.fillStyle='#344355';g.fillRect(81,y+35,687,2);
      disk(105,y-14,9,color);
      label(name,288,y,white);label(range,628,y,color);
    });
  }
  function draw(){
    g.clearRect(0,0,850,900);
    for(const [x,y,r,a] of stars)disk(x,y,r,'rgba(255,241,219,'+a+')');
    let caption;
    if(step===4&&ranges){
      compare();
      caption='1 飞米 = 10⁻¹⁵ 米';
    }else if(step===0||step===4){
      solarDisk(step===0&&cut);
      caption=step===4?'从一颗恒星回到身边的力':cut?'太阳内部一小团物质的受力示意':'太阳整体　·　引力是长程作用';
      el('layer').textContent=cut?'看太阳外观':'看太阳内部';
    }else if(step===1){
      const r=el('dist').valueAsNumber;
      const x=425-105*r,d=160/r**2;
      label('两质子间的电斥力',425,115);
      particle(x,347,80,true);particle(850-x,347,80,true);
      arrow(x-84,347,-d,gold);arrow(850-x+84,347,d,gold);
      g.strokeStyle=ice;g.lineWidth=3;
      g.beginPath();g.moveTo(x,456);g.lineTo(x,489);g.lineTo(850-x,489);g.lineTo(850-x,456);g.stroke();
      label('r',425,537,ice,43);
      el('r').value=r.toFixed(1)+' r₀';
      caption='电斥力为参考间距 r₀ 时的 '+Number((1/r**2).toFixed(2))+' 倍';
    }else if(step===2){
      nucleus(inside);
      el('quark').textContent=inside?'看氘核':'看核子内的夸克';
      caption=inside?'u 为上夸克，d 为下夸克':'核子极近时，核力呈强烈排斥';
    }else{
      el('before').setAttribute('aria-pressed',String(!after));
      el('after').setAttribute('aria-pressed',String(after));
      if(after){
        halo(318,365,246,'#ae66da66');
        particle(232,367,85,true);particle(406,367,85,false);
        label('氘核',320,525);
        disk(599,206,19,gold);label('+',599,216,'#331526',33);
        label('正电子',608,154,gold);
        disk(662,467,9,ice);label('电子中微子',665,533,ice);
        caption='这一步极少发生，太阳消耗氢很慢';
      }else{
        particle(277,346,99,true);particle(573,346,99,true);
        label('质子',277,518,gold);label('质子',573,518,gold);
        caption='反应前　·　两个质子';
      }
    }
    el('again').textContent=ranges?'看太阳':'比较作用范围';
    el('caption').textContent=caption;
    art.setAttribute('aria-label',caption);
  }
  function click(node,fn){
    node.onclick=e=>{if(e.detail)node.blur();fn();draw();};
  }
  click(el('layer'),()=>cut=!cut);
  click(el('quark'),()=>inside=!inside);
  click(el('before'),()=>after=false);
  click(el('after'),()=>after=true);
  el('dist').oninput=draw;
  el('dist').onpointerup=()=>el('dist').blur();
  answers.forEach((b,i)=>click(b,()=>{
    answers.forEach((a,j)=>a.setAttribute('aria-pressed',String(i===j)));
    const [,correct,explanation]=questions[question];
    el('feedback').textContent=i===correct?explanation:'再想想，题目中的物质发生了什么变化？';
  }));
  click(el('next'),()=>{question=(question+1)%questions.length;quiz();});
  click(el('again'),()=>{ranges=!ranges;});
  const preparing=prepareArt(makeSun,texture=>{
    sun=texture;
    if(deck.getCurrentSlide()===slide)draw();
  });
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    ranges=cut=inside=false;after=true;question=0;el('dist').value=1.5;
    quiz();draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
