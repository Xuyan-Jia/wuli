// User-controlled figures on P05 onward. A slide's phase always follows Reveal fragments.
export function bindPositionLesson(deck) {
  for (const slide of deck.getSlides().filter(el=>el.matches('.kin-study'))) {
    const sync=()=>{
      slide.dataset.step=String(slide.querySelectorAll('.st-cues .visible').length);
      slide.querySelectorAll('.st-control input,.st-control button').forEach(e=>e.disabled=deck.getCurrentSlide()!==slide);
    };
    for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
    sync();
  }
  bindNaturalPosition(document.getElementById("mk-1-1-08"));
  bindMotionLaw(document.getElementById("mk-1-1-09"));
  const rail=document.getElementById('mk-1-1-05');
  if(!rail)return;
  const slider=rail.querySelector('#st-rail-time'),output=rail.querySelector('#st-rail-time-value');
  const station=rail.querySelector('#st-rail-station-train'),car=rail.querySelector('#st-rail-car-world');
  function render(){
    const t=Number(slider.value),d=50*t;
    station.setAttribute('transform',`translate(${d} 0)`);
    car.setAttribute('transform',`translate(${-d} 0)`);
    output.value=`t = ${t.toFixed(1)} s`;
  }
  slider.addEventListener('input',render);
  render();
}

// Reuse measured arc length, not the Bézier's parameter, to locate P.
export function bindNaturalPosition(slide) {
  if(!slide)return;
  const at=id=>slide.querySelector('#st-arc-'+id);
  const path=at('line'), range=at('range'), length=path.getTotalLength();
  const point=s=>path.getPointAtLength((s+4)*length/10);
  const set=(el,props)=>Object.entries(props).forEach(([k,v])=>el.setAttribute(k,v));
  const origin=point(0);
  set(at('zero'),{cx:origin.x,cy:origin.y});
  set(at('origin'),{x:origin.x-19,y:origin.y-24});
  function render(){
    const s=Number(range.value),p=point(s),start=Math.min(4,s+4);
    set(at('point'),{cx:p.x,cy:p.y});
    set(at('point-name'),{x:p.x+18,y:p.y-15,visibility:Math.abs(s)<.16?'hidden':'visible'});
    set(at('sample'),{'stroke-dasharray':Math.abs(s)+' 10','stroke-dashoffset':-start,visibility:s===0?'hidden':'visible'});
    set(at('chord'),{x1:origin.x,y1:origin.y,x2:p.x,y2:p.y,visibility:Math.abs(s)<.5?'hidden':'visible'});
    set(at('chord-caption'),{x:(origin.x+p.x)/2,y:(origin.y+p.y)/2+30,visibility:Math.abs(s)<2?'hidden':'visible'});
    at('reading').value=(s>0?'+':'')+s.toFixed(1)+' km';
  }
  range.addEventListener('input',render); render();
}

function bindMotionLaw(slide) {
  if(!slide)return;
  const get=id=>slide.querySelector('#st-law-'+id),range=get('time');
  function render(){
    const t=Number(range.value);
    for(const [id,x] of [['a',t],['b',t*t/2.5]]){
      const px=102+250*x,py=397-120*(x-1)**2;
      get(id).setAttribute('cx',px);get(id).setAttribute('cy',py);
      get(id+'-label').setAttribute('x',px+(id==='a'?15:-35));
      get(id+'-label').setAttribute('y',py+(id==='a'?-14:39));
      get(id+'-trace').setAttribute('d',`M${px} ${py}V397`);
    }
    get('reading').value=t.toFixed(2);
  }
  range.addEventListener('input',render);render();
}
