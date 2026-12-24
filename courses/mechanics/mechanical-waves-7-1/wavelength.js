export function bindWavelength(deck){
  const slide=document.getElementById('mw-7-1-08');
  const svg=slide.querySelector('svg'), ruler=slide.querySelector('input');
  const choices=[...slide.querySelectorAll('.wl-pick button')];
  const hint=slide.querySelector('.wl-text p'), question=hint.innerHTML;
  const origin=200, period=600, mid=248;
  const height=x=>mid+123*Math.sin(2*Math.PI*(x-origin)/period);
  const gold='#ffd493', ice='#97eee8', white='#fff9ec';
  let step=0, pick=0;
  function line(x,y,u,v,c,w=3){
    return `<path d="M${x} ${y} L${u} ${v}" stroke="${c}" stroke-width="${w}"/>`;
  }
  function dot(x,y,c){
    return `<circle cx="${x}" cy="${y}" r="14" fill="${c}" stroke="#061725" stroke-width="5"/>`;
  }
  function label(x,y,t,c){
    return `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${t}</text>`;
  }
  let wave='', engraving='';
  for(let x=84;x<=1516;x+=2){
    wave+=(wave?'L':'M')+x+' '+height(x).toFixed(2);
    if(x%6===0)engraving+='M'+x+' '+mid+'V'+height(x).toFixed(2);
  }
  svg.innerHTML=`<defs><linearGradient id="wl-ink" x2="0" y2="1">
    <stop stop-color="#5bfff2" stop-opacity=".59"/><stop offset=".5" stop-color="#3097af" stop-opacity=".12"/>
    <stop offset="1" stop-color="#5bfff2" stop-opacity=".59"/></linearGradient></defs>
    <path d="${engraving}" stroke="url(#wl-ink)" stroke-width="2.3"/>
    ${line(84,mid,1516,mid,'#81aab7',2)}
    <path d="${wave}" stroke="${ice}" fill="none" stroke-width="6"/><g></g>`;
  const marks=svg.querySelector('g');
  function draw(){
    let art='';
    if(step===2){
      const a=origin+Number(ruler.value), b=a+period, y=height(a);
      ruler.setAttribute('aria-valuetext',ruler.value+' / 600');
      art+=line(a,49,a+260,49,gold,3)+line(a+340,49,b,49,gold,3)+label(a+300,66,'λ',gold);
      for(const x of [a,b]){
        art+=line(x,29,x,69,gold,4)+'<g stroke-dasharray="8 7">'+line(x,69,x,y,gold,2)+'</g>'+dot(x,y,gold);
      }
    }else{
      choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i+1===pick)));
      for(let i=0;i<5;i++){
        const x=origin+i*period/2, d=i%2?1:-1;
        const show=step===1||pick&&(i===0||pick===i);
        const c=(step===1?i%2===0:!i||pick===i)?gold:white;
        if(show){
          const tip=mid+d*100;
          art+=line(x,mid,x,tip,c,5)+`<path d="M${x} ${tip} l-12 ${-24*d} h24Z" fill="${c}"/>`;
        }
        art+=dot(x,mid,c)+label(x-d*47,mid-28,'ABCDE'[i],c);
      }
    }
    marks.innerHTML=art;
  }
  choices.forEach((button,i)=>button.onclick=()=>{
    pick=pick===i+1?0:i+1;
    hint.innerHTML=!pick?question:pick%2?'A 向上，'+button.textContent+' 向下。两点位移相同，但<strong>相位相反</strong>。':
      pick===4?'E 与 A 同相，但中间还有一个<strong>同相点</strong>。':'C 与 A 同相，AC 恰好跨过<strong>一个完整波形</strong>。';
    draw();
  });
  slide.addEventListener('click',e=>{
    if(e.detail&&e.target.matches('button'))e.target.blur();
  });
  ruler.oninput=draw;
  ruler.onpointerup=()=>ruler.blur();
  for(const button of slide.querySelectorAll('[data-from]')){
    button.onclick=()=>{ruler.value=button.dataset.from;draw()};
  }
  function sync(){
    if(deck.getCurrentSlide()!==slide)return;
    step=slide.querySelectorAll('.fragment.visible').length;
    slide.dataset.step=step;
    pick=0;hint.innerHTML=question;ruler.value=0;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
