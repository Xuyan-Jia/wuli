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
