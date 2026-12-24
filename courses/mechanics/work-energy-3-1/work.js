import { mountPower } from './power.js';
import { mountSnow } from './snow.js';
import { mountTrace } from './trace.js';
import { mountQuadrant } from './quadrant.js';
import { mountLift } from './lift.js';
import { mountProjection } from './projection.js';
import {createSlides} from '../../../shared/components/slides.js';

const slide = document.getElementById('we-3-1-01');
const at = id => slide.querySelector('#'+id);
const slider = at('height');
const buttons = [...slide.querySelectorAll('[data-h]')];
const signed = x => (x < 0 ? '−' : x > 0 ? '+' : '') + Math.abs(x);

function draw(h) {
  // Ground frame, 100 SVG units per metre. The box translates without rotation.
  const y = 450 - h*100;
  const theta = Math.atan2(4,h);
  const u = Math.sin(theta), v = Math.cos(theta);
  const set = (id,attrs) => {
    for (const [key,value] of Object.entries(attrs)) at(id).setAttribute(key,value);
  };
  set('we-load',{transform:'translate(600 '+y+')'});
  set('rope',{d:'M-5 116V'+(y-24)+'M5 116V'+(y-24)});
  set('displacement',{d:'M200 450L'+(600-18*u)+' '+(y+18*v)});
  set('s-label',{x:405-40*v,y:(450+y)/2-29*u});
  set('angle',{d:h===0?'M200 408h42v42':'M200 380A70 70 0 0 1 '+(200+70*u)+' '+(450-70*v)});
  set('theta',{x:184+110*Math.sin(theta/2),y:465-110*Math.cos(theta/2)});
  set('height-line',{d:h===0?'':'M99 450H121M110 450V'+y+'M99 '+y+'H121'});
  set('height-guide',{d:h===0?'':'M120 450H188M120 '+y+'H185M215 '+y+'H582'});
  set('dh',{x:23,y:(450+y)/2+14});
  at('dh').style.visibility = h===0?'hidden':'';
  slider.value = h;
  at('rise').textContent = signed(h)+' m';
  at('work').textContent = 'A = '+signed(Math.round(100*h))+' J';
  for (const b of buttons) b.setAttribute('aria-pressed', Number(b.dataset.h)===h);
}
slider.oninput = () => draw(slider.valueAsNumber);
for (const b of buttons) b.onclick = () => draw(Number(b.dataset.h));
const deck = await createSlides();
function update() {
  const step = slide.querySelectorAll('.fragment.visible').length;
  if (slide.dataset.step === String(step)) return;
  slide.dataset.step = step;
  draw(step===3?2:0);
}
draw(0);
update();
for (const name of ['fragmentshown','fragmenthidden','slidechanged']) deck.on(name,update);

mountProjection(deck);

mountLift(deck);

mountQuadrant(deck);

mountTrace(deck);

mountSnow(deck);

mountPower(deck);
