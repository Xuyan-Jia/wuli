import {bindStrobe} from "./strobe.js";
import {bindAxis} from "./axis.js";
import {bindFlywheel} from "./flywheel.js";
import {bindArea} from "./area.js";
import {bindComponents} from "./components.js";
import {bindRecord} from "./record.js";
import {bindReversal} from "./reversal.js";
import {bindSlope} from "./slope.js";
import {bindBearing} from "./bearing.js";
import {bindSpindle} from "./spindle.js";
import {bindPair} from "./pair.js";
import {bindTranslation} from "./translation.js";
import {bindModel} from "./model.js";
import {createSlides} from '../../../shared/components/slides.js';

const slide = document.getElementById('rb-5-1-01');
const part = id => document.getElementById('rb1-' + id);
const play = part('play'), angle = part('angle');
const tau = 2 * Math.PI;

// Two staggered sets of tangent spokes, all in the wheel's local frame.
for (let i=0; i<36; i++) {
  const spoke = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const side = i % 2 ? -1 : 1;
  spoke.setAttribute('transform', 'rotate(' + i*10 + ')');
  spoke.setAttribute('d', 'M0 -285v16 M0 -269L' + 43*side + ' -16');
  spoke.setAttribute('stroke', side>0 ? '#b6d5d8' : '#d5b585');
  spoke.setAttribute('stroke-width', side>0 ? 2 : 1.6);
  part('spokes').append(spoke);
}

const R = 164, origin = 800 - Math.PI*R, ground = 593;
const center = t => origin + R*t;
// Positive screen y points down. Clockwise rotation from the bottom.
const rim = t => [center(t) - R*Math.sin(t), ground - R*(1-Math.cos(t))];
const trail = Array.from({length:361}, (_,i) => rim(i*tau/360).join(' '));
const line = (x,y,u,v) => 'M'+x+' '+y+'L'+u+' '+v;
part('guide').setAttribute('d', line(origin,ground-R,center(tau),ground-R));
let frame, start, degrees = 360, playing = false;
function draw(value, cover=false) {
  degrees = value;
  const t = value*tau/360;
  const [cx,cy] = cover ? [1150,439] : [center(t),ground-R];
  const [px,py] = cover ? [cx,cy+320] : rim(t);
  part('ground').setAttribute('d',cover ? 'M710 759H1600' : 'M40 593H1560');
  part('wheel').setAttribute('transform','translate('+cx+' '+cy+') rotate('+value+') scale('+(cover?1:R/320)+')');
  part('c').setAttribute('cx',cx);
  part('c').setAttribute('cy',cy);
  part('p').setAttribute('transform','translate('+px+' '+py+')');
  part('radius').setAttribute('d',line(cx,cy,px,py));
  part('axis').setAttribute('d',line(origin,ground-R,cx,cy));
  part('trail').setAttribute('d','M'+trail.slice(0,1+Math.floor(value)).join(' L')+' L'+px+' '+py);
  angle.value = Math.round(value);
  part('value').value = angle.value+'°';
  play.textContent = playing ? '暂停' : value===360 ? '重放' : '播放';
}
function pause(){
  cancelAnimationFrame(frame);
  playing=false;
  play.textContent=degrees===360?'重放':'播放';
}
function tick(now){
  const value = Math.min(360,Math.max(0,(now-start)*0.06));
  if(value===360) pause();
  draw(value);
  if(playing) frame=requestAnimationFrame(tick);
}
play.addEventListener('click',()=>{
  if(playing) return pause();
  if(degrees===360) draw(0);
  playing=true;
  start=performance.now()-degrees/0.06;
  frame=requestAnimationFrame(tick);
});
angle.addEventListener('input',()=>{pause();draw(Number(angle.value));});
part('reset').addEventListener('click',()=>{pause();draw(0);});
document.addEventListener('visibilitychange',()=>{if(document.hidden) pause();});
draw(0,true);
const deck = await createSlides();
function sync(){
  pause();
  if(deck.getCurrentSlide()!==slide) return;
  const step=slide.querySelectorAll('.rb1-cues .visible').length;
  slide.dataset.step=step;
  draw([0,360,135][step],step===0);
  if(step===2){
    // Retain the complete traces and inspect the wheel at 135 degrees.
    part('trail').setAttribute('d','M'+trail.join(' L'));
    part('axis').setAttribute('d',line(origin,ground-R,center(tau),ground-R));
  }
}
for(const event of ['fragmentshown','fragmenthidden','slidechanged']) deck.on(event,sync);
sync();
bindModel(deck);
bindTranslation(deck);
bindPair(deck);
bindSpindle(deck);
bindBearing(deck);
bindSlope(deck);
bindReversal(deck);
bindRecord(deck);
bindComponents(deck);
bindArea(deck);
bindFlywheel(deck);
bindAxis(deck);
bindStrobe(deck);
