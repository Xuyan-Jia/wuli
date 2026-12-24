const X=cm=>444+25*cm;
const Y=force=>572-10*force;
export function springAt(cm){
  const x=cm/100, k=200;
  const positive=k*(.1**2-Math.min(x,0)**2)/2;
  const negative=-k*Math.max(x,0)**2/2;
  return {force:-k*x,positive,negative,work:positive+negative};
}
const value=n=>(Math.abs(n)<1e-9?'0.00':(n<0?'−':'+')+Math.abs(n).toFixed(2))+' J';
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export function mountSpring(deck){
  const page=document.getElementById('we-3-2-03');
  const get=id=>page.querySelector('#sp-'+id);
  const input=get('range'),block=get('block');
  const svg=block.ownerSVGElement;
  let stage=-1;
  get('ruler').innerHTML=series(25,i=>{
    const x=X(i-12);
    return '<path d="M'+x+' 236v'+(i%5===2?24:11)+'" stroke="#acc4b7" stroke-width="3"/>';
  })+[-10,0,10].map(c=>'<text text-anchor="middle" x="'+X(c)+'" y="302">'+(c===0?'0':c<0?'−10':'10')+'</text>').join('')+'<text x="735" y="301">cm</text>';
  function draw(cm){
    const {force,positive,negative,work}=springAt(cm);
    const x=X(cm),y=Y(force),end=x-48;
    block.setAttribute('transform','translate('+x+' 0)');
    // Seven turns. Vary pitch while keeping the wire gauge and radius fixed.
    const wire='M60 162H65'+series(7,i=>{
      const pitch=(end-70)/7,a=65+i*pitch;
      return ' C'+(a-8)+' 110 '+(a+pitch/2-8)+' 110 '+(a+pitch/2)+' 162 S'+(a+pitch+8)+' 214 '+(a+pitch)+' 162';
    })+'H'+end;
    get('coils').innerHTML='<path d="'+wire+'" stroke="#081d26" stroke-width="7" fill="none"/><path d="'+wire+'" stroke="url(#sp-steel)" stroke-width="5" fill="none"/>';
    const dir=Math.sign(force),len=Math.abs(force)*10,tip=x+dir*len;
    const head=Math.min(21,len*.55);
    get('vector').innerHTML=(force?'<path d="M'+x+' 81H'+tip+'m'+(-dir*head)+' -11L'+tip+' 81l'+(-dir*head)+' 11" fill="none" stroke="#ffbe68" stroke-width="6"/>':'')+
      '<text x="'+(dir<0?tip-17:tip+17)+'" y="91" text-anchor="'+(dir<0?'end':'start')+'" style="fill:#ffd68b">Fₓ = '+(force<0?'−':'')+Math.abs(force)+' N</text>';
    const cut=Math.min(x,444);
    let fill='<path d="M194 572V372L'+cut+' '+Math.max(372,Math.min(572,y))+'V572Z" fill="#32c39b" fill-opacity=".65"/>';
    if(cm>0){
      const shape='M444 572H'+x+'V'+y+'Z';
      fill+='<path d="'+shape+'" fill="#933e31"/><path d="'+shape+'" fill="url(#sp-hatch)"/>';
    }
    get('fill').innerHTML=fill;
    get('marker').innerHTML='<path d="M'+x+' '+(cm>=1 && cm<=5?396:317)+'V'+y+'" stroke="#fff0c8" stroke-width="2.5" stroke-dasharray="7 8"/><circle cx="'+x+'" cy="'+y+'" r="11" fill="#fff2c5" stroke="#18303a" stroke-width="3"/>';
    get('caption').textContent=stage===0?'弹力随位置变化':'弹力累计做功　'+value(work);
    get('x').textContent=(cm>0?'+':'')+String(cm).replace('-','−')+' cm';
    get('pos').textContent=value(positive);
    get('neg').textContent=value(negative);
  }
  input.oninput=()=>draw(input.valueAsNumber);
  function drag(e){
    if(stage!==2||!block.hasPointerCapture(e.pointerId))return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    input.value=Math.round((p.x-444)/25);draw(input.valueAsNumber);
  }
  block.onpointerdown=e=>{
    if(stage!==2)return;
    block.setPointerCapture(e.pointerId);e.preventDefault();
  };
  block.onpointermove=drag;
  function update(){
    const next=page.querySelectorAll('.fragment.visible').length;
    if(stage===next)return;
    page.dataset.spring=stage=next;
    input.value=[-10,0,6,10][stage];
    draw(input.valueAsNumber);
  }
  update();
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
