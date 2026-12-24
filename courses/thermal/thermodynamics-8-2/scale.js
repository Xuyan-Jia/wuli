export function bindScale(deck){
 const root=document.getElementById('th-8-2-03');
 const get=id=>root.querySelector('#tk-'+id);
 const buttons=[...get('controls').querySelectorAll('button')];
 let vote=null;
 function draw(step){
   const wide=step===2,kelvin=step>0;
   const factor=wide?1.67:kelvin?3.14:24;
   const x=n=>145+n*factor;
   const unit=kelvin?' K':' °C';
   const label=(a,b,s,size=36,anchor='middle',color='#173747')=>
     '<text class="tk-num" x="'+a+'" y="'+b+'" fill="'+color+'" font-size="'+size+'" text-anchor="'+anchor+'">'+s+'</text>';
   let ticks='',bars='';
   const spacing=wide?10:kelvin?5:1;
   const major=wide?100:kelvin?50:10;
   for(let n=0;n<=(wide?600:kelvin?320:42);n+=spacing){
     const big=n%major===0;
     ticks+='<path stroke="#546662" stroke-width="2" d="M'+x(n)+' 63v-'+(big?21:10)+'"/>';
     if(big)ticks+=label(x(n),34,n===0?'0'+unit:n,32);
   }
   ticks+='<path d="M145 64H'+x(wide?600:kelvin?320:42)+'M145 64V296" stroke="#16384a" stroke-width="3"/>';
   for(const [i,t] of [20,40].entries()){
     const value=kelvin?t+273.15:t,y=91+i*120,end=x(value);
     for(const fill of [i?'fire':'ice','etch'])
       bars+='<rect x="145" y="'+y+'" width="'+(end-145)+'" height="73" fill="url(#tk-'+fill+')"/>';
     bars+=label(end+19,y+53,value.toFixed(kelvin?2:0)+unit,47,'start',i?'#9c391b':'#115662');
   }
   if(step===1){
     ticks+=label(x(273.15),337,'0 °C',37);
     bars+='<path d="M'+x(273.15)+' 66V298" stroke="#152f39" stroke-width="5"/><path d="M'+x(273.15)+' 66V298" stroke="#fff7e0" stroke-width="2"/>';
   }
   if(wide){
     const target=x(586.30);
     bars+='<path d="M145 181H'+target+'V295" stroke="#953b1b" fill="none" stroke-dasharray="10 7" stroke-width="3"/>';
     bars+=label(target+17,264,'586.30 K',44,'start','#953b1b');
     bars+='<path d="M145 169v24M'+x(293.15)+' 169v24M'+target+' 169v24" stroke="#953b1b" stroke-width="4"/>';
     bars+=label(target,143,'× 2',44,'end','#953b1b');
   }
   get('marks').innerHTML=ticks;
   get('lengths').innerHTML=bars;
 }
 function sync(){
   const step=root.querySelectorAll('#tk-beats .visible').length;
   if(!step)vote=null;
   root.dataset.scale=String(step);
   get('choice').textContent=vote===null?'':step===3?(vote===0?'判断正确，增大但不到原来的两倍':'再想一想，哪一个零点适合求比值？'):'你的选择　'+get('vote').children[vote].textContent;
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
   draw(step);
 }
 function go(step,b){b.blur();deck.slide(deck.getIndices(root).h,0,step-1);sync()}
 buttons.forEach((b,i)=>b.onclick=()=>go(i,b));
 [...get('vote').children].forEach((b,i)=>b.onclick=()=>{vote=i;go(1,b)});
 for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
 sync();
}
