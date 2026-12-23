import {createSlides} from '../../../shared/components/slides.js';
import {initHarmonicLaw} from './law.js';
import {initVibrationKinematics} from './kinematics.js';
import {initVibrationDiagnosis} from './diagnosis.js';
import {initVibrationRhythm} from './rhythm.js';
import {initPhaseClock} from './phase-clock.js';
import {initPhaseDifference} from './phase-difference.js';
import {initInitialState} from './initial-state.js';
import {initWorkedExample} from './worked-example.js';
import {initFourBeats} from './four-beats.js';
import {initVerticalSpring} from './vertical.js';
import {initLiftedSpring} from './lifted.js';
import {initConnections} from './connections.js';
import {initPendulum} from './pendulum.js';
import {initHorizontalPair} from './horizontal-pair.js';
import {initPendulumPair} from './pendulum-pair.js';
import {initPhysicalPendulum} from './physical-pendulum.js';
import {initHeave} from './heave.js';
import {initBifilarMeeting} from './bifilar-meeting.js';
import {initEnergyExchange} from './energy-exchange.js';
import {initEnergyAverage} from './energy-average.js';
import {initEnergyPosition} from './energy-position.js';
import {initEnergyGraph} from './energy-graph.js';
import {initEnergyCoefficients} from './energy-coefficients.js';
import {initStickingBlocks} from './sticking-blocks.js';
import {initRollingHoop} from './rolling-hoop.js';
import {initRotatingShadow} from './rotating-shadow.js';
import {initPhaseReading} from './phase-reading.js';
import {initTuningFork} from './tuning-fork.js';
import {initFirstCrossing} from './first-crossing.js';
import {initReviewThree} from './review-three.js';
import {initAccelReading} from './accel-reading.js';

