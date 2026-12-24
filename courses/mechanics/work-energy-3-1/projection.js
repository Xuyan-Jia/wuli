// The force has a fixed magnitude. Each angle selects a separate trial.
export function mountProjection(deck) {
  const page = document.getElementById('we-3-1-02');
  const get = name => page.querySelector('#wp-' + name);
  const svg = get('dial'), range = get('range');
  const rad = degrees => degrees * Math.PI / 180;
  const point = (r, a) => [r * Math.cos(a), -r * Math.sin(a)];
  const set = (id, attrs) => {
    for (const [key,value] of Object.entries(attrs)) get(id).setAttribute(key,value);
  };
  const label = (id, value) => { get(id).textContent = value; };
  const value = n => (n<0?'−':n>0?'+':'') + Number(Math.abs(n).toFixed(2));
  for (let d=0;d<=180;d+=2) {
    const a=rad(d);
    const [x,y]=point(385,a);
    get('ticks').insertAdjacentHTML('beforeend',
      '<path stroke="#856e43" stroke-width="'+(d%10?1.5:3)+'" d="M'+point(345,a)+'L'+point(d%10?336:317,a)+'"/>'+
      (d%30?'':'<text x="'+x+'" y="'+(y+10)+'" text-anchor="middle">'+d+'°</text>'));
  }

  function render(degrees) {
    const a = rad(degrees), [x,y]=point(311,a);
    const component=degrees===90?0:10*Math.cos(a);
    const work=component*4;
    const tone=work<0?'#a43e22':work>0?'#07665b':'#314e60';
    page.style.setProperty('--wp-tone',tone);
    set('force',{transform:'rotate('+(-degrees)+')'});
    const [fx,fy]=point(222,a);
    const side=degrees<=90?1:-1;
    set('f',{x:fx-side*49*Math.sin(a),y:fy-side*49*Math.cos(a)+14});
    set('sector',{d:degrees===0?'':degrees===90?'M0 -47H47V0':'M0 0H88A88 88 0 0 0 '+point(88,a)+'Z'});
    set('guide',{d:'M'+x+' '+y+'V45'});
    set('bar',{d:'M0 45H'+x,stroke:tone});
    set('tip',{cx:x,fill:tone});
    label('num',' '+(degrees%60===0||degrees===90?'=':'≈')+' '+value(component)+' N');
    range.value=degrees;
    range.setAttribute('aria-valuetext',degrees+' 度');
    label('degrees',degrees+'°');
    label('live','A '+(degrees%60===0||degrees===90?'=':'≈')+' '+value(work)+' J');
    label('feedback',degrees===180?'反向时，负功的绝对值最大。':degrees===90?'力与位移垂直，功为零。':work<0?'投影为负，力做负功。':'投影为正，力做正功。');
    svg.setAttribute('aria-label','位移向右，力与位移的夹角为'+degrees+'度');
  }
  function update() {
    const step=page.querySelectorAll('.fragment.visible').length;
    if (page.dataset.beat===String(step) && range.dataset.ready) return;
    page.dataset.beat=step;
    range.dataset.ready='1';
    const negative=step===2;
    label('case',negative?'120°　投影为负':'60°　投影为正');
    label('value',negative?'A = (−5 N) × 4 m = −20 J':'A = 5 N × 4 m = +20 J');
    label('comment',negative?'该分力与位移反向，做负功。':'该分力与位移同向，做正功。');
    render(step===3?90:negative?120:60);
  }
  range.oninput=()=>render(range.valueAsNumber);
  get('reset').onclick=()=>render(90);
  function turn(e) {
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const x=p.x-420,y=384-p.y;
    if (Math.hypot(x,y)<25) return;
    render(Math.round(Math.atan2(Math.max(0,y),x)*180/Math.PI));
  }
  svg.onpointerdown=e=>{
    if(page.dataset.beat!=='3'||e.button!==0||!e.isPrimary||document.querySelector('.we-entry[aria-pressed="true"]'))return;
    svg.setPointerCapture(e.pointerId);
    turn(e);
  };
  svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))turn(e)};
  update();
  for (const event of ['slidechanged','fragmentshown','fragmenthidden']) deck.on(event,update);
}
