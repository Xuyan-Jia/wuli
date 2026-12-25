export function bindHaul(deck){
  const slide=document.getElementById('dyn-2-2-09');
  const lab=slide.querySelector('.haul');
  const el=id=>document.getElementById('hl-'+id);
  const slider=el('slider');
  const rad=Math.PI/180,mu=.5,F=80,m=10,g=10;
  const best=Math.atan(mu)/rad;
  const acceleration=deg=>F/m*(Math.cos(deg*rad)+mu*Math.sin(deg*rad))-mu*g;
  function add(type,attrs,label){
    const node=document.createElementNS('http://www.w3.org/2000/svg',type);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    if(label!==undefined)node.textContent=label;
    el('grid').append(node);
  }
  for(let a=-1;a<=4;a++){
    const y=-76*a;
    add('path',{d:'M0 '+y+'H585',stroke:'#a2b5c7','stroke-width':1.5});
    add('text',{x:-37,y:y+10},a<0?'−1':a);
  }
  for(let d=15;d<=90;d+=15){
    const x=d*6.5;
    add('path',{d:'M'+x+' -304V76',stroke:'#a2b5c7','stroke-width':1.5});
    add('text',{x,y:d===90?-22:38},d+'°');
  }
  el('curve').setAttribute('d',Array.from({length:361},(_,i)=>
    (i?'L':'M')+6.5*i/4+' '+(-76*acceleration(i/4))).join(''));
  function vector(name,x,y,angle,force){
    const len=force*2.5,h=Math.min(26,len*.5),w=Math.min(7,len*.14);
    const node=el(name);
    node.setAttribute('transform','translate('+x+' '+y+') rotate('+angle+')');
    node.setAttribute('d','M0 '+(-w)+'H'+(len-h)+'V'+(-2.3*w)+'L'+len+' 0L'+(len-h)+' '+2.3*w+'V'+w+'H0Z');
  }
  function draw(deg){
    const t=deg*rad,c=Math.cos(t),s=Math.sin(t);
    const N=m*g-F*s,f=mu*N,a=acceleration(deg);
    vector('pull',427,393,-deg,F);
    vector('normal',192,460,-90,N);
    vector('weight',318,352,90,m*g);
    vector('friction',192,460,180,f);
    el('triangle').setAttribute('d','M427 '+(393-200*s)+'H'+(427+200*c)+'V393');
    el('arc').setAttribute('d','M504 393A77 77 0 0 0 '+(427+77*c)+' '+(393-77*s));
    el('theta').style.visibility=deg<28?'hidden':'visible';
    el('theta').style.left=(416+134*Math.cos(t/2))+'px';
    el('theta').style.top=(363-134*Math.sin(t/2))+'px';
    el('F').style.left=(439+205*c)+'px';
    el('F').style.top=(341-205*s)+'px';
    el('N').style.top=(410-2.5*N)+'px';
    const x=6.5*deg,y=-76*a;
    el('guide').setAttribute('d','M0 '+y+'H'+x+'V0');
    el('dot').setAttribute('cx',x);
    el('dot').setAttribute('cy',y);
    el('deg').value='= '+Number(deg.toFixed(1))+'°';
    el('a').value='= '+(Math.abs(a)<.005?0:a).toFixed(2).replace('-','−');
    el('nv').value='= '+N.toFixed(1)+' N';
    el('fv').value='= '+f.toFixed(1)+' N';
    slider.setAttribute('aria-valuetext',deg.toFixed(1)+' 度');
    el('reset').textContent=deg===0?(lab.dataset.step==='3'?'最佳角度':'斜拉 45°'):'水平拉';
  }
  function set(deg){
    slider.value=deg;
    draw(deg);
  }
  slider.oninput=()=>draw(slider.valueAsNumber);
  slider.onpointerup=()=>slider.blur();
  el('reset').onclick=e=>{
    if(e.detail)e.currentTarget.blur();
    set(slider.valueAsNumber===0?(lab.dataset.step==='3'?best:45):0);
  };
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    set([35,35,45,best][step]);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
