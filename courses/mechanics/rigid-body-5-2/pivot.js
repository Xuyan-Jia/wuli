export function bindPivot(deck){
  const page=document.getElementById('rb-5-2-08');
  const field=page.querySelector('#pivot-field'), range=page.querySelector('input');
  const gold='#ffca78', mint='#83e2cf';
  function draw(){
    const step=Number(page.dataset.step);
    const offset=Number(range.value)/100, axis=420+340*offset;
    const y=step===3?164:255, angle=step===3?12:20;
    const label=(x,v,t)=>'<text x="'+x+'" y="'+v+'">'+t+'</text>';
    const path=(d,c,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
    let s='';
    for(const end of [80,760]){
      const r=end-axis;
      if(!r)continue;
      const a=angle*Math.PI/180, x=axis+r*Math.cos(a), dy=r*Math.sin(a);
      s+=path('M'+x+' '+(y-dy)+' A'+Math.abs(r)+' '+Math.abs(r)+' 0 0 1 '+x+' '+(y+dy),mint,3);
    }
    for(let i=-10;i<=10;i++){
      if(!i)continue;
      s+='<g transform="rotate('+i*angle/10+' '+axis+' '+y+')" opacity="'+(.88-.065*Math.abs(i))+'">';
      s+=path('M80 '+y+'H760',mint,3);
      for(const x of [80,760])s+='<circle fill="'+mint+'" cx="'+x+'" cy="'+y+'" r="5"/>';
      s+='</g>';
    }
    s+=path('M80 '+y+'H760','#fbf0d5',21);
    for(let i=0;i<=40;i++)s+=path('M'+(80+17*i)+' '+(y-10)+'v'+(i%5?6:13),'#0a2635',2);
    if(step===2){
      for(const x of [165,675])s+=path('M'+x+' 235v40','#ef734b',17);
      s+=path('M165 277V360 M675 277V360','#ef9675');
      s+=label(165,407,'−x')+label(675,407,'+x');
      s+=path('M250 219V119m0 15H420m0-15V219',gold)+label(335,111,'h');
    }
    if(step!==3){
      if(step!==2)s+=label(34,267,'A');
      if(step===0)s+=label(420,320,'C');
      if(step===2)s+=path('M420 274V360 M250 287V360',gold)+label(axis,407,'B')+label(420,407,'C');
      if(step===1)s+=path('M80 212V56m0 14H488m0-14V228',gold)+label(284,53,'r');
      if(step===1)s+=path('M488 235v40','#ef734b',17);
    }
    s+='<circle cx="'+axis+'" cy="'+y+'" r="23" fill="#0a2635" stroke="'+gold+'" stroke-width="5"/><circle cx="'+axis+'" cy="'+y+'" r="10" fill="'+gold+'"/>';
    field.innerHTML=s;
    page.querySelector('#pivot-h').textContent=Math.abs(offset).toFixed(2)+' m';
    page.querySelector('#pivot-j').textContent=(1+3*offset**2).toFixed(4)+' kg·m²';
  }
  range.oninput=draw;
  page.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{range.value=(i-1)*100;draw();});
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    const step=page.querySelectorAll('.pivot-cues .visible').length;
    page.dataset.step=step;
    range.value=[0,-100,-50,-50][step];
    draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
