export function bindLaunch(deck){
  const root=document.getElementById('keep-4-3-05');
  const get=id=>root.querySelector('#ln-'+id),dial=get('dial');
  let step=0;
  function arrow(id,x,y,dx,dy,visible){
    const el=get(id),len=Math.hypot(dx,dy),tip=Math.min(23,len*.6);
    el.style.display=visible&&len>.01?'':'none';
    el.setAttribute('transform','translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')');
    el.children[0].setAttribute('d','M0 -4H'+(len-tip)+'V4H0Z');
    const h=Math.min(11,tip*.65);
    el.children[1].setAttribute('d','M'+(len-tip-1)+' '+(-h)+'L'+len+' 0L'+(len-tip-1)+' '+h+'Z');
  }
  function label(id,x,y,on){
    const el=get(id);
    el.setAttribute('x',x);el.setAttribute('y',y);el.style.display=on?'':'none';
  }
  function draw(deg){
    dial.value=deg;
    const angle=deg*Math.PI/180,c=deg===90?0:Math.cos(angle),s=Math.sin(angle);
    const dx=350*c,dy=-350*s,x=210+dx,y=385+dy,ux=210+2*dx/3;
    const triangle=step>=2;
    arrow('rel',210,385,dx,dy,true);
    arrow('back',251,502,-dx/3,0,step===1);
    arrow('car',x,y,-dx/3,0,triangle);
    arrow('land',210,385,2*dx/3,dy,triangle);
    get('land').children[0].setAttribute('fill-opacity',deg===90?'0':'1');
    get('overlap').style.display=deg===90?'':'none';
    get('wedge').setAttribute('d','M210 385h91 A91 91 0 0 0 '+(210+91*c)+' '+(385-91*s)+'Z');
    get('guide').setAttribute('d',triangle&&c&&deg<80?'M'+x+' '+y+'V385M'+ux+' '+y+'V385':'');
    label('theta',210+153*Math.cos(angle/2),397-153*Math.sin(angle/2),deg>=28);
    label('v',x+34,y+26,true);
    label('V',(x+ux)/2,y-14,triangle&&deg<76);
    label('u',ux-35,y+1,triangle);
    get('angle').value=deg+'°';
    for(const [id,n] of [['a',6*c],['b',-2*c],['c',4*c]])get(id).value=n.toFixed(2).replace('-','−')+' m/s';
  }
  dial.oninput=()=>draw(+dial.value);
  dial.onchange=()=>dial.blur();
  get('reset').onclick=()=>draw(45);
  get('up').onclick=()=>draw(90);
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    for(const group of root.querySelectorAll('.ln-copy,.ln-bottom')){
      [...group.children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    }
    draw(45);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
