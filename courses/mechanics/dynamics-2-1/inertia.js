import {bindTusk} from './tusk.js';
import {bindSum} from './sum.js';
import {bindCoast} from './coast.js';
import {bindTurn} from './turn.js';
import {bindBlocks} from './blocks.js';
import {bindLift} from './lift.js';
import {bindPair} from './pair.js';
import {bindCart} from './cart.js';
import {bindFlight} from './flight.js';
import {bindBalance} from './balance.js';
import {bindTrain} from './train.js';
import {bindIncline} from './incline.js';
import {createSlides} from '../../../shared/components/slides.js';

function bindPuck(deck) {
  const slide = document.querySelector('#dyn-2-1-01');
  const board = slide.querySelector('.air-table');
  const diagram = slide.querySelector('.exposures');
  const start = slide.querySelector('#dyn-start');
  const trail = slide.querySelector('#dyn-trail');
  const time = slide.querySelector('input');
  const output = slide.querySelector('output');
  const replay = slide.querySelector('#dyn-replay');
  // Logical pixels. A tick is 0.01 s and exposures are 20 ticks apart.
  const trackLength = diagram.offsetWidth;
  const copies = Array.from({length:5}, () => {
    const puck = document.createElement('div');
    puck.className = 'puck';
    trail.append(puck);
    return puck;
  });
  let frame = 0;
  function render(tick) {
    time.value = tick;
    output.value = (tick / 100).toFixed(2) + ' s';
    time.setAttribute('aria-valuetext', output.value);
    start.classList.toggle('ghost', tick > 0);
    copies.forEach((puck,i) => {
      const instant = Math.min(tick, (i+1)*20);
      puck.hidden = tick <= i*20;
      puck.style.transform = 'translateX(' + trackLength*instant/100 + 'px)';
      puck.classList.toggle('ghost', instant < tick);
    });
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    replay.textContent = '重放';
  }
  replay.addEventListener('click', () => {
    if (frame) {
      stop();
      replay.textContent = '继续';
      return;
    }
    const from = replay.textContent === '继续' ? Number(time.value) : 0;
    const origin = performance.now();
    replay.textContent = '暂停';
    function advance(now) {
      const tick = Math.min(100,from + Math.max(0,Math.floor((now-origin)/10)));
      render(tick);
      if (tick < 100) frame = requestAnimationFrame(advance);
      else stop();
    }
    advance(origin);
  });
  time.addEventListener('input', () => { stop(); render(Number(time.value)); });
  function sync() {
    stop();
    const phase = slide.querySelectorAll('.fragment.visible').length;
    board.dataset.phase = phase;
    diagram.setAttribute('aria-label',phase ? '每隔零点二秒记录一次位置，曝光位置沿直线等距排列' : '初始速度水平向右');
    render(phase ? 100 : 0);
  }
  for (const event of ['fragmentshown','fragmenthidden','slidechanged']) deck.on(event,sync);
  sync();
}

try {
  const deck = await createSlides();
  bindPuck(deck);
  bindIncline(deck);
  bindTrain(deck);
  bindBalance(deck);
  bindFlight(deck);
  bindCart(deck);
  bindPair(deck);
  bindLift(deck);
  bindBlocks(deck);
  bindTurn(deck);
  bindCoast(deck);
  bindSum(deck);
  bindTusk(deck);
  document.documentElement.removeAttribute('data-wuli-startup');
} catch (error) {
  document.documentElement.dataset.wuliStartup = 'error';
  throw error;
}
