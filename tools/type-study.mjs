import {chromium} from 'playwright';
import fs from 'node:fs';
const out='/tmp/wuli-small-type-study';fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));
for(let i=0;i<30;i++){try{await page.goto('http://127.0.0.1:5173/courses/mechanics/kinematics-1-1/index.html');break}catch(e){if(i===29)throw e;await new Promise(r=>setTimeout(r,1000))}}
await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'),{timeout:30000});
const cdp=await page.context().newCDPSession(page);await cdp.send('DOM.enable');await cdp.send('CSS.enable');
await page.evaluate(async()=>{const f=new FontFace('ZhuqueLab','url(./.type-lab/zhuque.font)',{weight:'400'});await f.load();document.fonts.add(f);});
const shared=`:root{--kin-optic-serif:'Noto Serif CJK SC','Songti SC',serif;--kin-optic-sans:'PingFang SC','Noto Sans CJK SC',sans-serif;--kin-zhuque:'ZhuqueLab';--kin-sans:var(--kin-optic-sans);--kin-latin:'Helvetica Neue',Arial,var(--kin-optic-sans);--kin-type-meta:400 20px/1.45 var(--kin-latin);--kin-type-credit:400 19px/1.45 var(--kin-latin);--kin-type-caption:400 20px/1.5 var(--kin-optic-sans);--kin-type-label:500 21px/1.45 var(--kin-optic-sans);--kin-type-footnote:400 24px/1.5 var(--kin-optic-sans);--kin-size-formula:45px;--kin-size-formula-compact:43px;--kin-track-cover:5px;--kin-track-headline:1.5px;--kin-type-subheading:500 32px/1.4 var(--kin-optic-sans);--kin-type-body:400 28px/1.6 var(--kin-optic-sans);--kin-type-definition:400 31px/1.6 var(--kin-optic-sans);--kin-type-explanation:400 26px/1.55 var(--kin-optic-sans)}`;
const options={"G":":root{--kin-latin:var(--kin-optic-sans);--kin-type-cover:400 132px/1.15 var(--kin-zhuque);--kin-type-headline:600 56px/1.35 var(--kin-optic-serif);--kin-type-term:400 82px/1.2 var(--kin-zhuque);--kin-type-question:400 46px/1.37 var(--kin-zhuque);--kin-type-closing:400 35px/1.4 var(--kin-zhuque);--kin-type-subtitle:400 36px/1.55 var(--kin-zhuque);--kin-type-subheading:600 32px/1.4 var(--kin-optic-serif);--kin-type-definition:400 31px/1.6 var(--kin-zhuque);--kin-type-body:400 28px/1.5 var(--kin-optic-sans);--kin-type-explanation:400 25px/1.55 var(--kin-optic-sans);--kin-type-label:400 21px/1.5 var(--kin-optic-sans);--kin-type-caption:400 21px/1.55 var(--kin-optic-sans);--kin-track-meta:2px}.kin svg text:not([font-style=\"italic\"]){font-family:var(--kin-optic-sans)}"};
const results=[];
for(const [name,css] of Object.entries(options)){
 await page.evaluate(css=>{document.querySelector('#type-lab-css')?.remove();const s=document.createElement('style');s.id='type-lab-css';s.textContent=css;document.head.append(s)},shared+css);
 await page.keyboard.press('Home');await page.waitForTimeout(500);
 for(let i=0;i<8;i++){
  await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(380);
  const state=await page.evaluate(()=>{const a=document.querySelector('section.present');return {id:a.id,images:[...a.querySelectorAll('img')].every(x=>x.complete&&x.naturalWidth>0),katexErrors:a.querySelectorAll('.katex-error').length,headline:getComputedStyle(a.querySelector('h1,h2')).fontFamily}});
  const doc=await cdp.send('DOM.getDocument');const node=await cdp.send('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'section.present h1,section.present h2'});state.platformFonts=(await cdp.send('CSS.getPlatformFontsForNode',{nodeId:node.nodeId})).fonts;
  const doc2=await cdp.send('DOM.getDocument');const sn=await cdp.send('DOM.querySelector',{nodeId:doc2.root.nodeId,selector:'section.present .motion-intro,section.present .decision,section.present .photo-credit'});if(sn.nodeId)state.smallFonts=(await cdp.send('CSS.getPlatformFontsForNode',{nodeId:sn.nodeId})).fonts;results.push({name,i,...state});await page.screenshot({path:out+'/'+name+'-'+i+'.png'});
  if(i<7)await page.locator('[data-action=next]').click();
 }
}
fs.writeFileSync(out+'/result.json',JSON.stringify({results,errors},null,2));await browser.close();
if(errors.length||results.some(x=>!x.images||x.katexErrors))throw Error('render validation failure');
