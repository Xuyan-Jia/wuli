import {chromium} from 'playwright';import fs from 'node:fs';
const out='/tmp/wuli-motion';const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:1600,height:900}});const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure()?.errorText));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
for(let i=0;i<30;i++){try{await page.goto('http://127.0.0.1:4173/courses/mechanics/kinematics-1-1/index.html');break}catch(e){if(i===29)throw e;await new Promise(r=>setTimeout(r,1000))}}
await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:out+'/cover.png'});
await page.locator('[data-action=next]').click();await page.waitForTimeout(400);
if(await page.locator('section.present').getAttribute('id')!=='mk-1-1-02')throw Error('navigation');
const el=page.locator('#motion-number');await page.screenshot({path:out+'/initial.png'});
await page.locator('#motion-next').click();if((await el.textContent())!=='06 / 11')throw Error('step');
await page.locator('#motion-prev').click();if((await el.textContent())!=='05 / 11')throw Error('back');
await page.locator('#motion-seek').fill('10');if((await el.textContent())!=='11 / 11')throw Error('seek');
await page.locator('#motion-play').click();await page.waitForTimeout(260);await page.locator('#motion-play').click();if((await el.textContent())==='11 / 11')throw Error('play');
await page.locator('#motion-seek').fill('4');await page.locator('[data-action=next]').click();await page.waitForTimeout(400);await page.screenshot({path:out+'/final.png'});
const geometry=await page.evaluate(()=>[...document.querySelectorAll('section.present .headline,section.present .intro,section.present .archive,section.present .credit,section.present .caveat,section.present .lesson,section.present .answer-state')].map(e=>({className:e.className,rect:e.getBoundingClientRect().toJSON()})));
await page.locator('#motion-play').click();await page.locator('[data-action=prev]').click();await page.locator('[data-action=prev]').click();await page.waitForTimeout(300);
if(await page.locator('#motion-play').getAttribute('aria-pressed')!=='false')throw Error('leave stop');
await page.setViewportSize({width:1280,height:800});await page.locator('[data-action=next]').click();await page.locator('[data-action=next]').click();await page.waitForTimeout(400);await page.screenshot({path:out+'/scaled.png'});
const count=await page.locator('.reveal .slides>section').count();if(count!==2||errors.length)throw Error(JSON.stringify({count,errors}));
fs.writeFileSync(out+'/result.json',JSON.stringify({geometry,errors,count},null,2));await browser.close();
