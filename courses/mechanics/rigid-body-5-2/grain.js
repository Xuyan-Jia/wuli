export function bindGrain(deck){
  const page=document.getElementById('rb-5-2-04'),el=id=>document.getElementById('grain-'+id);
  function add(parent,tag,props,label=''){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(props))node.setAttribute(k,v);
    node.textContent=label;parent.append(node);return node;
  }
  // Concentric bands are painted markings, not separate moving parts.
  for(const [r,w,offset,len,color] of [
    [273,31,12,194,'#286282'],[273,31,207,57,'#c16a40'],[273,31,268,80,'#12415e'],
    [222,45,60,128,'#387a87'],[222,45,189,76,'#102f48'],[222,45,273,112,'#20516c'],
    [170,49,28,92,'#204d64'],[170,49,128,65,'#15374b'],[170,49,209,48,'#d09a55'],
    [170,49,277,93,'#286078'],[106,28,130,177,'#24536c'],[66,42,40,216,'#2b6976']]){
    const unit=Math.PI*r/180;
    add(el('bands'),'circle',{r,fill:'none',stroke:color,'stroke-width':w,'stroke-dasharray':len*unit+' '+360*unit,transform:'rotate('+offset+')'});
  }
  const layer=el('forces'),hot='#ff7544',cool='#76ecde',ivory='#fff1bf';
  function label(x,y,str,sub,color){
    const t=add(layer,'text',{x,y,style:'fill:'+color},str);
    if(sub)add(t,'tspan',{'font-size':30,dx:3,dy:10},sub);
  }
  let step;
  function draw(far){
    const r=far ? .4 : .2,x=620*r,at=5*r,an=4*r,m=.10;
    const net=m*at;
    layer.replaceChildren();
    el('radius').setAttribute('d','M0 0H'+x);
    el('r').setAttribute('x',x/2);
    el('r').setAttribute('y',step===1?55:-26);
    function arrow(id,dx,dy,color){
      const L=Math.hypot(dx,dy);
      add(layer,'path',{id:'grain-'+id,transform:'translate('+x+' 0) rotate('+Math.atan2(dy,dx)*180/Math.PI+')',d:'M0 -5H'+(L-27)+'v-11L'+L+' 0l-27 16v-11H0Z',fill:color,stroke:'#102c41','stroke-width':2});
    }
    add(layer,'path',{d:'M'+x+' -275V238',stroke:'#96a9a6','stroke-width':2,'stroke-dasharray':'9 8'});
    if(step===0){
      // A possible instantaneous force split: the total is (-m an, m at).
      arrow('external-arrow',0,-800*1.5*net,hot);
      arrow('internal-arrow',-800*m*an,800*.5*net,cool);
      label(x-50,-800*1.5*net+(far?62:8),'F','i',hot);
      label(x-800*m*an-27,800*.5*net+37,'f','i',cool);
    }else if(step===1){
      add(layer,'path',{d:'M'+(x-110*an)+' 0v'+(-110*at)+'H'+x,fill:'none',stroke:ivory,'stroke-width':3,'stroke-dasharray':'8 8'});
      arrow('net-arrow',-110*an,-110*at,ivory);
      arrow('tangent',0,-110*at,hot);
      label(x-110*an-29,-110*at+13,'a','i',ivory);
      label(x+(far?99:46),-110*at+15,'a','it',hot);
    }else{
      arrow('tangent',0,-1100*net,hot);
      label(x-(far?151:104),-1100*net+(far?55:-19),'Fᵢₜ + fᵢₜ','',hot);
      add(layer,'path',{d:'M'+(x-35)+' 0v-35h35',fill:'none',stroke:ivory,'stroke-width':3});
    }
    add(layer,'rect',{x:x-14,y:-14,width:28,height:28,rx:3,fill:'#ff6733',stroke:'#fff1ce','stroke-width':4});
    label(x+(far?123:65),63,'Δm','i',ivory);
    const readout=['r<sub>i</sub> = '+r.toFixed(2)+' m','a<sub>it</sub> = '+at.toFixed(1)+' m/s²','M<sub>i</sub> = '+(r*net).toFixed(3)+' N·m'];
    el('near').textContent=step?'0.20 m':'内圈';
    el('far').textContent=step?'0.40 m':'外圈';
    el('value').innerHTML=readout[step];
    el('near').setAttribute('aria-pressed',String(!far));
    el('far').setAttribute('aria-pressed',String(far));
  }
  el('near').onclick=()=>draw(false);el('far').onclick=()=>draw(true);
  function sync(){
    if(deck.getCurrentSlide()!==page)return;
    step=page.querySelectorAll('.grain-cues .visible').length;page.dataset.step=step;draw(true);
  }
  for(const name of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(name,sync);
  sync();
}
