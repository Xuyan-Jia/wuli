export function bindBalance(deck){
  const root=document.getElementById('mass-4-4-04');
  const buttons=[...root.querySelectorAll('.ba-foot button')];
  function setGravity(k){
    root.querySelector('#ba-right').setAttribute('d','M640 252v'+120*k);
    root.querySelector('#ba-G').setAttribute('transform','translate('+(110+530*k/(1+k))+' 0)');
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i+1===k));
    root.querySelector('output').textContent=['G 与 C 重合','G 在距左端 2L/3 处','G 在距左端 3L/4 处'][k-1];
  }
  buttons.forEach((button,i)=>button.onclick=()=>{setGravity(i+1);button.blur()});
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    root.querySelectorAll('.ba-copy,.ba-foot').forEach(group=>{
      [...group.children].forEach((item,i)=>item.style.display=i===step?'flex':'none');
    });
    setGravity(step===4?2:1);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
