import {bindCycle} from './cycle.js';
import {bindFirstLaw} from './first-law.js';
import {createSlides} from '../../../shared/components/slides.js';
const root=document.getElementById('th-8-3-01');
const get=id=>root.querySelector('#jo-'+id);
const nav=[...get('nav').children];
const deck=await createSlides();
let vote=null;
function sync(){
 const step=get('steps').querySelectorAll('.visible').length;
 root.dataset.mode=String(step);
 get('temp').textContent=step?'21 °C':'20 °C';
 get('label').textContent=['密闭刚性容器','高温热源','绝热层','水已静止'][step];
 if(!step)vote=null;
 get('feedback').textContent=vote===null?'':step<2?'你的判断　'+get('vote').children[vote].textContent:vote?'判断正确，升温未必吸热':'绝热搅拌就是反例';
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(step===i)));
}
function go(b,i){b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()}
nav.forEach((b,i)=>b.onclick=()=>go(b,i));
[...get('vote').children].forEach((b,i)=>b.onclick=()=>{vote=i;go(b,1)});
for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
sync();

bindFirstLaw(deck);

bindCycle(deck);
