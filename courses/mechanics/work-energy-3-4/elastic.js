// Hooke's law, k = 200 N/m. Only the horizontal axis is graduated in cm.
export function sample(cm){
  return {force:cm===0?0:-2*cm,energy:cm*cm/100};
}
const X=cm=>465+14*cm;
const Y=e=>728-76*e;
const sign=n=>(n<0?'−':n>0?'+':'')+Math.abs(n);
const line=(x,y,x2,y2,style)=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" '+style+'/>';
const label=(x,y,t)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'">'+t+'</text>';
function spring(cm,y){
  const x=X(cm),pitch=(x-115)/8, lean=Math.min(26,pitch*.75),wire=Math.min(10,pitch*.48);
  let rear='',front='';
  for(let j=0;j<8;j++){
    const a=87+j*pitch;
    rear+='M'+a+' 0Q'+(a-lean*.43)+' -55 '+(a+pitch/4)+' -55M'+(a+pitch*.75)+' 55Q'+(a+pitch+lean*.43)+' 55 '+(a+pitch)+' 0';
    front+='M'+(a+pitch/4)+' -55C'+(a+pitch/4+lean)+' -55 '+(a+pitch*.75-lean)+' 55 '+(a+pitch*.75)+' 55';
  }
  return '<g transform="translate(0 '+y+')"><use href="#coil-anchor"/>'+
    '<g fill="none" stroke-linecap="round" stroke-width="'+wire+'">'+
    '<path d="M58 0H87M'+(x-28)+' 0H'+x+'" stroke="#f2b572"/>'+
    '<path d="'+rear+'" stroke="url(#coil-shade)"/>'+
    '<path d="'+front+'" stroke="url(#coil-copper)"/></g>'+
    '<rect x="'+(x-8)+'" y="-46" width="16" height="92" rx="6" fill="#96ebe0"/></g>';
}
export function mountElastic(deck){
  const page=document.getElementById('we-3-4-02');
  const get=id=>page.querySelector('#coil-'+id),input=get('x');
  get('rows').innerHTML=[-10,0,10].map((cm,i)=>{
    const y=195+i*232;
    return spring(cm,y)+label(653,y-83,['压缩　−10 cm','原长　0 cm','拉伸　+10 cm'][i]);
  }).join('');
  const grid='stroke="#547785" stroke-width="2" stroke-dasharray="6 8"';
  get('grid').innerHTML=[1,2,3,4].map(e=>line(167,Y(e),762,Y(e),grid)+label(125,Y(e)+14,e)).join('')+
    [-20,-10,0,10,20].map(n=>line(X(n),424,X(n),741,grid)+label(X(n),784,String(n).replace('-','−'))).join('');
  get('ruler').innerHTML=Array.from({length:41},(_,i)=>{
    const n=i-20,x=X(n);
    return line(x,294,x,n%5?304:316,'stroke="#b7cbc5" stroke-width="3"')+(n%10?'':label(x,359,String(n).replace('-','−')));
  }).join('')+label(71,359,'x / cm');
  let stage=-1;
  function draw(){
    const cm=input.valueAsNumber,{force,energy}=sample(cm),x=X(cm);
    get('single').innerHTML=spring(cm,211);
    const dx=force*6,head=Math.min(22,Math.abs(dx)*.6);
    get('arrow').innerHTML=label(467,85,'弹力　'+sign(force)+' N')+(force?
      '<g transform="translate('+x+' 127) scale('+Math.sign(dx)+' 1)"><path d="M0 0H'+Math.abs(dx)+'" stroke="#ffcb78" stroke-width="7"/><path d="M'+Math.abs(dx)+' 0l-'+head+' -11v22Z" fill="#ffcb78"/></g>':'');
    get('val').textContent=sign(cm)+' cm';
    get('trace').innerHTML=(stage===3?[0,10,20]:[cm]).map(n=>{
      const px=X(n),py=Y(sample(n).energy);
      return line(px,728,px,py,'stroke="#ffcb78" stroke-dasharray="9 6" stroke-width="4"')+
        '<circle cx="'+px+'" cy="'+py+'" r="13" fill="#ffd685" stroke="#103343" stroke-width="4"/>';
    }).join('');
    get('reading').textContent=stage===3?'弹性势能　0 J　→　1 J　→　4 J':'弹性势能　'+energy+' J';
  }
  function update(){
    const next=page.querySelectorAll('.fragment.visible').length;
    if(next===stage)return;
    page.dataset.elastic=stage=next;
    input.value=[0,10,-10,20][stage];
    draw();
  }
  input.oninput=draw;
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
