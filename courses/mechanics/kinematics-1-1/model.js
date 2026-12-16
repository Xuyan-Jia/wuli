const centerX = 401, centerY = 296, globeRadius = 244;
const meanEarthRadius = 6371000;
const siderealPeriod = 23.9345 * 3600;

export function bindModelScale(deck) {
  const slide = document.getElementById('mk-1-1-03');
  if (!slide) return;
  const find = id => slide.querySelector('#p3-' + id);
  const input = find('lat'), angle = find('lat-out'), speed = find('speed');
  const line = find('rho'), point = find('point'), label = find('rholabel');
  const cues = [...slide.querySelectorAll('.p3-reveal-cues .fragment')];

  function render() {
    const deg = Number(input.value);
    const rad = deg * Math.PI / 180;
    const cos = deg === 90 ? 0 : Math.cos(rad);
    const x = centerX + globeRadius * cos;
    const y = centerY - globeRadius * Math.sin(rad);
    line.setAttribute('x2', x);
    line.setAttribute('y1', y);
    line.setAttribute('y2', y);
    point.setAttribute('cx', x);
    point.setAttribute('cy', y);
    label.setAttribute('x', (centerX + x) / 2);
    label.setAttribute('y', y - 15);
    label.style.visibility = cos < .22 ? 'hidden' : '';
    const metersPerSecond = Math.round(2 * Math.PI * meanEarthRadius * cos / siderealPeriod);
    angle.value = deg + '°';
    speed.value = metersPerSecond + ' m/s';
    input.setAttribute('aria-valuetext', '北纬 ' + deg + ' 度，自转线速度 ' + metersPerSecond + ' 米每秒');
  }
  function sync() {
    const phase = cues.reduce((count, cue) => count + Number(cue.classList.contains('visible')), 0);
    slide.dataset.phase = phase;
    if (phase !== 2 && document.activeElement === input) input.blur();
    input.disabled = phase !== 2 || deck.getCurrentSlide() !== slide;
  }
  input.addEventListener('input', render);
  input.addEventListener('keydown', event => {
    if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) event.stopPropagation();
  });
  for (const event of ['fragmentshown','fragmenthidden','slidechanged']) deck.on(event, sync);
  render();
  sync();
}
