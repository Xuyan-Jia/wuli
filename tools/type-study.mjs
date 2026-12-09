import {chromium} from 'playwright';import fs from 'node:fs';
const out='/tmp/wuli-p02-designs';fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));const results=[];
for(const name of ['A','B','C']){
const url='http://127.0.0.1:5173/courses/mechanics/kinematics-1-1/review-'+name+'.html';
for(let i=0;i<30;i++){try{await page.goto(url);break}catch(e){if(i===29)throw e;await new Promise(r=>setTimeout(r,1000))}}
await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'),{timeout:30000});
await page.evaluate(()=>document.fonts.ready);await page.locator('[data-action=next]').click();
for(let i=0;i<3;i++){
await page.waitForTimeout(420);const s=await page.evaluate(()=>{const a=document.querySelector('section.present');return {id:a.id,image:a.querySelector('img').naturalWidth,visible:[...a.querySelectorAll('.gallery-stage,.gallery-choice')].map(e=>[e.className,e.getBoundingClientRect().toJSON()])}});results.push({name,i,...s});await page.screenshot({path:out+'/'+name+'-'+i+'.png'});if(i<2)await page.locator('[data-action=next]').click();
}
}
fs.writeFileSync(out+'/result.json',JSON.stringify({results,errors},null,2));await browser.close();if(errors.length||results.some(r=>r.id!=='mk-1-1-02'||!r.image))throw Error('render failure');
