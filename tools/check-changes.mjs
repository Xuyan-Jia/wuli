import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'no-preference'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(6000);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-6/#/mk-1-6-10');
const slide=p.locator('#mk-1-6-10');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.80).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
const range=slide.locator('input'),play=slide.locator('.so-play'),live=slide.locator('.so-live');
for(let i=0;i<5;i++){
 await p.locator('#mk-1-6-10[data-step="'+i+'"]').waitFor();
 await shot(i);
 if(!i){await slide.locator('.so-vote button').first().click();await slide.locator(".so-reset").click();await play.click();await play.filter({hasText:'重播'}).waitFor();await shot(5)}
 if(i===4){await range.fill('200');await shot(6);await range.fill('0');assert.match(await live.innerText(),/相等/);await slide.locator('.so-check').click();await shot(7);await slide.locator('.so-reset').click();assert.equal(await range.inputValue(),'20')}
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-6-10[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}