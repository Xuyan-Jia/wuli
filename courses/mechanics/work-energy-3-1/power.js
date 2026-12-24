import {stateAt} from './trace.js';

// Use the P05 trajectory. The zero-width case is a derivative, never 0/0.
export function power(t,dt=0){
  const {work,fx,vx}=stateAt(t);
  return dt ? (stateAt(t+dt).work-work)/dt : fx*vx;
}
export function mountPower(deck){
  const page=document.getElementById('we-3-1-07');
  const get=id=>page.querySelector('#pw-'+id);
  const buttons=page.querySelectorAll('[data-dt]');
  const clock=get('clock');
  const x=t=>146+600*(t-1), y=a=>642-.4*a;
  const point=t=>[x(t),y(stateAt(t).work)];
  const curve='M'+Array.from({length:201},(_,i)=>point(1+i/200)).join('L');
  get('curve').setAttribute('d',curve);
  get('area').setAttribute('d',curve+'H746V642Z');
  const gold='#ffd087', red='#ff9979';
  const line=(a,b,c=gold,dash='16 9',width=5)=>'<path d="M'+a+'L'+b+'" clip-path="url(#pw-window)" stroke="'+c+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'"/>';
  const dot=t=>{
    const [u,v]=point(t);
    return '<circle cx="'+u+'" cy="'+v+'" r="10" fill="#fff3c9" stroke="#123746" stroke-width="3"/>';
  };
  const fmt=n=>Number(n.toFixed(2));
  let stage=-1;
  function draw(dt){
    const t=stage===3?clock.valueAsNumber/100:stage===0?1:1.5;
    const p=power(t,dt), a=point(t), b=point(t+dt);
    let rays='',read='';
    if(stage===0){
      rays=line(a,b)+dot(t)+dot(t+dt);
      read='全程平均功率　'+fmt(p)+' W';
    }else{
      rays=line([146,a[1]],a,'#bfd4c9','6 7',2)+line(a,[a[0],642],'#bfd4c9','6 7',2);
      if(stage===1){
        rays+=line(point(1),a)+line(a,point(2),red)+dot(1)+dot(2);
        read='前半秒 650 W　 后半秒 1750 W';
      }else{
        const end=u=>[x(u),y(stateAt(t).work+p*(u-t))];
        rays+=line(end(1),end(2.06),gold,dt?'16 9':'none',5);
        if(dt>.05)rays+=dot(t+dt);
        // Opposed pointers keep the two samples distinguishable even 6 px apart.
        if(dt>0 && dt<=.05){
          rays+='<path d="M'+a+'m0 2l-14 29h28Z M'+b+'m0 -2l-14 -29h28Z" fill="#fff3c9" stroke="#123746" stroke-width="2"/>';
        }
        read=(dt?'平均功率':'瞬时功率')+'　'+fmt(p)+' W';
      }
      if(stage!==2||dt===0||dt>.05)rays+=dot(t);
    }
    get('sample').setAttribute('stroke',stage===1?red:gold);
    get('kind').textContent=dt?'割线':'切线';
    get('sample').setAttribute('stroke-dasharray',dt?'15 7':'none');
    get('rays').innerHTML=rays;
    get('read').textContent=read;
    for(const button of buttons)button.setAttribute('aria-pressed',Number(button.dataset.dt)===dt);
    const {fx,vx}=stateAt(t);
    get('time').textContent=t.toFixed(2)+' s';
    clock.setAttribute('aria-valuetext',t.toFixed(2)+' 秒');
    get('components').textContent='Fₓ = '+fmt(fx)+' N　 vₓ = '+Number(vx.toFixed(4))+' m/s';
  }
  for(const b of buttons)b.onclick=()=>draw(Number(b.dataset.dt));
  clock.oninput=()=>draw(0);
  function update(){
    const next=page.querySelectorAll('.fragment.visible').length;
    if(next===stage)return;
    page.dataset.power=stage=next;
    clock.value=150;
    draw([1,.5,.5,0][next]);
  }
  update();
  for(const e of ['fragmentshown','fragmenthidden','slidechanged'])deck.on(e,update);
}
