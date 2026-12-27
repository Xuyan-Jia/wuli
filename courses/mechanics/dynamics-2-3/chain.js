import katex from 'katex';
const el=id=>document.getElementById('ch-'+id);
const text=(x,y,t,cls='')=>`<text class="${cls}" x="${x}" y="${y}">${t}</text>`;
const L0='L<tspan dy="9" font-size="29">0</tspan>';
function dial(){
  let d='<circle cx="261" cy="444" r="184" fill="#103537" stroke="#ddb579" stroke-width="3"/><circle cx="261" cy="444" r="174" fill="none" stroke="#8eb6ab"/>';
  for(let i=0;i<=32;i++){
    const a=(-210+7.5*i)*Math.PI/180,x=Math.cos(a),y=Math.sin(a);
    const r=i%5?150:136;
    d+=`<path d="M${261+r*x} ${444+r*y}L${261+163*x} ${444+163*y}" stroke="#ffda95" stroke-width="${i%5?2:4}"/>`;
    if(i%10===0)d+=text(261+112*x,457+112*y,i/10,'ch-number');
  }
  el('measures').innerHTML=d+'<path id="ch-hand" d="M-25-5L84 0 -25 5ZM127-6L144 0 127 6Z" fill="#f5a24c"/><circle cx="261" cy="444" r="11" fill="#fff0ae"/>'+text(261,553,'m/s','ch-number');
}
export function bindChain(deck){
  const lab=document.querySelector('.chain-lab'),play=el('play'),time=el('time');
  const choices=lab.querySelectorAll('.ch-choices button'),votes=lab.querySelectorAll('.ch-vote button');
  let frame=null,initial=.2,t=0;
  const g=9.8,root=Math.sqrt(g);
  dial();
  // L = 1 m. Exact solution of x'' = gx/L with x'(0) = 0.
  function draw(){
    const step=+lab.dataset.step,u=t*Math.acosh(1/initial);
    const x=t===1?1:initial*Math.cosh(u),v=root*initial*Math.sinh(u);
    const end=153+516*x;
    let links='';
    for(let i=0;i<29;i++){
      const d=516*(x-(i+.5)/29);
      const X=550+Math.min(0,d),Y=153+Math.max(0,d);
      links+=`<use href="#ch-${i%2?'side':'ring'}" transform="translate(${X} ${Y}) rotate(${Math.max(0,Math.min(90,45+3*d))})"/>`;
    }
    el('links').innerHTML=links;
    el('ruler').innerHTML=`<path d="M591 153H647V${end}H591" fill="none" stroke="#e6c386" stroke-width="3"/>`
      +text(687,(153+end)/2+13,t===0?L0:'x');
    el('hand').setAttribute('transform',`translate(261 444) rotate(${-210+75*v})`);
    el('measures').style.display=step===0?'':'none';
    el('graph').style.display=step===0?'none':'';
    const a=104+320*initial,b=104+320*x,h=578-252*x;
    el('area').innerHTML=step<2?'':`<path d="M${a} 578V${578-252*initial}L${b} ${h}V578Z" fill="#67e6cd" fill-opacity=".48" stroke="#91f9df" stroke-width="2"/>`+text(a,625,L0);
    el('dot').innerHTML=`<path d="M104 ${h}H${b}V578" fill="none" stroke="#ffebbd" stroke-width="2" stroke-dasharray="6 5"/><circle cx="${b}" cy="${h}" r="9" fill="#ffe294" stroke="#fff5d5" stroke-width="3"/>`;
    el('display').textContent='x = '+x.toFixed(3)+' m　　 v = '+v.toFixed(2)+' m/s';
    time.value=Math.round(1000*t);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=null;
    play.textContent=t===1?'重放':t===0?'释放':'继续';
  }
  play.onclick=e=>{
    if(e.detail)play.blur();
    if(frame!==null)return stop();
    const start=performance.now(),from=t===1?0:t;
    const duration=6000*Math.acosh(1/initial)/root;
    function tick(now){
      t=Math.min(1,from+Math.max(0,now-start)/duration);
      draw();
      if(t===1)stop();else frame=requestAnimationFrame(tick);
    }
    play.textContent='暂停';frame=requestAnimationFrame(tick);
  };
  time.oninput=()=>{t=+time.value/1000;stop();draw()};
  time.onpointerup=()=>time.blur();
  el('reset').onclick=e=>{if(e.detail)e.target.blur();t=0;stop();draw()};
  function select(f){
    initial=f;
    for(const b of choices)b.setAttribute('aria-pressed',String(+b.dataset.f===100*f));
    el('values').innerHTML=katex.renderToString('a_0='+f.toFixed(1)+'g,'+String.raw`\quad v_f=`+Math.sqrt(g*(1-f*f)).toFixed(2)+String.raw`\,\mathrm{m/s}`);
  }
  for(const b of choices)b.onclick=e=>{
    if(e.detail)b.blur();
    select(+b.dataset.f/100);t=1;stop();draw();
  };
  for(const b of votes)b.onclick=e=>{
    if(e.detail)b.blur();
    for(const item of votes)item.setAttribute('aria-pressed',String(item===b));
  };
  function sync(){
    stop();
    if(deck.getCurrentSlide()!==lab.closest('section'))return;
    const step=lab.querySelectorAll('.fragment.visible').length;
    lab.dataset.step=step;
    select(step===4 ? .5 : .2);
    t=[0,.6,.82,1,1][step];
    stop();draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
