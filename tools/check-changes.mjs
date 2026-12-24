import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'no-preference'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(5500);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics/');
await p.locator('.chapter-sections a[href="../kinematics-1-6/index.html"]').click();
await p.waitForTimeout(1000);await p.keyboard.press('End');await p.waitForTimeout(600);await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-6/#/mk-1-6-03');await p.reload();
const slide=p.locator('#mk-1-6-03');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.77).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
for(let i=0;i<5;i++){
 await p.locator('#mk-1-6-03[data-step="'+i+'"]').waitFor();
 const speed=slide.locator('.dz-row output');
 if(i===4){await slide.locator('input').fill('0');assert.match(await speed.innerText(),/向右/);await slide.locator('input').fill('3');await slide.locator('.dz-check').click();assert.match(await speed.innerText(),/竖直向下/)}
 await shot(i);
 if(!i){await slide.locator('.dz-vote button').first().click();await slide.locator('.dz-play').click();await p.waitForTimeout(520);await shot(5);await slide.locator('.dz-play').click();assert.match(await speed.innerText(),/36.9/);await slide.locator('.dz-view').click();assert.match(await speed.innerText(),/8.0/)}
 if(i===3){await slide.locator('input').fill('10');await shot(6);assert.match(await slide.locator('.dz-angle').innerText(),/51.3/);await slide.locator('input').fill('0');assert.match(await speed.innerText(),/竖直/);await slide.locator('.dz-reset').click()}
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-6-03[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}