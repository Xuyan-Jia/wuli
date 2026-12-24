export function bindCart(deck) {
  const slide = document.getElementById('dyn-2-1-06');
  const panel = slide.querySelector('.cart-lab');
  const button = slide.querySelector('#cart-replay');
  const time = slide.querySelector('#cart-time');
  const grid = slide.querySelector('.cart-grid');
  const lanes = [...slide.querySelectorAll('.cart-lane')];
  const rows = [...slide.querySelectorAll('.cart-data')];
  const unit = 210; // logical px per metre
  const duration = 2;
  function add(parent, name, attrs, content='') {
    const node = document.createElementNS('http://www.w3.org/2000/svg',name);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    node.textContent=content;
    parent.append(node);
    return node;
  }
  for(let i=0;i<=40;i++){
    const x=470+i*unit/10;
    if(i%10===0){
      add(grid,'path',{d:'M'+x+' 280V638',stroke:'#bdc8be','stroke-width':2,'stroke-dasharray':'7 7'});
      add(grid,'text',{x,y:678,'text-anchor':'middle'},i/10);
    }
    for(const y of [400,610]) add(grid,'path',{d:'M'+x+' '+y+'v'+(i%10===0?25:i%5===0?17:10),stroke:'#506567','stroke-width':2});
  }
  add(grid,'text',{x:1390,y:678},'x / m');
  for(const y of [400,610]) add(grid,'path',{d:'M360 '+y+'h1140',stroke:'#173946','stroke-width':5});
  let frame=0;
  const carts=lanes.map((lane,i)=>{
    lane.style.color=i?'#cf4923':'#007a7d';
    const trail=add(lane,'path',{stroke:'currentColor','stroke-width':7,opacity:.4});
    const dots=Array.from({length:4},()=>add(lane,'circle',{cy:-34,r:6,fill:'currentColor'}));
    const car=add(lane,'g',{});
    add(car,'use',{href:'#cart-car'});
    const block=add(car,'rect',{x:-54,y:-90,width:108,height:37,rx:4,fill:'url(#cart-metal)',stroke:'#314954','stroke-width':2});
    const arrow=add(car,'path',{fill:'#132f3b',transform:'translate(0 -73)'});
    return {car,trail,block,arrow,dots};
  });
  function draw(t) {
    time.value=t.toFixed(2)+' s';
    for(const {car,trail,dots,a} of carts){
      const x=unit*a*t*t/2;
      car.setAttribute('transform','translate('+x+' 0)');
      trail.setAttribute('d','M0 -34H'+x);
      dots.forEach((dot,i)=>{
        const instant=i/2;
        dot.setAttribute('cx',unit*a*instant*instant/2);
        dot.setAttribute('opacity',instant<t?1:0);
      });
    }
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    button.textContent='重演';
  }
  button.addEventListener('click',event=>{
    if(event.detail)button.blur();
    if(frame){stop();draw(duration);return;}
    const start=performance.now();
    button.textContent='结束';
    function tick(now){
      const t=Math.min(duration,Math.max(0,now-start)/1000);
      draw(t);
      if(t<duration)frame=requestAnimationFrame(tick);
      else stop();
    }
    tick(start);
  });
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==slide)return;
    const stage=slide.querySelectorAll('.fragment.visible').length;
    panel.dataset.stage=stage;
    carts.forEach((c,i)=>{
      const mass=i && stage!==2?2:1;
      const force=i && stage!==1?2:1;
      c.a=force/mass;
      c.block.setAttribute('opacity',mass-1);
      const length=force*80;
      c.arrow.setAttribute('d','M0 -39h'+(length-22)+'v-8l22 13 -22 13v-8H0Z');
      const [m,f]=rows[i].querySelectorAll('span');
      m.textContent=mass+' kg';
      f.textContent=force+' N';
      rows[i].querySelector('output').value=stage?c.a+' m/s²':'';
    });
    draw(stage?duration:0);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
