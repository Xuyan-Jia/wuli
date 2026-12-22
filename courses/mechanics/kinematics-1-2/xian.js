export function initXian(deck){
  const slide=document.getElementById('mk-1-2-10');
  const get=id=>slide.querySelector('#xa-'+id);
  const slider=slide.querySelector('input');
  const svg=(tag,attrs)=>{
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
    get('tower').append(el);
  };
  for(let i=0;i<7;i++){
    const w=72-6*i,y=-32*i;
    svg('path',{d:'M'+(-w)+' '+y+'h'+2*w+'l-4 -32h'+(8-2*w)+'Z',fill:'#b76b3d'});
    svg('rect',{x:-w+4,y:y-32,width:1.55*w,height:32,fill:'#e8b76b'});
    svg('path',{d:'M-7 '+y+'v-15a7 7 0 0 1 14 0v15',fill:'#352f24'});
    svg('path',{d:'M'+(-w-5)+' '+(y-35)+'h'+(2*w+10)+'l-6 7h'+(2-2*w)+'Z',fill:'#76472b'});
  }
  svg('path',{d:'M-36 -227L0 -240L36 -227ZM-3 -239V-250H3V-239',fill:'#74412b'});
  function draw(){
    const step=Number(slide.dataset.step);
    const x=step===3?795:960+Number(slider.value),y=step===3?500:200;
    get('zero').setAttribute('transform','translate('+x+' '+y+')');
    get('o').textContent=step<2?'西安站 O':'O′';
    get('ob').setAttribute('d','M'+x+' '+y+'L960 500');
    get('od').setAttribute('d','M'+x+' '+y+'L1360 500');
    const diff=(Math.hypot(1360-x,500-y)-Math.hypot(960-x,500-y))/100;
    get('value').textContent='距离变化　'+diff.toFixed(2)+' km';
    slider.setAttribute('aria-valuetext','距 B 的水平距离 '+slider.value/100+' 千米');
  }
  function update(){
    if(deck.getCurrentSlide()!==slide)return;
    const step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    slide.querySelectorAll('.xa-story>div').forEach((el,i)=>el.hidden=i!==step);
    slider.value=0;draw();
  }
  slider.oninput=draw;
  slider.onpointerup=()=>slider.blur();
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,update);
  update();
}
