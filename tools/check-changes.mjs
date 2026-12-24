import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'reduce'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(4500);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-5/#/mk-1-5-08');
const slide=p.locator('#mk-1-5-08');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.8).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
let input=slide.locator('input'),pos=slide.locator('output').last();
for(let i=0;i<5;i++){
 await p.locator('#mk-1-5-08[data-step="'+i+'"]').waitFor();
 if(i===4){await input.fill('80.4');assert.match(await slide.locator('.ck-hint').innerText(),/对准了/);await slide.locator('.ck-check').click()}
 await shot(i);
 if(i===0){assert.equal(await pos.innerText(),'4.000 r');await slide.getByText('超过一半',{exact:true}).click();assert.equal(await pos.innerText(),'2.828 r')}
 if(i===1){await slide.locator('.ck-play').click();await p.waitForTimeout(350);await slide.locator('.ck-play').click();await input.fill('135');await shot(5);await input.fill('180');await shot(6);assert.equal(await pos.innerText(),'2.000 r');await slide.locator('h1').click();continue}
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-5-08[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}