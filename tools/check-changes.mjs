import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'no-preference'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(6000);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-6/#/mk-1-6-13');
const slide=p.locator('#mk-1-6-13');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.80).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
const range=slide.locator('input'),play=slide.locator('.orb-play'),alt=slide.locator('.orb-alt');
for(let i=0;i<5;i++){
 await p.locator('#mk-1-6-13[data-step="'+i+'"]').waitFor();
 await shot(i);
 if(!i){await play.click();await p.waitForTimeout(550);assert.ok(Number(await range.inputValue())<90);await play.filter({hasText:'重播'}).waitFor({timeout:10000});await alt.click();assert.equal(await range.inputValue(),'360');await shot(5)}
 if(i===1){await alt.click();await shot(6)}
 if(i===3){await range.fill('0');await shot(7);await alt.click();assert.equal(await range.inputValue(),'3')}
 if(i===4){await alt.click();await shot(8);await range.fill('90');await shot(9);await range.press('Escape')}
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-6-13[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}