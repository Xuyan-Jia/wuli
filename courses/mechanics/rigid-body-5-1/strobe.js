export function bindStrobe(deck){
  const page=document.getElementById('rb-5-1-14'),el=id=>page.querySelector('#rb14-'+id);
  const slider=el('time'),play=el('play'),votes=[...el('vote').children],prompt=el('result').textContent;
  const gold='#ffca6c',mint='#88e5dc';
  function add(parent,tag,attrs,label=''){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    node.textContent=label;parent.append(node);return node;
  }
  const disks=[1,-5].map((initial,i)=>{
    const x=i?1166:434,name=i?'乙':'甲',sign=Math.sign(initial);
    const g=add(el('pair'),'g',{transform:'translate('+x+' 262)'});
    const point=t=>{
      const a=initial*t+2*t*t;
      return [-177*Math.sin(a),-177*Math.cos(a)];
    };
    add(g,'circle',{r:215,fill:'url(#rb14-film)',stroke:'#5f909a','stroke-width':2});
    add(g,'circle',{r:202,fill:'none',stroke:'#8eb8bf','stroke-width':13,'stroke-dasharray':'2 8.577'});
    add(g,'circle',{r:177,fill:'none',stroke:'#77a4b4','stroke-width':2});
    const arc=add(g,'g',{transform:'scale('+sign+' 1)'});
    add(arc,'path',{d:'M0 -112A112 112 0 0 0 -20 110',stroke:mint,'stroke-width':6,fill:'none'});
    add(arc,'path',{d:'M-34 92L9 113 -36 124Z',fill:mint});
    add(g,'text',{x:0,y:17},name);
    const hand=add(g,'path',{stroke:gold,'stroke-width':4});
    const dots=Array.from({length:6},(_,j)=>{
      const [cx,cy]=point(j/5),dot=add(g,'g',{});
      add(dot,'circle',{cx,cy,r:23,fill:'url(#rb14-light)'});
      add(dot,'circle',{cx,cy,r:8,fill:'#fffbe2'});
      return dot;
    });
    const bead=add(g,'circle',{r:16,stroke:'#fff9de','stroke-width':4,fill:'#f27944'});
    for(const t of [0,1]){
      const y=t?169:-168,group=add(g,'g',{class:'rb14-label'});
      add(group,'path',{d:'M'+(-sign*141)+' '+y+'H'+(-sign*240),stroke:'#9ecacb','stroke-width':2});
      add(group,'text',{x:-sign*351,y:y+16,class:'num'},(t?'ω₁ = ':'ω₀ = ')+(initial+4*t>0?'+':'−')+Math.abs(initial+4*t));
    }
    const v=add(el('vectors'),'g',{transform:'translate('+x+' 0)'});
    add(v,'text',{x:-266,y:278},name);
    const base=i?186:411,top=w=>base-45*w;
    for(const w of [0,initial,initial+4])add(v,'path',{d:'M-208 '+top(w)+'h420',stroke:'#709299','stroke-width':2,'stroke-dasharray':w?'7 7':'none'});
    [initial,initial+4,4].forEach((w,k)=>{
      const u=(k-1)*155,y=top(k===2?initial:0),end=top(k===2?initial+4:w),h=Math.sign(w)*23;
      add(v,'text',{x:u,y:145,class:'num',style:'fill:'+(k===2?gold:mint)},['ω₀','ω₁','Δω'][k]);
      add(v,'path',{d:'M'+(u-5)+' '+y+'V'+(end+h)+'h-10L'+u+' '+end+'l15 '+h+'h-10V'+y+'Z',fill:k===2?gold:mint});
      add(v,'text',{x:u+45,y:(y+end)/2+13,class:'num'},(w>0?'+':'−')+Math.abs(w));
    });
    return t=>{
      const [a,b]=point(t);
      hand.setAttribute('d','M'+a*.78+' '+b*.78+'L'+a+' '+b);
      bead.setAttribute('cx',a);bead.setAttribute('cy',b);
      dots.forEach((dot,j)=>dot.style.visibility=j<=5*t?'visible':'hidden');
    };
  });
  let frame,start;
  function draw(n){
    slider.value=n;el('clock').textContent=(n/100).toFixed(2)+' s';
    disks.forEach(render=>render(n/100));
  }
  function stop(){cancelAnimationFrame(frame);frame=null;play.textContent='慢放';}
  function tick(now){
    const n=Math.min(100,Math.max(0,Math.floor((now-start)/40)));
    draw(n);if(n===100)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(+slider.value===100)draw(0);
    start=performance.now()-40*slider.value;play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{stop();draw(+slider.value);};
  votes.forEach((button,i)=>button.onclick=()=>{
    votes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    el('result').textContent=['甲的光点越来越疏，乙的光点越来越密。','乙的光点越来越密，相同时间内转过的角度越来越小。','留意乙盘，沿转向看，最后两个光点比最初两个更近。'][i];
  });
  function sync(){
    stop();if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.rb14-cues .visible').length;
    votes.forEach(b=>b.removeAttribute('aria-pressed'));el('result').textContent=prompt;draw(100);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
