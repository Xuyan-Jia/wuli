export function bindSum(deck){
  const slide=document.getElementById('dyn-2-1-12');
  const lab=slide.querySelector('.sum-lab');
  const el=id=>document.getElementById('sum-'+id);
  const names=['Ⅰ','Ⅱ','Ⅲ','Ⅳ'];
  const buttons=[...lab.querySelectorAll('button')];
  const directions=[[-.6,-.8],[1,0],[0,-1],[0,1],[-1,0]];
  const ink=['#ffab64','#77f1db','#bdb3ff','#bdb3ff','#ffab64'];
  function arrow(x,y,dx,dy,w){
    const length=Math.hypot(dx,dy);
    if(!length)return '';
    const u=dx/length,v=dy/length;
    const point=(a,b)=>[x+u*a-v*b,y+v*a+u*b].join(' ');
    const h=length-4*w;
    return 'M'+[point(0,-w),point(h,-w),point(h,-2.5*w),point(length,0),point(h,2.5*w),point(h,w),point(0,w)].join('L')+'Z';
  }
  function vote(){
    const chosen=buttons.flatMap((button,i)=>button.getAttribute('aria-pressed')==='true'?[names[i]]:[]);
    el('votes').value=chosen.length?'已选　'+chosen.join('、'):'';
  }
  buttons.forEach((button,i)=>{
    const paths=[[0,1],[4,1],[0,1,2],[0,1,3]][i].map(j=>{
      const [x,y]=directions[j];
      return '<path fill="'+ink[j]+'" d="'+arrow(23*x,23*y,95*x,95*y,5)+'"/>';
    });
    button.insertAdjacentHTML('beforeend','<svg viewBox="-150 -150 300 300" aria-hidden="true"><use href="#sum-dial"/>'+paths.join('')+'<circle r="17" fill="url(#sum-brass)"/></svg>');
    button.onclick=e=>{
      if(e.detail)button.blur();
      button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
      vote();
    };
  });
  function draw(){
    const x=el('x').valueAsNumber,y=el('y').valueAsNumber;
    const dx=x-3,dy=4-y,closed=!dx&&!dy;
    const endX=375+62*dx,endY=435-62*dy;
    el('area').setAttribute('d','M375 435L189 187H'+endX+'V'+endY+'Z');
    el('first').setAttribute('d',arrow(375,435,-186,-248,6));
    el('second').setAttribute('d',arrow(189,187,62*x,0,6));
    el('third').setAttribute('d',arrow(endX,187,0,62*y,6));
    // Move the resultant parallel to itself when it would cover the third force.
    const offset=dx===0&&dy<0?34:x===1&&y===1?40:0;
    el('net').setAttribute('d',arrow(375+offset,435,62*dx,-62*dy,4));
    el('offset').setAttribute('d',offset?'M375 435h'+offset+'M'+endX+' '+endY+'h'+offset:'');
    el('seal').style.display=closed?'':'none';
    el('b').style.left=(189+31*x)+'px';
    el('c').style.left=(endX+49)+'px';
    el('c').style.top=(85+187+(x<3?Math.min(44,31*y):31*y))+'px';
    el('xn').value='= '+x+' N';
    el('yn').value='= '+y+' N';
    el('result').value=('合力分量　('+dx+', '+dy+') N').replaceAll('-','−');
    el('status').value=closed?'首尾闭合，合力为零':offset?'白色合力箭头已向右平移':'白箭头从起点指向终点，表示合力';
  }
  for(const input of [el('x'),el('y')]){
    input.oninput=draw;
    input.onpointerup=()=>input.blur();
  }
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    buttons.forEach(b=>{b.disabled=step!==0;b.setAttribute('aria-pressed','false');});
    vote();
    el('x').value=step===3?3:5;
    el('y').value=step===3?4:2;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
