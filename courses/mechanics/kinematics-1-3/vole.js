export function initVole(deck){
  const slide=document.getElementById('mk-1-3-03');
  const el=id=>slide.querySelector('#vo-'+id);
  const range=slide.querySelector('input');
  const svg=(parent,name,attrs,text='')=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',name);
    for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
    node.textContent=text;
    parent.append(node);
  };
  for(let i=1;i<110;i++){
    svg(slide.querySelector('#snow-stars'),'circle',{cx:i*691%1600,cy:i*i*23%720,r:i%4*.55+1,opacity:.16+(i%5)*.07,fill:'#e8fafb'});
  }
  for(let i=0;i<43;i++){
    const x=i*39;
    if(x>740&&x<1500)continue;
    const scale=.3+(i*17%11)/21;
    svg(slide.querySelector('#snow-woods'),'use',{href:'#snow-pine',transform:'translate('+x+' '+(805-182*scale)+') scale('+scale+')',color:i%2?'#396274':'#4a7685'});
  }
  const xy=(x,y)=>[922+5.5*x,283-5.5*y];
  const pos=t=>xy(-.31*t*t+7.2*t+28,.22*t*t-9.1*t+30);
  for(let n=-6;n<=8;n++){
    if(n===0)continue;
    const x=n>0;
    svg(el('grid'),'path',{d:x?'M'+xy(n*10,35)+'v577.5':'M'+xy(0,n*10)+'h440',stroke:'#9cd7dd55',fill:'none'});
    if(n%2===0)svg(el('grid'),'text',{x:x?xy(n*10,0)[0]:890,y:x?260:xy(0,n*10)[1]+10,'text-anchor':'middle'},String(n*10).replace('-','−'));
  }
  for(let n=1;n<=3;n++)svg(el('grid'),'path',{d:'M'+xy(0,n*10)+'h440',stroke:'#9cd7dd55'});
  for(let i=0;i<72;i++)svg(el('ticks'),'path',{d:'M0 -274v'+(i%3?9:20),stroke:'#a2d6d6','stroke-width':2,transform:'rotate('+5*i+')'});
  el('path').setAttribute('d','M'+Array.from({length:251},(_,i)=>pos(i/10)).join('L'));
  const angle=Math.atan2(2.5,-2.1);
  el('arc').setAttribute('d','M83 0A83 83 0 0 1 '+83*Math.cos(angle)+' '+83*Math.sin(angle));
  const show=(id,on)=>el(id).style.display=on?'':'none';
  const votes=slide.querySelectorAll('.vole-vote button');
  const feedback=slide.querySelector('output');
  function draw(t){
    const step=Number(slide.dataset.step);
    const [x,y]=pos(t);
    const vx=7.2-.62*t,vy=.44*t-9.1;
    const scale=step===5?13:32;
    el('dot').setAttribute('cx',x);
    el('dot').setAttribute('cy',y);
    el('r').setAttribute('d','M922 283L'+[x,y]);
    el('vector').setAttribute('d','M'+[x,y]+'l'+[vx*scale,-vy*scale]);
    const fmt=n=>Math.abs(n)<.005?'0.00':n.toFixed(2).replace('-','−');
    el('now').textContent='t = '+t.toFixed(2)+' s';
    range.setAttribute('aria-valuetext',el('now').textContent);
    el('caption').textContent=['蓝色箭头表示位矢','金色箭头表示速度','速度沿切线指向左下方','把速度箭头平移到原点','从 x 轴正向顺时针转约 130°',
      '速度分量　('+fmt(vx)+', '+fmt(vy)+') m/s'][step];
  }
  function update(){
    if(deck.getCurrentSlide()!==slide)return;
    const n=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=n;
    slide.querySelectorAll('.vole-story>div').forEach((panel,i)=>panel.hidden=i!==n);
    show('map',n<3||n===5);
    show('dial',n===3||n===4);
    show('false',n===3);
    show('arc',n===4);
    show('time',n<3);
    show('vector',n!==0);
    show('r',n<3);
    range.parentNode.hidden=n!==5;
    range.value=15;
    feedback.textContent='';
    votes.forEach(b=>b.setAttribute('aria-pressed','false'));
    draw(15);
  }
  votes.forEach((b,i)=>b.onclick=()=>{
    votes.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
    feedback.textContent=i?'对，两个分量都为负。':'右上方的两个分量都是正的。';
    b.blur();
  });
  slide.querySelectorAll('.vole-jump button').forEach((b,i)=>b.onclick=()=>{
    const t=i?9.1/.44:7.2/.62;
    range.value=t;
    draw(t);
    b.blur();
  });
  range.oninput=()=>draw(Number(range.value));
  range.onpointerup=()=>range.blur();
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
