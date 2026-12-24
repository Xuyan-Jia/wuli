export function bindModel(deck) {
  const slide=document.getElementById('rb-5-1-02');
  const get=id=>slide.querySelector('#rb2-'+id);
  const flat=get('flat');
  function line(parent,d,stroke,width) {
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',d);
    if(stroke) path.setAttribute('stroke',stroke);
    if(width) path.setAttribute('stroke-width',width);
    parent.append(path);
    return path;
  }
  for(let i=0;i<36;i++) {
    const d='M0 -212v10L'+(i%2?35:-35)+' -14';
    line(get('spokes'),d,i%2?'#21454b':'#977952',1.75).setAttribute('transform','rotate('+10*i+')');
  }
  for(let i=1;i<24;i++){
    const t=i/24;
    line(get('hangers'),'M'+(186+1068*t)+' '+(194-702*t*(1-t))+'V194');
  }

  // A clipped circular profile, not an elastic constitutive model.
  // Inner rim and spokes rise with the hub as compression decreases.
  function profile(){
    const zoom=slide.dataset.step==='1';
    const scale=zoom?2.65:0.94;
    const R=269, delta=zoom?Number(flat.value):0;
    const y=R-delta, half=Math.sqrt(delta*(2*R-delta));
    const x=half*scale;
    get('assembly').setAttribute('transform','translate(360 '+(545-scale*y)+') scale('+scale+')');
    const circle=r=>'M0 '+r+'a'+r+' '+r+' 0 1 1 0 '+(-2*r)+'a'+r+' '+r+' 0 1 1 0 '+2*r+'Z';
    const outline=delta===0 ? circle(R) : 'M'+(-half)+' '+y+' A269 269 0 1 1 '+half+' '+y+'Z';
    get('rubber-path').setAttribute('d',outline+circle(229));
    get('groove').setAttribute('d',outline);
    get('groove').setAttribute('transform','scale(.993)');
    get('contact').setAttribute('d',delta?'M'+(360-x)+' 545h'+2*x:'M360 541v8');
    get('measure').setAttribute('d',delta?
      'M'+(360-x)+' 558v32m0 -10h'+2*x+'m0 10v-32':'M360 555v33');
    get('caption').textContent=delta?'接地长度':'点接触';
    flat.setAttribute('aria-valuetext',delta?'示意压缩量 '+delta+' 格':'未压缩');
  }
  flat.addEventListener('input',profile);
  get('clear').addEventListener('click',()=>{flat.value='0';profile();});
  const feedback=get('feedback'), prompt=feedback.textContent;
  const choices=[get('time'),get('bend')];
  function vote(choice){
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b===choice)));
    feedback.textContent=choice===choices[0]?'粗估时间时，桥面微小的形变通常可以忽略。再想想另一项。':
      choice===choices[1]?'选 B。桥面下沉量正是要研究的形变量，再小也不能忽略。':prompt;
  }
  choices.forEach(button=>button.addEventListener('click',()=>vote(button)));
  function sync(){
    if(deck.getCurrentSlide()!==slide) return;
    slide.dataset.step=slide.querySelectorAll('.rb2-cues .visible').length;
    flat.value=flat.defaultValue;
    profile();
    vote(null);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged']) deck.on(event,sync);
  sync();
}
