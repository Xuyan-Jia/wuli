// SI numerical values. Work is measured from t = 1 s.
export function stateAt(t){
  return {x:4*t**3/3,y:16*t,vx:4*t*t,vy:16,fx:80*t,work:80*(t**4-1)};
}
export function mountTrace(deck){
  const page=document.getElementById('we-3-1-05');
  const get=id=>page.querySelector('#tr-'+id);
  const slider=get('slider');
  const xy=t=>{
    const {x,y}=stateAt(t);
    return [142+16*x,649-16*y];
  };
  const curve=(a,b)=>'M'+Array.from({length:81},(_,i)=>xy(a+(b-a)*i/80)).join('L');
  get('path').innerHTML='<path fill="none" stroke="#82aca6" stroke-width="4" d="'+curve(0,2)+'"/>'+
    '<path fill="none" stroke="#ffc25a" stroke-width="7" d="'+curve(1,2)+'"/>'+
    Array.from({length:20},(_,i)=>{
      const [x,y]=xy((i+1)/10);
      return '<circle cx="'+x+'" cy="'+y+'" r="'+(i%10===9?10:5)+'" stroke="#103032" stroke-width="2" fill="'+(i<9?'#afd5d3':'#ffe5a3')+'"/>';
    }).join('');
  function arrow(id,x,y,color){
    const len=Math.hypot(x,y), el=get(id);
    el.setAttribute('transform','rotate('+Math.atan2(y,x)*180/Math.PI+')');
    el.setAttribute('d','M0 0H'+len+'m-19 -11l19 11 -19 11');
    el.setAttribute('fill',color);
  }
  function draw(){
    const t=slider.valueAsNumber/100;
    const {y,vx,vy,fx,work}=stateAt(t);
    get('point').setAttribute('transform','translate('+xy(t)+')');
    arrow('force',fx*1.75,0,'#ff9475');
    arrow('speed',vx*5,-vy*5,'#79f1e0');
    get('v').setAttribute('x',vx*5+25);
    get('v').setAttribute('y',-70);
    get('f').setAttribute('x',fx*1.75+15);
    get('f').setAttribute('y',15);
    get('time').textContent='t = '+t.toFixed(2)+' s';
    get('y').textContent='y = '+Number(y.toFixed(2))+' m';
    get('work').textContent='A = '+Number(work.toFixed(1))+' J';
    for(const [bar,label,fraction] of [['elapsed','percent',t-1],['done','share',work/1200]]){
      const h=bar==='elapsed'?488:562;
      get(bar).setAttribute('d','M355 '+h+'h'+170*fraction);
      get(label).textContent=Number((100*fraction).toFixed(1))+'%';
    }
    slider.setAttribute('aria-valuetext',t.toFixed(2)+' 秒');
  }
  let stage=-1;
  function update(){
    const next=page.querySelectorAll('.fragment.visible').length;
    if(stage===next)return;
    page.dataset.trace=stage=next;
    slider.value=stage===3?200:150;
    draw();
  }
  slider.addEventListener('input',draw);
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
