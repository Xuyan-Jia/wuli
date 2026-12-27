import {mountDrift} from './drift.js';
import {mountTrace} from './trace.js';
import {mountOrbit} from './orbit.js';
import {mountPlotter} from './plotter.js';
import {mountTuner} from './tuner.js';
import {mountFold} from './fold.js';
import {mountBeats} from './beats.js';
import {mountBounds} from './bounds.js';
import {mountLoom} from './loom.js';
import {createSlides} from '../../../shared/components/slides.js';
import {sample,amplitude} from './model.js';
const el=id=>document.getElementById(id);
const s=el('mv-6-2-01'),clock=el('clock'),phase=el('phase'),run=el('run');
const rows=[76,228,418],colors=['#62ead7','#ff9888','#ffd180'];
function svg(parent,tag,attrs,text=''){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
  node.textContent=text;parent.append(node);return node;
}
const tracks=rows.map((y,i)=>{
  const color=colors[i],g=svg(el('traces'),'g',{transform:'translate(85 '+y+')'});
  svg(g,'rect',{x:0,y:i===2?-112:-70,width:800,height:i===2?224:140,fill:'url(#mesh)'});
  svg(g,'path',{d:(i===2?'M0 -112V112':'M0 -69V69')+' M0 0H811l-12 -5v10l12 -5',stroke:'#acc9cf','stroke-width':1.6,fill:'#acc9cf'});
  svg(g,'text',{x:-68,y:13,fill:color,'font-size':48,'font-style':'italic'},['x₁','x₂','x'][i]);
  svg(g,'text',{x:818,y:12,'font-size':35,'font-style':'italic'},'t');
  if(i===2)svg(g,'path',{id:'target',d:'M0 -56H800M0 56H800',stroke:'#fff1d2','stroke-width':2,'stroke-dasharray':'10 8'});
  const group=svg(g,'g',{class:i===2?'sum':''});
  const glow=svg(group,'path',{stroke:color,'stroke-width':11,fill:'none',filter:'url(#halo)',opacity:.45});
  const path=svg(group,'path',{stroke:color,'stroke-width':5,fill:'none'});
  const dot=svg(el('dots'),'circle',{class:i===2?'sum':'',r:10,stroke:color,'stroke-width':5,fill:'#fff'});
  return {glow,path,dot};
});
const deck=await createSlides();
let frame=0;
function seek(ms){
  clock.value=ms;
  const x=85+ms*.4;
  el('needle').setAttribute('transform','translate('+x+' 0)');
  sample(ms/1000,+phase.value).forEach((v,i)=>{
    tracks[i].dot.setAttribute('cx',x);
    tracks[i].dot.setAttribute('cy',rows[i]-56*v);
  });
  el('time').value=(ms/1000).toFixed(3)+' T';
}
function redraw(){
  const deg=+phase.value;
  tracks[2].path.setAttribute('stroke-width',deg===180?8:5);
  const curves=['','',''];
  for(let x=0;x<=800;x+=2)sample(x/400,deg).forEach((v,i)=>curves[i]+=(x?'L':'M')+x+' '+(-56*v).toFixed(3));
  tracks.forEach(({path,glow},i)=>{for(const n of [path,glow])n.setAttribute('d',curves[i])});
  el('degrees').value=deg+'°';
  el('result').textContent='合振幅　'+(deg===120?'a':deg===180?'0':deg===0?'2a':'≈ '+amplitude(deg).toFixed(2)+' a');
  el('hint').textContent=deg===120?'波峰刚好落在上方虚线上。':deg<120?'合振幅偏大。':'合振幅偏小。';
  seek(+clock.value);
}
function stop(){
  cancelAnimationFrame(frame);frame=0;run.textContent=+clock.value===2000?'重播':'播放';
}
run.onclick=()=>{
  if(frame)return stop();
  if(+clock.value===2000)seek(0);
  const start=performance.now()-4*clock.value;
  function tick(now){
    const ms=Math.max(0,Math.min(2000,Math.round((now-start)/4)));
    seek(ms);
    if(ms===2000)stop();else frame=requestAnimationFrame(tick);
  }
  run.textContent='暂停';frame=requestAnimationFrame(tick);
};
clock.oninput=()=>{seek(+clock.value);stop()};
phase.oninput=()=>{stop();redraw()};
function sync(){
  const beat=s.querySelectorAll('.fragment.visible').length;
  s.dataset.beat=beat;
  phase.value=[0,0,180,90][beat];
  clock.value=0;stop();redraw();
}
el('reset').onclick=sync;
for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,sync);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
sync();
mountLoom(deck);
mountBounds(deck);
mountBeats(deck);
mountFold(deck);
mountTuner(deck);
mountPlotter(deck);
mountOrbit(deck);
mountTrace(deck);
mountDrift(deck);
document.documentElement.removeAttribute('data-wuli-startup');
