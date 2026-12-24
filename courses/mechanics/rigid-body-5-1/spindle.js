export function bindSpindle(deck){
  const page=document.getElementById('rb-5-1-05');
  const get=id=>page.querySelector('#rb5-'+id);
  function add(parent,tag,attrs){
    const e=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
    get(parent).append(e);
    return e;
  }
  for(let i=0;i<24;i++)add('inlay','path',{d:'M64 0Q128 -94 253 0Q128 94 64 0',transform:'rotate('+15*i+')'});
  const disks=[['upper',150,-163,'A'],['lower',300,120,'B']];
  const tilt=.38;
  for(const [id,r,y] of disks){
    add(id,'ellipse',{cy:y+11,rx:r,ry:r*tilt,fill:'url(#rb5-metal)'});
    add(id,'use',{href:'#rb5-disk',id:'rb5-'+id+'Face'});
    add(id,'ellipse',{cy:y,rx:r,ry:r*tilt,fill:'none',class:'rb5-'+(id==='upper'?'a':'b')+' rb5-second','stroke-width':5});
  }
  const slider=get('progress'),play=get('play'),options=[...get('options').children],note=get('note'),prompt=note.textContent;
  let frame,start,running=false,step=0;
  function draw(degrees){
    slider.value=degrees;
    const a=degrees*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    for(const [id,r,y,letter] of disks){
      get(id+'Face').setAttribute('transform','translate(0 '+y+') scale('+r/300+' '+r*tilt/300+') rotate('+(-degrees)+')');
      const x=r*c,dy=-r*s;
      const mark=get(letter);
      mark.setAttribute('transform','translate('+x+' '+(step===2?dy:y+tilt*dy)+')');
      const label=mark.querySelector('text');
      // Keep type clear of the spindle and the highlighted circular arcs.
      const beside=step!==2 && Math.abs(c)<.34;
      label.setAttribute('x',step===2?49*c+32*s:beside?55:62*c);
      label.setAttribute('y',16+(step===2?-49*s+32*c:beside?0:-52*s));
      const arc='M'+r+' 0A'+r+' '+r+' 0 0 0 '+x+' '+dy;
      get('arc'+letter).setAttribute('d',arc);
      if(letter==='B'){
        get('sector').setAttribute('d',arc+'L0 0Z');
        get('hand').setAttribute('d','M0 0L'+x+' '+dy);
      }
    }
    get('sight').setAttribute('d',disks.map(([,r,y])=>'M0 '+y+'l'+(r*c)+' '+(-r*s*tilt)).join(' '));
    get('angle').textContent=degrees+'°';
    play.textContent=running?'暂停':degrees===180?'重放':'播放';
  }
  function stop(){running=false;cancelAnimationFrame(frame);draw(+slider.value);}
  function tick(now){
    const angle=Math.min(180,Math.max(0,Math.round((now-start)/40)));
    if(angle===180)running=false;
    draw(angle);
    if(running)frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(running)return stop();
    if(+slider.value===180)draw(0);
    start=performance.now()-40*slider.value;
    running=true;frame=requestAnimationFrame(tick);
  };
  slider.oninput=stop;
  function answer(n){
    options.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===n)));
    note.textContent=['外圈半径更大，弧长会更短吗？','转角相同，再比较两条弧的半径。','转角相同，半径加倍，弧长也加倍。'][n]||prompt;
  }
  options.forEach((b,i)=>b.onclick=()=>answer(i));
  get('reset').onclick=()=>{stop();draw(0);answer(-1);};
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==page)return;
    const next=page.querySelectorAll('.rb5-cues .visible').length;
    if(next===2)slider.value=60;
    else if(step===2)slider.value=38;
    step=next;page.dataset.step=step;
    draw(+slider.value);answer(-1);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  sync();
}
