export function bindDalton(deck){
 const root=document.getElementById('th-8-2-05');
 const get=id=>root.querySelector('#dal-'+id);
 const nav=[...get('nav').children],ratios=[...get('ratios').children];
 const angle=p=>p*1.6-120;
 let ticks='';
 for(let p=0;p<=150;p+=5){
   const a=angle(p),major=p%25===0;
   ticks+='<g transform="rotate('+a+')"><path d="M0-141v'+(major?15:8)+'" stroke="#ffefc7" stroke-width="'+(major?3:1.5)+'"/>';
   if(p%50===0)ticks+='<text transform="translate(0 -106) rotate('+(-a)+')" text-anchor="middle" y="8" fill="#fff2d8" font-family="KaTeX_Main,serif" font-size="25">'+p+'</text>';
   ticks+='</g>';
 }
 get('ticks').innerHTML=ticks;
 // Stable, evenly sampled positions allow the eye to follow the retained species.
 let seed=825;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const atoms=[];
 while(atoms.length<60){
   const x=63+392*random(),y=92+244*random();
   if(atoms.every(a=>Math.hypot(a.x-x,a.y-y)>32)){
     atoms.push({x,y,rank:atoms.length});
   }
 }
 function draw(step,ratio=0){
   const count=45-15*ratio;
   let marks='',total=0;
   for(const {x,y,rank} of atoms){
     const he=rank<count;
     if((step===1&&!he)||(step===2&&he))continue;
     marks+='<use href="#dal-'+(he?'he':'ne')+'" x="'+x+'" y="'+y+'"/>';
     total++;
   }
   get('particles').innerHTML=marks;
   const pressure=100*total/atoms.length;
   get('number').textContent=pressure;
   get('needle').setAttribute('transform','rotate('+angle(pressure)+')');
   get('sum').querySelector('b').textContent=100*count/atoms.length;
   get('sum').querySelector('em').textContent=100*(atoms.length-count)/atoms.length;
   ratios.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===ratio)));
 }
 function sync(){
   const step=root.querySelectorAll('#dal-steps .visible').length;
   root.dataset.dal=String(step);
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
   draw(step);
 }
 nav.forEach((b,i)=>b.onclick=()=>{b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()});
 ratios.forEach((b,i)=>b.onclick=()=>{b.blur();draw(3,i)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
