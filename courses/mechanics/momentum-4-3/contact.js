export function bindContact(deck){
  const root=document.getElementById('keep-4-3-02');
  const time=root.querySelector('#ct-time');
  const reset=root.querySelector('#ct-reset');
  function update(){
    // M g = 10 N, p* = 2 N s. Each millisecond adds 0.5 percentage points.
    const percent=Number(time.value)*0.5;
    root.querySelector('#ct-ms').value=time.value+' ms';
    root.querySelector('#ct-ratio').value=percent.toFixed(1)+'%';
    root.style.setProperty('--bar',percent*10+'%');
    root.style.setProperty('--accent',percent<=1?'#90eee0':'#ff957a');
    root.querySelector('#ct-result').textContent=percent<=1?'符合精度要求，可近似守恒':'超出容差，须计入重力冲量';
  }
  time.oninput=update;
  time.onchange=()=>time.blur();
  reset.onclick=()=>{time.value='1';update();reset.blur()};
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    const step=root.querySelectorAll('.fragment.visible').length;
    if(step!==3)time.value='1';
    root.dataset.step=step;
    for(const group of root.querySelectorAll('.ct-text,.ct-foot')){
      [...group.children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    }
    update();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
