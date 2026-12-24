import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'no-preference'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(6000);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-6/#/mk-1-6-05');
const slide=p.locator('#mk-1-6-05');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.79).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
const range=slide.locator('input'),state=slide.locator('.sh-read');
for(let i=0;i<5;i++){
 await p.locator('#mk-1-6-05[data-step="'+i+'"]').waitFor();
 if(i===4){await range.fill('6.5');assert.match(await state.innerText(),/0.1 m/);await range.fill('7.5');assert.match(await state.innerText(),/0.1 m/);await range.fill('7');await slide.locator('.sh-check').click();assert.match(await state.innerText(),/刚好/)}
 await shot(i);
 if(!i)await slide.locator('.sh-vote button').first().click();
 if(i===1){await slide.locator('.sh-run').click();await p.waitForTimeout(440);await slide.locator('.sh-run').click()}
 if(i===2){for(const [v,re] of [['0',/1.0 m/],['4.5',/0.1 m/],['5',/刚好/],['9',/0.8 m/]]){await range.fill(v);assert.match(await state.innerText(),re);if(v==='9')await shot(5)}await slide.locator('.sh-reset').click()}
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-6-05[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}