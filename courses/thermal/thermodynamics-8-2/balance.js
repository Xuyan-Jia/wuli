export function bindBalance(deck){
 const root=document.getElementById('th-8-2-02');
 // Inverse CDF for an isothermal column of height 2H, z measured from its base.
 let dots='',seed=812;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<820;i++){
   const x=145+random()*332,z=-Math.log(1-random()*(1-Math.exp(-2)));
   dots+='<circle cx="'+x.toFixed(2)+'" cy="'+(418-z*192.5).toFixed(2)+'" r="2.3"/>';
 }
 root.querySelector('#st-dots').innerHTML=dots;
 const result=root.querySelector('#st-result');
 const stage=()=>root.querySelectorAll('#st-steps .visible').length;
 function sync(){root.dataset.stage=String(stage());result.textContent=''}
 root.querySelectorAll('#st-vote button').forEach((button,i)=>{
   button.onclick=()=>{
     const step=stage();
     if(step%2)return;
     button.blur();
     deck.slide(deck.getIndices(root).h,0,step);
     sync();
     result.textContent=(i===0?'选“是”':'选“否”')+((step===2)===(i===0)?'，判断正确。':'，请再想一想。');
   };
 });
 for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
 sync();
}
