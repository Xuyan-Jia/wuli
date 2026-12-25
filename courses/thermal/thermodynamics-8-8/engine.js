export function bindEngine(deck){
 const root=document.getElementById('th-8-8-02'),part=id=>root.querySelector('#en-'+id);
 const nav=[...part('nav').children],choices=[...part('switch').children];
 function gas(i){
   const cv=1.5+i, input=400*cv+900*(cv+1),output=1000*cv+300*(cv+1);
   const work=input-output,w=.04*work,h=.04*output,y=212+w;
   part('source').setAttribute('d',`M24 212H258v${w+h}H24Z`);
   part('work').setAttribute('d',`M258 212C420 212 411 130 556 130H725v-12l40 24-40 24v-12H556C411 154 420 ${y} 258 ${y}Z`);
   part('loss').setAttribute('d',`M258 ${y}C420 ${y} 411 245 556 245H710v-14l55 ${h/2+14}-55 ${h/2+14}v-14H556C411 ${245+h} 420 ${y+h} 258 ${y+h}Z`);
   part('in').textContent=input+' J';
   part('out').textContent=output+' J';
   part('cap').innerHTML='C<sub>V</sub> = '+cv+' R　　C<sub>p</sub> = '+(cv+1)+' R';
   part('eff').textContent='η = '+work+' / '+input+' ≈ '+(100*work/input).toFixed(1)+'%';
   choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 }
 function sync(){
   const n=part('steps').querySelectorAll('.visible').length;
   root.dataset.frame=n;
   nav.forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)));
   gas(0);
 }
 choices.forEach((b,i)=>b.onclick=()=>{b.blur();gas(i)});
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 for(const ev of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(ev,sync);
 sync();
}
