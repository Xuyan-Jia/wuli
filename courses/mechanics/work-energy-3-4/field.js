// Distance in Earth radii, potential in units of GMm/R.
export function fieldAt(r){
  const energy=-1/r;
  return {x:160+120*r,y:462-288*energy,energy,gain:1+energy,pull:1/(r*r)};
}
const line=(x,y,x2,y2)=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="#527587" stroke-width="2" stroke-dasharray="6 9"/>';
const label=(x,y,t)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'">'+t+'</text>';
export function mountField(deck){
  const page=document.getElementById('we-3-4-03'),get=id=>page.querySelector('#gf-'+id);
  const input=get('slider');
  let seed=173;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  get('stars').innerHTML=Array.from({length:210},()=>'<circle cx="'+rand()*850+'" cy="'+rand()*900+'" r="'+(.6+rand()*1.9)+'" fill="#d5eeff" opacity="'+(.17+rand()*.6)+'"/>').join('');
  get('grid').innerHTML=[1,2,3,4,5].map(r=>line(fieldAt(r).x,462,fieldAt(r).x,750)+label(fieldAt(r).x,443,r)).join('')+
    [0,.5,1].map(e=>line(160,462+288*e,782,462+288*e)+label(94,476+288*e,e?'−'+e:'0')).join('');
  get('curve').setAttribute('d',Array.from({length:401},(_,i)=>{
    const {x,y}=fieldAt(1+i/100);
    return (i?'L':'M')+x+' '+y;
  }).join(''));
  let stage=-1;
  function draw(){
    const r=stage===4?1.01:input.valueAsNumber/10;
    const {x,y,energy,gain,pull}=fieldAt(r);
    get('probe').setAttribute('transform','translate('+x+' 191) scale(.78)');
    get('ray').setAttribute('d','M160 191H'+x);
    get('guide').setAttribute('d','M'+x+' 257V282M'+x+' 474V'+y+'H160');
    get('dot').setAttribute('cx',x);
    get('dot').setAttribute('cy',y);
    get('val').textContent=r.toFixed(1)+' R';
    get('distance').textContent='地心距　'+r.toFixed(stage===4?2:1)+' R';
    get('pull').textContent='引力大小　地表的 '+Number((100*pull).toFixed(1))+'%';
    get('energy').textContent='引力势能　−'+Math.abs(energy).toFixed(3)+' E₀';
    get('gain').textContent=r===1?'现在位于地表，势能增量为零。':'势能相对地表增加 '+gain.toFixed(3)+' E₀。';
    get('question').textContent=stage===0?'从 A 到 B，地心距逐渐增大':'引力始终指向地心 O';
  }
  function update(){
    const n=page.querySelectorAll('.fragment.visible').length;
    if(n===stage)return;
    page.dataset.field=stage=n;
    input.value=[10,10,10,20,11][n];
    draw();
  }
  input.oninput=draw;
  update();
  for(const name of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(name,update);
}
