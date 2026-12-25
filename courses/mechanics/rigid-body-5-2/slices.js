export function bindSlices(deck){
  const page=document.getElementById('rb-5-2-07');
  const plot=page.querySelector('#slices-plot');
  const buttons=[...page.querySelectorAll('button')];
  const ink='#17374a',rust='#b64020',teal='#007066';
  function draw(n){
    page.dataset.parts=n;
    const width=1280/n;
    let sum=0, shapes='';
    const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>';
    const path=(d,c,w)=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="'+w+'"/>';
    for(let i=0;i<n;i++){
      const left=160+i*width, mid=left+width/2;
      const x=(mid-800)/640, height=224*x*x;
      sum+=3*x*x/n;
      const color=Math.abs(x)>.5?rust:teal;
      shapes+='<g fill="'+color+'"><rect x="'+left+'" y="296" width="'+width+'" height="36" stroke="#f6f2e5" stroke-width="2"/>';
      if(n===4||page.dataset.step==='1'){
        shapes+='<circle cx="'+mid+'" cy="314" r="6" fill="#fff"/>';
        if(n===4)shapes+=label(mid,380,(x<0?'−':'')+Math.abs(x));
      }
      if(page.dataset.step==='1'){
        shapes+='<rect x="'+left+'" width="'+width+'" y="'+(266-height)+'" height="'+height+'" opacity=".35" stroke="#f6f2e5" stroke-width="2"/>';
        shapes+=path('M'+left+' '+(266-height)+'h'+width,color,4);
        shapes+='<circle cx="'+mid+'" cy="'+(266-height)+'" r="5"/>';
      }
      shapes+='</g>';
    }
    const curve='M160 42 Q800 490 1440 42';
    if(page.dataset.step==='2'){
      shapes+='<path d="'+curve+'V266H160Z" fill="#007066" opacity=".2"/>';
      shapes+='<path d="M1260 146H1278V332H1260Z" fill="#cb4926"/>'+label(1269,113,'dx');
    }
    if(page.dataset.step!=='0'){
      shapes+=path(curve,ink,4)+path('M800 266V15m-8 14 8-14 8 14',ink,3)+label(690,30,'x² / m²');
      shapes+=path('M160 42H1440','#17374a55',2)+label(118,55,'1');
    }
    shapes+=path('M100 266H1500m-18 -9 18 9 -18 9 M160 255v22 M1440 255v22',ink,3);
    shapes+='<circle cx="800" cy="314" r="21" stroke="'+ink+'" fill="#f6f2e5" stroke-width="4"/><circle cx="800" cy="314" r="7" fill="'+ink+'"/>';
    shapes+=label(160,380,'−1')+label(800,380,'0')+label(1440,380,'1')+label(1520,319,'x / m')+label(854,250,'z');
    if(page.dataset.step==='0'){
      shapes+=path('M800 296V65 M960 285V172 M1280 285V65 M800 90H1280 M800 193H960',ink,3);
      shapes+=label(1040,73,'0.75 m')+label(880,176,'0.25 m');
    }
    plot.innerHTML=shapes;
    page.querySelector('output').textContent=sum.toFixed(4);
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',4*2**i===n));
  }
  buttons.forEach((b,i)=>b.onclick=()=>draw(4*2**i));
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    page.dataset.step=page.querySelectorAll('.slices-cues .visible').length;
    draw(page.dataset.step==='2'?128:4);
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
