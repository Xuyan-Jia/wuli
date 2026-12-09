import {chromium} from 'playwright';import fs from 'node:fs';
const out='/tmp/wuli-cleanup';fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:1600,height:900}});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure()?.errorText));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
const root='http://127.0.0.1:4173/';for(let i=0;i<30;i++){try{await page.goto(root);break}catch(e){if(i===29)throw e;await new Promise(r=>setTimeout(r,1000))}}
await page.evaluate(()=>document.fonts.ready);const home=await page.evaluate(()=>[...document.images].every(x=>x.complete&&x.naturalWidth>0));await page.screenshot({path:out+'/home.png'});
const results=[];
for(const [name,path,expected] of [['mechanics','courses/mechanics/kinematics-1-1/index.html',1],['optics','courses/optics/thin-film/index.html',18]]){
 await page.goto(root+path);await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'),{timeout:30000});await page.evaluate(()=>document.fonts.ready);
 const ids=await page.locator('.reveal .slides > section').evaluateAll(es=>es.map(e=>e.id));
 if(ids.length!==expected)throw Error(name+' slide count '+ids.length);
 let visited=new Set();for(let i=0;i<180;i++){
 const id=await page.locator('section.present').getAttribute('id');if(!visited.has(id)){visited.add(id);await page.waitForTimeout(180);await page.screenshot({path:out+'/'+name+'-'+visited.size+'.png'})}
 if(visited.size===expected)break;await page.locator('[data-action=next]').click();await page.waitForTimeout(80);
 }
 const katexErrors=await page.locator('.katex-error').count();results.push({name,ids,visited:[...visited],katexErrors});if(visited.size!==expected||katexErrors)throw Error(name+' navigation/math failed');
}
fs.writeFileSync(out+'/result.json',JSON.stringify({home,results,errors},null,2));await browser.close();if(errors.length||!home)throw Error('Regression failed: '+JSON.stringify(errors));
