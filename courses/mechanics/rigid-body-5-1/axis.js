export function bindAxis(deck){
  const page=document.getElementById('rb-5-1-13'),el=id=>page.querySelector('#rb13-'+id);
  const choices=[...el('vote').children],prompt=el('result').textContent;
  let side=1,sense=1,tilt=.68,frame,step;
  // Make the initial dynamic label available to the section font loader.
  const upward='角速度向上，ω > 0。';
  el('sign').textContent=upward;
  // Orthographic elevation: in-plane y projects with sin(elevation), z with cos.
  function draw(s){
    tilt=s;
    const z=Math.sqrt(1-s*s);
    el('plane').setAttribute('transform','scale(1 '+(-s)+')');
    el('arc').setAttribute('transform','scale(1 '+sense+')');
    function arrow(name,x,y,dy){
      const end=y+dy,h=Math.sign(dy)*Math.min(36,Math.abs(dy)*.4);
      el(name).setAttribute('d','M'+(x-6)+' '+y+'V'+(end-h)+'h-12L'+x+' '+end+'l18 '+(-h)+'h-12V'+y+'Z');
    }
    arrow('spin',0,0,-sense*z*420);
    arrow('velocity',222,0,-sense*s*320);
    el('w').setAttribute('y',-sense*z*387+14);
    el('v').setAttribute('y',-sense*s*320+14);
    el('v').style.opacity=Math.min(1,Math.abs(s)*5);
    el('sign').textContent=sense>0?upward:'角速度向下，ω < 0。';
    for(const id of ['upper','lower'])el(id).setAttribute('aria-pressed',String((id==='upper')===(side===1)));
  }
  function view(next){
    side=next;cancelAnimationFrame(frame);
    const start=performance.now(),from=tilt,to=.68*next;
    if(!step&&next<0)el('result').textContent='从下端看是顺时针，转盘没有反转。';
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return draw(to);
    function tick(now){
      const t=Math.min(1,Math.max(0,(now-start)/800));
      draw(from+(to-from)*t*t*(3-2*t));
      if(t<1)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  el('upper').onclick=()=>view(1);
  el('lower').onclick=()=>view(-1);
  el('reverse').onclick=()=>{sense*=-1;draw(tilt);};
  choices.forEach((b,i)=>b.onclick=()=>{
    choices.forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j)));
    view(-1);
    el('result').textContent=i?'再看金色箭头，从下端看是顺时针。':'判断正确！变的是观察位置。';
  });
  function sync(){
    cancelAnimationFrame(frame);
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.rb13-cues .visible').length;
    page.dataset.step=step;
    choices.forEach(b=>b.removeAttribute('aria-pressed'));
    el('result').textContent=prompt;
    side=sense=1;draw(.68);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
