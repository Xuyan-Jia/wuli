export function bindIsobar(deck){
 const root=document.getElementById('th-8-6-02'),el=id=>root.querySelector('#ib-'+id);
 const nav=[...el('nav').children],options=[...el('select').children];
 let vote=null;
 const dots=Array.from({length:60},(_,i)=>{
   const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
   dot.setAttribute('cy',83+21*Math.floor(i/12)+5*Math.sin(17*i*i));
   dot.setAttribute('r',3.1);
   el('specks').append(dot);
   return dot;
 });
 const joules=q=>String(q).replace('-','−')+' J';
 function show(v){
   const x=115+34*v,dx=x-455,s=Math.sign(dx),mid=(455+x)/2;
   const a=100*(v-10),u=1.5*a,q=u+a,ink=s<0?'#225d8a':'#a84620';
   el('fluid').setAttribute('width',34*v);
   dots.forEach((d,i)=>d.setAttribute('cx',115+34*v*(i%12+.5+.2*Math.cos(i*i))/12));
   el('piston').setAttribute('transform','translate('+x+' 0)');
   el('link').setAttribute('d','M'+x+' 195V434');
   el('change').setAttribute('visibility',s?'visible':'hidden');
   for(const id of ['band','hatch']){
     el(id).setAttribute('x',Math.min(x,455));el(id).setAttribute('width',Math.abs(dx));
   }
   el('band').setAttribute('fill',ink);
   el('end').setAttribute('cx',x);el('end').setAttribute('fill',ink);
   el('arrow').setAttribute('stroke','#12343d');
   el('arrow').setAttribute('d','M455 314H'+x+'M'+(mid-21*s)+' 294l'+21*s+' 20 '+(-21*s)+' 20');
   el('value').setAttribute('x',mid);el('value').textContent=joules(a);
   for(const [id,value] of Object.entries({work:a,energy:u,heat:q}))el(id).textContent=joules(value);
   el('feedback').textContent=s<0?'压缩时，外界对氦气做功 500 J，氦气放热 1250 J，内能减少 750 J。':s?'膨胀时，氦气吸热 1250 J，其中 500 J 用于对外做功。':'等压过程回到初态，净功、内能变化和净吸热量都为零。';
   options.forEach(b=>b.setAttribute('aria-pressed',String(parseInt(b.textContent)===v)));
 }
 function sync(){
   const n=el('steps').querySelectorAll('.visible').length;
   root.dataset.step=n;
   if(!n)vote=null;
   el('status').textContent=n===1&&vote?'你的判断：'+vote+'　·　气体做正功':'';
   nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   show([10,15,15,5][n]);
 }
 function go(b,i){b.blur();deck.slide(deck.getIndices(root).h,0,i-1);sync()}
 nav.forEach((b,i)=>b.onclick=()=>go(b,i));
 for(const b of el('vote').children)b.onclick=()=>{vote=b.textContent;go(b,1)};
 for(const b of options)b.onclick=()=>{b.blur();show(parseInt(b.textContent))};
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