const slide=document.getElementById('mk-6-1-01');
const get=id=>slide.querySelector('#sp-'+id);
const clean=v=>Math.abs(v)<1e-10?0:v;
export function springState(u){
  const theta=2*Math.PI*u;
  return {x:clean(Math.cos(theta)),v:clean(-Math.sin(theta)),F:clean(-Math.cos(theta))};
}
export function initSpringOpening(deck){
  const scrub=get('scrub'),play=get('play'),reset=get('reset'),quiz=slide.querySelectorAll('.sp-choices button');
  const steps=slide.querySelectorAll('.sp-story>div');
  const origin=466,amp=220,plotStart=110,plotW=713,plotY=497,plotA=88;
  let step=0,u=0,frame=0;
  function point(t){const s=springState(t);return [plotStart+plotW*t,plotY-plotA*s.x]}
  function coil(end){
    const x0=68,x1=end-48,y=226,from=x0+14,to=x1-12;
    const points=[`M${x0} ${y}`,`L${from} ${y}`];
    for(let j=1;j<=220;j++){const t=j/220;points.push(`L${(from+(to-from)*t).toFixed(2)} ${(y+19*Math.sin(22*Math.PI*t)).toFixed(2)}`)}
    points.push(`L${x1} ${y}`);return points.join(' ');
  }
  function arrow(key,x,scaled){
    const line=get(key),dot=get(key+'-zero'),label=get(key+'-value');
    line.setAttribute('x1',x);line.setAttribute('x2',x+scaled);
    // Keep the arrowhead proportionate even very close to a turning point.
    const head=get(key+'-head'),size=Math.min(22,Math.abs(scaled)*.72);head.setAttribute('markerWidth',Math.max(.01,size));head.setAttribute('markerHeight',Math.max(.01,size*.91));
    const zero=scaled===0;line.setAttribute('visibility',zero?'hidden':'visible');dot.setAttribute('visibility',zero?'visible':'hidden');dot.setAttribute('cx',x);
    label.textContent=zero?'0':'';label.setAttribute('x',x+13);label.setAttribute('visibility',zero?'visible':'hidden');
  }
  function draw(t){
    u=Math.min(1,Math.max(0,t));const s=springState(u),cx=origin+amp*s.x;
    slide.dataset.u=u.toFixed(6);slide.dataset.x=s.x.toFixed(6);slide.dataset.velocity=s.v.toFixed(6);slide.dataset.force=s.F.toFixed(6);
    get('mass').setAttribute('transform',`translate(${cx} 0)`);get('mass').setAttribute('data-model-x',cx.toFixed(6));
    const d=coil(cx);for(const id of ['coil','coil-shadow','coil-light'])get(id).setAttribute('d',d);
    arrow('force',cx,145*s.F);arrow('velocity',cx,145*s.v);
    // The graph records the same model at the same time as the mass.
    const n=Math.max(1,Math.ceil(u*220));const coords=Array.from({length:n+1},(_,i)=>point(u*i/n));
    get('trace').setAttribute('d',`M${coords.map(p=>p.map(v=>v.toFixed(2)).join(' ')).join(' L')}`);
    get('samples').replaceChildren(...Array.from({length:Math.floor(u*8+1e-8)+1},(_,i)=>{
      const [x,y]=point(i/8);const el=document.createElementNS('http://www.w3.org/2000/svg','circle');
      el.setAttribute('cx',x);el.setAttribute('cy',y);el.setAttribute('r',4);el.setAttribute('fill','#f5c98b');return el;
    }));
    const [x,y]=point(u);get('cursor').setAttribute('x1',x);get('cursor').setAttribute('x2',x);get('graph-dot').setAttribute('cx',x);get('graph-dot').setAttribute('cy',y);
    scrub.value=Math.round(u*1000);get('time').textContent=`t/T = ${u.toFixed(3)}`;
    play.textContent=frame?'暂停':u===1?'重播':u===0?'释放':'继续';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;}
  function seek(t){stop();draw(t)}
  play.addEventListener('click',()=>{
    if(frame){seek(u);play.blur();return;}
    const startU=u===1?0:u,start=performance.now();
    function tick(now){const t=Math.min(1,startU+(now-start)/6000);frame=t<1?requestAnimationFrame(tick):0;draw(t);}
    frame=requestAnimationFrame(tick);draw(startU);play.blur();
  });
  scrub.addEventListener('input',()=>seek(Number(scrub.value)/1000));
  reset.addEventListener('click',()=>{seek(0);reset.blur()});
  quiz.forEach(btn=>btn.addEventListener('click',()=>{
    quiz.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));get('feedback').textContent='记下判断，再点击释放。';btn.blur();
  }));
  function update(){
    if(deck.getCurrentSlide()!==slide){stop();return;}
    const next=slide.querySelectorAll('.fragment.visible').length;step=next;
    slide.dataset.step=String(step);steps.forEach((panel,i)=>panel.hidden=step!==i);
    get('vectors').style.display=step===0?'none':'';get('vectors').setAttribute('visibility',step===0?'hidden':'visible');
    if(step===0){quiz.forEach(el=>el.setAttribute('aria-pressed','false'));get('feedback').textContent=''}
    seek([0,.25,.375,1][step]);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,update);
  update();
}
createSlides().then(deck=>{initSpringOpening(deck);initHarmonicLaw(deck);initVibrationKinematics(deck,springState);initVibrationDiagnosis(deck,springState);initVibrationRhythm(deck);initPhaseClock(deck);initPhaseDifference(deck);initInitialState(deck);initWorkedExample(deck);initFourBeats(deck);initVerticalSpring(deck);initLiftedSpring(deck);initConnections(deck);initPendulum(deck);initHorizontalPair(deck);initPendulumPair(deck);initPhysicalPendulum(deck);initHeave(deck);initBifilarMeeting(deck);initEnergyExchange(deck);initEnergyAverage(deck);initEnergyPosition(deck);initEnergyGraph(deck);initEnergyCoefficients(deck);initStickingBlocks(deck);initRollingHoop(deck);initRotatingShadow(deck);initPhaseReading(deck);initTuningFork(deck);initFirstCrossing(deck);initReviewThree(deck);initAccelReading(deck)}).catch(error=>{
  const e=document.querySelector('#failure');e.hidden=false;e.textContent='放映启动失败 · '+error.message;console.error(error);
});
