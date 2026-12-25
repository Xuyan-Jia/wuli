export function bindHandwheel(deck){
  const page=document.getElementById('rb-5-2-03'),el=id=>document.getElementById('ax-'+id);
  const lines=el('lines'),answers=[...el('vote').children],prompt=el('answer').innerHTML;
  const orange='#ff925e',cyan='#87f5df',gold='#ffda74';
  let step,vertical=true,sign=1,answered=false;
  function add(parent,tag,attrs,label=''){
    const item=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))item.setAttribute(k,v);
    item.textContent=label;parent.append(item);return item;
  }
  for(let i=0;i<6;i++){
    add(el('spokes'),'path',{d:'M76 -2L271 2',transform:'rotate('+(36.86989765+i*60)+')'});
  }
  function label(x,y,s,color,sub){
    const t=add(lines,'text',{x,y,style:'fill:'+color},s);
    if(sub)add(t,'tspan',{dy:11,style:'paint-order:stroke'},sub);
  }
  function arrow(id,x,y,u,v,color,width=5){
    const length=Math.hypot(u,v);
    add(lines,'path',{id:'ax-'+id,transform:'translate('+x+' '+y+') rotate('+Math.atan2(v,u)*180/Math.PI+')',
      d:'M0 '+(-width)+'H'+(length-28)+'v-10L'+length+' 0l-28 '+(width+10)+'v-10H0Z',
      fill:color,stroke:'#0a2432','stroke-width':2});
  }
  function guide(x,y,u,v){
    add(lines,'path',{d:'M'+x+' '+y+'l'+u+' '+v,stroke:'#fff0cb','stroke-width':3,'stroke-dasharray':'8 7',fill:'none'});
  }
  function draw(){
    lines.replaceChildren();
    // Project radial, tangential and vertical unit vectors onto the same view.
    // e_r=(.8,.3), e_t=(.6,-.4), e_z=(0,-sqrt(3)/2).
    const x=228,y=85.5,k=Math.sqrt(3)/2;
    const ft=step?8*sign:0,fz=vertical?6:0;
    const tx=ft*30*.6,ty=-ft*30*.4,h=-fz*30*k;
    // r cross F = r (Ft e_z - Fz e_t)
    const mz=.30*ft,mx=-.30*fz*106*.6,my=.30*fz*106*.4,mh=-mz*106*k;
    if(ft&&fz){
      guide(x+tx,y+ty,0,h);guide(x,y+h,tx,ty);
      arrow('total',x,y,tx,ty+h,orange);
      label(x+tx+22,y+ty+h-12,'F',orange);
    }
    if(fz){
      arrow('lift',x,y,0,h,orange);
      label(x-59,y+h/2+26,'F',orange,'z');
    }
    if(ft){
      arrow('tangent',x,y,tx,ty,orange);
      label(x+tx+40,y+ty+(ft>0?28:52),'F',orange,'t');
    }
    if(step||answered){
      if(mx&&mh)guide(mx,my+mh,-mx,-my);
      if(mx){
        arrow('moment',0,0,mx,my+mh,cyan);
        label(mx-51,my+mh-10,'M',cyan,'O');
      }
      if(mh){
        arrow('projection',0,0,0,mh,gold);
        label(mh>0?-93:54,mh+12,'M',gold,'z');
      }
    }
    el('remove').textContent=vertical?'撤去轴向分力':'恢复轴向分力';
    el('report').innerHTML='|M<sub>O</sub>| = '+Math.hypot(.30*fz,mz).toFixed(2)+' N·m   M<sub>z</sub> = 2.40 N·m';
    el('product').innerHTML='M<sub>z</sub> = 0.30 × ('+(sign>0?'+8':'−8')+') = '+(sign>0?'+':'−')+'2.40 N·m';
    el('sense').textContent=sign>0?'逆时针转动趋势':'顺时针转动趋势';
  }
  el('remove').onclick=()=>{vertical=!vertical;draw();};
  el('reverse').onclick=()=>{sign*=-1;draw();};
  answers.forEach((button,i)=>button.onclick=()=>{
    answers.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    answered=true;
    el('answer').textContent=i?'作用线不经过轴心，有力矩。':'有。力矩水平，沿轴的分量为零。';
    if(!i)el('answer').append(document.createElement('br'),'它不能让轮绕竖直轴转起来。');
    if(i)el('answer').append(document.createElement('br'),'但它不能使轮绕竖直轴转动。');
    draw();
  });
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.ax-cues .visible').length;
    page.dataset.step=step;vertical=step!==2;sign=1;answered=false;
    answers.forEach(b=>b.removeAttribute('aria-pressed'));el('answer').innerHTML=prompt;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
