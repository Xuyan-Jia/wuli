import {chromium} from 'playwright';
import fs from 'node:fs';
const out='/tmp/wuli-type-final';const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});let errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure()?.errorText));
for(let i=0;i<30;i++){try{await page.goto('http://127.0.0.1:4173/courses/mechanics/kinematics-1-1/index.html');break}catch(e){if(i===29)throw e;await new Promise(r=>setTimeout(r,1000))}}
await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'),{timeout:30000});const cdp=await page.context().newCDPSession(page);await cdp.send('DOM.enable');await cdp.send('CSS.enable');const states=[];
for(let i=0;i<8;i++){
 await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(500);const s=await page.evaluate(()=>{const a=document.querySelector('section.present');return {id:a.id,katex:a.querySelectorAll('.katex').length,errors:a.querySelectorAll('.katex-error').length,images:[...a.querySelectorAll('img')].every(x=>x.complete&&x.naturalWidth>0),headline:getComputedStyle(a.querySelector('h1,h2')).fontFamily,loaded:document.fonts.check('58px "ZCOOL XiaoWei"',a.querySelector('h1,h2').textContent)}});
 const doc=await cdp.send('DOM.getDocument');const node=await cdp.send('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'section.present h1,section.present h2'});s.platformFonts=(await cdp.send('CSS.getPlatformFontsForNode',{nodeId:node.nodeId})).fonts;states.push(s);await page.screenshot({path:out+'/state-'+i+'.png'});if(i<7)await page.locator('[data-action=next]').click();
}
for(let i=0;i<7;i++){await page.locator('[data-action=prev]').click();await page.waitForTimeout(100)}const reverse=await page.locator('section.present').getAttribute('id');
fs.writeFileSync(out+'/result.json',JSON.stringify({states,reverse,errors},null,2));await browser.close();
if(states.length!==8||errors.length||states.some(s=>!s.images||s.errors||!s.loaded||!s.platformFonts.some(f=>f.isCustomFont))||reverse!=='mk-1-1-01')throw Error('Validation failure');
