const jade='#00675e', clay='#ac391c', ink='#173840';
const path=(d,c,w=2,other='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${other}/>`;
const label=(x,y,s,c)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;

function athlete(x,i,team){
  const green=team==='a', kit=green?jade:clay, dark=green?'#093d40':'#782a20';
  const skin=['#bd6642','#da9066','#9e5034'][i], hair='#192d35';
  const shoe=(a)=>`<path d="M${a-9} 222h17l7 6 16 3 1 6h-44Z" fill="${ink}"/>`;
  const lean=[-6,3,0][i];
  return `<g transform="translate(${x} 0)">
    <path d="M-14 164L39 161 47 171 14 224H-3L15 185 -13 192Z" fill="${skin}"/>
    <path d="M-24 151L31 151 28 186 -22 194Z" fill="${dark}"/>
    ${shoe(6)}
    <path d="M3 158L55 173 101 225H79L41 193 0 189Z" fill="${skin}"/>
    <path d="M60 207L75 201 97 225H79Z" fill="#eadbbd"/>
    ${shoe(89)}
    <path d="M-22 146L11 147 48 167 33 193 -17 178Q-31 169 -22 146" fill="${ink}"/>
    ${path('M-17 155L36 177','#f4dbac',3)}
    <g transform="rotate(${lean} 0 156)">
      <path d="M-60 77L-40 70 -30 89 -51 101Z" fill="${skin}"/>
      <path d="M-73 46Q-59 20 -39 41L-36 52 -29 60 -35 63 -36 75 -47 80 -67 67Z" fill="${skin}"/>
      ${i===1?'<path d="M-65 47Q-102 38 -105 75Q-86 62 -68 67Z" fill="'+hair+'"/>':''}
      <path d="M-37 45Q-49 55 -57 54L-62 65 -66 63 -70 73Q-94 46 -67 32Q-47 23 -37 45" fill="${hair}"/>
      ${path('M-76 51L-40 40',i===2?'#f6ca75':kit,6)}
      <path d="M-60 80Q-23 74 -9 108L15 147 -23 163 -66 103Q-74 86 -60 80Z" fill="${kit}"/>
      <path d="M-65 96L-39 117 -5 154 -22 161Z" fill="${dark}"/>
      ${path('M-59 86L-26 91','#ffe6ae',4)}
    </g>
    ${path('M-32 101L11 126 78 129',skin,16,'stroke-linecap="round" stroke-linejoin="round"')}
    ${path('M-44 99L-9 119',kit,25,'stroke-linecap="round"')}
  </g>`;
}
function teamMarkup(team){
  const xs=[126,322,518], skins=['#bd6642','#da9066','#9e5034'];
  return `<g transform="${team==='b'?'translate(1440 0) scale(-1 1)':'translate(0 0)'}">
    ${xs.map((x,i)=>athlete(x,i,team)).join('')}
    <path d="M29 149Q57 130 115 130H722" stroke="url(#twine)" stroke-width="12" fill="none"/>
    ${xs.map((x,i)=>`<g transform="translate(${x} 0)">
      ${path('M-40 105L-4 140 36 130',skins[i],18,'stroke-linejoin="round"')}
      ${path('M-51 98L-28 121',team==='a'?jade:clay,27,'stroke-linecap="round"')}
      ${path('M-40 126L-20 109','#ffe8b7',4)}
      <rect x="30" y="120" width="21" height="21" rx="6" fill="${skins[i]}"/>
      <rect x="69" y="120" width="21" height="21" rx="6" fill="${skins[i]}"/>
    </g>`).join('')}
  </g>`;
}
const scene=`<defs>
  <pattern id="twine" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(33)">
    <rect width="9" height="9" fill="#79522f"/><rect width="4" height="9" fill="#bf935a"/>
  </pattern>
  <pattern id="dust" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.45" fill="#c78e3b"/></pattern>
  </defs>
  <circle cx="720" cy="128" r="105" fill="#f5dfa9"/>
  <path d="M615 128H825A105 105 0 0 1 615 128Z" fill="url(#dust)"/>
  ${teamMarkup('a')}${teamMarkup('b')}
  <path d="M710 123H730V185L720 175L710 185Z" fill="#b72917"/>
  ${path('M720 199V234',ink,2,'stroke-dasharray="5 5"')}
  ${path('M8 237H1432',ink,3)}
  <g id="tg-overlay"></g>`;

function arrow(x,y,d,c){
  if(!d)return '';
  return `<g transform="translate(${x} ${y}) scale(${Math.sign(d)} 1)" data-dx="${d}">
    ${path('M0 0H'+(Math.abs(d)-19),c,7)}
    <path d="M${Math.abs(d)} 0l-25 -11v22Z" fill="${c}"/></g>`;
}
const cases={a:[800,600],tie:[700,700],b:[600,800],ice:[0,0]};
export function bindTug(deck){
  const root=document.getElementById('sys-4-2-02'),get=s=>root.querySelector(s);
  get('.tg-scene > svg').innerHTML=scene;
  const overlay=get('#tg-overlay');
  let phase=0,scope='team',mode='a',win=false;
  function draw(){
    let s='';
    if(phase===0||phase===3&&mode==='ice'){
        s='<path d="M8 239H1432L1393 260H40Z" fill="#b5d9db"/>'+path('M70 248H424M530 250H844M1080 246H1390','#fff',3);
    }
    if(phase===0)s+=label(325,315,'甲队',jade)+label(1115,315,'乙队',clay);
    if(phase===1){
      const single=scope==='team';
      s+=`<rect x="10" y="5" width="${single?640:1420}" height="239" rx="22" fill="none" stroke="${ink}" stroke-width="3" stroke-dasharray="11 8"/>`;
      s+=arrow(486,269,-265,jade)+label(354,324,'地面对甲',jade);
      if(single)s+=arrow(601,92,204,ink)+label(733,67,'绳对甲',ink);
      else s+=arrow(954,269,265,clay)+label(1086,324,'地面对乙',clay);
      get('#tg-selection').textContent=single?'甲队不含绳，箭长仅示意。':'系统包括绳，箭长仅示意。';
      get('#tg-cause').textContent=single?'绳对甲队的拉力是外力。':'人与绳之间的作用力都是内力。';
      get('#tg-effect').textContent=single?'地面对甲队的摩擦力也是外力。':'水平外力只来自地面。';
    }
    if(phase===3){
      const [a,b]=cases[mode], impulse=(b-a)*.5;
      s+=arrow(524,269,-a*.44,jade)+arrow(916,269,b*.44,clay);
      s+=label(348,324,'甲队  '+a+' N',jade)+label(1092,324,'乙队  '+b+' N',clay);
      get('#tg-result').value='('+b+' − '+a+') × 0.50 = '+String(impulse).replace('-','−')+' N·s';
      get('#tg-sense').textContent=win?'不能，还要看绳标的位置。':impulse===0?'水平总动量不变。':'动量增量向'+(impulse<0?'左。':'右。');
    }
    overlay.innerHTML=s;
    get('#tg-win').setAttribute('aria-pressed',win);
    get('#tg-win').textContent=win?'返回动量判断':'能判断胜负吗？';
    for(const b of root.querySelectorAll('[data-set]'))b.setAttribute('aria-pressed',b.dataset.set===scope);
    for(const b of root.querySelectorAll('[data-case]'))b.setAttribute('aria-pressed',b.dataset.case===mode);
  }
  for(const b of root.querySelectorAll('button'))b.onclick=e=>{
    if(b.dataset.pick){
      for(const v of root.querySelectorAll('[data-pick]'))v.setAttribute('aria-pressed',v===b);
      get('#tg-question').textContent=b.dataset.pick==='no'?'不能。冰面没有给系统水平冲量。':'再想想，谁能给系统水平冲量？';
    }
    if(b.dataset.set)scope=b.dataset.set;
    if(b.dataset.case){mode=b.dataset.case;win=false}
    if(b.id==='tg-win')win=!win;
    draw();
    if(e.detail)b.blur();
  };
  function sync(){
    if(deck.getCurrentSlide()!==root)return;
    phase=root.querySelectorAll('.fragment.visible').length;
    root.dataset.step=phase;
    scope='team';mode='a';win=false;draw();
  }
  for(const event of ['slidechanged','fragmentshown','fragmenthidden'])deck.on(event,sync);
  sync();
}
