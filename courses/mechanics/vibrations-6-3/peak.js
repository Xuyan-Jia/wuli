// SI model from P07. Convert displacement to centimetres for the graph.
export const amplitude=(w,n)=>100/Math.hypot(16-w*w,2*n*w);
export const resonance=n=>n<4/Math.SQRT2 ? Math.sqrt(16-2*n*n) : null;
const gold='#ffd18d',rose='#ffa590',mint='#86efdc';
const path=(d,c,width=2,extra='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+width+'" fill="none" '+extra+'/>';
const label=(x,y,s,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+s+'</text>';
function plot(beat,n,w){
  const zoom=beat===1||beat===2;
  const left=111,right=865,bottom=550,top=70;
  const lo=zoom?3.8:0,hi=zoom?4.05:8,min=zoom?24:0,max=zoom?25.4:28;
  const X=t=>left+(t-lo)*(right-left)/(hi-lo),Y=a=>bottom-(a-min)*(bottom-top)/(max-min);
  let svg='<defs><linearGradient id="pk-wash" x2="0" y2="1"><stop stop-color="'+mint+'" stop-opacity=".31"/><stop offset="1" stop-color="'+mint+'" stop-opacity="0"/></linearGradient></defs>';
  for(const t of zoom?[3.8,3.85,3.9,3.95,4,4.05]:[0,1,2,3,4,5,6,7,8]){
    svg+=path('M'+X(t)+' '+top+'V550','#476374',1.5)+label(X(t),593,zoom?t.toFixed(2):t);
  }
  for(const a of zoom?[24,24.2,24.4,24.6,24.8,25,25.2,25.4]:[0,5,10,15,20,25]){
    svg+=path('M111 '+Y(a)+'H865','#476374',1.5)+label(95,Y(a)+11,zoom?a.toFixed(1):a,'end');
  }
  svg+=path('M111 57V550H883M103 71L111 57L119 71M869 542L883 550L869 558','#c6dfe7',2.5);
  svg+=label(111,38,'A / cm')+label(865,639,'ω / (rad/s)','end');
  function curve(k){
    return Array.from({length:801},(_,i)=>{
      const t=lo+(hi-lo)*i/800;
      return (i?'L':'M')+X(t).toFixed(2)+' '+Y(amplitude(t,k)).toFixed(3);
    }).join('');
  }
  const d=curve(n);
  svg+='<path d="'+d+'L865 550H111Z" fill="url(#pk-wash)"/>';
  if(beat===3)for(const k of [.5,1,2,3]){
    if(k!==n)svg+=path(curve(k),'#9ebed5',3,'stroke-dasharray="10 8" opacity=".74"');
  }
  svg+=path(d,mint,13,'opacity=".1"')+path(d,mint,5);
  function pin(t,c){
    const x=X(t),y=Y(amplitude(t,n));
    return path('M'+x+' 550V'+y,c,3,'stroke-dasharray="8 6"')+
      '<circle cx="'+x+'" cy="'+y+'" r="11" stroke="#102337" stroke-width="4" fill="'+c+'"/>';
  }
  if(zoom)svg+=pin(4,rose);
  return svg+pin(w,gold);
}
export function mountPeak(deck){
  const s=document.getElementById('mv-6-3-08'),el=id=>document.getElementById('pk-'+id);
  const range=el('w'),options=s.querySelectorAll('button[data-n]');
  function probe(w){
    range.value=w;
    el('read').textContent='ω = '+w.toFixed(3)+' rad/s　A = '+amplitude(w,.5).toFixed(2)+' cm';
    el('graph').innerHTML=plot(0,.5,w);
  }
  function compare(n){
    const peak=resonance(n);
    for(const b of options)b.setAttribute('aria-pressed',+b.dataset.n===n);
    el('graph').innerHTML=plot(3,n,peak??0);
    el('result').textContent=peak===null?'最大值在 ω = 0，静位移 6.25 cm':'峰位 '+peak.toFixed(3)+' rad/s　峰高 '+amplitude(peak,n).toFixed(2)+' cm';
  }
  range.oninput=()=>probe(+range.value);
  el('base').onclick=()=>probe(4);
  for(const b of options)b.onclick=()=>compare(+b.dataset.n);
  function sync(){
    if(deck.getCurrentSlide()!==s)return;
    const beat=s.querySelectorAll('.fragment.visible').length;
    s.dataset.beat=beat;
    el('caption').textContent=['稳态振幅曲线','峰顶局部放大','n = 0.5 s⁻¹','实线为所选阻尼'][beat];
    if(!beat)probe(4);
    else if(beat===3)compare(1);
    else el('graph').innerHTML=plot(beat,.5,resonance(.5));
  }
  for(const e of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(e,sync);
  sync();
}
