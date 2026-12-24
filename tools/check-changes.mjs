import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'reduce'});
p.on('pageerror',e=>console.log(e.message));
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-5/#/mk-1-5-07');
const slide=p.locator('#mk-1-5-07.present');await slide.waitFor();await p.locator('.we-entry').waitFor();
await p.evaluate(()=>document.fonts.ready);
await p.addStyleTag({content:'.presentation-toolbar,.back-home{display:none!important}'});
for(let i=0;i<5;i++){
 await p.locator('#mk-1-5-07[data-step="'+i+'"]').waitFor();
 assert.equal(await slide.locator('.katex-error').count(),0);
 const shot=await slide.screenshot({type:'jpeg',quality:75});
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.74).split(',')[1]},shot.toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('CDSHOT'+i+' '+data.slice(j,j+5800));
 if(!i){await slide.getByText('变少',{exact:true}).click();assert.match(await slide.locator('.cd-feedback').innerText(),/正确/)}
 if(i===1){await slide.locator('.cd-spin').click();await p.waitForTimeout(150);await slide.locator('.cd-spin').click();await slide.locator('.cd-row input').fill('50');assert.match(await slide.locator('.cd-w').innerText(),/26.0/)}
 if(i===1)await slide.locator('h1').click();else if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-5-07[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}