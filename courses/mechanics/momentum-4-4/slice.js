export function bindSlice(deck){
  const root=document.getElementById('mass-4-4-03');
  const get=id=>root.querySelector('#sl-'+id),slider=get('n');
  let step=0;
  function draw(uniform=false){
    const n=2**Number(slider.value),width=624/n;
    const line=uniform?'M78 190H702':'M78 340L702 40';
    get('area').setAttribute('d',line+'V340H78Z');
    get('area').setAttribute('fill',uniform?'#6bd7cf':'url(#sl-spectrum)');
    get('line').setAttribute('d',line);
    get('rod').setAttribute('fill',uniform?'#6bd7cf':'url(#sl-spectrum)');
    let moment=0,bars='',cuts='';
    // Normalized coordinates x/L, masses Δm/M. Midpoint mass is exact for linear density.
    if(step===1||step===2){
      for(let i=0;i<n;i++){
        const u=(i+.5)/n,h=300*u,x=78+i*width;
        moment+=u*(2*u/n);
        bars+='<rect x="'+x+'" y="'+(340-h)+'" width="'+width+'" height="'+h+'" fill="url(#sl-band)" fill-opacity=".63" stroke="#0b2636" stroke-width="2"/>';
        cuts+='<path d="M'+x+' 409v42" stroke="#071523" stroke-width="2"/>';
        if(n<=16)cuts+='<circle cx="'+(x+width/2)+'" cy="430" r="6" fill="#fffbed" stroke="#0c2539" stroke-width="2"/>';
      }
    }
    get('parts').innerHTML=bars;
    get('cuts').innerHTML=cuts;
    get('bracket').style.display=step===1?'':'none';
    get('pin').style.display=step>=2?'':'none';
    const centre=step===2 ? moment : (uniform ? .5 : 2/3);
    get('pin').setAttribute('transform','translate('+(78+624*centre)+' 0)');
    get('marker').textContent=step===2?'xₙ':'C';
    get('count').value=n;
    slider.setAttribute('aria-valuetext',n+' 段');
    get('read').value='xₙ / L ≈ '+moment.toFixed(5);
    get('even').setAttribute('aria-pressed',uniform);
    get('rise').setAttribute('aria-pressed',!uniform);
    get('uniform').style.display=uniform?'':'none';
    get('linear').style.display=uniform?'none':'';
  }
  slider.oninput=()=>draw();
  slider.onchange=()=>slider.blur();
  get('reset').onclick=()=>{slider.value=1;draw()};
  get('even').onclick=()=>draw(true);
  get('rise').onclick=()=>draw();
  for(const b of root.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()});
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    step=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=step;
    for(const group of root.querySelectorAll('.sl-copy,.sl-foot')){
      [...group.children].forEach((el,i)=>el.style.display=i===step?'flex':'none');
    }
    slider.value=step===1?2:1;
    draw(step===4);
  }
  for(const event of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(event,sync);
  sync();
}
