import {chromium} from 'playwright';
import fs from 'node:fs';
const out='/tmp/wuli-type-study';fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
let errors=[];page.on('pageerror',e=>errors.push(String(e)));
for(let i=0;i<30;i++){try{await page.goto('http://127.0.0.1:5173/courses/mechanics/kinematics-1-1/index.html');break}catch(e){if(i===29)throw e;await new Promise(r=>setTimeout(r,1000))}}
await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'),{timeout:30000});
const choices=['baseline','zhuque','wenkai','xiaowei','smiley','tiejili'];const results=[];
for(const name of choices){
 await page.evaluate(async name=>{
  document.querySelector('#type-lab-css')?.remove();
  if(name==='baseline')return;
  const font=new FontFace('Lab-'+name,'url(./.type-lab/'+name+(name==='xiaowei'?'.ttf':'.woff2')+')',{weight:'400'});
  await font.load();document.fonts.add(font);
  const s=document.createElement('style');s.id='type-lab-css';
  s.textContent=':root{--kin-display:"Lab-'+name+'",sans-serif;--kin-serif:"Lab-'+name+'",sans-serif;--kin-type-cover:400 126px/1.10 var(--kin-display);--kin-type-headline:400 58px/1.3 var(--kin-display);--kin-type-term:400 76px/1.2 var(--kin-display);--kin-track-cover:4px;--kin-track-headline:1.5px}';
  document.head.append(s);await document.fonts.ready;
 },name);
 await page.keyboard.press('Home');await page.waitForTimeout(400);await page.screenshot({path:out+'/'+name+'-p01.png'});
 for(let j=0;j<3;j++){await page.keyboard.press('ArrowRight');await page.waitForTimeout(350)}
 await page.screenshot({path:out+'/'+name+'-p02.png'});
 for(let j=0;j<4;j++){await page.keyboard.press('ArrowRight');await page.waitForTimeout(350)}
 await page.screenshot({path:out+'/'+name+'-p03.png'});
 results.push({name,active:await page.locator('section.present').getAttribute('id'),fonts:await page.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family))});
}
fs.writeFileSync(out+'/result.json',JSON.stringify({results,errors},null,2));await browser.close();
