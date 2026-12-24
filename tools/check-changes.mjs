import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'no-preference'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(6000);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-6/#/mk-1-6-04');
const slide=p.locator('#mk-1-6-04');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.8).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
for(let i=0;i<5;i++){
 await p.locator('#mk-1-6-04[data-step="'+i+'"]').waitFor();
 const rod=slide.locator('#sb-a');
 if(i===4){for(let value of ['0','2','-3']){await rod.fill(value);await slide.locator('.sb-row input').fill('100');assert.match(await slide.locator('.sb-hit').innerText(),value==='-3'?/越过/:/左侧/)}await rod.fill('-2');await slide.locator('.sb-run').click();await slide.getByText(/命中！/).first().waitFor();await slide.locator('.sb-check').click()}
 await shot(i);
 if(!i){await slide.locator('.sb-vote button').first().click();await p.waitForTimeout(900);await slide.locator(".sb-run").click();await shot(5);await slide.locator(".sb-row input").fill("12");assert.equal(await slide.locator(".sb-row output").innerText(),"0.12 s");await slide.locator(".sb-row input").blur()}
 if(i===3){await rod.fill('0');assert.match(await slide.locator('.sb-result').innerText(),/0, −10/);await rod.fill('-3');await slide.locator('.sb-row input').fill('100');await shot(6);await slide.locator('.sb-reset').click()}
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-6-04[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}