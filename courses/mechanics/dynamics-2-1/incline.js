// The ball centre follows tangents joined by a circular fillet.
// Offset each tangent along its normal and enlarge the fillet by the ball radius.
const cx = 475, bottom = 520, radius = 110, ball = 30, release = 315;
const cy = bottom - radius;
const rad = deg => deg * Math.PI / 180;
function point(deg, side, y, offset = 0) {
  const angle = rad(deg);
  return [cx + side * ((radius + offset) - (y - cy) * Math.cos(angle)) / Math.sin(angle), y];
}
function joint(deg, side, offset) {
  const r = radius + offset;
  return [cx + side * r * Math.sin(rad(deg)), cy + r * Math.cos(rad(deg))];
}
function track(deg, offset) {
  const r = radius + offset;
  const left = joint(35,-1,offset), right = joint(deg,1,offset);
  function lip(deg,side) {
    const [x,y] = point(deg,side,release);
    return [x+side*(offset*Math.sin(rad(deg))+48*Math.cos(rad(deg))),
            y+offset*Math.cos(rad(deg))-48*Math.sin(rad(deg))];
  }
  return `M${lip(35,-1)} L${left} A${r} ${r} 0 0 0 ${right} L${deg ? lip(deg,1) : [1610,bottom+offset]}`;
}
export function bindIncline(deck) {
  const slide = document.getElementById('dyn-2-1-02');
  const el = id => slide.querySelector('#incl-'+id);
  const board = slide.querySelector('.incline'), angle = el('angle');
  const at = (node,[x,y]) => {
    node.setAttribute('cx',x);
    node.setAttribute('cy',y);
  };
  const path = (id,d) => el(id).setAttribute('d',d);
  function draw() {
    const stage = Number(board.dataset.stage);
    const deg = [35,35,angle.valueAsNumber,0][stage];
    const surface = track(deg,ball);
    const solid = surface+'V910H'+surface.slice(1,surface.indexOf(','))+'Z';
    path('boundary',solid);
    path('wood',solid);
    for(const id of ['engraving','edge','rail'])path(id,surface);
    const end = deg ? point(deg,1,stage===0 ? 400 : release) : [1350,bottom];
    at(el('origin'),point(35,-1,release));
    at(el('end'),end);
    const x = end[0]+60;
    path('bracket', stage===0 ? `M${x} 315v85m-11 0h22M${x-11} 315h22` : '');
    el('old').replaceChildren();
    el('positions').replaceChildren();
    if(stage===2) {
      for(const prior of [35,23,13]) {
        if(prior<=deg)continue;
        const trace = document.createElementNS('http://www.w3.org/2000/svg','path');
        const tip = point(prior,1,release);
        trace.setAttribute('d',`M${joint(prior,1,0)} L${tip} m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0`);
        el('old').append(trace);
      }
    }
    if(stage===3) {
      for(const x of [630,810,990,1170]) {
        const echo = document.createElementNS('http://www.w3.org/2000/svg','circle');
        at(echo,[x,bottom]);
        echo.setAttribute('r',ball);
        echo.setAttribute('fill','#b23c26');
        echo.setAttribute('opacity','.44');
        el('positions').append(echo);
      }
    }
    path('arrow',stage===3 ? 'M1395 520H1510' : '');
    el('value').value = deg+'°';
    el('plate').setAttribute('aria-label',[
      '有阻力，右坡折返点低于释放点','无损耗，折返点与释放点等高',
      '无损耗，右坡倾角'+deg+'度，折返点与释放点等高',
      '水平段上等时间隔的位置等距排列，速度向右'
    ][stage]);
  }
  function sync() {
    if(deck.getCurrentSlide()!==slide)return;
    board.dataset.stage = slide.querySelectorAll('.fragment.visible').length;
    draw();
  }
  angle.addEventListener('input',draw);
  el('reset').addEventListener('click',()=>{angle.value='18';draw();});
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
