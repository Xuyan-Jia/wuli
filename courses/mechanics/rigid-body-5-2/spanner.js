export function bindSpanner(deck){
  const page=document.getElementById('rb-5-2-02'),el=id=>document.getElementById('sp-'+id);
  const slider=el('input');
  let step,reverse;
  const attrs=(id,values)=>{for(const [k,v] of Object.entries(values))el(id).setAttribute(k,v);};
  function draw(){
    const deg=step===1?Number(slider.value):120;
    const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a),sign=reverse?-1:1;
    // O=(150,345), A=(600,345). Project O onto the line through A parallel to F.
    const x=150+450*s*s,y=345+450*c*s;
    const b=Math.min(23,450*s/3,450*Math.abs(c)/3),v=b*Math.sign(c);
    // Leave clearance below the perpendicular foot for the scale legend.
    const back=Math.max(reverse?276:62,450*c+32),front=Math.max(282,-450*c+32);
    attrs('action',{d:'M'+(600-back*c)+' '+(345+back*s)+'L'+(600+front*c)+' '+(345-front*s)});
    attrs('distance',{d:'M150 345L'+x+' '+y});
    attrs('right',{d:'M'+(x-b*s)+' '+(y-b*c)+'l'+v*c+' '+(-v*s)+'l'+b*s+' '+b*c});
    const acute=deg<90;
    attrs('d',{x:(x+150)/2-(Math.abs(c)>.95?112:50)*Math.abs(c),y:(y+345)/2+(acute?48:-48)*s+12});
    attrs('r',{y:acute?280:443});
    el('r').textContent=deg===90?'':'r';
    el('d').textContent=deg===90?'d = r':deg%180?'d':'';
    attrs('force',{transform:'translate(600 345) rotate('+(90-deg+(reverse?180:0))+')'});
    attrs('F',{x:600+sign*235*c+36*s,y:345-sign*235*s+36*c+14-(deg===180?46:0)});
    attrs('A',{x:reverse?655:602,y:reverse?267:450});
    attrs('wedge',{d:deg?'M694 345A94 94 0 0 0 '+(600+94*c)+' '+(345-94*s):''});
    attrs('alpha',{x:600+140*Math.cos(a/2),y:358-140*Math.sin(a/2)+(deg===15?66:0)});
    el('alpha').textContent=deg?'α':'';
    el('degrees').textContent=deg+'°';
    el('reading').textContent='M = '+(3*s).toFixed(2)+' N·m';
    el('answer').textContent=reverse?'力臂不变，转动趋势变为顺时针。':'此时有逆时针转动的趋势。';
    attrs('symbol',{d:reverse?'M134 329l32 32M134 361l32 -32':'M150 336a9 9 0 1 0 .01 0Z',fill:'#007568'});
    el('result').textContent=reverse?'⊗　力矩垂直纸面向里。':'⊙　力矩垂直纸面向外。';
  }
  el('flip').onclick=()=>{reverse=!reverse;draw();};
  slider.oninput=draw;
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.sp-cues .visible').length;
    page.dataset.step=step;slider.value=120;reverse=false;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
