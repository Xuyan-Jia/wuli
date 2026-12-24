import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'no-preference'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(6000);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-6/#/mk-1-6-09');
const slide=p.locator('#mk-1-6-09');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.80).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
const range=slide.locator('input'),play=slide.locator('.br-play'),views=slide.locator('.br-frames button');
for(let i=0;i<5;i++){
 await p.locator('#mk-1-6-09[data-step="'+i+'"]').waitFor();
 await shot(i);
 if(!i){await slide.locator('.br-vote button').last().click();await play.click();await p.waitForTimeout(1200);await views.nth(1).click();await play.click();await shot(5)}
 if(i===3){await range.fill('20');await range.press('Escape');await shot(6)}
 if(i===4){await play.click();await play.filter({hasText:'继续'}).waitFor({timeout:9500});assert.equal(await range.inputValue(),'10');assert.match(await slide.locator('.br-live').innerText(),/111.8/);await slide.locator('.br-check').click();await shot(7);await views.first().click();await shot(8)}
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-6-09[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}