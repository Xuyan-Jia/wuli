import {mountChain} from "./chain.js";
import {mountPair} from "./pair.js";
import {mountPort} from "./port.js";
import {createSlides} from '../../../shared/components/slides.js';
import {state,position,exposures} from './motion.js';
const deck=await createSlides();
const page=document.getElementById('we-3-3-01');
const get=id=>page.querySelector('#'+id);
const input=get('drop');
const frames=exposures();
get('exposures').innerHTML=frames.map((angle,i)=>{
  const [x,y]=position(angle);
  return '<g opacity="'+(.23+.065*i)+'"><line x1="665" y1="100" x2="'+x+'" y2="'+y+'" stroke="#98b1ae" stroke-width="2"/><use href="#sphere" x="'+x+'" y="'+y+'"/></g>';
}).join('');
get('scale').innerHTML=Array.from({length:61},(_,i)=>
  '<path transform="rotate('+i+' 665 100)" d="M665 731v'+(i%10?10:28)+'" stroke="#cfbb90" stroke-width="'+(i%10?2:4)+'"/>'
).join('')+'<path d="M167.0354 387.5A575 575 0 0 0 665 675" stroke="#c5ad7b" fill="none" stroke-width="3"/>';
let phase=-1;
function draw(){
  const h=input.valueAsNumber/100;
  const {theta,work,speed}=state(h);
  const [x,y]=position(phase===4?theta:Math.PI/6);
  get('cord').setAttribute('x2',x);
  get('cord').setAttribute('y2',y);
  get('bob').setAttribute('transform','translate('+x+' '+y+')');
  get('heightLines').setAttribute('d','M150 387.5H665M150 '+y+'H'+x);
  get('ruler').setAttribute('d','M150 387.5V'+y+'M139 387.5h22M139 '+y+'h22');
  get('hLabel').setAttribute('y',(387.5+y)/2+15);
  get('measure').style.opacity=h>0?1:0;
  get('height').textContent=h.toFixed(2)+' m';
  get('result').textContent='重力做功 '+work.toFixed(1)+' J，动能增加量为 '+work.toFixed(1)+' J。';
  get('legend').textContent=['等时曝光模拟　间隔 0.07 s','拉力与微元位移垂直','切向分力改变速率','阴影面积表示合力做的正功','速率　'+speed.toFixed(2)+' m/s'][phase];
}
function update(){
  const next=page.querySelectorAll('.fragment.visible').length;
  if(phase===next)return;
  page.dataset.phase=phase=next;
  get('exposures').style.display=phase===4?'none':'';
  get('bob').style.display=get('cord').style.display=phase===0?'none':'';
  input.value=50;
  draw();
}
input.oninput=draw;
update();
for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
mountPort(deck);
mountPair(deck);
mountChain(deck);
