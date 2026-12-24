// Coordinates match assets/orbit.svg. With circular speed v, θ = vt/R.
// At the same elapsed time the force-free displacement is Rθ along the tangent.
const elapsed = document.querySelector('#elapsed');
const bound = document.querySelector('#bound');
const free = document.querySelector('#free');
const radius = 540;
function trace() {
  const angle = elapsed.valueAsNumber / 100;
  bound.setAttribute('cx', 370 + radius * Math.sin(angle));
  bound.setAttribute('cy', 120 + radius * (1 - Math.cos(angle)));
  free.setAttribute('cx', 370 + radius * angle);
  elapsed.setAttribute('aria-valuetext', angle === 0 ? '共同起点' :
    '经过圆轨道周期的' + (angle * 100 / (2 * Math.PI)).toFixed(1) + '%');
}
elapsed.addEventListener('input', trace);
document.querySelector('#reset').addEventListener('click', () => {
  elapsed.value = '0';
  trace();
});
trace();
