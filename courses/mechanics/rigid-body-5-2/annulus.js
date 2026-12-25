export function bindAnnulus(deck){
  const page=document.getElementById('rb-5-2-10');
  const disc=page.querySelector('#ann-disc'),range=page.querySelector('#ann-range');
  const ink='#102b38',paper='#fff5d9',R=270;
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>';
  const stroke=(d,c,w=3)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
  const circle=(r,fill,c='none',w=0)=>'<circle cx="360" cy="310" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>';
  const pct=x=>Number((100*x).toFixed(2))+'%';
  function draw(){
    const step=+page.dataset.step,f=Number(range.value)/100;
    const a=R*Math.sqrt(1-f),ring=step===1;
    let s='<defs><radialGradient id="ann-sea"><stop stop-color="#153f51"/><stop offset="1" stop-color="#108485"/></radialGradient><radialGradient id="ann-fire"><stop stop-color="#be4b23"/><stop offset=".68" stop-color="#e67d31"/><stop offset="1" stop-color="#ffcd72"/></radialGradient></defs>';
    s+=circle(R,ring?'url(#ann-sea)':'url(#ann-fire)');
    if(!ring)s+=circle(a,'url(#ann-sea)');
    for(let i=1;i<40;i++)s+=circle(i*R/40,'none',i%5?'#fffce531':'#fffce57a',i%5?1:2);
    for(let i=0;i<120;i++){
      const t=i*Math.PI/60,dx=Math.cos(t),dy=Math.sin(t),d=i%5?277:282;
      s+=stroke('M'+(360+274*dx)+' '+(310+274*dy)+'L'+(360+d*dx)+' '+(310+d*dy),'#ffefbc99',2);
    }
    s+=circle(R,'none',paper,2);
    if(ring){
      s+=circle(170,'none','#ffbd54',20)+circle(160,'none',paper,2)+circle(180,'none',paper,2);
      s+=stroke('M360 310H520m0-9v18',paper)+label(441,289,'r');
      s+=stroke('M520 310V204L566 136M540 310V213L591 136',paper,2)+label(591,110,'<tspan font-style="normal">d</tspan>r');
    }else{
      if(a>0)s+=circle(a,'none',paper,3);
      if(a>0)s+=stroke('M360 310h'+a+'m0 -10v20',paper)+label(360+a/2,286,'a');
    }
    const radius='M360 310L198 526m-8-6 16 12';
    s+=stroke(radius,ink,6)+stroke(radius,paper,3)+label(273,383,'R');
    s+=circle(17,ink,paper,3)+circle(6,paper)+label(332,275,'z');
    disc.innerHTML=s;
    page.querySelector('#ann-bound').textContent='a / R '+(a===0||a===R?'=':'≈')+' '+(a/R).toFixed(3);
    page.querySelector('#ann-m').textContent=pct(f);
    page.querySelector('#ann-j').textContent=pct(1-(1-f)**2);
    range.setAttribute('aria-valuetext',pct(f));
  }
  range.oninput=draw;
  page.querySelector('button').onclick=()=>{range.value=50;draw();};
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.ann-cues .visible').length;
    range.value=50;
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
