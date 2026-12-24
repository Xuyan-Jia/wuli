export function bindTrain(deck) {
  const slide = document.getElementById('dyn-2-1-03');
  const board = slide.querySelector('.rail-law');
  const item = name => slide.querySelector('#rail-'+name);
  const time = item('time'), play = item('play');
  let frame = 0;
  function render() {
    const ground = board.dataset.frame === 'ground';
    // Both coordinate systems share the same zero at the midpoint.
    const dx = 2.5 * (time.valueAsNumber - 100);
    item('car').style.transform = 'translateX(' + (ground ? dx : 0) + 'px)';
    item('land').style.transform = 'translateX(' + (ground ? 0 : -dx) + 'px)';
    item('ground').setAttribute('aria-pressed',ground);
    item('coach').setAttribute('aria-pressed',!ground);
    item('view').setAttribute('aria-label',board.dataset.state==='1' ?
      '箱子所受的重力与支持力等大反向' : ground ?
      '在地面观察，行李箱随列车一起向右匀速运动' : '在车厢观察，行李箱静止，地面向左匀速运动');
  }
  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    play.textContent = time.valueAsNumber === 200 ? '重放' : '播放';
  }
  play.addEventListener('click',()=>{
    if(frame) return pause();
    const start = performance.now();
    const initial = time.valueAsNumber === 200 ? 0 : time.valueAsNumber;
    play.textContent = '暂停';
    function advance(now) {
      time.value = Math.min(200,initial + Math.max(0,now-start)/20);
      render();
      if(time.valueAsNumber < 200) frame = requestAnimationFrame(advance);
      else pause();
    }
    advance(start);
  });
  time.addEventListener('input',()=>{pause();render();});
  for(const name of ['coach','ground']) item(name).addEventListener('click',()=>{
    board.dataset.frame = name;
    render();
  });
  function sync() {
    pause();
    if(deck.getCurrentSlide()!==slide)return;
    const n = slide.querySelectorAll('.fragment.visible').length;
    board.dataset.state = n;
    time.value = 100;
    board.dataset.frame = 'ground';
    play.textContent = '播放';
    render();
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
