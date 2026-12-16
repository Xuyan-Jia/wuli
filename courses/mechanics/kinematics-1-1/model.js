export function bindModelScale(deck){
 const slide=document.getElementById('mk-1-1-03');if(!slide)return;
 const input=slide.querySelector('#p3-lat'), angle=slide.querySelector('#p3-lat-out'), speed=slide.querySelector('#p3-speed'), rho=slide.querySelector('#p3-rho'), point=slide.querySelector('#p3-point'), label=slide.querySelector('#p3-rholabel');
 function render(){const deg=Number(input.value),rad=deg*Math.PI/180,c=deg===90?0:Math.cos(rad),x=170+116*c,y=139-116*Math.sin(rad);rho.setAttribute('x2',x);rho.setAttribute('y1',y);rho.setAttribute('y2',y);point.setAttribute('cx',x);point.setAttribute('cy',y);label.setAttribute('x',170+116*c/2);label.setAttribute('y',y+(deg>=45?31:-11));label.style.visibility=c<0.28?'hidden':'';angle.value=deg+'°';speed.value='v / (ωR) = '+c.toFixed(2);}
 function sync(){input.disabled=!input.closest('.fragment').classList.contains('visible');}
 input.addEventListener('input',render);input.addEventListener('keydown',e=>e.stopPropagation());deck.on('fragmentshown',sync);deck.on('fragmenthidden',sync);deck.on('slidechanged',sync);render();sync();
}
