// The spring is massless. s is the distance travelled by EACH glider, in m.
export function release(s){
  const force=Math.max(0,200*(.2-2*s));
  const work=(40+force)*s/2;
  return {force,work,total:2*work};
}
const decimal=n=>Number(n.toFixed(2));
function arrow(x,y,dx,color){
  if(Math.abs(dx)<.01)return '';
  const h=Math.min(17,Math.abs(dx)*.55),w=Math.min(12,h*.8);
  return '<g transform="translate('+x+' '+y+') scale('+Math.sign(dx)+' 1)" fill="'+color+'"><rect y="-3" width="'+(Math.abs(dx)-h+1)+'" height="6"/><path d="M'+Math.abs(dx)+' 0l-'+h+' -'+w+'v'+(2*w)+'Z"/></g>';
}
export function mountPair(deck){
  const page=document.getElementById('we-3-3-03');
  const get=id=>page.querySelector('#'+id),input=get('pair-s');
  let phase=-1;
  function draw(){
    const cm=input.valueAsNumber,p=cm/10;
    const {force,work,total}=release(cm/100);
    let forces='',motion='';
    for(const d of [-1,1]){
      const left=d<0,start=415+d*160,x=start+d*p*140;
      get(left?'pair-blue':'pair-red').setAttribute('transform','translate('+x+' 342)');
      forces+=arrow(x,207,d*force*4.6,'#972d16');
      motion+=arrow(start,500,d*p*140,'#005c60');
      const origin=left?335:495;
      get(left?'area1':'area2').setAttribute('d','M'+origin+' 766V640l'+(d*280*p)+' '+(126*p)+'V766Z');
      get(left?'pair-w1':'pair-w2').textContent='滑块 '+(left?1:2)+'　'+decimal(work)+' J';
    }
    get('pair-forces').innerHTML=forces+'<text x="415" y="163">每端弹力　'+decimal(force)+' N</text>';
    get('pair-motion').innerHTML=motion+(p?'<text x="415" y="513">位移</text>':'');
    const reach=94+140*p;
    let path='M'+(415-reach)+' 342h15';
    for(let i=0;i<24;i++)path+='L'+(415-reach+15+(2*reach-30)*(i+.5)/24)+' '+(i%2?371:313);
    get('pair-coil').setAttribute('d',path+'L'+(400+reach)+' 342h15');
    get('pair-caption').textContent=['释放前　两滑块都静止','虚线为起点　每块已走过 5 cm','每个力都要配上作用点的位移','本例中，内力的总功为正',''][phase];
    get('pair-read').textContent=cm+' cm';
    get('pair-total').textContent='系统动能增量　'+decimal(work)+' + '+decimal(work)+' = '+decimal(total)+' J';
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===phase)return;
    page.dataset.pair=phase=n;
    input.value=[0,5,5,5,10][phase];
    draw();
  }
  input.oninput=draw;
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
