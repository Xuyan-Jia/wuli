// The saved format contains only well-defined layout values, never CSS/JS or file paths.
export const songFallback = "'Noto Serif CJK SC', 'Songti SC', serif";
export const fonts = Object.freeze({
  song: ["宋体", "var(--kin-serif, " + songFallback + ")"],
  sans: ["黑体 / 苹方", "var(--kin-sans, 'PingFang SC', 'Noto Sans CJK SC', sans-serif)"],
  fang: ["朱雀仿宋", "'Zhuque Fangsong', 'FangSong', serif"],
  kai: ["楷体", "'Kaiti SC', 'STKaiti', 'KaiTi', serif"],
  system: ["系统无衬线", "system-ui, sans-serif"],
  arial: ["Arial", "Arial, 'Liberation Sans', sans-serif"],
  math: ["KaTeX Main", "KaTeX_Main, serif"],
  georgia: ["Georgia", "Georgia, serif"],
});
export const layoutFiles = Object.freeze({
  "vibrations-6-1":"courses/mechanics/vibrations-6-1/layout.overrides.json",
  "vibrations-6-2":"courses/mechanics/vibrations-6-2/layout.overrides.json",
  "kinematics-1-5":"courses/mechanics/kinematics-1-5/layout.overrides.json",
  "kinematics-1-4":"courses/mechanics/kinematics-1-4/layout.overrides.json",
  "kinematics-1-3":"courses/mechanics/kinematics-1-3/layout.overrides.json",
  "kinematics-1-2":"courses/mechanics/kinematics-1-2/layout.overrides.json",
  "kinematics-1-1":"courses/mechanics/kinematics-1-1/layout.overrides.json",
  "thin-film":"courses/optics/thin-film/layout.overrides.json",
});
export const endpoint = "/__wuli-layout/";
export const emptyLayout = () => ({version:1,slides:{}});
export const round = n => Math.round(n*100)/100;
const id = "#[A-Za-z_][A-Za-z0-9_.:-]{0,95}";
const part = "[a-z][a-z0-9-]{0,39}:[1-9][0-9]{0,3}";
const address = new RegExp(`^(?:${id}(?:/${part}){0,28}|${part}(?:/${part}){0,27})$`);
const plain = v => v !== null && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype;
const ranges = {x:[-4000,4000],y:[-4000,4000],sx:[.08,12],sy:[.08,12],size:[6,300]};
const simpleId = /^[a-zA-Z][a-zA-Z0-9_-]{0,95}$/;
export const limits = Object.freeze({body:320000, elements:1800});

function validType(key,value){
  if(key==='size')return Number.isFinite(value)&&value>=6&&value<=300;
  if(key==='font')return typeof value==='string'&&Object.hasOwn(fonts,value);
  return key==='color'&&typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value);
}
function validParts(parts){
  const string=s=>typeof s==='string'&&s.length<=4096&&s.trim().length>0;
  const index=n=>Number.isInteger(n)&&n>=0;
  if(!Array.isArray(parts)||!parts.length||parts.length>128)return false;
  const used=new Set();
  for(const p of parts){
    if(!plain(p)||Object.keys(p).some(k=>!['slot','source','text','runs'].includes(k))||
       !index(p.slot)||p.slot>=128||used.has(p.slot)||!string(p.source)||
       ('text' in p&&!string(p.text))||!Array.isArray(p.runs)||p.runs.length>512)return false;
    used.add(p.slot);
    let cursor=0;
    for(const run of p.runs){
      if(!plain(run))return false;
      const {start,end,...style}=run;
      if(!index(start)||!index(end)||start<cursor||end<=start||end>(p.text??p.source).length||
         !Object.keys(style).length||!Object.entries(style).every(([k,v])=>validType(k,v)))return false;
      cursor=end;
    }
  }
  return true;
}

export function isLayout(v) {
  if(!plain(v) || v.version !== 1 || Object.keys(v).length !== 2 || !plain(v.slides)) return false;
  let count=0;
  for(const [slide, items] of Object.entries(v.slides)){
    if(!simpleId.test(slide) || !plain(items)) return false;
    for(const [key, values] of Object.entries(items)){
      if(++count>limits.elements || !address.test(key) || !plain(values) || !Object.keys(values).length) return false;
      for(const [prop,value] of Object.entries(values)){
        if(Object.hasOwn(ranges,prop)){
          const [min,max]=ranges[prop];
          if(!Number.isFinite(value) || value<min || value>max) return false;
        } else if(prop==='parts'){
          if(!validParts(value))return false;
        } else if(!validType(prop,value))return false;
      }
    }
  }
  return true;
}
